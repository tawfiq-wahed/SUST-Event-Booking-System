// Creates database + tables, seeds venues and the admin account.
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const venues = [
  ["Central Auditorium", 1500, "Academic Area", ["Projector", "AC", "Sound System"], "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROSbDuNoEP5HD6sW-B1Lt1-aeWM1SxsVw_0uixHu7XDQ&s=10L"],
  ["Mini Auditorium", 300, "Academic Building A", ["Projector", "AC", "Sound System"], "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNH0HkmIam-ve4-s_5xyoLlwgZVwrlj6no2qFbZ-PqvQ&s=10"],
  ["Central Field", 6000, "Central Field,SUST", ["Play Ground"], "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-wcroWvnf8TOpDVDP0VoAnS9GQvdJ889KG-ioTbUlxlSkFWg69pzdT1h&s=10"],
  ["Handball Ground", 1500, "New Food Court,SUST", ["Play Ground"], "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7n79vFlcp3aBJeJ_YrNJ3uNb3BHn13YweHlDYv-sbVhMDJj76oP_8ERGw&s=10"],
  ["Basketball Ground", 600, "UC,SUST", ["Play Ground"], "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJYM2cPCHy5FdzrWYuKzRluSVKFfP-UKb8IzMUxb0f-g&s=10"],
];

const databaseName = process.env.DB_NAME || "sust_event_booking";
if (!/^[A-Za-z0-9_]+$/.test(databaseName)) {
  throw new Error("DB_NAME may contain only letters, numbers, and underscores.");
}

const conn = await mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",

  allowPublicKeyRetrieval: true,

  multipleStatements: true,
});

await conn.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
await conn.query(`USE \`${databaseName}\``);
const schema = fs.readFileSync(path.join(__dirname, "../database/schema.sql"), "utf8")
  .replace(/^\s*CREATE DATABASE IF NOT EXISTS[\s\S]*?;\s*USE\s+[^;]+;\s*/i, "");
await conn.query(schema);
console.log(`Tables ready in ${databaseName}`);

// Backward-compatible migration for existing installations.
const [bookingEndDateColumn] = await conn.query(
  `SELECT COLUMN_NAME FROM information_schema.COLUMNS
   WHERE TABLE_SCHEMA=? AND TABLE_NAME='bookings' AND COLUMN_NAME='booking_end_date'`,
  [databaseName]
);
if (!bookingEndDateColumn.length) {
  await conn.query("ALTER TABLE bookings ADD COLUMN booking_end_date DATE NULL AFTER booking_date");
}
await conn.query("UPDATE bookings SET booking_end_date=booking_date WHERE booking_end_date IS NULL");
for (const [column, definition] of [
  ["poster_key", "CHAR(36) NULL UNIQUE"],
  ["poster_mime", "VARCHAR(40) NULL"],
  ["poster_data", "LONGBLOB NULL"],
]) {
  const [found] = await conn.query(
    `SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME='bookings' AND COLUMN_NAME=?`,
    [databaseName, column]
  );
  if (!found.length) await conn.query(`ALTER TABLE bookings ADD COLUMN ${column} ${definition}`);
}

// Keep existing venue records and update known capacity values without deleting data.
for (const [name, capacity, location, facilities, image] of venues) {
  const [existing] = await conn.query("SELECT id FROM venues WHERE name=? LIMIT 1", [name]);
  if (existing.length) {
    // Restore the exact original project picture and known venue details.
    await conn.query(
      "UPDATE venues SET capacity=?, location=?, image=?, facilities=? WHERE id=?",
      [capacity, location, image, JSON.stringify(facilities), existing[0].id]
    );
  } else {
    await conn.query(
      "INSERT INTO venues (name, capacity, location, image, facilities) VALUES (?,?,?,?,?)",
      [name, capacity, location, image, JSON.stringify(facilities)]
    );
  }
}
console.log("Venue records ready");

const email = process.env.ADMIN_EMAIL || "admin@sust.edu";
const [existing] = await conn.query("SELECT id FROM users WHERE email=?", [email]);
if (existing.length === 0) {
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
  await conn.query(
    `INSERT INTO users (name, registration_number, email, password_hash, role, batch)
     VALUES (?,?,?,?, 'admin', 'N/A')`,
    [process.env.ADMIN_NAME || "SUST Admin", process.env.ADMIN_REG_NO || "ADMIN001", email, hash]
  );
  console.log(`Admin created: ${email}`);
}

await conn.end();
console.log("Done.");
