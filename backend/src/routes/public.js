import { Router } from "express";
import pool from "../config/db.js";

const router = Router();

// Public aggregate statistics for the homepage. No personal information is returned.
router.get("/stats", async (_req, res, next) => {
  try {
    const [[members]] = await pool.query(
      "SELECT COUNT(*) AS total FROM users WHERE role <> 'admin' AND status='active'"
    );
    const [[events]] = await pool.query(
      "SELECT COUNT(*) AS total FROM bookings WHERE status='Approved' AND event_created=1"
    );
    const [[venues]] = await pool.query("SELECT COUNT(*) AS total FROM venues WHERE availability <> 'Unavailable'");
    const [[clubs]] = await pool.query(
      "SELECT COUNT(*) AS total FROM users WHERE role='club-representative' AND status='active'"
    );

    res.json({
      members: Number(members.total || 0),
      approvedEvents: Number(events.total || 0),
      availableVenues: Number(venues.total || 0),
      clubRepresentatives: Number(clubs.total || 0),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
