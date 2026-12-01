
import { useEffect, useMemo, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { fetchAllBookings, fetchUsers, getErrorMessage, setUserStatus } from "../../api/client";
>>>>>>> origin/master
=======
import { fetchAllBookings, fetchUsers, getErrorMessage, setUserStatus } from "../../api/client";
>>>>>>> 94515b4 (full backend)
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Mail,
  Phone,
  GraduationCap,
  IdCard,
  CalendarDays,
  Bell,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);

<<<<<<< HEAD
<<<<<<< HEAD
  // ---------------------------------------
  // Load data
  // ---------------------------------------

  const loadData = () => {
    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const storedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    // Give old users an active status
    const normalizedUsers = storedUsers.map((user) => ({
      ...user,
      status: user.status || "active",
    }));

    setUsers(normalizedUsers);
    setBookings(storedBookings);

    // Save normalized users
    localStorage.setItem(
      "users",
      JSON.stringify(normalizedUsers)
    );
=======
=======
>>>>>>> 94515b4 (full backend)
  const [error, setError] = useState("");
  const loadData = async () => {
    try {
      const [storedUsers, storedBookings] = await Promise.all([fetchUsers(), fetchAllBookings()]);
      setUsers(storedUsers);
      setBookings(storedBookings);
      setError("");
    } catch (err) { setError(getErrorMessage(err)); }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  useEffect(() => {
    loadData();
<<<<<<< HEAD
<<<<<<< HEAD

    // Update when localStorage changes
    const handleStorageUpdate = () => {
      loadData();
    };

    window.addEventListener(
      "storage",
      handleStorageUpdate
    );

    window.addEventListener(
      "usersUpdated",
      handleStorageUpdate
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageUpdate
      );

      window.removeEventListener(
        "usersUpdated",
        handleStorageUpdate
      );
    };
=======
    const timer = window.setInterval(loadData, 20000);
    return () => window.clearInterval(timer);
>>>>>>> origin/master
=======
    const timer = window.setInterval(loadData, 20000);
    return () => window.clearInterval(timer);
>>>>>>> 94515b4 (full backend)
  }, []);

  // ---------------------------------------
  // Filter users
  // ---------------------------------------

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        user.email
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        user.registrationNumber
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        user.department
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        user.status === filter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  // ---------------------------------------
  // Booking count
  // ---------------------------------------

  const getUserBookingCount = (userId) => {
    return bookings.filter(
      (booking) => booking.userId === userId
    ).length;
  };

<<<<<<< HEAD
<<<<<<< HEAD
  // ---------------------------------------
  // Notification
  // ---------------------------------------

  const createNotification = (
    userId,
    title,
    message,
    type = "info"
  ) => {
    const notifications =
      JSON.parse(
        localStorage.getItem("notifications")
      ) || [];

    const notification = {
      id:
        Date.now() +
        Math.floor(Math.random() * 1000),

      userId,

      title,

      message,

      type,

      read: false,

      createdAt:
        new Date().toISOString(),
    };

    localStorage.setItem(
      "notifications",
      JSON.stringify([
        notification,
        ...notifications,
      ])
    );

    // Notify other components
    window.dispatchEvent(
      new Event("notificationsUpdated")
    );
  };

  // ---------------------------------------
  // Change user status
  // ---------------------------------------

  const changeUserStatus = (
    userId,
    newStatus
  ) => {
    const currentUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const targetUser =
      currentUsers.find(
        (user) => user.id === userId
      );

    if (!targetUser) {
      return;
    }

    const isDeactivating =
      newStatus === "inactive";

    const actionText =
      isDeactivating
        ? "deactivated"
        : "reactivated";

    const updatedUsers =
      currentUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: newStatus,
              statusUpdatedAt:
                new Date().toISOString(),
            }
          : user
      );

    // Save users
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    // Update state
    setUsers(updatedUsers);

    // Update selected user
    const updatedUser =
      updatedUsers.find(
        (user) => user.id === userId
      );

    setSelectedUser(
      updatedUser || null
    );

    // Create notification
    createNotification(
      userId,
      isDeactivating
        ? "Account Deactivated"
        : "Account Reactivated",
      isDeactivating
        ? "Your account has been marked inactive by the administrator. You can still log in to your account."
        : "Your account has been reactivated by the administrator.",
      isDeactivating
        ? "warning"
        : "success"
    );

    // Tell other components
    window.dispatchEvent(
      new Event("usersUpdated")
    );

    alert(
      `${targetUser.name}'s account has been ${actionText}.`
    );
=======
=======
>>>>>>> 94515b4 (full backend)
  // User status is stored in MySQL; the backend also creates the notification.
  const changeUserStatus = async (userId, newStatus) => {
    try {
      const result = await setUserStatus(userId, newStatus);
      setUsers((prev) => prev.map((user) => Number(user.id) === Number(userId) ? result.user : user));
      setSelectedUser(result.user);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      window.alert(message);
    }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  // ---------------------------------------
  // Status styles
  // ---------------------------------------

  const getStatusStyle = (status) => {
    if (status === "active") {
      return "bg-green-100 text-green-700";
    }

    return "bg-red-100 text-red-700";
  };

  // ---------------------------------------
  // Statistics
  // ---------------------------------------

  const totalUsers = users.length;

  const activeUsers = users.filter(
    (user) => user.status === "active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "inactive"
  ).length;

  // ---------------------------------------
  // Render
  // ---------------------------------------

  return (
    <div className="space-y-8">
<<<<<<< HEAD
<<<<<<< HEAD
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> origin/master
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> 94515b4 (full backend)

      {/* Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Users
        </h1>

        <p className="mt-2 text-gray-600">
          Manage registered users and their account status.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Users
              </p>

              <p className="mt-2 text-3xl font-bold text-gray-900">
                {totalUsers}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Users size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-green-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700">
                Active Users
              </p>

              <p className="mt-2 text-3xl font-bold text-green-800">
                {activeUsers}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-green-700">
              <UserCheck size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-red-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700">
                Inactive Users
              </p>

              <p className="mt-2 text-3xl font-bold text-red-800">
                {inactiveUsers}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-700">
              <UserX size={21} />
            </div>
          </div>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          {/* Search */}
          <div className="relative w-full lg:max-w-md">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search by name, email, registration..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-700 focus:ring-1 focus:ring-green-700"
            />

          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">

            {[
              "All",
              "Active",
              "Inactive",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setFilter(item)
                }
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  filter === item
                    ? "bg-green-800 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* User List */}
      <div className="space-y-4">

        {filteredUsers.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

            <Users
              size={40}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              No users found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filter.
            </p>

          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >

              <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                {/* User information */}
                <div className="flex min-w-0 items-start gap-4">

                  {/* Avatar */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
                    <Users
                      size={21}
                      className="text-green-800"
                    />
                  </div>

                  <div className="min-w-0">

                    <div className="flex flex-wrap items-center gap-3">

                      <h2 className="text-lg font-bold text-gray-900">
                        {user.name || "Unnamed User"}
                      </h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          user.status
                        )}`}
                      >
                        {user.status}
                      </span>

                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                      {user.email}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">

                      <span className="flex items-center gap-2">
                        <IdCard
                          size={15}
                          className="text-green-700"
                        />
                        {user.registrationNumber ||
                          "No registration"}
                      </span>

                      <span className="flex items-center gap-2">
                        <GraduationCap
                          size={15}
                          className="text-green-700"
                        />
                        {user.department ||
                          "No department"}
                      </span>

                      <span className="flex items-center gap-2">
                        <Users
                          size={15}
                          className="text-green-700"
                        />
                        {user.batch || "No batch"}
                      </span>

                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">

                      <span>
                        Role:{" "}
                        <strong className="capitalize text-gray-700">
                          {user.role || "student"}
                        </strong>
                      </span>

                      <span>
                        Bookings:{" "}
                        <strong className="text-gray-700">
                          {getUserBookingCount(
                            user.id
                          )}
                        </strong>
                      </span>

                    </div>

                  </div>

                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 xl:justify-end">

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedUser(user)
                    }
                    className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    View Details
                  </button>

                  {user.status === "active" ? (
                    <button
                      type="button"
                      onClick={() =>
                        changeUserStatus(
                          user.id,
                          "inactive"
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      <UserX size={17} />
                      Deactivate
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        changeUserStatus(
                          user.id,
                          "active"
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-900"
                    >
                      <UserCheck size={17} />
                      Activate
                    </button>
                  )}

                </div>

              </div>

            </div>
          ))
        )}

      </div>

      {/* --------------------------------------- */}
      {/* User Details Modal */}
      {/* --------------------------------------- */}

      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() =>
            setSelectedUser(null)
          }
        >

          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-gray-200 p-6">

              <div>

                <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                  User Information
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {selectedUser.name ||
                    "User"}
                </h2>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedUser(null)
                }
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <XCircle size={22} />
              </button>

            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6">

              {/* Status */}
              <div className="rounded-xl bg-gray-50 p-5">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs text-gray-500">
                      Account Status
                    </p>

                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        selectedUser.status
                      )}`}
                    >
                      {selectedUser.status}
                    </span>
                  </div>

                  {selectedUser.status ===
                  "active" ? (
                    <UserCheck
                      size={25}
                      className="text-green-700"
                    />
                  ) : (
                    <UserX
                      size={25}
                      className="text-red-700"
                    />
                  )}

                </div>

              </div>

              {/* Information */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div className="flex items-center gap-3">
                  <Users
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Full Name
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedUser.name ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Email
                    </p>

                    <p className="font-medium text-gray-800 break-all">
                      {selectedUser.email ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <IdCard
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Registration Number
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedUser.registrationNumber ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Phone
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedUser.phone ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <GraduationCap
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Department
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedUser.department ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users
                    size={18}
                    className="text-green-800"
                  />

                  <div>
                    <p className="text-xs text-gray-500">
                      Batch
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedUser.batch ||
                        "Not provided"}
                    </p>
                  </div>
                </div>

              </div>

              {/* Booking */}
              <div className="rounded-xl bg-green-50 p-5">

                <div className="flex items-center gap-3">

                  <CalendarDays
                    size={20}
                    className="text-green-800"
                  />

                  <div>

                    <p className="text-xs text-green-700">
                      Total Bookings
                    </p>

                    <p className="mt-1 text-2xl font-bold text-green-900">
                      {getUserBookingCount(
                        selectedUser.id
                      )}
                    </p>

                  </div>

                </div>

              </div>

              {/* Notification info */}
              <div className="flex gap-3 rounded-xl bg-blue-50 p-4">

                <Bell
                  size={20}
                  className="mt-0.5 shrink-0 text-blue-700"
                />

                <p className="text-sm leading-6 text-blue-800">
                  When the account status changes,
                  the user automatically receives a
                  notification. The account itself is
                  never deleted.
                </p>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 border-t border-gray-200 p-6">

              <button
                type="button"
                onClick={() =>
                  setSelectedUser(null)
                }
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>

              {selectedUser.status ===
              "active" ? (
                <button
                  type="button"
                  onClick={() => {
                    changeUserStatus(
                      selectedUser.id,
                      "inactive"
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <UserX size={17} />
                  Deactivate User
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    changeUserStatus(
                      selectedUser.id,
                      "active"
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
                >
                  <UserCheck size={17} />
                  Activate User
                </button>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default AdminUsers;

