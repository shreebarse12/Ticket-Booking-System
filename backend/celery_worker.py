from celery import Celery
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

REDIS_URL = os.getenv("REDIS_URL")

celery = Celery(
    "ticket_booking",
    broker=REDIS_URL,
    backend=REDIS_URL,
)

# 🔥 MANUAL IMPORT (IMPORTANT)
import app.tasks.booking_tasks
