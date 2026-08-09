
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaMapMarkerAlt,
} from "react-icons/fa";

const MyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    // User must be logged in
    if (!currentUser) {
      navigate("/login");
      return;
    }

    // Get all bookings
    const allBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Get only current user's bookings
    const userBookings = allBookings.filter(
      (booking) => booking.userId === currentUser.id
    );

    setBookings(userBookings);
  }, [navigate]);

  // Status style
  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <main className="min-h-screen bg-white py-16">

      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold text-green-800">
            My Bookings
          </h1>

          <p className="mt-3 text-gray-700">
            View and track your auditorium booking requests.
          </p>

        </div>

        {/* No Bookings */}
        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-gray-50 p-12 text-center">

            <h2 className="text-2xl font-bold text-gray-800">
              No Bookings Yet
            </h2>

            <p className="mt-3 text-gray-600">
              You haven't submitted any auditorium booking requests.
            </p>

            <Link
              to="/venues"
              className="mt-6 inline-block rounded-full bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900"
            >
              Browse Auditoriums
            </Link>

          </div>
        ) : (

          <div className="grid gap-6">

            {bookings.map((booking) => (

              <article
                key={booking.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >

                {/* Top Section */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                  <div>

                    <h2 className="text-2xl font-bold text-gray-900">
                      {booking.eventTitle}
                    </h2>

                    <p className="mt-1 font-medium text-green-800">
                      {booking.auditoriumName}
                    </p>

                  </div>

                  {/* Status */}
                  <span
                    className={`w-fit rounded-full px-4 py-1.5 text-sm font-semibold ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>

                </div>

                {/* Information */}
                <div className="mt-6 grid gap-4 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-4">

                  {/* Date */}
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="text-green-800" />

                    <span>
                      {booking.date}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-3">
                    <FaClock className="text-green-800" />

                    <span>
                      {booking.startTime} - {booking.endTime}
                    </span>
                  </div>

                  {/* Attendees */}
                  <div className="flex items-center gap-3">
                    <FaUsers className="text-green-800" />

                    <span>
                      {booking.attendees} attendees
                    </span>
                  </div>

                  {/* Auditorium */}
                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-green-800" />

                    <span>
                      {booking.auditoriumName}
                    </span>
                  </div>

                </div>

                {/* Purpose */}
                <div className="mt-6 border-t border-gray-100 pt-5">

                  <h3 className="text-sm font-semibold text-gray-900">
                    Event Purpose
                  </h3>

                  <p className="mt-2 line-clamp-2 leading-6 text-gray-600">
                    {booking.purpose}
                  </p>

                </div>

                {/* Actions */}
                <div className="mt-6 border-t border-gray-100 pt-5">

                  <Link
                    to={`/booking-details/${booking.id}`}
                    className="inline-block rounded-full bg-green-800 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
                  >
                    View Details
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </main>
  );
};

export default MyBookings;

