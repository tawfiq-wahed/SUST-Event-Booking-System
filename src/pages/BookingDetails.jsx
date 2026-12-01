import { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaIdCard,
  FaBuilding,
  FaTag,
} from "react-icons/fa";
=======
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users, UserRound, Mail, XCircle } from "lucide-react";
import { cancelBooking, fetchBooking, getErrorMessage, toMediaUrl } from "../api/client";
>>>>>>> origin/master
=======
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users, UserRound, Mail, XCircle } from "lucide-react";
import { cancelBooking, fetchBooking, getErrorMessage, toMediaUrl } from "../api/client";
>>>>>>> 94515b4 (full backend)

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
<<<<<<< HEAD
<<<<<<< HEAD

  const [booking, setBooking] =
    useState(null);

  // =====================================================
  // LOAD BOOKING
  // =====================================================

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {
      navigate("/login");
      return;
    }

    const bookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    const foundBooking =
      bookings.find(
        (item) =>
          Number(item.id) ===
            Number(bookingId) &&
          String(item.userId) ===
            String(currentUser.id)
      );

    setBooking(
      foundBooking || null
    );
  }, [bookingId, navigate]);

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusStyle = (
    status
  ) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Cancelled":
        return "bg-gray-100 text-gray-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =====================================================
  // CANCEL
  // =====================================================

  const handleCancelBooking = () => {
    if (!booking) return;

    if (
      booking.status !==
      "Pending"
    ) {
      return;
    }

    const confirmed =
      window.confirm(
        "Are you sure you want to cancel this booking request?"
      );

    if (!confirmed) return;

    const bookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    const updatedBookings =
      bookings.map((item) => {

        if (
          Number(item.id) ===
          Number(booking.id)
        ) {
          return {
            ...item,
            status: "Cancelled",
            updatedAt:
              new Date().toISOString(),
          };
        }

        return item;
      });

    localStorage.setItem(
      "bookings",
      JSON.stringify(
        updatedBookings
      )
    );

    window.dispatchEvent(
      new Event("bookingsUpdated")
    );

    const updatedBooking =
      updatedBookings.find(
        (item) =>
          Number(item.id) ===
          Number(booking.id)
      );

    setBooking(
      updatedBooking || null
    );
  };

  // =====================================================
  // NOT FOUND
  // =====================================================

  if (!booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold text-green-800">
            Booking Not Found
          </h1>

          <p className="mt-3 text-gray-700">
            We couldn't find this booking request.
          </p>

          <Link
            to="/my-bookings"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900"
          >
            <FaArrowLeft />
            Back to My Bookings
          </Link>

        </div>

      </main>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <main className="min-h-screen bg-[#f7f8f6] py-12">

      <div className="mx-auto max-w-5xl px-6">

        {/* BACK */}

        <Link
          to="/my-bookings"
          className="inline-flex items-center gap-2 text-sm font-medium text-green-800 hover:underline"
        >
          <FaArrowLeft />
          Back to My Bookings
        </Link>

        {/* HEADER */}

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              Booking Information
            </p>

            <h1 className="mt-2 text-4xl font-bold text-green-900">
              Booking Details
            </h1>

            <p className="mt-2 text-gray-600">
              Complete information about your venue booking request.
            </p>

          </div>

          <span
            className={`w-fit rounded-full px-5 py-2 text-sm font-semibold ${getStatusStyle(
              booking.status
            )}`}
          >
            {booking.status}
          </span>

        </div>

        {/* MAIN CARD */}

        <div className="mt-10 overflow-hidden rounded-3xl bg-white shadow-sm">

          {/* ================================================= */}
          {/* EVENT */}
          {/* ================================================= */}

          <div className="border-b border-gray-200 p-8">

            <p className="text-sm font-medium text-gray-500">
              Event
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {booking.eventTitle}
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-green-800">
                {booking.category ||
                  "Campus Event"}
              </span>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                Organizer:{" "}
                {booking.organizer ||
                  "Not provided"}
              </span>

            </div>

          </div>

          {/* ================================================= */}
          {/* POSTER */}
          {/* ================================================= */}

          <div className="border-b border-gray-200 p-8">

            <h3 className="text-lg font-semibold text-gray-900">
              Event Poster
            </h3>

            <img
              src={
                booking.poster ||
                booking.auditoriumImage
              }
              alt={booking.eventTitle}
              className="mt-5 h-64 w-full rounded-2xl object-cover"
            />

            <p className="mt-3 text-xs text-gray-500">
              {booking.hasCustomPoster
                ? `Uploaded poster: ${booking.posterName}`
                : "Venue image is being used because no poster was uploaded."}
            </p>

          </div>

          {/* ================================================= */}
          {/* VENUE */}
          {/* ================================================= */}

          <div className="border-b border-gray-200 p-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                <FaBuilding className="text-xl text-green-800" />
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Venue
                </p>

                <h3 className="mt-1 text-2xl font-bold text-green-800">
                  {booking.auditoriumName}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {booking.auditoriumLocation ||
                    "Location not provided"}
                </p>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* BOOKING INFORMATION */}
          {/* ================================================= */}

          <div className="grid gap-6 border-b border-gray-200 p-8 sm:grid-cols-2">

            {/* DATE */}

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                <FaCalendarAlt className="text-green-800" />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Event Date
                </p>

                <p className="mt-1 font-semibold text-gray-800">
                  {booking.date}
                </p>

              </div>

            </div>

            {/* TIME */}

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                <FaClock className="text-green-800" />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Time
                </p>

                <p className="mt-1 font-semibold text-gray-800">
                  {booking.timeSlot ||
                    `${booking.startTime} - ${booking.endTime}`}
                </p>

              </div>

            </div>

            {/* ATTENDEES */}

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                <FaUsers className="text-green-800" />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Expected Attendees
                </p>

                <p className="mt-1 font-semibold text-gray-800">
                  {booking.attendees} people
                </p>

              </div>

            </div>

            {/* LOCATION */}

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                <FaMapMarkerAlt className="text-green-800" />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Location
                </p>

                <p className="mt-1 font-semibold text-gray-800">
                  {booking.auditoriumLocation ||
                    booking.auditoriumName ||
                    "Not provided"}
                </p>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* PURPOSE */}
          {/* ================================================= */}

          <div className="border-b border-gray-200 p-8">

            <h3 className="text-sm font-semibold text-gray-900">
              Event Description / Purpose
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              {booking.purpose ||
                "No purpose provided."}
            </p>

          </div>

          {/* ================================================= */}
          {/* APPLICANT */}
          {/* ================================================= */}

          <div className="border-b border-gray-200 p-8">

            <h3 className="text-lg font-semibold text-gray-900">
              Applicant Information
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              <div className="flex items-center gap-3">

                <FaUser className="text-green-800" />

                <div>

                  <p className="text-xs text-gray-500">
                    Full Name
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userName ||
                      "Not provided"}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <FaIdCard className="text-green-800" />

                <div>

                  <p className="text-xs text-gray-500">
                    Student Registration Number
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userRegistrationNumber ||
                      "Not provided"}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <FaBuilding className="text-green-800" />

                <div>

                  <p className="text-xs text-gray-500">
                    Department & Batch
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userDepartment
                      ? `${booking.userDepartment}${
                          booking.userBatch
                            ? ` — ${booking.userBatch}`
                            : ""
                        }`
                      : booking.userBatch ||
                        "Not provided"}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <FaEnvelope className="text-green-800" />

                <div>

                  <p className="text-xs text-gray-500">
                    Email
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userEmail ||
                      "Not provided"}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* REQUEST INFORMATION */}
          {/* ================================================= */}

          <div className="p-8">

            <h3 className="text-lg font-semibold text-gray-900">
              Request Information
            </h3>

            <div className="mt-4 rounded-xl bg-gray-50 p-5">

              <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <p className="text-gray-500">
                    Request Status
                  </p>

                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>

                </div>

                <div>

                  <p className="text-gray-500">
                    Submitted
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.createdAt
                      ? new Date(
                          booking.createdAt
                        ).toLocaleString()
                      : "Not available"}
                  </p>

                </div>

              </div>

            </div>

            {/* CANCELLED */}

            {booking.status ===
              "Cancelled" && (
              <div className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-600">
                This booking request has been cancelled.
              </div>
            )}

            {/* REJECTED */}

            {booking.status ===
              "Rejected" && (
              <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                This booking request was rejected by the administrator.
              </div>
            )}

            {/* APPROVED */}

            {booking.status ===
              "Approved" && (
              <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                Your booking has been approved by the administrator and is now listed as an upcoming event.
              </div>
            )}

            {/* PENDING */}

            {booking.status ===
              "Pending" && (
              <>
                <div className="mt-4 rounded-xl bg-yellow-50 px-4 py-3 text-sm font-medium text-yellow-700">
                  Your booking request is waiting for administrator approval.
                </div>

                <div className="mt-6 flex justify-end">

                  <button
                    type="button"
                    onClick={
                      handleCancelBooking
                    }
                    className="rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    Cancel Booking Request
                  </button>

                </div>
              </>
            )}

          </div>

        </div>

      </div>

    </main>
  );
};

export default BookingDetails;
=======
=======
>>>>>>> 94515b4 (full backend)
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
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
