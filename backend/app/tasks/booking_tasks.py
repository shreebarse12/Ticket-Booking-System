from celery_worker import celery
import smtplib
from email.mime.text import MIMEText
from app.config import settings


@celery.task
def send_booking_email(user_email: str, admin_email: str, event_title: str, seat: str):
    subject = "🎟 Booking Confirmation"
    body = f"""
Booking Confirmed!

Event: {event_title}
Seat: {seat}

Thank you for booking with us.
"""

    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = settings.EMAIL_ADDRESS
    msg["To"] = user_email

    try:
        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(settings.EMAIL_ADDRESS, settings.EMAIL_PASSWORD)

        # Send to user
        server.sendmail(settings.EMAIL_ADDRESS, user_email, msg.as_string())

        # Send to admin
        server.sendmail(settings.EMAIL_ADDRESS, admin_email, msg.as_string())

        server.quit()

        print("Real email sent successfully!")

    except Exception as e:
        print("Email sending failed:", e)
