import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
<<<<<<< HEAD
<<<<<<< HEAD

import eventsData from "../data/eventsData";
import EventListCard from "../components/ui/EventListCard";

const categories = [
  "All",
  "Technology",
  "Workshop",
  "Career",
  "Campus Event",
];

const Event = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  // =========================================================
  // GET APPROVED BOOKINGS
  // =========================================================

  const getApprovedBookings = () => {
    try {
      const bookings = JSON.parse(
        localStorage.getItem("bookings")
      );

      if (!Array.isArray(bookings)) {
        return [];
      }

      return bookings.filter(
        (booking) =>
          booking.status === "Approved" &&
          booking.eventCreated !== false
      );
    } catch {
      return [];
    }
  };

  // =========================================================
  // CONVERT BOOKING TO EVENT
  // =========================================================

  const approvedEvents = useMemo(() => {
    const bookings = getApprovedBookings();

    return bookings.map((booking) => ({
      id: `booking-${booking.id}`,

      // Original booking ID
      bookingId: booking.id,

      // Event information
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

      // Date
      date:
        booking.date ||
        "Date not available",

      // Time
      time:
        booking.timeSlot ||
        (booking.startTime && booking.endTime
          ? `${booking.startTime} - ${booking.endTime}`
          : "Time not available"),

      startTime:
        booking.startTime || "",

      endTime:
        booking.endTime || "",

      // Location
      location:
        booking.auditoriumLocation ||
        booking.auditoriumName ||
        "Location not available",

      // Organizer
      organizer:
        booking.organizer ||
        booking.userName ||
        "University Organizer",

      // Attendees
      attendees:
        booking.attendees || 0,

      // Image
      image:
        booking.posterUrl ||
        booking.venuePoster ||
        booking.auditoriumImage ||
        null,

      // Extra information
      auditoriumId:
        booking.auditoriumId,

      auditoriumName:
        booking.auditoriumName,

      userName:
        booking.userName,

      userEmail:
        booking.userEmail,

      createdAt:
        booking.createdAt,
    }));
  }, []);

  // =========================================================
  // COMBINE DUMMY + APPROVED EVENTS
  // =========================================================

  const allEvents = useMemo(() => {
    return [
      ...eventsData,
      ...approvedEvents,
    ];
  }, [approvedEvents]);

  // =========================================================
  // FILTER EVENTS
  // =========================================================

  const filteredEvents = allEvents.filter(
    (event) => {
      const title =
        event.title?.toLowerCase() || "";

      const category =
        event.category || "Campus Event";

      const search =
        searchTerm.toLowerCase();

      const matchesSearch =
        title.includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        category === selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // =========================================================
  // CATEGORY CHANGE
  // =========================================================

  const handleCategoryChange = (
    category
  ) => {
    setSelectedCategory(category);

    const params =
      new URLSearchParams(
        searchParams
      );

    if (category === "All") {
      params.delete("category");
    } else {
      params.set(
        "category",
        category
      );
    }

    setSearchParams(params);
  };

  // =========================================================
  // SEARCH CHANGE
  // =========================================================

  const handleSearchChange = (
    value
  ) => {
    setSearchTerm(value);

    const params =
      new URLSearchParams(
        searchParams
      );

    if (value.trim() === "") {
      params.delete("search");
    } else {
      params.set(
        "search",
        value
      );
    }

    setSearchParams(params);
  };

  // =========================================================
  // CLEAR FILTERS
  // =========================================================

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");

=======
=======
>>>>>>> 94515b4 (full backend)
import EventListCard from "../components/ui/EventListCard";
import { fetchEvents, getErrorMessage } from "../api/client";
import { bookingToEvent } from "../utils/eventHelpers";

const categories = ["All", "Technology", "Workshop", "Career", "Campus Event", "Cultural", "Festival", "Sports"];
const statuses = ["All", "Upcoming", "Running", "Past"];

const Event = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get("status") || "All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchEvents().then((rows) => {
      if (active) setEvents(rows.map(bookingToEvent));
    }).catch((err) => {
      if (active) setError(getErrorMessage(err));
    }).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const matchesSearch = `${event.title} ${event.description} ${event.organizer}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || event.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  }), [events, searchTerm, selectedCategory, selectedStatus]);

  const updateParam = (key, value, defaultValue = "All") => {
    const params = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) params.delete(key);
    else params.set(key, value);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedStatus("All");
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-white">
<<<<<<< HEAD
<<<<<<< HEAD

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">
              Events
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              University Events
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-700">
              Discover upcoming events, workshops,
              competitions, and activities happening
              across the SUST campus.
            </p>

          </div>

        </div>
      </section>

      {/* =====================================================
          EVENTS
      ===================================================== */}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">

          {/* Header */}

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              All Events
            </h2>

            <p className="mt-2 text-gray-600">
              Browse and discover events happening
              on campus.
            </p>
          </div>

          {/* Search */}

          <div className="mb-6">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                handleSearchChange(
                  e.target.value
                )
              }
              placeholder="Search events..."
              className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Categories */}

          <div className="mb-10 flex flex-wrap items-center gap-3">

            {categories.map(
              (category) => {

                const isActive =
                  selectedCategory ===
                  category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(
                        category
                      )
                    }
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-green-700 text-white shadow-sm"
                        : "bg-slate-100 text-gray-700 hover:bg-slate-200"
                    }`}
                  >
                    {category}
                  </button>
                );
              }
            )}

            {/* Clear */}

            {(searchTerm ||
              selectedCategory !==
                "All") && (
              <button
                type="button"
                onClick={
                  handleClearFilters
                }
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Clear Filters
              </button>
            )}

          </div>

          {/* =================================================
              EVENT RESULTS
          ================================================= */}

          {filteredEvents.length >
          0 ? (

            <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">

              {filteredEvents.map(
                (event) => (
                  <EventListCard
                    key={String(
                      event.id
                    )}
                    event={event}
                  />
                )
              )}

            </div>

          ) : (

            <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center">

              <h3 className="text-xl font-semibold text-gray-900">
                No events found
              </h3>

              <p className="mt-2 text-gray-600">
                Try a different search term
                or category.
              </p>

              <button
                type="button"
                onClick={
                  handleClearFilters
                }
                className="mt-6 rounded-full bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>
      </section>

=======
=======
>>>>>>> 94515b4 (full backend)
      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-7xl px-6"><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Events</p><h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">University Events</h1><p className="mt-5 text-lg leading-8 text-gray-700">Discover approved events happening across the SUST campus, including upcoming, running, and past events.</p></div></div></section>
      <section className="py-16"><div className="mx-auto max-w-7xl px-6">
        <div className="mb-8"><h2 className="text-2xl font-bold text-gray-900">Events</h2><p className="mt-2 text-gray-600">Only approved booking requests appear here as published events.</p></div>
        <input type="search" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); updateParam("search", e.target.value, ""); }} placeholder="Search events…" className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-green-600" />
        <p className="mb-2 text-sm font-semibold text-gray-600">Category</p>
        <div className="mb-6 flex flex-wrap gap-2">{categories.map((item) => <button key={item} type="button" onClick={() => { setSelectedCategory(item); updateParam("category", item); }} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedCategory === item ? "bg-green-800 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{item}</button>)}</div>
        <p className="mb-2 text-sm font-semibold text-gray-600">Event status</p>
        <div className="mb-8 flex flex-wrap gap-2">{statuses.map((item) => <button key={item} type="button" onClick={() => { setSelectedStatus(item); updateParam("status", item); }} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedStatus === item ? "bg-green-800 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{item}</button>)}{(searchTerm || selectedCategory !== "All" || selectedStatus !== "All") && <button type="button" onClick={clearFilters} className="rounded-full border border-gray-300 px-4 py-2 text-sm">Clear filters</button>}</div>
        {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
        {loading ? <p className="py-16 text-center text-gray-500">Loading events…</p> : filteredEvents.length ? <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{filteredEvents.map((event) => <EventListCard key={event.id} event={event} />)}</div> : <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center"><h3 className="text-xl font-semibold text-gray-900">No events found</h3><p className="mt-2 text-gray-500">Try a different search, category, or status.</p></div>}
      </div></section>
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    </main>
  );
};

<<<<<<< HEAD
<<<<<<< HEAD
export default Event;
=======
export default Event;
>>>>>>> origin/master
=======
export default Event;
>>>>>>> 94515b4 (full backend)
