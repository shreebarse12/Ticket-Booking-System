# Ticket Booking System

## UI Design :

### 1] LOGIN/REGISTER PAGES :
<img width="1920" height="1080" alt="Screenshot (119)" src="https://github.com/user-attachments/assets/4156373e-ee34-47f5-b745-f34f2499833d" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/3ce59473-fd6d-4c6c-8641-fa7a7a531ec1" />

### 2] Home Events Page :

<img width="1920" height="1080" alt="Screenshot (116)" src="https://github.com/user-attachments/assets/f32d81cf-a6a4-4a34-9126-ef2f28f0ecfa" />

### 3] Booking Page :
<img width="1920" height="1080" alt="Screenshot (117)" src="https://github.com/user-attachments/assets/bcc25365-db54-4dd4-b93e-cc9537e69dae" />

### 4] My Event page:
<img width="1920" height="1080" alt="Screenshot (118)" src="https://github.com/user-attachments/assets/aeaeb11e-7ce1-4341-9140-d9cc1eecb3f3" />

### Booking Confirmation Email In real time :
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/61e38633-85cc-4eea-9a91-f40f2c5608a8" />


## 🚀 Features:
### 1]👤 User Features:

-Browse all events

-Beautiful cinema-style seat selection

-Live availability (booked seats disabled)

-Secure booking with JWT tokens

-Email confirmation for bookings

-View booking history

### 2]🛠 Admin Features:

-Admin login with role-based authentication

-Create events with image upload

-Manage events (delete + overview)

-View event-wise booking reports

-View total bookings and statistics

-Dashboard charts & analytics

## 3]⚙ Technical Features:

-FastAPI backend with modular routes

-Alembic migrations for database

-Redis seat-locking to prevent double bookings

-Celery email workers (async)

-Auth context with refresh/persist session in Next.js

-Turbopack dev environment

-Strong type safety on frontend

-Dark modern UI inspired by BookMyShow


## 🏗 Project Architecture :

<img width="2586" height="2069" alt="Flow chart" src="https://github.com/user-attachments/assets/d644dd56-9211-43ae-a2f9-3d89c83cbf8e" />


## 🧵 Asynchronous Processing (Real-Time Email Sending):

#### This system uses a fully asynchronous workflow to send booking confirmations without slowing down the main API.

### 🔥 Celery Worker (Core of async tasks) :

-Sends booking emails in real time

-Runs in a separate process

-Ensures the user receives email instantly even under load

-Offloads heavy tasks from FastAPI

### 🧠 Redis as Message Broker:

-Celery uses Redis to queue email tasks

-FastAPI pushes "send email" jobs into Redis

-The Celery worker listens and executes them immediately

### ✉️ SMTP (Gmail) — Real Email Delivery:

-Integrated with Gmail SMTP / App Password

-Sends real, production-ready booking emails

-Includes:

   -User booking confirmation

   -Admin notification

   -Event details + seat number


## 🖥 Local Development Setup:

### 🐍 Backend Setup :

cd backend

python -m venv myenv

source myenv/bin/activate  # Windows: myenv\Scripts\activate

pip install -r requirements.txt


#### Run FastAPI server:

uvicorn app.main:app --reload


#### Start Redis (Docker) :

docker run -d -p 6379:6379 --name redis redis


#### Start celery worker :

celery -A celery_worker.celery worker -P solo --loglevel=info


### ⚛️ Frontend Setup :

cd fronted 

npm run dev 


## 🛠 Tech stack :

### ⚙️ Backend :

| Technology               | Role                            |
| ------------------------ | ------------------------------- |
| **FastAPI**              | High-performance API backend    |
| **Python 3.12+**         | Core backend language           |
| **Pydantic**             | Request/response validation     |
| **SQLAlchemy ORM**       | Database models and queries     |
| **Alembic**              | Database migrations             |
| **JWT Authentication**   | Secure login for users & admins |
| **OAuth2 Password Flow** | Token issuing login system      |
| **CORS Middleware**      | Frontend–backend communication  |


### 🎨 Frontend :

| Technology                      | Purpose                                             |
| ------------------------------- | --------------------------------------------------- |
| **Next.js 16 (App Router)**     | Routing, layouts, SSR/CSR, Turbopack                |
| **React 18**                    | Component architecture                              |
| **TypeScript**                  | Type-safety and cleaner development                 |
| **Tailwind CSS**                | Modern utility-first styling                        |
| **Axios**                       | HTTP client for API requests                        |
| **Chart.js + react-chartjs-2**  | Dashboard analytics & graphs                        |
| **Lucide Icons**                | Beautiful icons                                     |
| **LocalStorage + Auth Context** | JWT authentication handling                         |
| **Dark UI / Modern Design**     | Styled specifically for a cinema booking experience |


