<<<<<<< HEAD
<<<<<<< HEAD
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

import eventsData from "../data/eventsData";

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventDetails = () => {
  const { eventId } = useParams();

  // =========================================================
  // GET APPROVED EVENTS FROM LOCAL STORAGE
  // =========================================================

  const approvedEvents = useMemo(() => {
    try {
      const storedBookings =
        JSON.parse(localStorage.getItem("bookings")) || [];

      if (!Array.isArray(storedBookings)) {
        return [];
      }

      return storedBookings
        .filter(
          (booking) =>
            booking.status === "Approved" &&
            booking.eventCreated !== false
        )
        .map((booking) => ({
          id: `booking-${booking.id}`,

          bookingId: booking.id,

          title:
            booking.eventTitle ||
            "University Event",

          description:
            booking.purpose ||
            "No description available.",

          category:
            booking.category ||
            "Campus Event",

          status: "Upcoming",

          date:
            booking.date ||
            "Date not available",

          time:
            booking.timeSlot ||
            (booking.startTime &&
            booking.endTime
              ? `${booking.startTime} - ${booking.endTime}`
              : "Time not available"),

          startTime:
            booking.startTime || "",

          endTime:
            booking.endTime || "",

          location:
            booking.auditoriumLocation ||
            booking.auditoriumName ||
            "Location not available",

          organizer:
            booking.organizer ||
            booking.userName ||
            "University Organizer",

          attendees:
            booking.attendees || 0,

          image:
            booking.posterUrl ||
            booking.venuePoster ||
            booking.auditoriumImage ||
            null,

          auditoriumId:
            booking.auditoriumId,

          auditoriumName:
            booking.auditoriumName,

          userName:
            booking.userName,

          userEmail:
            booking.userEmail,

          userDepartment:
            booking.userDepartment,

          userBatch:
            booking.userBatch,

          createdAt:
            booking.createdAt,
        }));
    } catch {
      return [];
    }
  }, []);

  // =========================================================
  // FIND EVENT
  // =========================================================

  const event = useMemo(() => {
    // -------------------------------------------------------
    // FIRST: DUMMY EVENT
    // -------------------------------------------------------

    const dummyEvent =
      eventsData.find(
        (item) =>
          String(item.id) ===
          String(eventId)
      );

    if (dummyEvent) {
      return dummyEvent;
    }

    // -------------------------------------------------------
    // SECOND: APPROVED EVENT
    // -------------------------------------------------------

    const approvedEvent =
      approvedEvents.find(
        (item) =>
          String(item.id) ===
          String(eventId)
      );

    return approvedEvent || null;
  }, [
    eventId,
    approvedEvents,
  ]);

  // =========================================================
  // EVENT NOT FOUND
  // =========================================================

  if (!event) {
    return (
      <main className="min-h-screen bg-slate-50">

        {/* BACK */}

        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-5">

            <Link
              to="/event"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
            >
              <FaArrowLeft />
              Back to Events
            </Link>

          </div>
        </section>

        {/* NOT FOUND */}

        <section className="flex min-h-[70vh] items-center justify-center px-6 py-16">

          <div className="w-full max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
              🎓
            </div>

            <h1 className="mt-6 text-3xl font-bold text-gray-900">
              Event Not Found
            </h1>

            <p className="mx-auto mt-3 max-w-lg leading-7 text-gray-600">
              The event you are looking for does not exist
              or may have been removed.
            </p>

            <Link
              to="/event"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              <FaArrowLeft />
              Back to Events
            </Link>

          </div>

        </section>

      </main>
    );
  }

  // =========================================================
  // EVENT DETAILS
  // =========================================================

  return (
    <main className="min-h-screen bg-slate-50">

      {/* =====================================================
          BACK BUTTON
      ===================================================== */}

      <section className="border-b border-gray-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-5">

          <Link
            to="/event"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
          >
            <FaArrowLeft />
            Back to Events
          </Link>

        </div>

      </section>

      {/* =====================================================
          MAIN EVENT
      ===================================================== */}

      <section className="py-10 md:py-14">

        <div className="mx-auto max-w-7xl px-6">

          <div className="overflow-hidden rounded-3xl bg-white shadow-lg">

            {/* =================================================
                SMALL POSTER
            ================================================= */}

            <div className="flex justify-center bg-slate-50 px-5 py-8 md:px-8 md:py-10">

              <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-md">

                {event.image ? (

                  <img
                    src={event.image || FALLBACK_EVENT_IMAGE}
                    alt={event.title}
                    className="h-[220px] w-full object-cover sm:h-[280px] md:h-[340px]"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_EVENT_IMAGE;
                    }}
                  />

                ) : (

                  <div className="flex h-[220px] items-center justify-center bg-green-50 sm:h-[280px] md:h-[340px]">

                    <div className="text-center">

                      <div className="text-6xl">
                        🎓
                      </div>

                      <p className="mt-3 font-semibold text-green-800">
                        University Event
                      </p>

                    </div>

                  </div>

                )}

                {/* CATEGORY */}

                <span className="absolute left-4 top-4 rounded-full bg-green-800 px-3 py-1.5 text-xs font-semibold text-white shadow">
                  {event.category ||
                    "Campus Event"}
                </span>

                {/* STATUS */}

                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-700 shadow">
                  {event.status ||
                    "Upcoming"}
                </span>

              </div>

            </div>

            {/* =================================================
                EVENT INFORMATION
            ================================================= */}

            <div className="px-6 py-10 md:px-10 md:py-12">

              {/* 60-65% WIDTH */}

              <div className="mx-auto w-full max-w-4xl">

                {/* =================================================
                    TITLE
                ================================================= */}

                <div className="text-center">

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">
                    University Event
                  </p>

                  <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
                    {event.title}
                  </h1>

                </div>

                {/* =================================================
                    EVENT DETAILS GRID
                ================================================= */}

                <div className="mt-10 grid gap-4 sm:grid-cols-2">

                  {/* DATE */}

                  <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5">

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">

                        <FaCalendarAlt className="text-green-700" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Date
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                          {event.date ||
                            "Date not available"}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* TIME */}

                  <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5">

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">

                        <FaClock className="text-green-700" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Time
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">

                          {event.time ||
                            (event.startTime &&
                            event.endTime
                              ? `${event.startTime} - ${event.endTime}`
                              : "Time not available")}

                        </p>

                      </div>

                    </div>

                  </div>

                  {/* LOCATION */}

                  <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5">

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">

                        <FaMapMarkerAlt className="text-green-700" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Location
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                          {event.location ||
                            "Location not available"}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* ORGANIZER */}

                  <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5">

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">

                        <FaUsers className="text-green-700" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Organizer
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                          {event.organizer ||
                            "Organizer not available"}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                {/* =================================================
                    ATTENDEES
                ================================================= */}

                {event.attendees > 0 && (

                  <div className="mt-4 rounded-2xl border border-gray-100 bg-slate-50 p-5">

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">

                        <FaUsers className="text-green-700" />

                      </div>

                      <div>

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Expected Attendees
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                          {event.attendees} people
                        </p>

                      </div>

                    </div>

                  </div>

                )}

                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div className="mt-12 border-t border-gray-200 pt-10">

                  <h2 className="text-2xl font-bold text-gray-900">
                    About This Event
                  </h2>

                  <p className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">
                    {event.description ||
                      "No description is available for this event."}
                  </p>

                </div>

                {/* =================================================
                    APPROVED EVENT NOTICE
                ================================================= */}

                {event.bookingId && (

                  <div className="mt-10 rounded-2xl border border-green-100 bg-green-50 p-6">

                    <p className="text-base font-bold text-green-800">
                      Official Campus Event
                    </p>

                    <p className="mt-2 leading-7 text-gray-600">
                      This event was approved by the university
                      administrator through the venue booking system.
                    </p>

                  </div>

                )}

                {/* =================================================
                    BACK BUTTON
                ================================================= */}

                <div className="mt-10 flex justify-center">

                  <Link
                    to="/event"
                    className="inline-flex items-center gap-2 rounded-full border border-green-700 px-7 py-3 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white"
                  >
                    <FaArrowLeft />
                    Back to Events
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default EventDetails;
=======
=======
>>>>>>> 94515b4 (full backend)
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users, UserRound } from "lucide-react";
import { fetchEvent, getErrorMessage, toMediaUrl } from "../api/client";
import { bookingToEvent, formatEventDateRange } from "../utils/eventHelpers";

const FALLBACK = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventDetails = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchEvent(eventId).then((booking) => active && setEvent(bookingToEvent(booking)))
      .catch((err) => active && setError(getErrorMessage(err)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [eventId]);

  if (loading) return <main className="mx-auto max-w-5xl px-6 py-24 text-center text-gray-500">Loading event…</main>;
  if (error || !event) return <main className="mx-auto max-w-5xl px-6 py-24 text-center"><h1 className="text-3xl font-bold">Event not found</h1><p className="mt-3 text-gray-600">{error || "This event may have been removed."}</p><Link to="/event" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to events</Link></main>;

  const statusClass = event.status === "Running" ? "bg-green-100 text-green-800" : event.status === "Past" ? "bg-gray-100 text-gray-700" : "bg-blue-100 text-blue-800";
  return <main className="min-h-screen bg-slate-50 py-10"><div className="mx-auto max-w-5xl px-5 sm:px-6">
    <Link to="/event" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-800"><ArrowLeft size={17}/> Back to events</Link>
    <article className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm">
      <img src={toMediaUrl(event.image) || FALLBACK} alt={event.title} className="max-h-[480px] w-full object-cover" onError={(e) => { e.currentTarget.src = FALLBACK; }} />
      <div className="p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">{event.category}</span><span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusClass}`}>{event.status}</span></div>
        <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">{event.title}</h1>
        <p className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">{event.description}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><CalendarDays className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Dates</p><p className="mt-1 font-semibold text-gray-900">{formatEventDateRange(event)}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><Clock3 className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Time</p><p className="mt-1 font-semibold text-gray-900">{event.time}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><MapPin className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Venue</p><p className="mt-1 font-semibold text-gray-900">{event.location}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><Users className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Expected attendees</p><p className="mt-1 font-semibold text-gray-900">{Number(event.attendees).toLocaleString()}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><UserRound className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Organizer</p><p className="mt-1 font-semibold text-gray-900">{event.organizer}</p></div></div>
        </div>
      </div>
    </article>
  </div></main>;
};
export default EventDetails;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
