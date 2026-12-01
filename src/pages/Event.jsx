import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventListCard from "../components/ui/EventListCard";
import { fetchEvents, getErrorMessage } from "../api/client";
import { bookingToEvent } from "../utils/eventHelpers";

const categories = ["All", "Technology", "Workshop", "Career", "Campus Event", "Cultural", "Festival", "Sports"];
const statuses = ["All", "Upcoming", "Running", "Past"];

const Event = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get("status") || "All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchEvents().then((rows) => {
      if (active) setEvents(rows.map(bookingToEvent));
    }).catch((err) => {
      if (active) setError(getErrorMessage(err));
    }).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const matchesSearch = `${event.title} ${event.description} ${event.organizer}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || event.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  }), [events, searchTerm, selectedCategory, selectedStatus]);

  const updateParam = (key, value, defaultValue = "All") => {
    const params = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) params.delete(key);
    else params.set(key, value);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedStatus("All");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-7xl px-6"><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Events</p><h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">University Events</h1><p className="mt-5 text-lg leading-8 text-gray-700">Discover approved events happening across the SUST campus, including upcoming, running, and past events.</p></div></div></section>
      <section className="py-16"><div className="mx-auto max-w-7xl px-6">
        <div className="mb-8"><h2 className="text-2xl font-bold text-gray-900">Events</h2><p className="mt-2 text-gray-600">Only approved booking requests appear here as published events.</p></div>
        <input type="search" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); updateParam("search", e.target.value, ""); }} placeholder="Search events…" className="mb-5 w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-green-600" />
        <p className="mb-2 text-sm font-semibold text-gray-600">Category</p>
        <div className="mb-6 flex flex-wrap gap-2">{categories.map((item) => <button key={item} type="button" onClick={() => { setSelectedCategory(item); updateParam("category", item); }} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedCategory === item ? "bg-green-800 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{item}</button>)}</div>
        <p className="mb-2 text-sm font-semibold text-gray-600">Event status</p>
        <div className="mb-8 flex flex-wrap gap-2">{statuses.map((item) => <button key={item} type="button" onClick={() => { setSelectedStatus(item); updateParam("status", item); }} className={`rounded-full px-4 py-2 text-sm font-medium ${selectedStatus === item ? "bg-green-800 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{item}</button>)}{(searchTerm || selectedCategory !== "All" || selectedStatus !== "All") && <button type="button" onClick={clearFilters} className="rounded-full border border-gray-300 px-4 py-2 text-sm">Clear filters</button>}</div>
        {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
        {loading ? <p className="py-16 text-center text-gray-500">Loading events…</p> : filteredEvents.length ? <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{filteredEvents.map((event) => <EventListCard key={event.id} event={event} />)}</div> : <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center"><h3 className="text-xl font-semibold text-gray-900">No events found</h3><p className="mt-2 text-gray-500">Try a different search, category, or status.</p></div>}
      </div></section>
    </main>
  );
};

export default Event;
