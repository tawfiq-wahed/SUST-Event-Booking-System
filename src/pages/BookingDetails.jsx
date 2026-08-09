
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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
} from "react-icons/fa";

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Check login
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {
      navigate("/login");
      return;
    }

    // Get bookings
    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Find booking belonging to current user
    const foundBooking = bookings.find(
      (item) =>
        item.id === Number(bookingId) &&
        item.userId === currentUser.id
    );

    setBooking(foundBooking || null);
  }, [bookingId, navigate]);

  // Status style
  const getStatusStyle = (status) => {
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

  // Booking not found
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

  return (
    <main className="min-h-screen bg-[#f7f8f6] py-12">
      <div className="mx-auto max-w-5xl px-6">

        {/* Back */}
        <Link
          to="/my-bookings"
          className="inline-flex items-center gap-2 text-sm font-medium text-green-800 hover:underline"
        >
          <FaArrowLeft />
          Back to My Bookings
        </Link>

        {/* Header */}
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

          {/* Status */}
          <span
            className={`w-fit rounded-full px-5 py-2 text-sm font-semibold ${getStatusStyle(
              booking.status
            )}`}
          >
            {booking.status}
          </span>
        </div>

        {/* Main Card */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-white shadow-sm">

          {/* Event Header */}
          <div className="border-b border-gray-200 p-8">
            <p className="text-sm font-medium text-gray-500">
              Event
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {booking.eventTitle}
            </h2>
          </div>

          {/* Auditorium */}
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
                  {booking.auditoriumLocation || "Location not provided"}
                </p>
              </div>

            </div>
          </div>

          {/* Booking Information */}
          <div className="grid gap-6 border-b border-gray-200 p-8 sm:grid-cols-2">

            {/* Date */}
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

            {/* Time */}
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

            {/* Attendees */}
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

            {/* Location */}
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

          {/* Purpose */}
          <div className="border-b border-gray-200 p-8">
            <h3 className="text-sm font-semibold text-gray-900">
              Event Purpose
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              {booking.purpose}
            </p>
          </div>

          {/* Applicant Information */}
          <div className="border-b border-gray-200 p-8">

            <h3 className="text-lg font-semibold text-gray-900">
              Applicant Information
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              {/* Name */}
              <div className="flex items-center gap-3">
                <FaUser className="text-green-800" />

                <div>
                  <p className="text-xs text-gray-500">
                    Full Name
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userName}
                  </p>
                </div>
              </div>

              {/* Registration Number */}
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

              {/* Department & Batch */}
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

              {/* Email */}
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-green-800" />

                <div>
                  <p className="text-xs text-gray-500">
                    Email
                  </p>

                  <p className="mt-1 font-medium text-gray-800">
                    {booking.userEmail}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Event Poster */}
          <div className="border-b border-gray-200 p-8">

            <h3 className="text-lg font-semibold text-gray-900">
              Event Poster
            </h3>

            {booking.posterName ? (
              <div className="mt-4 rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-700">
                  {booking.posterName}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-500">
                No poster uploaded.
              </p>
            )}

          </div>

          {/* Request Information */}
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

            {/* Cancellation Notice */}
            {booking.status === "Cancelled" && (
              <div className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-600">
                This booking request has been cancelled.
              </div>
            )}

            {booking.status === "Rejected" && (
              <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                This booking request was rejected by the administrator.
              </div>
            )}

            {booking.status === "Approved" && (
              <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                Your booking has been approved by the administrator.
              </div>
            )}

            {booking.status === "Pending" && (
              <div className="mt-4 rounded-xl bg-yellow-50 px-4 py-3 text-sm font-medium text-yellow-700">
                Your booking request is waiting for administrator approval.
              </div>
            )}

          </div>

        </div>

      </div>
    </main>
  );
};

export default BookingDetails;
