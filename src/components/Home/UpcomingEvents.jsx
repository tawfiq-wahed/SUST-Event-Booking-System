import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
<<<<<<< HEAD
<<<<<<< HEAD

import EventCard from "../ui/EventCard";
import eventsData from "../../data/eventsData";

const UpcomingEvents = () => {
  const [events, setEvents] =
    useState([]);

  // =====================================================
  // TODAY
  // =====================================================

  const getToday = () => {
    const today = new Date();

    const year =
      today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // =====================================================
  // LOAD EVENTS
  // =====================================================

  const loadEvents = () => {
    const today = getToday();

    // ---------------------------------------------------
    // DUMMY EVENTS
    // ---------------------------------------------------

    const dummyEvents =
      eventsData.map((event) => ({
        ...event,
        status:
          event.status ||
          "Upcoming",
      }));

    // ---------------------------------------------------
    // APPROVED BOOKINGS
    // ---------------------------------------------------

    const bookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    const approvedEvents =
      bookings
        .filter(
          (booking) =>
            booking.status ===
              "Approved" &&
            booking.date >= today
        )
        .map((booking) => ({
          id: `booking-${booking.id}`,

          title:
            booking.eventTitle,

          category:
            booking.category ||
            "Campus Event",

          date:
            booking.date,

          time:
            booking.timeSlot ||
            `${booking.startTime} - ${booking.endTime}`,

          startTime:
            booking.startTime,

          endTime:
            booking.endTime,

          location:
            booking.auditoriumLocation ||
            booking.auditoriumName ||
            "Location not provided",

          organizer:
            booking.organizer ||
            "SUST Event Organizer",

          description:
            booking.purpose ||
            "No event description available.",

          // Custom poster OR venue image
          image:
            booking.poster ||
            booking.auditoriumImage,

          status:
            "Upcoming",

          attendees:
            booking.attendees,

          auditoriumId:
            booking.auditoriumId,

          auditoriumName:
            booking.auditoriumName,

          bookingId:
            booking.id,
        }));

    // ---------------------------------------------------
    // REMOVE PAST DUMMY EVENTS
    // ---------------------------------------------------

    const upcomingDummyEvents =
      dummyEvents.filter(
        (event) =>
          !event.date ||
          event.date >= today
      );

    // ---------------------------------------------------
    // COMBINE
    // ---------------------------------------------------

    const allEvents = [
      ...upcomingDummyEvents,
      ...approvedEvents,
    ];

    // ---------------------------------------------------
    // SORT BY DATE
    // ---------------------------------------------------

    allEvents.sort((a, b) =>
      String(a.date).localeCompare(
        String(b.date)
      )
    );

    setEvents(allEvents);
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    loadEvents();

    // Update when admin approves booking
    const handleBookingsUpdated =
      () => {
        loadEvents();
      };

    window.addEventListener(
      "bookingsUpdated",
      handleBookingsUpdated
    );

    return () => {
      window.removeEventListener(
        "bookingsUpdated",
        handleBookingsUpdated
      );
    };
  }, []);

  // =====================================================
  // UI
  // =====================================================

  return (
    <section className="py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}

        <div className="flex items-end justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wider text-green-800">
              Events
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              Upcoming Events
            </h2>

            <p className="mt-4 max-w-2xl text-gray-700">
              Discover upcoming events, workshops,
              competitions, and activities happening
              across the SUST campus.
            </p>

          </div>

          <Link
            to="/event"
            className="hidden font-semibold text-blue-600 transition hover:text-blue-800 sm:block"
          >
            View All Events →
          </Link>

        </div>

        {/* EVENTS */}

        {events.length > 0 ? (

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {events.map(
              (event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              )
            )}

          </div>

        ) : (

          <div className="mt-10 rounded-2xl bg-gray-50 px-6 py-12 text-center">

            <h3 className="text-xl font-semibold text-gray-900">
              No upcoming events
            </h3>

            <p className="mt-2 text-gray-500">
              There are currently no upcoming events.
            </p>

          </div>

        )}

        {/* MOBILE */}

        <div className="mt-10 text-center sm:hidden">

          <Link
            to="/event"
            className="font-semibold text-blue-600"
          >
            View All Events →
          </Link>

        </div>

      </div>

    </section>
  );
};

export default UpcomingEvents;
=======
=======
>>>>>>> 94515b4 (full backend)
import EventCard from "../ui/EventCard";
import { fetchEvents, getErrorMessage } from "../../api/client";
import { bookingToEvent } from "../../utils/eventHelpers";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchEvents().then((rows) => {
      if (!active) return;
      const upcoming = rows.map(bookingToEvent).filter((event) => event.status === "Upcoming" || event.status === "Running");
      setEvents(upcoming.slice(0, 3));
    }).catch((err) => active && setError(getErrorMessage(err)));
    return () => { active = false; };
  }, []);

  return <section className="py-16"><div className="mx-auto max-w-7xl px-6">
    <div className="flex items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-green-800">Events</p><h2 className="mt-3 text-4xl font-bold text-gray-900">Upcoming Events</h2><p className="mt-4 max-w-2xl text-gray-700">Discover approved events happening across the SUST campus.</p></div><Link to="/event" className="hidden font-semibold text-green-700 hover:text-green-900 sm:block">View All Events →</Link></div>
    {error && <p className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
    {events.length ? <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{events.map((event) => <EventCard key={event.id} event={event}/>)}</div> : <div className="mt-10 rounded-2xl bg-gray-50 px-6 py-12 text-center"><h3 className="text-xl font-semibold text-gray-900">No upcoming events</h3><p className="mt-2 text-gray-500">Approved upcoming events will appear here.</p></div>}
    <div className="mt-8 text-center sm:hidden"><Link to="/event" className="font-semibold text-green-700">View All Events →</Link></div>
  </div></section>;
};
export default UpcomingEvents;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
