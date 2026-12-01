import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import Button from "./buttons";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { toMediaUrl } from "../../api/client";
import { formatEventDateRange } from "../../utils/eventHelpers";
>>>>>>> origin/master
=======
import { toMediaUrl } from "../../api/client";
import { formatEventDateRange } from "../../utils/eventHelpers";
>>>>>>> 94515b4 (full backend)

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventListCard = ({ event }) => {
  // =========================================================
  // EVENT ID
  // =========================================================

  const eventId = String(event.id);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* =====================================================
          EVENT IMAGE
      ===================================================== */}

      <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-100">

        {event.image ? (

          <img
<<<<<<< HEAD
<<<<<<< HEAD
            src={event.image || FALLBACK_EVENT_IMAGE}
=======
            src={toMediaUrl(event.image) || FALLBACK_EVENT_IMAGE}
>>>>>>> origin/master
=======
            src={toMediaUrl(event.image) || FALLBACK_EVENT_IMAGE}
>>>>>>> 94515b4 (full backend)
            alt={event.title}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_EVENT_IMAGE;
            }}
          />

        ) : (

          <div className="flex h-full w-full items-center justify-center bg-green-50">

            <div className="text-center">

              <div className="text-5xl">
                🎓
              </div>

              <p className="mt-2 text-sm font-medium text-green-800">
                University Event
              </p>

            </div>

          </div>

        )}

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Category */}

        <span className="absolute left-4 top-4 rounded-full bg-green-800 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
          {event.category ||
            "Campus Event"}
        </span>

        {/* Status */}

        <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-700 shadow-sm">
          {event.status ||
            "Upcoming"}
        </span>

      </div>

      {/* =====================================================
          CARD CONTENT
      ===================================================== */}

      <div className="flex flex-1 flex-col p-6">

        {/* TITLE */}

        <div className="min-h-[64px]">

          <h3 className="line-clamp-2 text-xl font-bold leading-7 text-gray-900">
            {event.title ||
              "University Event"}
          </h3>

        </div>

        {/* =================================================
            INFORMATION
        ================================================= */}

        <div className="mt-5 space-y-3.5 text-sm text-gray-600">

          {/* DATE */}

          <div className="flex items-start gap-3">

            <FaCalendarAlt className="mt-0.5 shrink-0 text-green-700" />

            <span className="line-clamp-1">
<<<<<<< HEAD
<<<<<<< HEAD
              {event.date ||
                "Date not available"}
=======
              {formatEventDateRange(event)}
>>>>>>> origin/master
=======
              {formatEventDateRange(event)}
>>>>>>> 94515b4 (full backend)
            </span>

          </div>

          {/* TIME */}

          <div className="flex items-start gap-3">

            <FaClock className="mt-0.5 shrink-0 text-green-700" />

            <span className="line-clamp-1">

              {event.time ||
                (event.startTime &&
                event.endTime
                  ? `${event.startTime} - ${event.endTime}`
                  : "Time not available")}

            </span>

          </div>

          {/* LOCATION */}

          <div className="flex items-start gap-3">

            <FaMapMarkerAlt className="mt-0.5 shrink-0 text-green-700" />

            <span className="line-clamp-1">
              {event.location ||
                "Location not available"}
            </span>

          </div>

          {/* ORGANIZER */}

          <div className="flex items-start gap-3">

            <FaUsers className="mt-0.5 shrink-0 text-green-700" />

            <span className="line-clamp-1">
              {event.organizer ||
                "Organizer not available"}
            </span>

          </div>

        </div>

        {/* =================================================
            DESCRIPTION
        ================================================= */}

        <p className="mt-5 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-600">

          {event.description ||
            "Learn more about this university event."}

        </p>

        {/* =================================================
            VIEW DETAILS
        ================================================= */}

        <div className="mt-auto pt-6">

          <Link
            to={`/event/${encodeURIComponent(
              eventId
            )}`}
            className="block"
          >

            <Button
              type="button"
              variant="secondary"
              className="ml-0 w-full"
            >
              View Details
            </Button>

          </Link>

        </div>

      </div>

    </article>
  );
};

export default EventListCard;