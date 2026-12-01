<<<<<<< HEAD
<<<<<<< HEAD
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Users,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import auditoriumData from "../data/auditoriumData";

const VenueDetails = () => {
  const { venueId } = useParams();

  // =========================================================
  // GET ALL VENUES
  // =========================================================
  // Real/static venues remain untouched.
  // Admin-added venues are loaded from localStorage.
  // =========================================================

  const allVenues = useMemo(() => {
    let adminVenues = [];

    try {
      adminVenues =
        JSON.parse(
          localStorage.getItem("adminVenues")
        ) || [];
    } catch {
      adminVenues = [];
    }

    if (!Array.isArray(adminVenues)) {
      adminVenues = [];
    }

    // Static real venues first
    // Admin venues are added after them
    return [
      ...auditoriumData,
      ...adminVenues,
    ];
  }, []);

  // =========================================================
  // FIND VENUE
  // =========================================================

  const auditorium = useMemo(() => {
    return allVenues.find(
      (item) =>
        String(item.id) === String(venueId)
    );
  }, [allVenues, venueId]);

  // =========================================================
  // VENUE NOT FOUND
  // =========================================================

  if (!auditorium) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-16">

          <Link
            to="/venues"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
          >
            <ArrowLeft size={17} />
            Back to Venues
          </Link>

          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

            <Building2
              size={50}
              className="mx-auto text-gray-300"
            />

            <h1 className="mt-5 text-2xl font-bold text-gray-900">
              Venue Not Found
            </h1>

            <p className="mt-3 text-gray-600">
              The venue you're looking for doesn't
              exist or may have been removed.
            </p>

            <Link
              to="/venues"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-3 font-semibold text-white transition hover:bg-green-900"
            >
              <ArrowLeft size={17} />
              Back to Venues
            </Link>

          </div>
        </div>
      </main>
    );
  }

  // =========================================================
  // NORMALIZE DATA
  // =========================================================

  const image =
    auditorium.image ||
    auditorium.poster ||
    auditorium.venuePoster ||
    "";

  const facilities =
    Array.isArray(auditorium.facilities)
      ? auditorium.facilities
      : [];

  const availability =
    auditorium.availability || "Available";

  const isAvailable =
    availability === "Available";

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-slate-50">

      {/* =====================================================
          HEADER / BACK
      ===================================================== */}

      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5">

          <Link
            to="/venues"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
          >
            <ArrowLeft size={17} />
            Back to Venues
          </Link>

        </div>
      </section>

      {/* =====================================================
          DETAILS CONTAINER
      ===================================================== */}

      <section className="py-10 md:py-14">

        <div className="mx-auto max-w-5xl px-6">

          <div className="overflow-hidden rounded-3xl bg-white shadow-lg">

            {/* =================================================
                IMAGE
            ================================================= */}

            <div className="relative h-64 sm:h-80 md:h-96">

              {image ? (

                <img
                  src={image}
                  alt={auditorium.name}
                  className="h-full w-full object-cover"
                />

              ) : (

                <div className="flex h-full items-center justify-center bg-green-50">

                  <div className="text-center">

                    <Building2
                      size={60}
                      className="mx-auto text-green-700"
                    />

                    <p className="mt-3 font-medium text-green-800">
                      University Venue
                    </p>

                  </div>

                </div>

              )}

              {/* Availability Badge */}

              <div className="absolute right-5 top-5">

                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow ${
                    isAvailable
                      ? "bg-white text-green-700"
                      : "bg-white text-red-700"
                  }`}
                >

                  {isAvailable ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <XCircle size={16} />
                  )}

                  {availability}

                </span>

              </div>

            </div>

            {/* =================================================
                CONTENT
            ================================================= */}

            <div className="p-7 md:p-10">

              {/* Venue Name */}

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">
                  University Venue
                </p>

                <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                  {auditorium.name}
                </h1>

              </div>

              {/* =================================================
                  BASIC INFORMATION
              ================================================= */}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {/* Capacity */}

                <div className="rounded-2xl bg-slate-50 p-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                      <Users
                        size={20}
                        className="text-green-700"
                      />
                    </div>

                    <div>

                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Capacity
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {auditorium.capacity || 0} seats
                      </p>

                    </div>

                  </div>

                </div>

                {/* Location */}

                <div className="rounded-2xl bg-slate-50 p-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                      <MapPin
                        size={20}
                        className="text-green-700"
                      />
                    </div>

                    <div>

                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Location
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {auditorium.location ||
                          "Location not provided"}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* =================================================
                  FACILITIES
              ================================================= */}

              <div className="mt-10 border-t border-gray-200 pt-8">

                <h2 className="text-xl font-bold text-gray-900">
                  Facilities
                </h2>

                {facilities.length > 0 ? (

                  <div className="mt-4 flex flex-wrap gap-3">

                    {facilities.map(
                      (facility, index) => (

                        <span
                          key={`${facility}-${index}`}
                          className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-800"
                        >
                          {facility}
                        </span>

                      )
                    )}

                  </div>

                ) : (

                  <p className="mt-4 text-sm text-gray-500">
                    No facilities information
                    available.
                  </p>

                )}

              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              {auditorium.description && (

                <div className="mt-10 border-t border-gray-200 pt-8">

                  <h2 className="text-xl font-bold text-gray-900">
                    About This Venue
                  </h2>

                  <p className="mt-4 leading-7 text-gray-600">
                    {auditorium.description}
                  </p>

                </div>

              )}

              {/* =================================================
                  BOOK VENUE
              ================================================= */}

              <div className="mt-10 border-t border-gray-200 pt-8">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <h2 className="font-bold text-gray-900">
                      Need this venue?
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Submit a booking request for
                      this venue.
                    </p>

                  </div>

                  {isAvailable ? (

                    <Link
                      to={`/booking/${auditorium.id}`}
                      className="inline-flex items-center justify-center rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
                    >
                      Book This Venue
                    </Link>

                  ) : (

                    <span className="inline-flex cursor-not-allowed items-center justify-center rounded-xl bg-gray-200 px-6 py-3 text-sm font-semibold text-gray-500">
                      Currently Unavailable
                    </span>

                  )}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default VenueDetails;
=======
=======
>>>>>>> 94515b4 (full backend)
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
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
