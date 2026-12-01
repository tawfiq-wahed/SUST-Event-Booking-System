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
import { Link } from "react-router-dom";

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventCard = ({ event }) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg">

      {/* Event Image */}

      <div className="h-56 w-full overflow-hidden">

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
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_EVENT_IMAGE;
          }}
        />

      </div>

      {/* Card Content */}

      <div className="flex flex-1 flex-col p-6">

        {/* Category */}

<<<<<<< HEAD
<<<<<<< HEAD
        <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-green-800">
          {event.category ||
            "Campus Event"}
        </span>
=======
=======
>>>>>>> 94515b4 (full backend)
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-green-800">
            {event.category || "Campus Event"}
          </span>
          <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${event.status === "Running" ? "bg-green-100 text-green-800" : event.status === "Past" ? "bg-gray-100 text-gray-700" : "bg-sky-100 text-sky-800"}`}>
            {event.status || "Upcoming"}
          </span>
        </div>
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

        {/* Title */}

        <h3 className="mt-4 min-h-[56px] text-xl font-bold leading-7 text-gray-900">
          {event.title}
        </h3>

        {/* Information */}

        <div className="mt-4 space-y-2 text-sm font-semibold text-gray-900">

          <p>
<<<<<<< HEAD
<<<<<<< HEAD
            {event.date}
=======
            {formatEventDateRange(event)}
>>>>>>> origin/master
=======
            {formatEventDateRange(event)}
>>>>>>> 94515b4 (full backend)
          </p>

          <p>
            {event.location}
          </p>

          <p>
            {event.organizer}
          </p>

        </div>

        {/* Description */}

        <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-600">
          {event.description}
        </p>

        {/* Button */}

        <div className="mt-auto pt-6">

          <Link
            to={`/event/${event.id}`}
          >
            <Button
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

export default EventCard;