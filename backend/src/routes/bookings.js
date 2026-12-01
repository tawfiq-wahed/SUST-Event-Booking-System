import { Router } from "express";
import pool from "../config/db.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { BOOKING_SELECT, attachSlots } from "../utils/mappers.js";
import { createNotification } from "../utils/notify.js";
import { parsePosterDataUrl } from "../utils/poster.js";

const router = Router();
router.use(requireAuth);

const FULL_DAY_SLOT = { start: "09:00", end: "21:00", label: "09:00 AM - 09:00 PM (Full Day)" };
const validDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};
const dateToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const hasConflict = async (db, { venueId, startDate, endDate, slots, statuses, excludeId = 0 }) => {
  for (const slot of slots) {
    const [rows] = await db.query(
      `SELECT id FROM bookings
       WHERE venue_id=? AND status IN (?) AND id<>?
         AND booking_date <= ? AND COALESCE(booking_end_date, booking_date) >= ?
         AND start_time < ? AND end_time > ?
       LIMIT 1 FOR UPDATE`,
      [venueId, statuses, excludeId, endDate, startDate, slot.end, slot.start]
    );
    if (rows.length) return true;
  }
  return false;
};

const loadOne = async (db, id) => {
  const [rows] = await db.query(`${BOOKING_SELECT} WHERE b.id=?`, [id]);
  return rows.length ? (await attachSlots(db, rows))[0] : null;
};


// POST /api/bookings - one request for one day or a consecutive full-day range
router.post("/", async (req, res, next) => {
  let conn;
  let transactionStarted = false;
  try {
    conn = await pool.getConnection();
    const {
      auditoriumId, eventTitle, organizer, category, date,
      startDate: requestedStartDate, endDate: requestedEndDate,
      attendees, purpose, posterData,
    } = req.body;

    const venueId = Number(auditoriumId);
    const startDate = requestedStartDate || date;
    const endDate = requestedEndDate || requestedStartDate || date;
    const title = typeof eventTitle === "string" ? eventTitle.trim() : "";
    const eventOrganizer = typeof organizer === "string" ? organizer.trim() : "";
    const description = typeof purpose === "string" ? purpose.trim() : "";
    const eventCategory = typeof category === "string" && category.trim() ? category.trim() : "Campus Event";

    if (!Number.isInteger(venueId) || venueId <= 0) {
      return res.status(400).json({ message: "Select a valid venue." });
    }
    if (!title || !eventOrganizer || !description || !validDate(startDate) || !validDate(endDate)) {
      return res.status(400).json({ message: "Please complete the required event details and select a valid date range." });
    }
    if (title.length > 200 || eventOrganizer.length > 200 || eventCategory.length > 80) {
      return res.status(400).json({ message: "Event title, organizer, or category is too long." });
    }
    if (startDate < dateToday()) return res.status(400).json({ message: "You cannot book a past date." });
    if (endDate < startDate) return res.status(400).json({ message: "End date must be on or after the start date." });
    const duration = Math.round((Date.parse(`${endDate}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / 86400000) + 1;
    if (duration > 31) return res.status(400).json({ message: "A single booking can cover up to 31 consecutive days." });

    const count = Number(attendees);
    if (!Number.isInteger(count) || count <= 0) return res.status(400).json({ message: "Enter a valid number of attendees." });

    // Validate image bytes and size before opening a DB transaction.
    const poster = parsePosterDataUrl(posterData);

    // Event bookings are full-day reservations. Do not accept client-supplied partial time slots.
    const slots = [FULL_DAY_SLOT];
    const startTime = slots[0].start;
    const endTime = slots[slots.length - 1].end;
    const label = slots[0].label;

    await conn.beginTransaction();
    transactionStarted = true;

    // Serialize bookings for the same venue. This prevents two simultaneous requests
    // from both passing the availability check for the same date range.
    const [venues] = await conn.query("SELECT id, capacity, availability FROM venues WHERE id=? FOR UPDATE", [venueId]);
    if (!venues.length) {
      await conn.rollback(); transactionStarted = false;
      return res.status(404).json({ message: "Venue not found." });
    }
    if (venues[0].availability === "Unavailable") {
      await conn.rollback(); transactionStarted = false;
      return res.status(400).json({ message: "This venue is currently unavailable." });
    }
    if (count > Number(venues[0].capacity)) {
      await conn.rollback(); transactionStarted = false;
      return res.status(400).json({ message: `Attendees cannot exceed venue capacity (${venues[0].capacity}).` });
    }

    if (await hasConflict(conn, { venueId, startDate, endDate, slots, statuses: ["Pending", "Approved"] })) {
      await conn.rollback();
      transactionStarted = false;
      return res.status(409).json({ message: "This venue is already requested or booked on one or more selected dates. Please choose another date range." });
    }

    const [result] = await conn.query(
      `INSERT INTO bookings (user_id, venue_id, event_title, organizer, category, booking_date, booking_end_date,
                             start_time, end_time, time_label, attendees, purpose, poster_url, poster_key, poster_mime, poster_data)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [req.user.id, venueId, title, eventOrganizer, eventCategory, startDate, endDate,
       startTime, endTime, label, count, description, null, poster?.key || null, poster?.mime || null, poster?.buffer || null]
    );
    for (const slot of slots) {
      await conn.query(
        "INSERT INTO booking_slots (booking_id, start_time, end_time, label) VALUES (?,?,?,?)",
        [result.insertId, slot.start, slot.end, slot.label]
      );
    }

    // Load the exact response before committing, so a response-query failure cannot
    // leave the user thinking that an already-saved booking was not submitted.
    const createdBooking = await loadOne(conn, result.insertId);
    await conn.commit();
    transactionStarted = false;
    res.status(201).json({ message: "Booking request submitted successfully!", booking: createdBooking });
  } catch (err) {
    if (transactionStarted && conn) await conn.rollback();
    next(err);
  } finally {
    conn?.release();
  }
});

router.get("/mine", async (req, res, next) => {
  try {
    const [rows] = await pool.query(`${BOOKING_SELECT} WHERE b.user_id=? ORDER BY b.created_at DESC`, [req.user.id]);
    res.json(await attachSlots(pool, rows));
  } catch (err) { next(err); }
});

router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const params = [];
    let where = "";
    if (req.query.status && req.query.status !== "All") { where = "WHERE b.status=?"; params.push(req.query.status); }
    const [rows] = await pool.query(`${BOOKING_SELECT} ${where} ORDER BY b.created_at DESC`, params);
    res.json(await attachSlots(pool, rows));
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const booking = await loadOne(pool, req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found." });
    if (booking.userId !== req.user.id && req.user.role !== "admin") return res.status(403).json({ message: "You cannot view this booking." });
    res.json(booking);
  } catch (err) { next(err); }
});

router.patch("/:id/cancel", async (req, res, next) => {
  try {
    const booking = await loadOne(pool, req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found." });
    if (booking.userId !== req.user.id) return res.status(403).json({ message: "You can only cancel your own booking." });
    if (booking.status !== "Pending") return res.status(400).json({ message: "Only pending requests can be cancelled." });
    await pool.query("UPDATE bookings SET status='Cancelled' WHERE id=?", [booking.id]);
    res.json({ message: "Booking cancelled.", booking: await loadOne(pool, booking.id) });
  } catch (err) { next(err); }
});

router.patch("/:id/status", requireAdmin, async (req, res, next) => {
  let conn;
  let transactionStarted = false;
  try {
    const { status } = req.body;
    if (!["Approved", "Rejected"].includes(status)) return res.status(400).json({ message: "Status must be Approved or Rejected." });

    conn = await pool.getConnection();
    await conn.beginTransaction();
    transactionStarted = true;

    // Always lock venue first, then booking, matching the create-booking lock order.
    const [references] = await conn.query("SELECT venue_id FROM bookings WHERE id=?", [req.params.id]);
    if (!references.length) {
      await conn.rollback(); transactionStarted = false;
      return res.status(404).json({ message: "Booking not found." });
    }
    await conn.query("SELECT id FROM venues WHERE id=? FOR UPDATE", [references[0].venue_id]);
    await conn.query("SELECT id FROM bookings WHERE id=? FOR UPDATE", [req.params.id]);

    const booking = await loadOne(conn, req.params.id);
    if (!booking) {
      await conn.rollback(); transactionStarted = false;
      return res.status(404).json({ message: "Booking not found." });
    }
    if (booking.status === "Cancelled") {
      await conn.rollback(); transactionStarted = false;
      return res.status(400).json({ message: "This booking was cancelled by the user." });
    }

    if (status === "Approved") {
      const clash = await hasConflict(conn, {
        venueId: booking.auditoriumId,
        startDate: booking.startDate || booking.date,
        endDate: booking.endDate || booking.date,
        slots: booking.selectedSlots?.length
          ? booking.selectedSlots
          : [{ start: booking.startTime || "09:00", end: booking.endTime || "21:00" }],
        statuses: ["Approved"],
        excludeId: booking.id,
      });
      if (clash) {
        await conn.rollback(); transactionStarted = false;
        return res.status(409).json({ message: "Cannot approve this request because one or more dates in the selected period are already occupied." });
      }
    }

    const approved = status === "Approved";
    await conn.query("UPDATE bookings SET status=?, event_created=?, event_id=? WHERE id=?", [status, approved ? 1 : 0, approved ? `booking-${booking.id}` : null, booking.id]);
    const period = booking.startDate && booking.endDate && booking.startDate !== booking.endDate ? `${booking.startDate} to ${booking.endDate}` : booking.date;
    await createNotification(conn, {
      userId: booking.userId,
      bookingId: booking.id,
      title: approved ? "Booking Approved" : "Booking Rejected",
      message: `Your booking request for "${booking.eventTitle}" at ${booking.auditoriumName} (${period}) has been ${approved ? "approved" : "rejected"}.`,
      type: approved ? "success" : "error",
    });

    // The same booking row becomes the published event on approval. Its poster BLOB
    // and poster key remain attached to that row; /api/events exposes it only now.
    const updatedBooking = await loadOne(conn, booking.id);
    await conn.commit();
    transactionStarted = false;
    res.json({ booking: updatedBooking });
  } catch (err) {
    if (transactionStarted && conn) await conn.rollback();
    next(err);
  } finally {
    conn?.release();
  }
});

export default router;
