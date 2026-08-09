
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import eventsData from "../data/eventsData";
import EventListCard from "../components/ui/EventListCard";

const categories = [
  "All",
  "Technology",
  "Workshop",
  "Career",
];

const Event = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  const filteredEvents = eventsData.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }

    setSearchParams(searchParams);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");

    searchParams.delete("category");
    searchParams.delete("search");

    setSearchParams(searchParams);
  };

  return (
    <main>
      {/* ==================== PAGE HEADER ==================== */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-green-900">
              Events
            </span>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              University Events
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-700">
              Discover upcoming events, workshops, competitions, and
              activities happening across the SUST campus.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== EVENTS SECTION ==================== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">

          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              All Events
            </h2>

            <p className="mt-2 text-gray-600">
              Browse and discover events happening on campus.
            </p>
          </div>

          {/* ==================== SEARCH ==================== */}
          <div className="mb-6">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search events..."
              className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* ==================== CATEGORIES ==================== */}
          <div className="mb-10 flex flex-wrap items-center gap-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-green-700 text-white"
                      : "bg-slate-100 text-gray-700 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {/* Clear Filters */}
            {(searchTerm || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* ==================== RESULTS ==================== */}
          {filteredEvents.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventListCard
                  key={event.id}
                  event={event}
                />
              ))}
            </div>
          ) : (
            /* ==================== EMPTY STATE ==================== */
            <div className="rounded-2xl bg-slate-50 py-16 text-center">
              <h3 className="text-xl font-semibold text-gray-900">
                No events found
              </h3>

              <p className="mt-2 text-gray-600">
                Try a different search term or category.
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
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

