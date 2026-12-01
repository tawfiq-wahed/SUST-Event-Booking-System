import { useEffect, useMemo, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { fetchAllBookings, getErrorMessage } from "../../api/client";
>>>>>>> origin/master
=======
import { fetchAllBookings, getErrorMessage } from "../../api/client";
>>>>>>> 94515b4 (full backend)
import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Building2,
} from "lucide-react";

<<<<<<< HEAD
<<<<<<< HEAD
import auditoriumData from "../../data/auditoriumData";
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

const AdminSchedule = () => {
  const [bookings, setBookings] = useState([]);

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================
  // LOAD BOOKINGS
  // =========================================

  const loadBookings = () => {
    try {
      const storedBookings =
        JSON.parse(localStorage.getItem("bookings")) || [];

      setBookings(
        Array.isArray(storedBookings)
          ? storedBookings
          : []
      );
    } catch {
      setBookings([]);
    }
  };

  // =========================================
  // SYNC
  // =========================================

  useEffect(() => {
    loadBookings();

    const handleBookingsUpdated = () => {
      loadBookings();
    };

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
=======
=======
>>>>>>> 94515b4 (full backend)
  const [error, setError] = useState("");
  const loadBookings = async () => {
    try { setBookings(await fetchAllBookings()); setError(""); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  useEffect(() => {
    loadBookings();
    const timer = window.setInterval(loadBookings, 20000);
    return () => window.clearInterval(timer);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  }, []);

  // =========================================
  // APPROVED EVENTS
  // =========================================

<<<<<<< HEAD
<<<<<<< HEAD
  const approvedEvents = useMemo(() => {
    return bookings
      .filter(
        (booking) =>
          booking.status === "Approved"
      )
      .map((booking) => {
        const venue = auditoriumData.find(
          (item) =>
            Number(item.id) ===
            Number(booking.auditoriumId)
        );

        return {
          ...booking,
          venueName:
            booking.auditoriumName ||
            venue?.name ||
            "Unknown Venue",

          venueLocation:
            booking.auditoriumLocation ||
            venue?.location ||
            "Location unavailable",
        };
      })
      .sort((a, b) => {
        const dateA = new Date(
          `${a.date} ${a.startTime || ""}`
        );

        const dateB = new Date(
          `${b.date} ${b.startTime || ""}`
        );

        return dateA - dateB;
      });
  }, [bookings]);
=======
=======
>>>>>>> 94515b4 (full backend)
  const approvedEvents = useMemo(() => bookings
    .filter((booking) => booking.status === "Approved")
    .map((booking) => ({
      ...booking,
      venueName: booking.auditoriumName || "Unknown Venue",
      venueLocation: booking.auditoriumLocation || "Location unavailable",
    }))
    .sort((a, b) => String(a.startDate || a.date).localeCompare(String(b.startDate || b.date))), [bookings]);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

  // =========================================
  // GROUP BY DATE
  // =========================================

<<<<<<< HEAD
<<<<<<< HEAD
  const groupedEvents = useMemo(() => {
    return approvedEvents.reduce(
      (groups, event) => {
        const date =
          event.date || "Date not provided";

        if (!groups[date]) {
          groups[date] = [];
        }

        groups[date].push(event);

        return groups;
      },
      {}
    );
  }, [approvedEvents]);
=======
=======
>>>>>>> 94515b4 (full backend)
  const groupedEvents = useMemo(() => approvedEvents.reduce((groups, event) => {
    const from = event.startDate || event.date;
    const to = event.endDate || event.bookingEndDate || from;
    const cursor = new Date(`${from}T12:00:00`);
    const finish = new Date(`${to}T12:00:00`);
    while (cursor <= finish) {
      const day = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
      if (!groups[day]) groups[day] = [];
      groups[day].push({ ...event, scheduleDate: day });
      cursor.setDate(cursor.getDate() + 1);
    }
    return groups;
  }, {}), [approvedEvents]);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

  // =========================================
  // DATE FORMAT
  // =========================================

  const formatDate = (dateString) => {
    if (!dateString) {
      return "Date not provided";
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
      return dateString;
    }

    return date.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  // =========================================
  // TIME
  // =========================================

  const getTime = (booking) => {
    if (booking.timeSlot) {
      return booking.timeSlot;
    }

    if (
      booking.startTime &&
      booking.endTime
    ) {
      return `${booking.startTime} - ${booking.endTime}`;
    }

    return "Time not provided";
  };

  // =========================================
  // UI
  // =========================================

  return (
    <div className="space-y-8">
<<<<<<< HEAD
<<<<<<< HEAD
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> origin/master
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> 94515b4 (full backend)

      {/* =====================================
          HEADER
      ===================================== */}

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Event Schedule
        </h1>

        <p className="mt-2 text-gray-600">
          View all approved events and their
          scheduled venue and time.
        </p>
      </div>

      {/* =====================================
          SUMMARY
      ===================================== */}

      <div className="rounded-2xl bg-green-800 p-6 text-white shadow-sm">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm text-green-100">
              Approved Events
            </p>

            <p className="mt-1 text-4xl font-bold">
              {approvedEvents.length}
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <CalendarDays size={28} />
          </div>

        </div>

      </div>

      {/* =====================================
          EMPTY STATE
      ===================================== */}

      {approvedEvents.length === 0 ? (

        <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

          <CalendarDays
            size={45}
            className="mx-auto text-gray-300"
          />

          <h2 className="mt-4 text-xl font-semibold text-gray-800">
            No approved events
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Approved booking requests will
            appear here automatically.
          </p>

        </div>

      ) : (

        /* ===================================
           DATE GROUPS
        =================================== */

        <div className="space-y-8">

          {Object.entries(
            groupedEvents
          ).map(
            ([date, events]) => (

              <section
                key={date}
                className="rounded-2xl bg-white shadow-sm"
              >

                {/* DATE HEADER */}

                <div className="flex items-center gap-4 border-b border-gray-100 p-6">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50">
                    <CalendarDays
                      size={22}
                      className="text-green-800"
                    />
                  </div>

                  <div>

                    <h2 className="font-bold text-gray-900">
                      {formatDate(date)}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {events.length}{" "}
                      {events.length === 1
                        ? "event"
                        : "events"}{" "}
                      scheduled
                    </p>

                  </div>

                </div>

                {/* EVENTS */}

                <div className="divide-y divide-gray-100">

                  {events.map(
                    (event) => (

                      <div
                        key={event.id}
                        className="p-6 transition hover:bg-gray-50"
                      >

                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                          {/* EVENT */}

                          <div className="min-w-0">

                            <div className="flex flex-wrap items-center gap-3">

                              <h3 className="text-lg font-bold text-gray-900">
                                {event.eventTitle ||
                                  "Untitled Event"}
                              </h3>

                              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                Approved
                              </span>

                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                              {event.category ||
                                "Campus Event"}
                            </p>

                            {/* INFO */}

                            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">

                              <span className="flex items-center gap-2">
                                <Clock3
                                  size={16}
                                  className="text-green-700"
                                />

                                {getTime(event)}
                              </span>

                              <span className="flex items-center gap-2">
                                <Building2
                                  size={16}
                                  className="text-green-700"
                                />

                                {event.venueName}
                              </span>

                              <span className="flex items-center gap-2">
                                <MapPin
                                  size={16}
                                  className="text-green-700"
                                />

                                {event.venueLocation}
                              </span>

                              <span className="flex items-center gap-2">
                                <Users
                                  size={16}
                                  className="text-green-700"
                                />

                                {event.attendees ||
                                  0}{" "}
                                attendees
                              </span>

                            </div>

                          </div>

                          {/* ORGANIZER */}

                          <div className="rounded-xl bg-gray-50 px-5 py-4 lg:min-w-52">

                            <p className="text-xs uppercase tracking-wide text-gray-400">
                              Organizer
                            </p>

                            <p className="mt-1 font-semibold text-gray-800">
                              {event.organizer ||
                                event.userName ||
                                "University Organizer"}
                            </p>

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </section>

            )
          )}

        </div>

      )}

    </div>
  );
};

export default AdminSchedule;