import Button from "./buttons";
import { Link } from "react-router-dom";

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventCard = ({ event }) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg">

      {/* Event Image */}

      <div className="h-56 w-full overflow-hidden">

        <img
          src={event.image || FALLBACK_EVENT_IMAGE}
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

        <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-green-800">
          {event.category ||
            "Campus Event"}
        </span>

        {/* Title */}

        <h3 className="mt-4 min-h-[56px] text-xl font-bold leading-7 text-gray-900">
          {event.title}
        </h3>

        {/* Information */}

        <div className="mt-4 space-y-2 text-sm font-semibold text-gray-900">

          <p>
            {event.date}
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