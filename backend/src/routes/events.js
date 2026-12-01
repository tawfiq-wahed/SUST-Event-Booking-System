import { Router } from "express";
import pool from "../config/db.js";
import { BOOKING_SELECT, attachSlots } from "../utils/mappers.js";

const router = Router();

// All approved bookings are public events, including running and past events.
router.get("/", async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      `${BOOKING_SELECT} WHERE b.status='Approved' AND b.event_created=1
       ORDER BY b.booking_date, b.start_time`
    );
    res.json(await attachSlots(pool, rows));
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const rawId = String(req.params.id).replace(/^booking-/, "");
    if (!/^\d+$/.test(rawId)) return res.status(404).json({ message: "Event not found." });
    const [rows] = await pool.query(`${BOOKING_SELECT} WHERE b.id=? AND b.status='Approved' AND b.event_created=1`, [rawId]);
    if (!rows.length) return res.status(404).json({ message: "Event not found." });
    res.json((await attachSlots(pool, rows))[0]);
  } catch (err) { next(err); }
});

export default router;
