import { Router } from "express";
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { mapUser } from "../utils/mappers.js";
import { createNotification } from "../utils/notify.js";

const router = Router();
router.use(requireAuth);

// PUT /api/users/me  - update own profile
router.put("/me", async (req, res, next) => {
  try {
    const { name, registrationNumber, email, phone = "", department = "", batch = "", role } = req.body;
    if (!name?.trim() || !registrationNumber?.trim() || !email?.trim()) {
      return res.status(400).json({ message: "Name, registration number and email are required." });
    }

    const [dupEmail] = await pool.query("SELECT id FROM users WHERE email=? AND id<>?", [email.trim(), req.user.id]);
    if (dupEmail.length) return res.status(409).json({ message: "This email is already registered with another account." });

    const [dupReg] = await pool.query("SELECT id FROM users WHERE registration_number=? AND id<>?", [registrationNumber.trim(), req.user.id]);
    if (dupReg.length) return res.status(409).json({ message: "This registration number is already registered." });

    // Users may switch between normal roles, but can never grant themselves admin
    const newRole = req.user.role === "admin" ? "admin"
      : ["student", "batch-cr", "club-representative"].includes(role) ? role : req.user.role;

    await pool.query(
      `UPDATE users SET name=?, registration_number=?, email=?, phone=?, department=?, batch=?, role=? WHERE id=?`,
      [name.trim(), registrationNumber.trim(), email.trim(), phone.trim(), department.trim(), batch.trim(), newRole, req.user.id]
    );

    const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [req.user.id]);
    res.json({ message: "Profile updated successfully!", user: mapUser(rows[0]) });
  } catch (err) { next(err); }
});

// PUT /api/users/me/password
router.put("/me/password", async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;
    const [rows] = await pool.query("SELECT password_hash FROM users WHERE id=?", [req.user.id]);

    if (!(await bcrypt.compare(currentPassword || "", rows[0].password_hash))) {
      return res.status(400).json({ message: "Current password is incorrect." });
    }
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters." });
    }
    if (newPassword !== confirmPassword) return res.status(400).json({ message: "New passwords do not match." });

    await pool.query("UPDATE users SET password_hash=? WHERE id=?", [await bcrypt.hash(newPassword, 10), req.user.id]);
    res.json({ message: "Password updated successfully!" });
  } catch (err) { next(err); }
});

// ---------------- ADMIN ----------------

// GET /api/users  - all users with their booking counts
router.get("/", requireAdmin, async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.*, (SELECT COUNT(*) FROM bookings b WHERE b.user_id = u.id) AS booking_count
       FROM users u ORDER BY u.created_at DESC`
    );
    res.json(rows.map((u) => ({ ...mapUser(u), bookingCount: u.booking_count })));
  } catch (err) { next(err); }
});

// PATCH /api/users/:id/status  { status: "active" | "inactive" }
router.patch("/:id/status", requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["active", "inactive"].includes(status)) return res.status(400).json({ message: "Invalid status." });

    const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "User not found." });
    if (rows[0].role === "admin") return res.status(400).json({ message: "Admin accounts cannot be deactivated." });

    await pool.query("UPDATE users SET status=?, status_updated_at=NOW() WHERE id=?", [status, req.params.id]);

    const off = status === "inactive";
    await createNotification(pool, {
      userId: rows[0].id,
      title: off ? "Account Deactivated" : "Account Reactivated",
      message: off
        ? "Your account has been marked inactive by the administrator. You can still log in to your account."
        : "Your account has been reactivated by the administrator.",
      type: off ? "warning" : "success",
    });

    const [updated] = await pool.query("SELECT * FROM users WHERE id=?", [req.params.id]);
    res.json({ user: mapUser(updated[0]) });
  } catch (err) { next(err); }
});

export default router;
