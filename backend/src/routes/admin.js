import { Router } from "express";
import pool from "../config/db.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireAdmin);

// GET /api/admin/stats   - numbers for the admin dashboard
router.get("/stats", async (_req, res, next) => {
  try {
    const [[b]] = await pool.query(
      `SELECT COUNT(*) total,
              SUM(status='Pending')  pending,
              SUM(status='Approved') approved,
              SUM(status='Rejected') rejected,
              SUM(status='Cancelled') cancelled
       FROM bookings`
    );
    const [[u]] = await pool.query("SELECT COUNT(*) total FROM users WHERE role <> 'admin'");
    const [[v]] = await pool.query("SELECT COUNT(*) total FROM venues");
    const [[up]] = await pool.query("SELECT COUNT(*) total FROM bookings WHERE status='Approved' AND COALESCE(booking_end_date, booking_date) >= CURDATE()");

    res.json({
      totalBookings: b.total,
      pending: Number(b.pending || 0),
      approved: Number(b.approved || 0),
      rejected: Number(b.rejected || 0),
      cancelled: Number(b.cancelled || 0),
      totalUsers: u.total,
      totalVenues: v.total,
      upcomingEvents: up.total,
    });
  } catch (err) { next(err); }
});

export default router;
