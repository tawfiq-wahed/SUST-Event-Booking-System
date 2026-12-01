import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users, UserRound } from "lucide-react";
import { fetchEvent, getErrorMessage, toMediaUrl } from "../api/client";
import { bookingToEvent, formatEventDateRange } from "../utils/eventHelpers";

const FALLBACK = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80";

const EventDetails = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchEvent(eventId).then((booking) => active && setEvent(bookingToEvent(booking)))
      .catch((err) => active && setError(getErrorMessage(err)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [eventId]);

  if (loading) return <main className="mx-auto max-w-5xl px-6 py-24 text-center text-gray-500">Loading event…</main>;
  if (error || !event) return <main className="mx-auto max-w-5xl px-6 py-24 text-center"><h1 className="text-3xl font-bold">Event not found</h1><p className="mt-3 text-gray-600">{error || "This event may have been removed."}</p><Link to="/event" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to events</Link></main>;

  const statusClass = event.status === "Running" ? "bg-green-100 text-green-800" : event.status === "Past" ? "bg-gray-100 text-gray-700" : "bg-blue-100 text-blue-800";
  return <main className="min-h-screen bg-slate-50 py-10"><div className="mx-auto max-w-5xl px-5 sm:px-6">
    <Link to="/event" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-800"><ArrowLeft size={17}/> Back to events</Link>
    <article className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm">
      <img src={toMediaUrl(event.image) || FALLBACK} alt={event.title} className="max-h-[480px] w-full object-cover" onError={(e) => { e.currentTarget.src = FALLBACK; }} />
      <div className="p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">{event.category}</span><span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusClass}`}>{event.status}</span></div>
        <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">{event.title}</h1>
        <p className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">{event.description}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><CalendarDays className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Dates</p><p className="mt-1 font-semibold text-gray-900">{formatEventDateRange(event)}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><Clock3 className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Time</p><p className="mt-1 font-semibold text-gray-900">{event.time}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><MapPin className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Venue</p><p className="mt-1 font-semibold text-gray-900">{event.location}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><Users className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Expected attendees</p><p className="mt-1 font-semibold text-gray-900">{Number(event.attendees).toLocaleString()}</p></div></div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><UserRound className="mt-1 text-green-700"/><div><p className="text-xs font-semibold uppercase text-gray-500">Organizer</p><p className="mt-1 font-semibold text-gray-900">{event.organizer}</p></div></div>
        </div>
      </div>
    </article>
  </div></main>;
};
export default EventDetails;
