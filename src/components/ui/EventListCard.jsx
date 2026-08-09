
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

import Button from "./buttons";
import { Link } from "react-router-dom";

const EventListCard = ({ event }) => {
  const {
    title,
    category,
    date,
    time,
    location,
    organizer,
    description,
    image,
    status,
  } = event;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Event Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full bg-green-800 px-3 py-1 text-sm font-medium text-white">
          {category}
        </span>

        {/* Status */}
        <span className="absolute right-4 top-4 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          {status}
        </span>
      </div>

      {/* Event Content */}
      <div className="flex flex-1 flex-col p-6">

        {/* Title */}
        <h3 className="min-h-[56px] text-xl font-bold leading-7 text-gray-900">
          {title}
        </h3>

        {/* Event Information */}
        <div className="mt-4 space-y-3 text-sm text-gray-600">

          <div className="flex items-center gap-3">
            <FaCalendarAlt className="text-green-800" />
            <span>{date}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaClock className="text-green-800" />
            <span>{time}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-green-800" />
            <span>{location}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaUsers className="text-green-800" />
            <span>{organizer}</span>
          </div>

        </div>

        {/* Description */}
        <p className="mt-5 line-clamp-2 leading-6 text-gray-600">
          {description}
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

export default EventListCard;

