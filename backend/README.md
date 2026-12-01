# Backend API

Node.js + Express + MySQL backend for the SUST Event Booking System.

See the project-root `README.md` for the full setup workflow.

## Start

```bash
cd backend
npm install
# Copy .env.example to .env and configure MySQL/JWT/admin credentials
npm run db:setup  # first setup or after a schema migration only
npm run dev
```

## API overview

| Method | URL | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |
| PUT | `/api/users/me`, `/api/users/me/password` | Authenticated |
| GET | `/api/users` | Admin |
| PATCH | `/api/users/:id/status` | Admin |
| GET | `/api/venues`, `/api/venues/:id`, `/api/venues/:id/availability` | Public |
| POST/PUT/DELETE | `/api/venues` and `/api/venues/:id` | Admin |
| GET | `/api/events`, `/api/events/:id` | Public (approved events) |
| GET | `/api/public/stats` | Public (aggregate counts only) |
| POST | `/api/bookings` | Authenticated |
| GET | `/api/bookings/mine`, `/api/bookings/:id` | Owner/Admin |
| GET | `/api/bookings` | Admin |
| PATCH | `/api/bookings/:id/cancel` | Owner (pending only) |
| PATCH | `/api/bookings/:id/status` | Admin |
| GET | `/api/notifications` | Authenticated |
| PATCH/DELETE | `/api/notifications/...` | Authenticated |
| GET | `/api/admin/stats` | Admin |
| GET | `/api/posters/:key` | Public image delivery by unguessable key |

Posters are stored in the associated booking record as `LONGBLOB`; the JSON API accepts a data URL up to 5 MB. Booking date ranges are stored in `booking_date` and `booking_end_date` and remain a single request.


## Poster storage and tests

The booking endpoint receives the selected poster as a browser data URL, verifies that the file's binary signature matches its declared image type, and inserts the image bytes into the booking's `poster_data` (`LONGBLOB`) column. `poster_key` is a random UUID used by the image delivery route. Admin approval updates the same booking row to `Approved`/`event_created=1`; the public events API only returns approved rows.

Run the poster validation tests with:

```bash
npm test
```
