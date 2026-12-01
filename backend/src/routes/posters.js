import { Router } from "express";
import pool from "../config/db.js";

const router = Router();
router.get("/:key", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT poster_mime, poster_data FROM bookings WHERE poster_key=? AND poster_data IS NOT NULL LIMIT 1",
      [req.params.key]
    );
    if (!rows.length) return res.status(404).json({ message: "Poster not found." });
    res.setHeader("Content-Type", rows[0].poster_mime || "application/octet-stream");
    res.setHeader("Content-Length", rows[0].poster_data.length);
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(rows[0].poster_data);
  } catch (err) { next(err); }
});
export default router;
