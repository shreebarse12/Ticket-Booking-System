from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import SessionLocal
from app.models.booking import Booking
from app.models.event import Event
from app.core.security import get_current_user, get_current_admin

router = APIRouter(prefix="/reports", tags=["Reports"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# 🔹 1️⃣ Total Bookings (Admin Only)
@router.get("/total-bookings")
def total_bookings(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    count = db.query(func.count(Booking.id)).scalar()
    return {"total_bookings": count}


# 🔹 2️⃣ Event-wise Summary (Admin Only)
@router.get("/event-summary")
def event_summary(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):
    results = (
        db.query(
            Event.title,
            func.count(Booking.id).label("bookings_count")
        )
        .join(Booking, Booking.event_id == Event.id)
        .group_by(Event.title)
        .all()
    )

    return [
        {
            "event_title": title,
            "bookings": bookings_count
        }
        for title, bookings_count in results
    ]


# 🔹 3️⃣ Current User Booking History
@router.get("/my-bookings")
def my_bookings(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    bookings = (
        db.query(Booking, Event.title)
        .join(Event, Booking.event_id == Event.id)
        .filter(Booking.user_id == current_user.id)
        .all()
    )

    return [
        {
            "booking_id": booking.id,
            "event_title": title,
            "seat_number": booking.seat_number,
            "created_at": booking.created_at
        }
        for booking, title in bookings
    ]
