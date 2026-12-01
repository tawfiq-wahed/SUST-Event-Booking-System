import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Building2, MapPin, Users, CheckCircle2, XCircle } from "lucide-react";
import { fetchVenue, getErrorMessage, toMediaUrl } from "../api/client";

const VenueDetails = () => {
  const { venueId } = useParams();
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetchVenue(venueId).then((data) => active && setVenue(data)).catch((err) => active && setError(getErrorMessage(err))).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [venueId]);

  if (loading) return <main className="py-24 text-center text-gray-500">Loading venue…</main>;
  if (error || !venue) return <main className="mx-auto max-w-5xl px-6 py-20 text-center"><Building2 size={48} className="mx-auto text-gray-300"/><h1 className="mt-5 text-2xl font-bold">Venue not found</h1><p className="mt-3 text-gray-600">{error}</p><Link to="/venues" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to venues</Link></main>;
  const available = venue.availability !== "Unavailable";
  return <main className="min-h-screen bg-slate-50"><section className="border-b border-gray-200 bg-white"><div className="mx-auto max-w-5xl px-6 py-5"><Link to="/venues" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700"><ArrowLeft size={17}/> Back to Venues</Link></div></section>
    <section className="py-10 md:py-14"><div className="mx-auto max-w-5xl px-6"><article className="overflow-hidden rounded-3xl bg-white shadow-lg"><div className="relative h-64 sm:h-80 md:h-96"><img src={toMediaUrl(venue.image)} alt={venue.name} className="h-full w-full object-cover"/><span className={`absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow ${available ? "text-green-700" : "text-red-700"}`}>{available ? <CheckCircle2 size={16}/> : <XCircle size={16}/>} {venue.availability}</span></div>
      <div className="p-7 md:p-10"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">University Venue</p><h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">{venue.name}</h1><div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-slate-50 p-5"><Users className="text-green-700"/><p className="mt-3 text-sm text-gray-500">Maximum Capacity</p><p className="mt-1 text-2xl font-bold text-gray-900">{Number(venue.capacity).toLocaleString()}</p></div><div className="rounded-2xl bg-slate-50 p-5"><MapPin className="text-green-700"/><p className="mt-3 text-sm text-gray-500">Location</p><p className="mt-1 font-semibold text-gray-900">{venue.location}</p></div></div>
      <div className="mt-8"><h2 className="text-lg font-bold">Facilities</h2><div className="mt-3 flex flex-wrap gap-2">{venue.facilities?.map((item) => <span key={item} className="rounded-full bg-green-50 px-3 py-1.5 text-sm text-green-800">{item}</span>)}</div></div><div className="mt-8">{available ? <Link to={`/booking/${venue.id}`} className="inline-flex rounded-xl bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900">Book this venue</Link> : <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">This venue is currently unavailable for booking.</p>}</div></div>
    </article></div></section></main>;
};
export default VenueDetails;
