
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

import { useParams } from "react-router-dom";
import eventsData from "../data/eventsData";

const EventDetails = () => {
  const { eventId } = useParams();

  const event = eventsData.find(
    (event) => event.id === Number(eventId)
  );

  // Event not found
  if (!event) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Event Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            The event you're looking for doesn't exist.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 py-8">
      <div className="mx-auto  max-w-3xl px-6">

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

          {/* ==================== EVENT IMAGE ==================== */}
          <div className="h-56 md:h-60">
            <img
              src={event.image}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* ==================== CONTENT ==================== */}
          <div className="p-4 md:p-8">

            {/* Category + Status */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-100 px-2 py-1.5 text-sm font-medium text-green-800">
                {event.category}
              </span>

              <span className="rounded-full bg-green-100 px-2 py-1.5 text-sm font-medium text-green-700">
                {event.status}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-2 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
              {event.title}
            </h1>

            {/* ==================== EVENT INFORMATION ==================== */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">

              {/* Date */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <FaCalendarAlt className="text-xl text-green-800" />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Date
                  </p>

                  <p className="font-medium text-gray-900">
                    {event.date}
                  </p>
                </div>
              </div>

              {/* Time */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <FaClock className="text-xl text-green-800" />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Time
                  </p>

                  <p className="font-medium text-gray-900">
                    {event.time}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <FaMapMarkerAlt className="text-xl text-green-800" />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Location
                  </p>

                  <p className="font-medium text-gray-900">
                    {event.location}
                  </p>
                </div>
              </div>

              {/* Organizer */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <FaUsers className="text-xl text-green-800" />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Organizer
                  </p>

                  <p className="font-medium text-gray-900">
                    {event.organizer}
                  </p>
                </div>
              </div>

            </div>

            {/* ==================== DESCRIPTION ==================== */}
            <div className="mt-4 border-t border-gray-200 pt-4">
              <h2 className="text-2xl font-bold text-gray-900">
                About This Event
              </h2>

              <p className="mt-2 max-w-3xl leading-8 text-gray-600">
                {event.description}
              </p>
            </div>

            {/* ==================== CTA ==================== */}
            {/* <div className="mt-4">
              <button
                type="button"
                className="rounded-full bg-green-800 px-7 py-3 font-semibold text-white transition hover:bg-gray-700"
              >
                Register Now
              </button>
            </div> */}

          </div>
        </div>
      </div>
    </main>
  );
};

export default EventDetails;
