from fastapi import FastAPI
from app.routes import auth,event,booking,reports,notifications
from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from app.models.event import Event
from app.schemas.event import EventResponse
from app.db.session import SessionLocal, get_db

app = FastAPI(
    title="Pinesphere Ticket Booking API",
    version="1.0.0"
)

app.include_router(auth.router)
app.include_router(event.router)
app.include_router(booking.router)
app.include_router(reports.router)
app.include_router(notifications.router)

import os

# # Create uploads folder if missing
# os.makedirs("uploads", exist_ok=True)

# app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")



@app.get("/")
def root():
    return {"message": "Ticket Booking API Running 🚀"}


from app.db.session import engine

from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/", response_model=list[EventResponse])
def home_events(db: Session = Depends(get_db)):
    return db.query(Event).all()