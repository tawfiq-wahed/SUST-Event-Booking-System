import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import Button from "./buttons";
import { Link } from "react-router-dom";


const EventCard = ({ event }) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Event Image */}
      <div className="h-56 w-full overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">

        {/* Event Category */}
        <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-green-800">
          {event.category}
        </span>

        {/* Event Title */}
        <h3 className="mt-4 min-h-[56px] text-xl font-bold leading-7 text-gray-900">
          {event.title}
        </h3>

        {/* Event Information */}
        <div className="mt-4 space-y-2 text-sm font-semibold text-gray-900">
          <p>{event.date}</p>
          <p>{event.location}</p>
          <p>{event.organizer}</p>

        </div>

        {/* Description */}
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-600">
          {event.description}
        </p>

        {/* Button */}
        <div className="mt-auto pt-6">
          <Link to={`/event/${event.id}`}>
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

