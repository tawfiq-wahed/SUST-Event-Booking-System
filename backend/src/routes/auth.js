import { Router } from "express";
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { signToken, requireAuth } from "../middleware/auth.js";
import { mapUser } from "../utils/mappers.js";

const router = Router();
const SELF_ROLES = ["student", "batch-cr", "club-representative"]; // admin can never self-register

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { name, registrationNumber, email, role, batch, password, confirmPassword } = req.body;

    if (!name?.trim() || !registrationNumber?.trim() || !email?.trim() || !role || !batch?.trim() || !password) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }
    if (!SELF_ROLES.includes(role)) return res.status(400).json({ message: "Invalid role." });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });
    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    const [emailRows] = await pool.query("SELECT id FROM users WHERE email = ?", [email.trim()]);
    if (emailRows.length) return res.status(409).json({ message: "An account with this email already exists." });

    const [regRows] = await pool.query("SELECT id FROM users WHERE registration_number = ?", [registrationNumber.trim()]);
    if (regRows.length) return res.status(409).json({ message: "An account with this registration number already exists." });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      `INSERT INTO users (name, registration_number, email, password_hash, role, batch)
       VALUES (?,?,?,?,?,?)`,
      [name.trim(), registrationNumber.trim(), email.trim(), hash, role, batch.trim()]
    );

    res.status(201).json({ message: "Account created. Please log in.", userId: result.insertId });
  } catch (err) { next(err); }
});

// POST /api/auth/login   (identifier = email OR registration number)
router.post("/login", async (req, res, next) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ message: "Please enter your email or registration number and password." });
    }

    const [rows] = await pool.query(
      "SELECT * FROM users WHERE email = ? OR registration_number = ? LIMIT 1",
      [identifier.trim(), identifier.trim()]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Invalid email/registration number or password." });
    }
    if (user.status !== "active") {
      return res.status(403).json({ message: "Your account is inactive. Please contact the administrator." });
    }

    res.json({ token: signToken(user), user: mapUser(user) });
  } catch (err) { next(err); }
});

// GET /api/auth/me
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [req.user.id]);
    res.json({ user: mapUser(rows[0]) });
  } catch (err) { next(err); }
});

export default router;
