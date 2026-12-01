export const localDateString = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const getEventStatus = (event) => {
  const today = localDateString();
  const start = event.startDate || event.date || event.bookingDate;
  const end = event.endDate || event.bookingEndDate || start;
  if (!start) return "Upcoming";
  if (end && end < today) return "Past";
  if (start > today) return "Upcoming";
  return "Running";
};

export const bookingToEvent = (booking) => ({
  id: `booking-${booking.id}`,
  bookingId: booking.id,
  title: booking.eventTitle || "University Event",
  description: booking.purpose || "No description available.",
  category: booking.category || "Campus Event",
  status: getEventStatus(booking),
  date: booking.startDate || booking.date,
  startDate: booking.startDate || booking.date,
  endDate: booking.endDate || booking.bookingEndDate || booking.date,
  time: booking.timeSlot || `${booking.startTime || ""} - ${booking.endTime || ""}`,
  startTime: booking.startTime || "",
  endTime: booking.endTime || "",
  location: booking.auditoriumLocation || booking.auditoriumName || "Location not available",
  organizer: booking.organizer || booking.userName || "University Organizer",
  attendees: booking.attendees || 0,
  image: booking.posterUrl || booking.auditoriumImage || null,
  auditoriumId: booking.auditoriumId,
  auditoriumName: booking.auditoriumName,
  userName: booking.userName,
  userEmail: booking.userEmail,
  createdAt: booking.createdAt,
});

export const formatEventDateRange = (event) => {
  const start = event.startDate || event.date;
  const end = event.endDate || event.bookingEndDate || start;
  if (!start) return "Date not available";
  return end && end !== start ? `${start} – ${end}` : start;
};
