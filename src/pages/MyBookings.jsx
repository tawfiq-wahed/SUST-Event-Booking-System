import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Users, Eye, RefreshCw } from "lucide-react";
import { fetchMyBookings, getErrorMessage } from "../api/client";

const dateText = (booking) => {
  const start = booking.startDate || booking.date;
  const end = booking.endDate || booking.bookingEndDate || start;
  return end && end !== start ? `${start} – ${end}` : start;
};

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    try { setBookings(await fetchMyBookings()); setError(""); }
    catch (err) { setError(getErrorMessage(err)); if (err.response?.status === 401) navigate("/login", { replace: true }); }
    finally { setLoading(false); }
  };
  useEffect(() => { if (!localStorage.getItem("token")) { navigate("/login", { replace: true }); return; } load(); }, [navigate]);
  const badge = (status) => status === "Approved" ? "bg-green-100 text-green-800" : status === "Rejected" ? "bg-red-100 text-red-800" : status === "Cancelled" ? "bg-gray-100 text-gray-700" : "bg-amber-100 text-amber-800";

  return <main className="min-h-screen bg-slate-50 py-12"><div className="mx-auto max-w-6xl px-5 sm:px-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-green-700">Your activity</p><h1 className="mt-2 text-3xl font-bold text-gray-900">My Bookings</h1><p className="mt-2 text-gray-600">All requests are loaded directly from the booking database.</p></div><button onClick={load} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700"><RefreshCw size={16}/> Refresh</button></div>
    {error && <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
    {loading ? <p className="py-20 text-center text-gray-500">Loading your bookings…</p> : bookings.length === 0 ? <div className="mt-8 rounded-2xl bg-white p-12 text-center shadow-sm"><h2 className="text-xl font-semibold text-gray-900">No booking requests yet</h2><p className="mt-2 text-gray-500">Choose a venue and submit your first booking request.</p><Link to="/venues" className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Explore venues</Link></div> : <div className="mt-8 space-y-4">{bookings.map((booking) => <article key={booking.id} className="rounded-2xl bg-white p-6 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold text-gray-900">{booking.eventTitle}</h2><p className="mt-1 text-sm text-gray-500">Request #{booking.id} · {booking.category}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${badge(booking.status)}`}>{booking.status}</span></div><div className="mt-5 grid gap-3 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-4"><p className="flex items-center gap-2"><CalendarDays size={16} className="text-green-700"/>{dateText(booking)}</p><p className="flex items-center gap-2"><Clock3 size={16} className="text-green-700"/>{booking.timeSlot}</p><p className="flex items-center gap-2"><MapPin size={16} className="text-green-700"/>{booking.auditoriumName}</p><p className="flex items-center gap-2"><Users size={16} className="text-green-700"/>{Number(booking.attendees).toLocaleString()} attendees</p></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4"><p className="text-xs text-gray-500">One request covers the entire selected date period.</p><Link to={`/booking-details/${booking.id}`} className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-900"><Eye size={16}/> View details</Link></div></article>)}</div>}
  </div></main>;
};
export default MyBookings;
