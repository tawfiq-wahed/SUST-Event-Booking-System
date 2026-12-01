import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// Requires a valid "Authorization: Bearer <token>" header
export const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Please log in first." });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const [rows] = await pool.query("SELECT id, role, status FROM users WHERE id = ?", [payload.id]);
    if (rows.length === 0) return res.status(401).json({ message: "Account no longer exists." });
    if (rows[0].status !== "active") return res.status(403).json({ message: "Your account is inactive. Please contact the administrator." });

    req.user = rows[0];
    next();
  } catch {
    res.status(401).json({ message: "Session expired. Please log in again." });
  }
};

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access only." });
  }
  next();
};
