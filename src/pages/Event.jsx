import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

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

    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-white">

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

    </main>
  );
};

export default Event;