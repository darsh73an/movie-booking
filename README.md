# 🎬 CineBook — Movie Booking System

A full-stack movie ticket booking system with Java Spring Boot backend, React + Tailwind CSS frontend, and MongoDB database.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Java 17, Spring Boot 3.2, Maven     |
| Database | MongoDB                             |
| Frontend | React 18, Vite, Tailwind CSS v3     |
| API      | TMDB (The Movie Database) API       |

---

## Features

- 🎥 Browse now-showing movies (TMDB API or demo data)
- 📅 Select showtime by date and format (2D / 3D / IMAX)
- 💺 Interactive seat selection grid with real-time availability
- 🎫 Booking with confirmation ticket and booking reference
- 🔍 Movie search
- 🔄 One-click TMDB sync button

---

## Project Structure

```
movie-booking/
├── backend/          → Spring Boot REST API (port 8080)
└── frontend/         → React + Vite app (port 5173)
```

---

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- MongoDB running on localhost:27017

---

## Setup & Run

### 1. Start MongoDB
```bash
mongod
```

### 2. (Optional) Get a free TMDB API Key
- Sign up at https://www.themoviedb.org/settings/api
- Copy your API key

### 3. Configure Backend
Edit `backend/src/main/resources/application.properties`:
```properties
tmdb.api.key=YOUR_TMDB_API_KEY_HERE
```
> If you skip this, the app auto-seeds 5 demo movies with showtimes — no TMDB key needed!

### 4. Run Backend
```bash
cd backend
mvn spring-boot:run
```
Backend runs at: http://localhost:8080

### 5. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

---

## API Endpoints

### Movies
| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| GET    | /api/movies           | Get all now-showing movies|
| GET    | /api/movies/{id}      | Get movie by ID           |
| GET    | /api/movies/search?q= | Search movies             |
| POST   | /api/movies/sync      | Sync from TMDB API        |

### Showtimes
| Method | Endpoint                           | Description              |
|--------|------------------------------------|--------------------------|
| GET    | /api/showtimes/movie/{movieId}     | All showtimes for movie  |
| GET    | /api/showtimes/movie/{id}/date?date| Filter by date           |
| GET    | /api/showtimes/{id}                | Single showtime + seats  |

### Bookings
| Method | Endpoint                     | Description            |
|--------|------------------------------|------------------------|
| POST   | /api/bookings                | Create booking         |
| GET    | /api/bookings/ref/{ref}      | Get by booking ref     |
| GET    | /api/bookings/user?email=    | Get user's bookings    |

---

## How It Works

1. First visit loads movies — auto-seeds demo data if TMDB key not set
2. Click a movie → see showtimes grouped by format across next 5 days
3. Click a showtime → seat selection grid (booked seats shown in grey)
4. Select seats + enter name/email → Confirm Booking
5. Get a styled printable ticket with booking reference

---

## Notes for Presentation

- Booking atomically locks seats (prevents double-booking)
- Showtimes auto-seeded for next 5 days when a movie loads
- TMDB sync updates MongoDB — no duplicates via tmdbId check
- Backend CORS configured for localhost:5173
