// Convert DB rows (snake_case) into the camelCase shape the React frontend already uses.

export const mapUser = (u) => ({
  id: u.id,
  name: u.name,
  registrationNumber: u.registration_number,
  email: u.email,
  role: u.role,
  batch: u.batch,
  phone: u.phone,
  department: u.department,
  status: u.status,
  statusUpdatedAt: u.status_updated_at,
  createdAt: u.created_at,
});

export const mapVenue = (v) => ({
  id: v.id,
  name: v.name,
  capacity: v.capacity,
  location: v.location,
  image: v.image,
  facilities: typeof v.facilities === "string" ? JSON.parse(v.facilities) : v.facilities || [],
  availability: v.availability,
});

const hhmm = (t) => (t ? String(t).slice(0, 5) : t);

export const mapBooking = (b, slots = []) => ({
  id: b.id,
  userId: b.user_id,
  userName: b.user_name,
  userRegistrationNumber: b.user_reg,
  userEmail: b.user_email,
  userDepartment: b.user_department,
  userBatch: b.user_batch,
  userRole: b.user_role,
  auditoriumId: b.venue_id,
  auditoriumName: b.venue_name,
  auditoriumLocation: b.venue_location,
  auditoriumCapacity: b.venue_capacity,
  auditoriumImage: b.venue_image,
  eventTitle: b.event_title,
  organizer: b.organizer,
  category: b.category,
  date: b.booking_date,
  startDate: b.booking_date,
  endDate: b.booking_end_date || b.booking_date,
  bookingEndDate: b.booking_end_date || b.booking_date,
  startTime: hhmm(b.start_time),
  endTime: hhmm(b.end_time),
  timeSlot: b.time_label,
  selectedSlots: slots.map((s) => ({ start: hhmm(s.start_time), end: hhmm(s.end_time), label: s.label })),
  attendees: b.attendees,
  purpose: b.purpose,
  posterUrl: b.poster_key ? `/api/posters/${b.poster_key}` : b.poster_url,
  status: b.status,
  eventCreated: !!b.event_created,
  eventId: b.event_id,
  createdAt: b.created_at,
  updatedAt: b.updated_at,
});

export const mapNotification = (n) => ({
  id: n.id,
  userId: n.user_id,
  bookingId: n.booking_id,
  title: n.title,
  message: n.message,
  type: n.type,
  read: !!n.is_read,
  createdAt: n.created_at,
});

// Shared SELECT used by every booking query
export const BOOKING_SELECT = `
  SELECT b.id, b.user_id, b.venue_id, b.event_title, b.organizer, b.category,
         b.booking_date, b.booking_end_date, b.start_time, b.end_time, b.time_label,
         b.attendees, b.purpose, b.poster_url, b.poster_key, b.poster_mime,
         b.status, b.event_created, b.event_id, b.created_at, b.updated_at,
         u.name AS user_name, u.registration_number AS user_reg, u.email AS user_email,
         u.department AS user_department, u.batch AS user_batch, u.role AS user_role,
         v.name AS venue_name, v.location AS venue_location,
         v.capacity AS venue_capacity, v.image AS venue_image
  FROM bookings b
  JOIN users  u ON u.id = b.user_id
  JOIN venues v ON v.id = b.venue_id`;

export const attachSlots = async (db, rows) => {
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id);
  const [slots] = await db.query(
    "SELECT * FROM booking_slots WHERE booking_id IN (?) ORDER BY start_time",
    [ids]
  );
  return rows.map((r) => mapBooking(r, slots.filter((s) => s.booking_id === r.id)));
};
