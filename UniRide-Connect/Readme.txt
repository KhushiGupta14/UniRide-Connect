UniRide Connect
A Full Stack Ride Sharing Web Application

---------------------------------------------------------------------------------

PROJECT DESCRIPTION

UniRide Connect is a ride-sharing platform where users can:

- Register and login securely
- Create rides (as a driver)
- Search available rides
- Book rides (as a student)
- View and manage bookings
- Cancel bookings

---------------------------------------------------------------------------------

TECH STACK

Frontend:

- React JS
- Axios
- React Router DOM

Backend:

- Spring Boot
- Spring Security (JWT Authentication)
- Spring Data JPA (Hibernate)

Database:

- MySQL

---------------------------------------------------------------------------------

FEATURES

✔ User Authentication (JWT based login/register)
✔ Create Ride
✔ Search Ride (by source & destination)
✔ Book Ride
✔ View My Bookings
✔ Cancel Booking
✔ View My Created Rides

---------------------------------------------------------------------------------

PROJECT STRUCTURE

Backend:

- controller → REST APIs
- service → Business logic
- repository → Database operations
- model → Entities
- dto → Data Transfer Objects
- security → JWT & filters

Frontend:

- pages → UI pages (Login, Register, Rides, Bookings, etc.)
- services → API configuration (axios)
- App.js → Routing

---------------------------------------------------------------------------------

SETUP INSTRUCTIONS

1. Clone Project

- Download or clone the project folder

2. Backend Setup

- Open in Eclipse / IntelliJ

- Configure MySQL in application.properties:
  
  spring.datasource.url=jdbc:mysql://localhost:3306/rideshare_db
  spring.datasource.username=your_username
  spring.datasource.password=your_password

- Run Spring Boot application

3. Frontend Setup

- Open frontend folder in VS Code

- Run:
  
  npm install
  npm start

- App will run at: http://localhost:3000

---------------------------------------------------------------------------------

API BASE URL

http://localhost:8080

Important Endpoints:

Auth:

- POST /auth/register
- POST /auth/login

Rides:

- POST /rides
- GET /rides/all
- GET /rides/search?source=&destination=
- GET /rides/my

Bookings:

- POST /bookings/{rideId}
- GET /bookings/my
- PUT /bookings/cancel/{bookingId}

---------------------------------------------------------------------------------

IMPORTANT NOTES

- JWT token is required for protected APIs
- Token is stored in localStorage in frontend
- Axios interceptor attaches token automatically
- Make sure backend is running before frontend

---------------------------------------------------------------------------------

FUTURE IMPROVEMENTS

- UI improvements
- Payment integration
- Real-time ride tracking
- Ratings & reviews
- Notifications
