
import { useMemo } from "react";
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  Building2,
  Users,
  CalendarDays,
} from "lucide-react";

import auditoriumData from "../../data/auditoriumData";

const AdminDashboard = () => {

  const bookings = useMemo(() => {
    return (
      JSON.parse(
        localStorage.getItem("bookings")
      ) || []
    );
  }, []);

  const users = useMemo(() => {
    return (
      JSON.parse(
        localStorage.getItem("users")
      ) || []
    );
  }, []);

  const stats = [
    {
      title: "Total Venues",
      value: auditoriumData.length,
      icon: Building2,
      description: "Registered auditoriums",
      style: "bg-green-50 text-green-800",
    },
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      description: "Registered users",
      style: "bg-blue-50 text-blue-700",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
      description: "All booking requests",
      style: "bg-purple-50 text-purple-700",
    },
    {
      title: "Pending Requests",
      value: bookings.filter(
        (booking) =>
          booking.status === "Pending"
      ).length,
      icon: Clock3,
      description: "Waiting for approval",
      style: "bg-yellow-50 text-yellow-700",
    },
    {
      title: "Approved",
      value: bookings.filter(
        (booking) =>
          booking.status === "Approved"
      ).length,
      icon: CheckCircle2,
      description: "Approved bookings",
      style: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Rejected",
      value: bookings.filter(
        (booking) =>
          booking.status === "Rejected"
      ).length,
      icon: XCircle,
      description: "Rejected requests",
      style: "bg-red-50 text-red-700",
    },
  ];

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 5);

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

  return (
    <div>

      {/* Header */}
      <div className="mb-8">

        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Overview of your university venue booking system.
        </p>

      </div>

      {/* Statistics */}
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

      {/* Recent bookings */}
      <div className="mt-8 rounded-2xl bg-white shadow-sm">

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
          <div className="divide-y divide-gray-100">

            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col gap-4 p-6 transition hover:bg-gray-50 md:flex-row md:items-center md:justify-between"
              >

                <div className="min-w-0">

                  <h3 className="truncate font-semibold text-gray-900">
                    {booking.eventTitle}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {booking.auditoriumName}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">

                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      {booking.date}
                    </span>

                    <span>
                      {booking.timeSlot ||
                        `${booking.startTime} - ${booking.endTime}`}
                    </span>

                    <span>
                      {booking.userName}
                    </span>

                  </div>

                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    booking.status
                  )}`}
                >
                  {booking.status}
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

