import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users, UserRound, Mail, XCircle } from "lucide-react";
import { cancelBooking, fetchBooking, getErrorMessage, toMediaUrl } from "../api/client";

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = async () => {
    try { setBooking(await fetchBooking(bookingId)); setError(""); }
    catch (err) { setError(getErrorMessage(err)); if (err.response?.status === 401) navigate("/login", { replace: true }); }
    finally { setLoading(false); }
  };
  useEffect(() => { if (!localStorage.getItem("token")) { navigate("/login", { replace: true }); return; } load(); }, [bookingId, navigate]);

  const handleCancel = async () => {
    if (!booking || booking.status !== "Pending" || !window.confirm("Cancel this booking request?")) return;
    setBusy(true);
    try { const result = await cancelBooking(booking.id); setBooking(result.booking); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  };

  if (loading) return <main className="py-24 text-center text-gray-500">Loading booking…</main>;
  if (!booking) return <main className="mx-auto max-w-4xl px-6 py-24 text-center"><h1 className="text-3xl font-bold">Booking not found</h1><p className="mt-3 text-gray-600">{error}</p><Link to="/my-bookings" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to My Bookings</Link></main>;
  const start = booking.startDate || booking.date;
  const end = booking.endDate || booking.bookingEndDate || start;
  const statusClass = booking.status === "Approved" ? "bg-green-100 text-green-800" : booking.status === "Rejected" ? "bg-red-100 text-red-800" : booking.status === "Cancelled" ? "bg-gray-100 text-gray-700" : "bg-amber-100 text-amber-800";

  return <main className="min-h-screen bg-slate-50 py-12"><div className="mx-auto max-w-4xl px-5 sm:px-6"><Link to="/my-bookings" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-800"><ArrowLeft size={17}/> My Bookings</Link><article className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
    {booking.posterUrl && <img src={toMediaUrl(booking.posterUrl)} alt={`${booking.eventTitle} poster`} className="max-h-[420px] w-full bg-gray-50 object-contain"/>}
    <div className="p-7 sm:p-9"><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-sm font-semibold text-green-700">Booking request #{booking.id}</span><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass}`}>{booking.status}</span></div><h1 className="mt-3 text-3xl font-bold text-gray-900">{booking.eventTitle}</h1><p className="mt-2 text-gray-600">{booking.purpose}</p>
      {error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><CalendarDays size={15}/> Booking period</p><p className="mt-2 font-semibold text-gray-900">{start}{end !== start ? ` – ${end}` : ""}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><Clock3 size={15}/> Schedule</p><p className="mt-2 font-semibold text-gray-900">{booking.timeSlot}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><MapPin size={15}/> Venue</p><p className="mt-2 font-semibold text-gray-900">{booking.auditoriumName}</p><p className="text-sm text-gray-600">{booking.auditoriumLocation}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><Users size={15}/> Attendees</p><p className="mt-2 font-semibold text-gray-900">{Number(booking.attendees).toLocaleString()}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><UserRound size={15}/> Organizer</p><p className="mt-2 font-semibold text-gray-900">{booking.organizer}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gray-500"><Mail size={15}/> Requester email</p><p className="mt-2 font-semibold text-gray-900">{booking.userEmail || "—"}</p></div></div>
      {booking.status === "Pending" && <button disabled={busy} onClick={handleCancel} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"><XCircle size={16}/>{busy ? "Cancelling…" : "Cancel booking request"}</button>}
    </div></article></div></main>;
};
export default BookingDetails;
