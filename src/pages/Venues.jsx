import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, MapPin, Eye, CalendarCheck } from "lucide-react";
import { fetchVenues, getErrorMessage, toMediaUrl } from "../api/client";

const Venues = () => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetchVenues().then((data) => active && setVenues(data)).catch((err) => active && setError(getErrorMessage(err))).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return <main className="min-h-screen bg-slate-50">
    <section className="border-b border-gray-200 bg-white"><div className="mx-auto max-w-7xl px-6 py-12"><p className="text-sm font-semibold uppercase tracking-wide text-green-700">University Facilities</p><h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Venues</h1><p className="mt-3 max-w-2xl text-gray-600">Explore available university venues for your events and programs.</p></div></section>
    <section className="py-12"><div className="mx-auto max-w-7xl px-6">
      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {loading ? <p className="py-16 text-center text-gray-500">Loading venues…</p> : venues.length === 0 ? <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm"><MapPin size={32} className="mx-auto text-green-700"/><h2 className="mt-4 text-xl font-bold text-gray-900">No venues available</h2></div> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{venues.map((venue) => {
        const isAvailable = venue.availability !== "Unavailable";
        return <article key={venue.id} className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-56 bg-gray-100"><img src={toMediaUrl(venue.image)} alt={venue.name} className="h-full w-full object-cover"/><span className={`absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow ${isAvailable ? "text-green-700" : "text-red-700"}`}>{venue.availability || "Available"}</span></div>
          <div className="p-6"><h2 className="text-xl font-bold text-gray-900">{venue.name}</h2><div className="mt-4 space-y-3 text-sm text-gray-600"><p className="flex items-center gap-3"><Users className="text-green-800" size={17}/>{Number(venue.capacity).toLocaleString()} seats</p><p className="flex items-center gap-3"><MapPin className="text-green-800" size={17}/>{venue.location}</p></div>
            <div className="mt-5 flex flex-wrap gap-2">{venue.facilities?.map((facility) => <span key={facility} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-gray-600">{facility}</span>)}</div>
            <div className="mt-6 grid grid-cols-2 gap-3"><Link to={`/venues/${venue.id}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"><Eye size={16}/> Details</Link><Link to={isAvailable ? `/booking/${venue.id}` : "#"} aria-disabled={!isAvailable} className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-white ${isAvailable ? "bg-green-800 hover:bg-green-900" : "pointer-events-none bg-gray-400"}`}><CalendarCheck size={16}/> Book</Link></div>
          </div>
        </article>;
      })}</div>}
    </div></section>
  </main>;
};
export default Venues;
