from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.models.booking import Booking
from app.models.event import Event
from app.core.security import get_current_user
from app.core.redis_client import redis_client
from app.tasks.booking_tasks import send_booking_email
from app.models.notification import Notification


router = APIRouter(prefix="/bookings", tags=["Bookings"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/{event_id}/{seat_number}")
def book_seat(
    event_id: int,
    seat_number: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    lock_key = f"event:{event_id}:seat:{seat_number}"

    # 🔒 Check Redis lock
    if redis_client.get(lock_key):
        raise HTTPException(status_code=400, detail="Seat temporarily locked")

    # 🔒 Check if already booked in DB
    existing_booking = db.query(Booking).filter(
        Booking.event_id == event_id,
        Booking.seat_number == seat_number
    ).first()

    if existing_booking:
        raise HTTPException(status_code=400, detail="Seat already booked")

    # 🔐 Lock seat for 5 minutes
    redis_client.set(lock_key, "locked", ex=300)

    # 📉 Update event seats
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    if event.available_seats <= 0:
        raise HTTPException(status_code=400, detail="No seats available")

    event.available_seats -= 1

    # 💾 Create booking
    new_booking = Booking(
        user_id=current_user.id,
        event_id=event_id,
        seat_number=seat_number
    )

    db.add(new_booking)
    db.commit()
    notification = Notification(
    user_id=current_user.id,
    message=f"Booking confirmed for {event.title}, Seat {seat_number}"
    )
    db.add(notification)
    db.commit()


    send_booking_email.delay(
    user_email=current_user.email,
    admin_email="admin@example.com",
    event_title=event.title,
    seat=seat_number
    )

    db.refresh(new_booking)

    # 🔓 Remove Redis lock after confirmation
    redis_client.delete(lock_key)

    return {"message": "Seat booked successfully"}
