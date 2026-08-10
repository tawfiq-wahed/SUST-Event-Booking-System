const DEFAULT_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80";

export const getBookings = () => {
  return JSON.parse(
    localStorage.getItem("bookings")
  ) || [];
};

export const isUpcomingEvent = (date) => {
  if (!date) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDate = new Date(`${date}T00:00:00`);
  eventDate.setHours(0, 0, 0, 0);

  return eventDate >= today;
};

export const bookingToEvent = (booking) => {
  return {
    id: booking.id,

    title: booking.eventTitle,

    category:
      booking.category || "Event",

    date: booking.date,

    time:
      booking.timeSlot ||
      `${booking.startTime} - ${booking.endTime}`,

    location:
      booking.auditoriumLocation ||
      booking.auditoriumName ||
      "Venue",

    organizer:
      booking.userName ||
      "University Organizer",

    description:
      booking.description ||
      booking.purpose ||
      "No description provided.",

    image:
      booking.poster ||
      DEFAULT_EVENT_IMAGE,

    status:
      booking.status,

    // Extra data for EventDetails
    auditoriumId:
      booking.auditoriumId,

    auditoriumName:
      booking.auditoriumName,

    auditoriumCapacity:
      booking.auditoriumCapacity,

    attendees:
      booking.attendees,

    userName:
      booking.userName,

    userEmail:
      booking.userEmail,

    userRegistrationNumber:
      booking.userRegistrationNumber,

    userDepartment:
      booking.userDepartment,

    userBatch:
      booking.userBatch,

    startTime:
      booking.startTime,

    endTime:
      booking.endTime,

    purpose:
      booking.purpose,

    bookingId:
      booking.id,
  };
};

export const getUpcomingEvents = () => {
  const bookings = getBookings();

  return bookings
    .filter(
      (booking) =>
        booking.status === "Approved" &&
        isUpcomingEvent(booking.date)
    )
    .map(bookingToEvent)
    .sort(
      (a, b) =>
        new Date(`${a.date}T00:00:00`) -
        new Date(`${b.date}T00:00:00`)
    );
};