import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, Users, MapPin, CheckCircle2 } from "lucide-react";
import { createBooking, fetchCurrentUser, fetchVenue, getErrorMessage, toMediaUrl } from "../api/client";

const FULL_DAY = [{ start: "09:00", end: "21:00", label: "09:00 AM - 09:00 PM (Full Day)" }];
const CATEGORIES = ["Campus Event", "Cultural", "Festival", "Sports", "Technology", "Workshop", "Career"];

const localToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const readAsDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error("Could not read the selected poster."));
  reader.readAsDataURL(file);
});

const getDaysInRange = (from, to) => {
  if (!from || !to || to < from) return [];
  const dates = [];
  const cursor = new Date(`${from}T12:00:00`);
  const last = new Date(`${to}T12:00:00`);
  while (cursor <= last) {
    dates.push(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
};

const Booking = () => {
  const { auditoriumId } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [startDate, setStartDate] = useState(localToday());
  const [endDate, setEndDate] = useState(localToday());
  const [formData, setFormData] = useState({
    eventTitle: "", organizer: "", category: "Campus Event", attendees: "", purpose: "", poster: null,
  });
  const [posterPreview, setPosterPreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([fetchVenue(auditoriumId), fetchCurrentUser()])
      .then(([venueData, userData]) => {
        if (!active) return;
        setVenue(venueData);
        setCurrentUser(userData);
      })
      .catch((err) => {
        if (!active) return;
        if (!localStorage.getItem("token") || err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        } else {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [auditoriumId, navigate]);

  const bookingDates = useMemo(() => getDaysInRange(startDate, endDate), [startDate, endDate]);

  // The preview URL exists only in browser memory. The actual image bytes are sent
  // to the backend and stored in the booking row in MySQL.
  useEffect(() => () => {
    if (posterPreview.startsWith("blob:")) URL.revokeObjectURL(posterPreview);
  }, [posterPreview]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (name === "poster") {
      const file = files?.[0] || null;
      if (file && !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
        setError("Please select a JPG, PNG, WEBP, or GIF image.");
        event.target.value = "";
        setFormData((prev) => ({ ...prev, poster: null }));
        setPosterPreview("");
        return;
      }
      if (file && file.size > 5 * 1024 * 1024) {
        setError("Poster image must be 5 MB or smaller.");
        event.target.value = "";
        setFormData((prev) => ({ ...prev, poster: null }));
        setPosterPreview("");
        return;
      }
      setFormData((prev) => ({ ...prev, poster: file }));
      setPosterPreview(file ? URL.createObjectURL(file) : "");
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setError("");
    setSuccess("");
  };

  const handleStartDate = (value) => {
    setStartDate(value);
    if (endDate < value) setEndDate(value);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!currentUser) {
      navigate("/login", { replace: true });
      return;
    }
    if (!startDate || !endDate || endDate < startDate) {
      setError("Please select a valid start and end date.");
      return;
    }
    if (bookingDates.length > 31) {
      setError("A single booking can cover up to 31 consecutive days.");
      return;
    }
    if (!formData.eventTitle.trim() || !formData.organizer.trim() || !formData.purpose.trim() || !formData.attendees) {
      setError("Please complete all required event details.");
      return;
    }
    const attendeeCount = Number(formData.attendees);
    if (!Number.isInteger(attendeeCount) || attendeeCount < 1 || attendeeCount > Number(venue.capacity)) {
      setError(`Expected attendees must be between 1 and ${venue.capacity}.`);
      return;
    }

    setSubmitting(true);
    try {
      const posterData = formData.poster ? await readAsDataUrl(formData.poster) : null;
      const result = await createBooking({
        auditoriumId: venue.id,
        eventTitle: formData.eventTitle.trim(),
        organizer: formData.organizer.trim(),
        category: formData.category,
        startDate,
        endDate,
        selectedSlots: FULL_DAY,
        attendees: attendeeCount,
        purpose: formData.purpose.trim(),
        posterData,
      });
      setSuccess(result.message || "Your booking request was sent to the administrator.");
      setTimeout(() => navigate("/my-bookings", { replace: true }), 900);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <main className="mx-auto max-w-5xl px-6 py-20 text-center text-gray-600">Loading venue and account information…</main>;
  if (!venue) return <main className="mx-auto max-w-3xl px-6 py-20 text-center"><h1 className="text-3xl font-bold text-green-800">Venue not found</h1><p className="mt-3 text-gray-600">This venue may have been removed or is unavailable.</p><Link to="/venues" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to venues</Link></main>;

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Link to={`/venues/${venue.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-800"><ArrowLeft size={17} /> Back to venue</Link>
        <div className="mt-6 grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img src={toMediaUrl(venue.image)} alt={venue.name} className="h-64 w-full object-cover" />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">Booking venue</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">{venue.name}</h1>
              <div className="mt-5 space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2"><MapPin size={17} /> {venue.location}</p>
                <p className="flex items-center gap-2"><Users size={17} /> Maximum capacity: {Number(venue.capacity).toLocaleString()} people</p>
                <p className="flex items-center gap-2"><Clock3 size={17} /> Full Day: 09:00 AM – 09:00 PM</p>
              </div>
              {venue.facilities?.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{venue.facilities.map((item) => <span key={item} className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">{item}</span>)}</div>}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Create a booking request</h2>
            <p className="mt-2 text-sm text-gray-600">Select consecutive dates. All selected dates are submitted to the admin as one request.</p>
            {currentUser && <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm"><p className="font-semibold text-gray-800">{currentUser.name}</p><p className="mt-1 text-gray-500">{currentUser.email} · {currentUser.registrationNumber}</p></div>}
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
              {success && <div role="status" className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-gray-700">Start date<input required type="date" min={localToday()} value={startDate} onChange={(e) => handleStartDate(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 font-normal" /></label>
                <label className="block text-sm font-semibold text-gray-700">End date<input required type="date" min={startDate || localToday()} value={endDate} onChange={(e) => { setEndDate(e.target.value); setError(""); }} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 font-normal" /></label>
              </div>
              <div className="rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-900">
                <div className="flex items-center gap-2 font-semibold"><CalendarDays size={17} /> {bookingDates.length} consecutive day{bookingDates.length === 1 ? "" : "s"} · one admin request</div>
                <p className="mt-1">{startDate} {startDate !== endDate && `to ${endDate}`} · 09:00 AM–09:00 PM each day</p>
              </div>

              <label className="block text-sm font-semibold text-gray-700">Event title<input name="eventTitle" required value={formData.eventTitle} onChange={handleChange} placeholder="e.g. SUST Cultural Festival" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>
              <label className="block text-sm font-semibold text-gray-700">Event organizer<input name="organizer" required value={formData.organizer} onChange={handleChange} placeholder="Club, department, or organization" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>
              <label className="block text-sm font-semibold text-gray-700">Event category<select name="category" value={formData.category} onChange={handleChange} className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-normal">{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
              <label className="block text-sm font-semibold text-gray-700">Expected attendees<input name="attendees" type="number" min="1" max={venue.capacity} required value={formData.attendees} onChange={handleChange} placeholder={`Maximum ${venue.capacity}`} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /><span className="mt-1 block text-xs font-normal text-gray-500">Venue capacity: {Number(venue.capacity).toLocaleString()}</span></label>
              <label className="block text-sm font-semibold text-gray-700">Event description / purpose<textarea name="purpose" rows="4" required value={formData.purpose} onChange={handleChange} placeholder="Describe the event and its purpose…" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>

              <div>
                <label htmlFor="poster" className="block text-sm font-semibold text-gray-700">Event poster <span className="font-normal text-gray-400">(optional)</span></label>
                <input id="poster" name="poster" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 text-sm font-normal" />
                <p className="mt-1 text-xs font-normal text-gray-500">JPG, PNG, WEBP, or GIF · maximum 5 MB. The image bytes are saved in MySQL with your booking; admin approval publishes it with the event.</p>
                {posterPreview && <div className="mt-3 overflow-hidden rounded-xl border border-gray-200"><img src={posterPreview} alt="Selected event poster preview" className="max-h-64 w-full object-contain" /></div>}
              </div>

              <div className="rounded-xl border border-gray-200 p-4 text-sm text-gray-600"><p className="flex items-center gap-2 font-semibold text-gray-900"><CheckCircle2 size={17} className="text-green-700" /> Booking summary</p><p className="mt-2"><strong>Venue:</strong> {venue.name}</p><p><strong>Dates:</strong> {startDate} to {endDate}</p><p><strong>Time:</strong> 09:00 AM – 09:00 PM (Full Day)</p><p><strong>Request count:</strong> 1</p></div>
              <button disabled={submitting || venue.availability === "Unavailable"} type="submit" className="w-full rounded-xl bg-green-800 px-5 py-3.5 font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Submitting request…" : "Submit one booking request"}</button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Booking;
