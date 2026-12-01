import { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { fetchAllBookings, fetchUsers, fetchVenues, getErrorMessage } from "../../api/client";
>>>>>>> origin/master
=======
import { fetchAllBookings, fetchUsers, fetchVenues, getErrorMessage } from "../../api/client";
>>>>>>> 94515b4 (full backend)
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  Building2,
  Users,
  CalendarDays,
} from "lucide-react";

<<<<<<< HEAD
<<<<<<< HEAD
import auditoriumData from "../../data/auditoriumData";
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

const AdminDashboard = () => {
  // =========================================
  // STATE
  // =========================================

  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================
  // LOAD DATA
  // =========================================

  const loadDashboardData = () => {
    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    setBookings(storedBookings);
    setUsers(storedUsers);
  };

  // =========================================
  // INITIAL LOAD
  // =========================================

  useEffect(() => {
    loadDashboardData();
  }, []);

  // =========================================
  // LISTEN FOR BOOKING UPDATES
  // =========================================
  //
  // This handles updates made in the same tab.
  // Example:
  // User cancels booking
  //       ↓
  // localStorage changes
  //       ↓
  // "bookingsUpdated" event
  //       ↓
  // Admin Dashboard reloads
  //
  // =========================================

  useEffect(() => {
    const handleBookingsUpdated = () => {
      loadDashboardData();
    };

    window.addEventListener(
      "bookingsUpdated",
      handleBookingsUpdated
    );

    return () => {
      window.removeEventListener(
        "bookingsUpdated",
        handleBookingsUpdated
      );
    };
  }, []);

  // =========================================
  // LISTEN FOR LOCAL STORAGE CHANGES
  // =========================================
  //
  // This handles changes from another browser
  // tab/window.
  //
  // =========================================

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (
        event.key === "bookings" ||
        event.key === "users"
      ) {
        loadDashboardData();
      }
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
=======
=======
>>>>>>> 94515b4 (full backend)
  const [totalVenueCount, setTotalVenueCount] = useState(0);
  const [loadError, setLoadError] = useState("");

  const loadDashboardData = async () => {
    try {
      const [storedBookings, storedUsers, storedVenues] = await Promise.all([
        fetchAllBookings(), fetchUsers(), fetchVenues(),
      ]);
      setBookings(storedBookings);
      setUsers(storedUsers);
      setTotalVenueCount(storedVenues.length);
      setLoadError("");
    } catch (err) { setLoadError(getErrorMessage(err)); }
  };

  useEffect(() => {
    loadDashboardData();
    const timer = window.setInterval(loadDashboardData, 20000);
    return () => window.clearInterval(timer);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  }, []);

  // =========================================
  // STATS
  // =========================================

<<<<<<< HEAD
<<<<<<< HEAD
  const totalVenues = auditoriumData.length;
=======
  const totalVenues = totalVenueCount;
>>>>>>> origin/master
=======
  const totalVenues = totalVenueCount;
>>>>>>> 94515b4 (full backend)

  const totalUsers = users.length;

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) =>
      booking.status === "Pending"
  ).length;

  const approvedBookings = bookings.filter(
    (booking) =>
      booking.status === "Approved"
  ).length;

  const rejectedBookings = bookings.filter(
    (booking) =>
      booking.status === "Rejected"
  ).length;

  // =========================================
  // STAT CARDS
  // =========================================

  const stats = [
    {
      title: "Total Venues",
      value: totalVenues,
      icon: Building2,
      description: "Registered auditoriums",
      style: "bg-green-50 text-green-800",
    },

    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      description: "Registered users",
      style: "bg-blue-50 text-blue-700",
    },

    {
      title: "Total Bookings",
      value: totalBookings,
      icon: ClipboardList,
      description: "All booking requests",
      style: "bg-purple-50 text-purple-700",
    },

    {
      title: "Pending Requests",
      value: pendingBookings,
      icon: Clock3,
      description: "Waiting for approval",
      style: "bg-yellow-50 text-yellow-700",
    },

    {
      title: "Approved",
      value: approvedBookings,
      icon: CheckCircle2,
      description: "Approved bookings",
      style: "bg-emerald-50 text-emerald-700",
    },

    {
      title: "Rejected",
      value: rejectedBookings,
      icon: XCircle,
      description: "Rejected requests",
      style: "bg-red-50 text-red-700",
    },
  ];

  // =========================================
  // RECENT BOOKINGS
  // =========================================

<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> 94515b4 (full backend)
  const getBookingPeriod = (booking) => {
    const start = booking.startDate || booking.date;
    const end = booking.endDate || booking.bookingEndDate || start;
    return end && end !== start ? `${start} – ${end}` : start || "Date not provided";
  };

<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  // =========================================
  // STATUS STYLE
  // =========================================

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

  // =========================================
  // UI
  // =========================================

  return (
    <div className="space-y-8">
<<<<<<< HEAD
<<<<<<< HEAD
=======
      {loadError && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{loadError}</div>}
>>>>>>> origin/master
=======
      {loadError && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{loadError}</div>}
>>>>>>> 94515b4 (full backend)

      {/* =====================================
          HEADER
      ===================================== */}

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Overview of your university venue
          booking system.
        </p>
      </div>

      {/* =====================================
          STATISTICS
      ===================================== */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {stat.description}
                  </p>

                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.style}`}
                >
                  <Icon size={21} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* =====================================
          RECENT BOOKINGS
      ===================================== */}

      <div className="rounded-2xl bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col gap-3 border-b border-gray-200 p-6 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-xl font-bold text-gray-900">
              Recent Booking Requests
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Latest booking activity from users.
            </p>

          </div>

          <ClipboardList
            size={22}
            className="text-green-800"
          />

        </div>

        {/* Empty State */}

        {recentBookings.length === 0 ? (

          <div className="p-10 text-center">

            <ClipboardList
              size={35}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-medium text-gray-600">
              No booking requests yet.
            </p>

          </div>

        ) : (

          /* Booking List */

          <div className="divide-y divide-gray-100">

            {recentBookings.map((booking) => (

              <div
                key={booking.id}
                className="flex flex-col gap-4 p-6 transition hover:bg-gray-50 md:flex-row md:items-center md:justify-between"
              >

                {/* Booking Information */}

                <div className="min-w-0">

                  <h3 className="truncate font-semibold text-gray-900">
                    {booking.eventTitle ||
                      "Untitled Event"}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {booking.auditoriumName ||
                      "Venue not provided"}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">

                    {/* Date */}

                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />

<<<<<<< HEAD
<<<<<<< HEAD
                      {booking.date ||
                        "Date not provided"}
=======
                      {getBookingPeriod(booking)}
>>>>>>> origin/master
=======
                      {getBookingPeriod(booking)}
>>>>>>> 94515b4 (full backend)
                    </span>

                    {/* Time */}

                    <span>
                      {booking.timeSlot ||
                        `${booking.startTime || ""} - ${
                          booking.endTime || ""
                        }`}
                    </span>

                    {/* User */}

                    <span>
                      {booking.userName ||
                        "Unknown user"}
                    </span>

                  </div>

                </div>

                {/* Status */}

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    booking.status
                  )}`}
                >
                  {booking.status || "Unknown"}
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default AdminDashboard;