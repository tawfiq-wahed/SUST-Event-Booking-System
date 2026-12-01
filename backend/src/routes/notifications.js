import { Router } from "express";
import pool from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";
import { mapNotification } from "../utils/mappers.js";

const router = Router();
router.use(requireAuth);

// GET /api/notifications
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC, id DESC", [req.user.id]);
    res.json(rows.map(mapNotification));
  } catch (err) { next(err); }
});

// GET /api/notifications/unread-count   (for the navbar badge)
router.get("/unread-count", async (req, res, next) => {
  try {
    const [[row]] = await pool.query("SELECT COUNT(*) AS count FROM notifications WHERE user_id=? AND is_read=0", [req.user.id]);
    res.json({ count: row.count });
  } catch (err) { next(err); }
});

// PATCH /api/notifications/read-all   (must be before /:id)
router.patch("/read-all", async (req, res, next) => {
  try {
    await pool.query("UPDATE notifications SET is_read=1 WHERE user_id=?", [req.user.id]);
    res.json({ message: "All notifications marked as read." });
  } catch (err) { next(err); }
});

// PATCH /api/notifications/:id/read
router.patch("/:id/read", async (req, res, next) => {
  try {
    await pool.query("UPDATE notifications SET is_read=1 WHERE id=? AND user_id=?", [req.params.id, req.user.id]);
    res.json({ message: "Marked as read." });
  } catch (err) { next(err); }
});

// DELETE /api/notifications        (clear all)
router.delete("/", async (req, res, next) => {
  try {
    await pool.query("DELETE FROM notifications WHERE user_id=?", [req.user.id]);
    res.json({ message: "All notifications cleared." });
  } catch (err) { next(err); }
});

// DELETE /api/notifications/:id
router.delete("/:id", async (req, res, next) => {
  try {
    await pool.query("DELETE FROM notifications WHERE id=? AND user_id=?", [req.params.id, req.user.id]);
    res.json({ message: "Notification deleted." });
  } catch (err) { next(err); }
});

export default router;
