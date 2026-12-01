import mysql from "mysql2/promise";
import "dotenv/config";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "sust_event_booking",
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true, // DATE/TIME come back as plain strings
});

export default pool;
