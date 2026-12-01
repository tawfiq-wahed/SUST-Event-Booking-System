import { Router } from "express";
import pool from "../config/db.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { mapVenue } from "../utils/mappers.js";

const router = Router();
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80";

const validate = (b) => {
  if (!b.name?.trim()) return "Enter venue name.";
  if (!b.capacity || Number(b.capacity) <= 0) return "Enter a valid capacity.";
  if (!b.location?.trim()) return "Enter venue location.";
  return null;
};

const toFacilities = (f) =>
  Array.isArray(f) ? f : String(f || "").split(",").map((x) => x.trim()).filter(Boolean);

// GET /api/venues   (public)
router.get("/", async (_req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM venues ORDER BY id");
    res.json(rows.map(mapVenue));
  } catch (err) { next(err); }
});

// GET /api/venues/:id   (public)
router.get("/:id", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM venues WHERE id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Venue not found." });
    res.json(mapVenue(rows[0]));
  } catch (err) { next(err); }
});

// GET /api/venues/:id/availability?date=YYYY-MM-DD   (public) -> booked time ranges
router.get("/:id/availability", async (req, res, next) => {
  try {
    const { date, startDate, endDate } = req.query;
    const from = startDate || date;
    const to = endDate || date || from;
    if (!from || !to) return res.status(400).json({ message: "date or date range is required." });
    const [rows] = await pool.query(
      `SELECT start_time, end_time, status, booking_date, booking_end_date FROM bookings
       WHERE venue_id=? AND booking_date <= ? AND COALESCE(booking_end_date, booking_date) >= ?
         AND status IN ('Pending','Approved')`,
      [req.params.id, to, from]
    );
    res.json(rows.map((r) => ({
      start: r.start_time.slice(0, 5), end: r.end_time.slice(0, 5), status: r.status,
    })));
  } catch (err) { next(err); }
});

// ---- admin only ----

router.post("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const b = req.body;
    const [r] = await pool.query(
      `INSERT INTO venues (name, capacity, location, image, facilities, availability) VALUES (?,?,?,?,?,?)`,
      [b.name.trim(), Number(b.capacity), b.location.trim(), b.image?.trim() || DEFAULT_IMAGE,
       JSON.stringify(toFacilities(b.facilities)), b.availability || "Available"]
    );
    const [rows] = await pool.query("SELECT * FROM venues WHERE id=?", [r.insertId]);
    res.status(201).json(mapVenue(rows[0]));
  } catch (err) { next(err); }
});

router.put("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const b = req.body;
    // Venue images are fixed by the original project design. Editing venue
    // details must not overwrite the stored picture.
    const [r] = await pool.query(
      `UPDATE venues SET name=?, capacity=?, location=?, facilities=?, availability=? WHERE id=?`,
      [b.name.trim(), Number(b.capacity), b.location.trim(),
       JSON.stringify(toFacilities(b.facilities)), b.availability || "Available", req.params.id]
    );
    if (!r.affectedRows) return res.status(404).json({ message: "Venue not found." });
    const [rows] = await pool.query("SELECT * FROM venues WHERE id=?", [req.params.id]);
    res.json(mapVenue(rows[0]));
  } catch (err) { next(err); }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [r] = await pool.query("DELETE FROM venues WHERE id=?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Venue not found." });
    res.json({ message: "Venue deleted." });
  } catch (err) { next(err); }
});

export default router;
