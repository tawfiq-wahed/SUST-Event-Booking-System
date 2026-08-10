import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  MapPin,
  Eye,
  CalendarCheck,
} from "lucide-react";

import { getVenues } from "../utils/venueStorage";

const Venues = () => {
  const [venues, setVenues] = useState([]);

  // =========================================================
  // LOAD VENUES
  // =========================================================

  const loadVenues = () => {
    setVenues(getVenues());
  };

  // =========================================================
  // INITIAL LOAD + SYNC
  // =========================================================

  useEffect(() => {
    loadVenues();

    const handleVenueUpdate = () => {
      loadVenues();
    };

    const handleStorage = (event) => {
      if (event.key === "venues") {
        loadVenues();
      }
    };

    window.addEventListener(
      "venuesUpdated",
      handleVenueUpdate
    );

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "venuesUpdated",
        handleVenueUpdate
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-slate-50">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="border-b border-gray-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-12">

          <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
            University Facilities
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Venues
          </h1>

          <p className="mt-3 max-w-2xl text-gray-600">
            Explore available university venues
            for your events and programs.
          </p>

        </div>

      </section>

      {/* =====================================================
          VENUES
      ===================================================== */}

      <section className="py-12">

        <div className="mx-auto max-w-7xl px-6">

          {venues.length === 0 ? (

            <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">

                <MapPin
                  size={28}
                  className="text-green-700"
                />

              </div>

              <h2 className="mt-4 text-xl font-bold text-gray-900">
                No venues available
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                There are currently no venues available.
              </p>

            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {venues.map((venue) => {

                const isAvailable =
                  venue.availability !==
                  "Unavailable";

                return (

                  <div
                    key={venue.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    {/* =================================================
                        IMAGE
                    ================================================= */}

                    <div className="relative h-56 bg-gray-100">

                      {venue.image ? (

                        <img
                          src={venue.image}
                          alt={venue.name}
                          className="h-full w-full object-cover"
                        />

                      ) : (

                        <div className="flex h-full items-center justify-center bg-green-50">

                          <MapPin
                            size={45}
                            className="text-green-700"
                          />

                        </div>

                      )}

                      {/* Availability */}

                      <span
                        className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold shadow ${
                          isAvailable
                            ? "bg-white text-green-700"
                            : "bg-white text-red-700"
                        }`}
                      >
                        {venue.availability ||
                          "Available"}
                      </span>

                    </div>

                    {/* =================================================
                        CONTENT
                    ================================================= */}

                    <div className="p-6">

                      {/* Name */}

                      <h2 className="text-xl font-bold text-gray-900">
                        {venue.name}
                      </h2>

                      {/* Information */}

                      <div className="mt-4 space-y-3 text-sm text-gray-600">

                        {/* Location */}

                        <div className="flex items-center gap-2">

                          <MapPin
                            size={16}
                            className="shrink-0 text-green-700"
                          />

                          <span>
                            {venue.location ||
                              "Location not provided"}
                          </span>

                        </div>

                        {/* Capacity */}

                        <div className="flex items-center gap-2">

                          <Users
                            size={16}
                            className="shrink-0 text-green-700"
                          />

                          <span>
                            Capacity:{" "}
                            {venue.capacity || 0}
                          </span>

                        </div>

                      </div>

                      {/* =================================================
                          FACILITIES
                      ================================================= */}

                      {venue.facilities?.length > 0 && (

                        <div className="mt-5">

                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Facilities
                          </p>

                          <div className="mt-2 flex flex-wrap gap-2">

                            {venue.facilities.map(
                              (facility, index) => (

                                <span
                                  key={`${facility}-${index}`}
                                  className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-800"
                                >
                                  {facility}
                                </span>

                              )
                            )}

                          </div>

                        </div>

                      )}

                      {/* =================================================
                          ACTION BUTTONS
                      ================================================= */}

                      <div className="mt-6 grid grid-cols-2 gap-3">

                        {/* VIEW DETAILS */}

                        {/* <Link
                          to={`/venues/${venue.id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-green-800"
                        >

                          <Eye size={17} />

                          Details

                        </Link> */}

                        {/* BOOK VENUE */}

                        {isAvailable ? (

                          <Link
                            to={`/booking/${venue.id}`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
                          >

                            <CalendarCheck
                              size={17}
                            />

                            Book

                          </Link>

                        ) : (

                          <button
                            type="button"
                            disabled
                            className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-gray-200 px-4 py-3 text-sm font-semibold text-gray-500"
                          >

                            <CalendarCheck
                              size={17}
                            />

                            Unavailable

                          </button>

                        )}

                      </div>

                    </div>

                  </div>

                );

              })}

            </div>

          )}

        </div>

      </section>

    </main>
  );
};

export default Venues;