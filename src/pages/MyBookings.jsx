<<<<<<< HEAD
<<<<<<< HEAD

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaMapMarkerAlt,
} from "react-icons/fa";

const MyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  // =========================================
  // LOAD USER BOOKINGS
  // =========================================

  const loadBookings = () => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    // User must be logged in
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const allBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Support both number and string user IDs
    const userBookings = allBookings.filter(
      (booking) =>
        String(booking.userId) === String(currentUser.id)
    );

    // Newest booking first
    userBookings.sort(
      (a, b) =>
        Number(b.id || 0) - Number(a.id || 0)
    );

    setBookings(userBookings);
  };

  // =========================================
  // INITIAL LOAD
  // =========================================

  useEffect(() => {
    loadBookings();

    // Same-tab updates
    const handleBookingsUpdated = () => {
      loadBookings();
    };

    // Other-tab updates
    const handleStorageChange = (event) => {
      if (event.key === "bookings") {
        loadBookings();
      }
    };

    window.addEventListener(
      "bookingsUpdated",
      handleBookingsUpdated
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "bookingsUpdated",
        handleBookingsUpdated
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [navigate]);

  // =========================================
  // STATUS STYLE
  // =========================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Cancelled":
        return "bg-gray-100 text-gray-700";

      case "Pending":
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  // =========================================
  // GET SELECTED TIME SLOTS
  // =========================================
  //
  // New booking structure:
  //
  // timeSlots: [
  //   {
  //     id: 1,
  //     startTime: "09:00",
  //     endTime: "10:00",
  //     label: "09:00 AM - 10:00 AM"
  //   }
  // ]
  //
  // Old booking structure:
  //
  // startTime
  // endTime
  //
  // We support BOTH.
  // =========================================

  const getTimeSlots = (booking) => {
    if (
      Array.isArray(booking.timeSlots) &&
      booking.timeSlots.length > 0
    ) {
      return booking.timeSlots;
    }

    // Support older bookings
    if (
      booking.startTime ||
      booking.endTime ||
      booking.timeSlot
    ) {
      return [
        {
          id: "legacy",
          startTime: booking.startTime || "",
          endTime: booking.endTime || "",
          label:
            booking.timeSlot ||
            `${booking.startTime || ""} - ${
              booking.endTime || ""
            }`,
        },
      ];
    }

    return [];
  };

  // =========================================
  // FORMAT TIME
  // =========================================

  const formatTime = (time) => {
    if (!time) {
      return "";
    }

    // Already formatted
    if (
      time.includes("AM") ||
      time.includes("PM")
    ) {
      return time;
    }

    const [hours, minutes] =
      time.split(":");

    if (
      hours === undefined ||
      minutes === undefined
    ) {
      return time;
    }

    const hour = Number(hours);

    if (Number.isNaN(hour)) {
      return time;
    }

    const suffix = hour >= 12 ? "PM" : "AM";

    const formattedHour =
      hour % 12 || 12;

    return `${formattedHour}:${minutes} ${suffix}`;
  };

  // =========================================
  // FORMAT SLOT LABEL
  // =========================================

  const getSlotLabel = (slot) => {
    if (!slot) {
      return "Time not provided";
    }

    if (slot.label) {
      return slot.label;
    }

    const start = formatTime(
      slot.startTime
    );

    const end = formatTime(
      slot.endTime
    );

    if (start && end) {
      return `${start} - ${end}`;
    }

    return (
      start ||
      end ||
      "Time not provided"
    );
  };

  // =========================================
  // UI
  // =========================================

  return (
    <main className="py-10">
      <div className="mx-auto max-w-6xl px-6">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-green-800">
            My Bookings
          </h1>

          <p className="mt-3 text-gray-700">
            View and track your auditorium & ground
            booking requests.
          </p>
        </div>

        {/* =====================================
            NO BOOKINGS
        ===================================== */}

        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-gray-50 p-12 text-center">

            <h2 className="text-2xl font-bold text-gray-800">
              No Bookings Yet
            </h2>

            <p className="mt-3 text-gray-600">
              You haven't submitted any auditorium
              booking requests.
            </p>

            <Link
              to="/venues"
              className="mt-6 inline-block rounded-full bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900"
            >
              Browse Auditoriums
            </Link>

          </div>
        ) : (

          /* =====================================
             BOOKING LIST
          ===================================== */

          <div className="grid gap-6">

            {bookings.map((booking) => {

              const timeSlots =
                getTimeSlots(booking);

              return (
                <article
                  key={booking.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >

                  {/* =================================
                      TOP SECTION
                  ================================= */}

                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div>

                      <h2 className="text-2xl font-bold text-gray-900">
                        {booking.eventTitle ||
                          "Untitled Event"}
                      </h2>

                      <p className="mt-1 font-medium text-green-800">
                        {booking.auditoriumName ||
                          "Venue not provided"}
                      </p>

                      {/* Organizer */}

                      {booking.organizer && (
                        <p className="mt-1 text-sm text-gray-500">
                          Organizer:{" "}
                          <span className="font-medium text-gray-700">
                            {booking.organizer}
                          </span>
                        </p>
                      )}

                    </div>

                    {/* STATUS */}

                    <span
                      className={`w-fit rounded-full px-4 py-1.5 text-sm font-semibold ${getStatusStyle(
                        booking.status
                      )}`}
                    >
                      {booking.status ||
                        "Pending"}
                    </span>

                  </div>

                  {/* =================================
                      BASIC INFORMATION
                  ================================= */}

                  <div className="mt-6 grid gap-4 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-4">

                    {/* DATE */}

                    <div className="flex items-center gap-3">
                      <FaCalendarAlt className="shrink-0 text-green-800" />

                      <span>
                        {booking.date ||
                          "Date not provided"}
                      </span>
                    </div>

                    {/* TIME SLOT COUNT */}

                    <div className="flex items-center gap-3">
                      <FaClock className="shrink-0 text-green-800" />

                      <span>
                        {timeSlots.length > 1
                          ? `${timeSlots.length} time slots selected`
                          : "1 time slot selected"}
                      </span>
                    </div>

                    {/* ATTENDEES */}

                    <div className="flex items-center gap-3">
                      <FaUsers className="shrink-0 text-green-800" />

                      <span>
                        {booking.attendees ||
                          0}{" "}
                        attendees
                      </span>
                    </div>

                    {/* LOCATION */}

                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="shrink-0 text-green-800" />

                      <span>
                        {booking.auditoriumLocation ||
                          booking.auditoriumName ||
                          "Location not provided"}
                      </span>
                    </div>

                  </div>

                  {/* =================================
                      SELECTED TIME SLOTS
                  ================================= */}

                  {timeSlots.length > 0 && (
                    <div className="mt-6 border-t border-gray-100 pt-5">

                      <h3 className="text-sm font-semibold text-gray-900">
                        Selected Time Slots
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-2">

                        {timeSlots.map(
                          (slot, index) => (
                            <div
                              key={
                                slot.id ||
                                `${booking.id}-${index}`
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-medium text-green-800"
                            >
                              <FaClock
                                size={13}
                              />

                              <span>
                                {getSlotLabel(
                                  slot
                                )}
                              </span>
                            </div>
                          )
                        )}

                      </div>

                    </div>
                  )}

                  {/* =================================
                      PURPOSE
                  ================================= */}

                  <div className="mt-6 border-t border-gray-100 pt-5">

                    <h3 className="text-sm font-semibold text-gray-900">
                      Event Purpose
                    </h3>

                    <p className="mt-2 line-clamp-2 leading-6 text-gray-600">
                      {booking.purpose ||
                        "No purpose provided."}
                    </p>

                  </div>

                  {/* =================================
                      BOOKING DETAILS
                  ================================= */}

                  <div className="mt-6 grid gap-3 border-t border-gray-100 pt-5 text-sm sm:grid-cols-2">

                    {booking.bookingType && (
                      <div>
                        <span className="text-gray-500">
                          Booking Type
                        </span>

                        <p className="mt-1 font-medium text-gray-800">
                          {booking.bookingType}
                        </p>
                      </div>
                    )}

                    {booking.createdAt && (
                      <div>
                        <span className="text-gray-500">
                          Requested On
                        </span>

                        <p className="mt-1 font-medium text-gray-800">
                          {new Date(
                            booking.createdAt
                          ).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    )}

                  </div>

                  {/* =================================
                      ACTIONS
                  ================================= */}

                  <div className="mt-6 border-t border-gray-100 pt-5">

                    <Link
                      to={`/booking-details/${booking.id}`}
                      className="inline-block rounded-full bg-green-800 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
                    >
                      View Details
                    </Link>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </div>
    </main>
  );
};

export default MyBookings;

=======
=======
>>>>>>> 94515b4 (full backend)
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Users, Eye, RefreshCw } from "lucide-react";
import { fetchMyBookings, getErrorMessage } from "../api/client";

const dateText = (booking) => {
  const start = booking.startDate || booking.date;
  const end = booking.endDate || booking.bookingEndDate || start;
  return end && end !== start ? `${start} – ${end}` : start;
};

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    try { setBookings(await fetchMyBookings()); setError(""); }
    catch (err) { setError(getErrorMessage(err)); if (err.response?.status === 401) navigate("/login", { replace: true }); }
    finally { setLoading(false); }
  };
  useEffect(() => { if (!localStorage.getItem("token")) { navigate("/login", { replace: true }); return; } load(); }, [navigate]);
  const badge = (status) => status === "Approved" ? "bg-green-100 text-green-800" : status === "Rejected" ? "bg-red-100 text-red-800" : status === "Cancelled" ? "bg-gray-100 text-gray-700" : "bg-amber-100 text-amber-800";

  return <main className="min-h-screen bg-slate-50 py-12"><div className="mx-auto max-w-6xl px-5 sm:px-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-green-700">Your activity</p><h1 className="mt-2 text-3xl font-bold text-gray-900">My Bookings</h1><p className="mt-2 text-gray-600">All requests are loaded directly from the booking database.</p></div><button onClick={load} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700"><RefreshCw size={16}/> Refresh</button></div>
    {error && <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
    {loading ? <p className="py-20 text-center text-gray-500">Loading your bookings…</p> : bookings.length === 0 ? <div className="mt-8 rounded-2xl bg-white p-12 text-center shadow-sm"><h2 className="text-xl font-semibold text-gray-900">No booking requests yet</h2><p className="mt-2 text-gray-500">Choose a venue and submit your first booking request.</p><Link to="/venues" className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Explore venues</Link></div> : <div className="mt-8 space-y-4">{bookings.map((booking) => <article key={booking.id} className="rounded-2xl bg-white p-6 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold text-gray-900">{booking.eventTitle}</h2><p className="mt-1 text-sm text-gray-500">Request #{booking.id} · {booking.category}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(booking.status)}`}>{booking.status}</span></div><div className="mt-5 grid gap-3 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-4"><p className="flex items-center gap-2"><CalendarDays size={16} className="text-green-700"/>{dateText(booking)}</p><p className="flex items-center gap-2"><Clock3 size={16} className="text-green-700"/>{booking.timeSlot}</p><p className="flex items-center gap-2"><MapPin size={16} className="text-green-700"/>{booking.auditoriumName}</p><p className="flex items-center gap-2"><Users size={16} className="text-green-700"/>{Number(booking.attendees).toLocaleString()} attendees</p></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4"><p className="text-xs text-gray-500">One request covers the entire selected date period.</p><Link to={`/booking-details/${booking.id}`} className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-900"><Eye size={16}/> View details</Link></div></article>)}</div>}
  </div></main>;
};
export default MyBookings;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
