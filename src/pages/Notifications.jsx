import { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
import {
  Bell,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Trash2,
  Check,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  const getCurrentUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("currentUser")
      );
    } catch {
      return null;
    }
  };

  // ==========================================
  // LOAD NOTIFICATIONS
  // ==========================================

  const loadNotifications = () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      setNotifications([]);
      return;
    }

    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem("notifications")
        ) || [];
    } catch {
      allNotifications = [];
    }

    const userNotifications =
      allNotifications
        .filter(
          (notification) =>
            String(notification.userId) ===
            String(currentUser.id)
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );

    setNotifications(userNotifications);
  };

  // ==========================================
  // INITIAL LOAD + REAL-TIME UPDATE
  // ==========================================

  useEffect(() => {
    loadNotifications();

    // Same-tab update
    const handleNotificationsUpdated = () => {
      loadNotifications();
    };

    // Cross-tab update
    const handleStorageChange = (event) => {
      if (
        event.key === "notifications" ||
        event.key === "currentUser"
      ) {
        loadNotifications();
      }
    };

    // Current user updated
    const handleUserUpdated = () => {
      loadNotifications();
    };

    window.addEventListener(
      "notificationsUpdated",
      handleNotificationsUpdated
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    window.addEventListener(
      "userUpdated",
      handleUserUpdated
    );

    return () => {
      window.removeEventListener(
        "notificationsUpdated",
        handleNotificationsUpdated
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "userUpdated",
        handleUserUpdated
      );
    };
  }, []);

  // ==========================================
  // SAVE NOTIFICATIONS
  // ==========================================

  const saveNotifications = (notifications) => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    window.dispatchEvent(
      new Event("notificationsUpdated")
    );
  };

  // ==========================================
  // MARK AS READ
  // ==========================================

  const markAsRead = (notificationId) => {
    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem("notifications")
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.map(
        (notification) =>
          String(notification.id) ===
          String(notificationId)
            ? {
                ...notification,
                read: true,
              }
            : notification
      );

    saveNotifications(updatedNotifications);
  };

  // ==========================================
  // MARK ALL AS READ
  // ==========================================

  const markAllAsRead = () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      return;
    }

    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem("notifications")
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.map(
        (notification) =>
          String(notification.userId) ===
          String(currentUser.id)
            ? {
                ...notification,
                read: true,
              }
            : notification
      );

    saveNotifications(updatedNotifications);
  };

  // ==========================================
  // DELETE ONE NOTIFICATION
  // ==========================================

  const deleteNotification = (
    notificationId
  ) => {
    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem("notifications")
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.filter(
        (notification) =>
          String(notification.id) !==
          String(notificationId)
      );

    saveNotifications(updatedNotifications);
  };

  // ==========================================
  // CLEAR ALL USER NOTIFICATIONS
  // ==========================================

  const clearAllNotifications = () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      return;
    }

    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem("notifications")
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.filter(
        (notification) =>
          String(notification.userId) !==
          String(currentUser.id)
      );

    saveNotifications(updatedNotifications);
  };

  // ==========================================
  // NOTIFICATION ICON
  // ==========================================
=======
=======
>>>>>>> 94515b4 (full backend)
import { Bell, CheckCircle2, XCircle, AlertTriangle, Info, Trash2, Check } from "lucide-react";
import { clearNotificationsApi, deleteNotificationApi, fetchNotifications, getErrorMessage, markAllNotificationsRead, markNotificationRead } from "../api/client";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");

  const loadNotifications = async () => {
    try { setNotifications(await fetchNotifications()); setError(""); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    loadNotifications();
    const handleUpdate = () => loadNotifications();
    window.addEventListener("notificationsUpdated", handleUpdate);
    return () => window.removeEventListener("notificationsUpdated", handleUpdate);
  }, []);

  const markAsRead = async (id) => {
    try { await markNotificationRead(id); await loadNotifications(); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  const markAllAsRead = async () => {
    try { await markAllNotificationsRead(); await loadNotifications(); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  const deleteNotification = async (id) => {
    try { await deleteNotificationApi(id); await loadNotifications(); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  const clearAllNotifications = async () => {
    try { await clearNotificationsApi(); await loadNotifications(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  // NOTIFICATION ICON

<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success":
        return (
          <CheckCircle2
            size={21}
            className="text-green-600"
          />
        );

      case "error":
        return (
          <XCircle
            size={21}
            className="text-red-600"
          />
        );

      case "warning":
        return (
          <AlertTriangle
            size={21}
            className="text-yellow-600"
          />
        );

      default:
        return (
          <Info
            size={21}
            className="text-blue-600"
          />
        );
    }
  };

<<<<<<< HEAD
<<<<<<< HEAD
  // ==========================================
  // DATE FORMAT
  // ==========================================
=======
  
  // DATE FORMAT
 
>>>>>>> origin/master
=======
  
  // DATE FORMAT
 
>>>>>>> 94515b4 (full backend)

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleString(
      "en-BD",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );
  };

<<<<<<< HEAD
<<<<<<< HEAD
  // ==========================================
  // UNREAD COUNT
  // ==========================================

=======
  // UNREAD COUNT
 
>>>>>>> origin/master
=======
  // UNREAD COUNT
 
>>>>>>> 94515b4 (full backend)
  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length;

<<<<<<< HEAD
<<<<<<< HEAD
  // ==========================================
  // UI
  // ==========================================
=======
 
  // UI
 
>>>>>>> origin/master
=======
 
  // UI
 
>>>>>>> 94515b4 (full backend)

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-6">

        {/* HEADER */}

        <div className="mb-8">
          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
              <Bell
                size={25}
                className="text-green-800"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Notifications
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Stay updated about your bookings
                and account.
              </p>
            </div>

          </div>
        </div>

<<<<<<< HEAD
<<<<<<< HEAD
=======
        {error && <div role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

>>>>>>> origin/master
=======
        {error && <div role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

>>>>>>> 94515b4 (full backend)
        {/* ACTION BAR */}

        {notifications.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-gray-500">
              {unreadCount} unread notification
              {unreadCount !== 1
                ? "s"
                : ""}
            </p>

            <div className="flex gap-2">

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <Check size={16} />
                  Mark all as read
                </button>
              )}

              <button
                type="button"
                onClick={
                  clearAllNotifications
                }
                className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
              >
                <Trash2 size={16} />
                Clear all
              </button>

            </div>
          </div>
        )}

        {/* NOTIFICATIONS */}

        {notifications.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-20 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Bell
                size={30}
                className="text-gray-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-800">
              No notifications
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              You are all caught up!
            </p>

          </div>
        ) : (
          <div className="space-y-3">

            {notifications.map(
              (notification) => (
                <div
                  key={notification.id}
                  className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                    notification.read
                      ? "border-gray-200"
                      : "border-green-200 bg-green-50/30"
                  }`}
                >

                  <div className="flex gap-4">

                    {/* ICON */}

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        notification.type ===
                        "success"
                          ? "bg-green-100"
                          : notification.type ===
                            "error"
                          ? "bg-red-100"
                          : notification.type ===
                            "warning"
                          ? "bg-yellow-100"
                          : "bg-blue-100"
                      }`}
                    >
                      {getNotificationIcon(
                        notification.type
                      )}
                    </div>

                    {/* CONTENT */}

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div>

                          <div className="flex items-center gap-2">

                            <h2
                              className={`font-semibold ${
                                notification.read
                                  ? "text-gray-800"
                                  : "text-gray-900"
                              }`}
                            >
                              {
                                notification.title
                              }
                            </h2>

                            {!notification.read && (
                              <span className="h-2 w-2 rounded-full bg-green-600" />
                            )}

                          </div>

                          <p className="mt-2 text-sm leading-6 text-gray-600">
                            {
                              notification.message
                            }
                          </p>

                          <p className="mt-2 text-xs text-gray-400">
                            {formatDate(
                              notification.createdAt
                            )}
                          </p>

                        </div>

                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() =>
                            deleteNotification(
                              notification.id
                            )
                          }
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete notification"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                      {/* MARK READ */}

                      {!notification.read && (
                        <button
                          type="button"
                          onClick={() =>
                            markAsRead(
                              notification.id
                            )
                          }
                          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-900"
                        >
                          <Check size={14} />
                          Mark as read
                        </button>
                      )}

                    </div>
                  </div>
                </div>
              )
            )}

          </div>
        )}
      </div>
    </main>
  );
};

export default Notifications;