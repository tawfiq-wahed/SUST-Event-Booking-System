import { Link } from "react-router-dom";

import EventCard from "../ui/EventCard";
import eventsData from "../../data/eventsData";

const UpcomingEvents = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-green-900">
              Events
            </span>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              Upcoming Events
            </h2>

            <p className="mt-4 max-w-2xl text-gray-700">
              Discover upcoming events, workshops, competitions, and
              activities happening across the SUST campus.
            </p>
          </div>

          <Link
            to="/event"
            className="hidden font-semibold text-blue-600 transition hover:text-blue-800 sm:block"
          >
            View All Events →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {eventsData.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/event"
            className="font-semibold text-blue-600"
          >
            View All Events →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;