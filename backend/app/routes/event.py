from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from app.models.event import Event
from app.models.booking import Booking
from app.schemas.event import EventResponse
from app.db.session import SessionLocal
from app.core.security import get_current_admin
import os

router = APIRouter(prefix="/events", tags=["Events"])


# -------------------------
# Database dependency
# -------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# -------------------------
# Create Event (Admin Only)
# -------------------------
@router.post("/", response_model=EventResponse)
async def create_event(
    title: str = Form(...),
    description: str = Form(None),
    total_seats: int = Form(...),
    image: UploadFile = File(None),
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin)
):

    # Ensure uploads folder exists
    # UPLOAD_DIR = "app/uploads"
    # os.makedirs(UPLOAD_DIR, exist_ok=True)

    # image_url = None

    # # Save uploaded image
    # if image:
    #     file_path = os.path.join(UPLOAD_DIR, image.filename)

    #     # Save file
    #     with open(file_path, "wb") as f:
    #         f.write(await image.read())

    #     # Store relative path for frontend access
    #     image_url = f"{UPLOAD_DIR}/{image.filename}"

    new_event = Event(
        title=title,
        description=description,
        total_seats=total_seats,
        available_seats=total_seats,
        # image_url=image_url
    )

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return new_event


from fastapi import Request

@router.get("/", response_model=list[EventResponse])
def list_events(request: Request, db: Session = Depends(get_db)):
    events = db.query(Event).all()

    base_url = str(request.base_url)  # http://localhost:8000/

    # for event in events:
    #     if event.image_url:
    #         event.image_url = base_url + event.image_url.lstrip("/")  # full URL

    return events


# -------------------------
# Get Single Event
# -------------------------
@router.get("/{event_id}", response_model=EventResponse)
def get_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event


@router.get("/{event_id}/seats")
def get_seat_map(event_id: int, db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # Example: 50 seats → rows A–E
    total = event.total_seats
    rows = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

    seats = []
    seat_number = 1

    # Generate seats like A1–A10 etc.
    for r in range(total // 10 + 1):
        row = rows[r]
        for c in range(1, 11):
            if seat_number <= total:
                seats.append(f"{row}{c}")
                seat_number += 1

    # Fetch all booked seats
    booked_entries = db.query(Booking).filter(Booking.event_id == event_id).all()
    booked_seats = [b.seat_number for b in booked_entries]

    return {
        "event_id": event_id,
        "all_seats": seats,
        "booked_seats": booked_seats
    }