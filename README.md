# SUST Event Booking System

React + Vite frontend with a Node.js/Express API and MySQL database.

## Requirements

- Node.js 20.19+ (or 22.12+)
- MySQL 8 (or a compatible MariaDB release)
- npm

## 1. Configure MySQL and the backend

Start the MySQL Server service, then open a terminal:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set your MySQL password and a private JWT secret. Keep your real `.env` files private; they are excluded from this project archive.

Example backend settings:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=sust_event_booking
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
ADMIN_NAME=SUST Admin
ADMIN_EMAIL=admin@sust.edu
ADMIN_REG_NO=ADMIN001
ADMIN_PASSWORD=change_this_admin_password
```

Create or update the database tables and default venue records:

```bash
npm run db:setup
```

This setup script is safe to run on an existing installation: it adds the date-range and poster columns when missing, updates the configured venue capacities, and does not drop existing users or bookings. **Do not run it on every normal start.**

Start the API:

```bash
npm run dev
```

The backend API runs at `http://localhost:5000`.

## 2. Configure and start the frontend

In another terminal, from the project root:

```bash
npm install
```

Copy root `.env.example` to `.env` if you need to change the API URL. The default is:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## 3. Admin account

The first `npm run db:setup` creates the admin defined by `ADMIN_EMAIL`, `ADMIN_REG_NO`, and `ADMIN_PASSWORD` if that email does not already exist. Use the values from your private `backend/.env`. Change the default password before using the application beyond local testing.

An admin is redirected directly to `/admin` after login. A normal account is redirected to the public homepage.

## 4. Database-backed features

- Registration, login identity, profile details, and password hashes are stored in MySQL.
- Venues and their capacities, facilities, image URL, and availability are stored in MySQL.
- Booking requests, status, date range, attendees, purpose, selected Full Day schedule, and poster are stored in MySQL.
- Notifications are created and managed in MySQL.
- Admin review, approval/rejection, user status, and venue management use the backend APIs.
- Public events are approved booking records. Their status (Upcoming, Running, Past) is derived from the saved event start/end dates.
- Event posters are validated by both file extension MIME and binary image signature (JPG, PNG, WEBP, or GIF; maximum 5 MB), stored as a MySQL `LONGBLOB` in the booking record, and served by `/api/posters/:key`.
- The poster is saved to MySQL when the booking request is submitted so the admin can preview it. When the admin approves the request, that same database record is marked as a published event; the public `/api/events` API then returns its poster URL. Rejected requests never appear in the public event list.
- A multi-day Full Day booking is one booking row and one admin request; the request covers 09:00–21:00 on each consecutive day.
- Application records (users, bookings, date ranges, venues, notifications, capacities, approval states, and poster bytes) are fetched from and saved to MySQL through the API. `localStorage` is used only for the JWT login token; it does not store event, booking, venue, profile, or notification records.

## 5. Default venue capacities

| Venue | Capacity |
|---|---:|
| Central Auditorium | 800 |
| Mini Auditorium | 300 |
| Central Field | 6,000 |
| Handball Ground | 1,500 |
| Basketball Ground | 600 |

The two auditorium capacities remain the existing project defaults; edit them in Admin → Venues if your university has different official capacities.

## 6. Helpful checks

- API/Database health: `http://localhost:5000/api/health` (returns `database: connected` when MySQL is reachable).
- Backend image validation tests: from `backend`, run `npm test`.
- Frontend production build: from the project root, run `npm run build`.
- Keep the backend terminal running while using the frontend.

## 7. Verify an uploaded event poster in MySQL

After submitting a booking with a poster, run this in MySQL Workbench:

```sql
USE sust_event_booking;

SELECT id, event_title, status, poster_mime,
       OCTET_LENGTH(poster_data) AS poster_bytes,
       poster_key
FROM bookings
ORDER BY id DESC;
```

The row should show `poster_bytes` greater than zero. After the admin approves it, the same row should have `status = 'Approved'` and `event_created = 1`, and the event should appear from `GET /api/events` with an `image` URL at `/api/posters/<poster_key>`.
- Do not commit `.env`, database passwords, admin passwords, or JWT secrets.

## Fixed venue pictures

The five original venue pictures from the first project ZIP are preserved in
`src/data/auditoriumData.js` and their fixed image URLs are also seeded into MySQL
by `backend/scripts/setup-db.js`. The API client applies those fixed image URLs to
venue cards, venue details, booking views, and event venue fallbacks. The Admin
Venues form does not expose an image editor, and the backend venue update route
preserves the existing image column when venue details are edited. Venue
records (name, capacity, location, facilities, availability) continue to be
loaded from MySQL; the fixed pictures are fixed project URLs and do not need to be stored in localStorage.
