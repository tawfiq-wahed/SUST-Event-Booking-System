export const createNotification = (db, { userId, bookingId = null, title, message, type = "info" }) =>
  db.query(
    "INSERT INTO notifications (user_id, booking_id, title, message, type) VALUES (?,?,?,?,?)",
    [userId, bookingId, title, message, type]
  );
