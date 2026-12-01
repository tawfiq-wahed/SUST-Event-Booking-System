<<<<<<< HEAD
<<<<<<< HEAD
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  HiBars3,
  HiXMark,
  HiBell,
} from "react-icons/hi2";

import {
  FaArrowRight,
  FaUser,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";

import { useEffect, useState } from "react";

import Button from "../ui/buttons";

const Navbar = () => {
  const [isOpen, setIsOpen] =
    useState(false);

  const [notifications, setNotifications] =
    useState([]);

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(false);

  const navigate = useNavigate();

  // ==========================================
  // CURRENT USER
  // ==========================================

  const [currentUser, setCurrentUser] =
    useState(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "currentUser"
          )
        );
      } catch {
        return null;
      }
    });

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  const getCurrentUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem(
          "currentUser"
        )
      );
    } catch {
      return null;
    }
  };

  // ==========================================
  // LOAD USER NOTIFICATIONS
  // ==========================================

  const loadNotifications = () => {
    const user = getCurrentUser();

    if (!user) {
      setNotifications([]);
      return;
    }

    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem(
            "notifications"
          )
        ) || [];
    } catch {
      allNotifications = [];
    }

    const userNotifications =
      allNotifications
        .filter(
          (notification) =>
            String(
              notification.userId
            ) ===
            String(user.id)
        )
        .sort(
          (a, b) =>
            new Date(
              b.createdAt || 0
            ) -
            new Date(
              a.createdAt || 0
            )
        );

    setNotifications(
      userNotifications
    );
  };

  // ==========================================
  // INITIAL LOAD + SYNC
  // ==========================================

  useEffect(() => {
    loadNotifications();

    // Same-tab notification update
    const handleNotificationsUpdated =
      () => {
        loadNotifications();
      };

    // Cross-tab update
    const handleStorageChange = (
      event
    ) => {
      if (
        event.key ===
          "notifications" ||
        event.key === "currentUser"
      ) {
        loadNotifications();

        if (
          event.key === "currentUser"
        ) {
          try {
            setCurrentUser(
              event.newValue
                ? JSON.parse(
                    event.newValue
                  )
                : null
            );
          } catch {
            setCurrentUser(null);
          }
        }
      }
    };

    window.addEventListener(
      "notificationsUpdated",
      handleNotificationsUpdated
    );

    window.addEventListener(
      "storage",
      handleStorageChange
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
    };
  }, []);

  // ==========================================
  // USER UPDATED
  // ==========================================

  useEffect(() => {
    const handleUserUpdated = () => {
      const updatedUser =
        getCurrentUser();

      setCurrentUser(
        updatedUser
      );

      loadNotifications();
    };

    window.addEventListener(
      "userUpdated",
      handleUserUpdated
    );

    return () => {
      window.removeEventListener(
        "userUpdated",
        handleUserUpdated
      );
    };
  }, []);

  // ==========================================
  // UNREAD COUNT
  // ==========================================

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length;

  // ==========================================
  // NAV LINK STYLE
  // ==========================================

  const navLinkStyle = ({
    isActive,
  }) =>
    isActive
      ? "text-green-800 font-semibold"
      : "text-gray-900 hover:text-green-600 transition";

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem(
      "currentUser"
    );

=======
=======
>>>>>>> 94515b4 (full backend)
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiBars3, HiXMark, HiBell } from "react-icons/hi2";
import { FaArrowRight, FaUser, FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import Button from "../ui/buttons";
import { deleteNotificationApi, fetchCurrentUser, fetchNotifications, markAllNotificationsRead, markNotificationRead } from "../../api/client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  const loadNotifications = async () => {
    if (!localStorage.getItem("token")) { setNotifications([]); return; }
    try { setNotifications(await fetchNotifications()); }
    catch { setNotifications([]); }
  };

  useEffect(() => {
    let active = true;
    if (localStorage.getItem("token")) {
      fetchCurrentUser().then((user) => { if (active) setCurrentUser(user); })
        .catch(() => { localStorage.removeItem("token"); if (active) setCurrentUser(null); });
      loadNotifications();
    }
    const handleNotificationsUpdated = () => loadNotifications();
    const handleUserUpdated = () => {
      if (localStorage.getItem("token")) fetchCurrentUser().then((user) => active && setCurrentUser(user)).catch(() => {});
    };
    window.addEventListener("notificationsUpdated", handleNotificationsUpdated);
    window.addEventListener("userUpdated", handleUserUpdated);
    return () => {
      active = false;
      window.removeEventListener("notificationsUpdated", handleNotificationsUpdated);
      window.removeEventListener("userUpdated", handleUserUpdated);
    };
  }, []);

  const unreadCount = notifications.filter((notification) => !notification.read).length;
  const navLinkStyle = ({ isActive }) => isActive ? "text-green-800 font-semibold" : "text-gray-900 hover:text-green-600 transition";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser"); // remove legacy cached profile from older versions
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    setCurrentUser(null);
    setNotifications([]);
    setShowNotifications(false);
    setIsOpen(false);
<<<<<<< HEAD
<<<<<<< HEAD

    window.dispatchEvent(
      new Event("userUpdated")
    );

    navigate("/");
  };

  // ==========================================
  // MARK ONE AS READ
  // ==========================================

  const markAsRead = (
    notificationId
  ) => {
    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem(
            "notifications"
          )
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.map(
        (notification) =>
          String(
            notification.id
          ) ===
          String(notificationId)
            ? {
                ...notification,
                read: true,
              }
            : notification
      );

    localStorage.setItem(
      "notifications",
      JSON.stringify(
        updatedNotifications
      )
    );

    loadNotifications();

    window.dispatchEvent(
      new Event("notificationsUpdated")
    );
  };

  // ==========================================
  // MARK ALL AS READ
  // ==========================================

  const markAllAsRead = () => {
    if (!currentUser) {
      return;
    }

    let allNotifications = [];

    try {
      allNotifications =
        JSON.parse(
          localStorage.getItem(
            "notifications"
          )
        ) || [];
    } catch {
      allNotifications = [];
    }

    const updatedNotifications =
      allNotifications.map(
        (notification) =>
          String(
            notification.userId
          ) ===
          String(currentUser.id)
            ? {
                ...notification,
                read: true,
              }
            : notification
      );

    localStorage.setItem(
      "notifications",
      JSON.stringify(
        updatedNotifications
      )
    );

    loadNotifications();

    window.dispatchEvent(
      new Event("notificationsUpdated")
    );
  };

=======
=======
>>>>>>> 94515b4 (full backend)
    navigate("/login", { replace: true });
  };

  const markAsRead = async (notificationId) => {
    try { await markNotificationRead(notificationId); await loadNotifications(); }
    catch { /* API source remains authoritative; the notifications page shows request errors. */ }
  };
  const markAllAsRead = async () => {
    try { await markAllNotificationsRead(); await loadNotifications(); }
    catch { /* No local data is modified on failure. */ }
  };
  const deleteNotification = async (notificationId) => {
    try { await deleteNotificationApi(notificationId); await loadNotifications(); }
    catch { /* No local data is modified on failure. */ }
  };
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  // ==========================================
  // NOTIFICATION ICON
  // ==========================================

  const getNotificationIcon = (
    type
  ) => {
    switch (type) {
      case "success":
        return (
          <FaCheckCircle className="text-green-600" />
        );

      case "warning":
        return (
          <FaExclamationTriangle className="text-yellow-600" />
        );

      case "error":
        return (
          <FaTimesCircle className="text-red-600" />
        );

      default:
        return (
          <FaInfoCircle className="text-blue-600" />
        );
    }
  };

  // ==========================================
  // NOTIFICATION BACKGROUND
  // ==========================================

  const getNotificationBackground = (
    type,
    read
  ) => {
    if (read) {
      return "bg-white";
    }

    switch (type) {
      case "success":
        return "bg-green-50";

      case "warning":
        return "bg-yellow-50";

      case "error":
        return "bg-red-50";

      default:
        return "bg-blue-50";
    }
  };

  // ==========================================
  // TIME FORMAT
  // ==========================================

  const formatNotificationTime = (
    date
  ) => {
    if (!date) {
      return "";
    }

    const notificationDate =
      new Date(date);

    if (
      Number.isNaN(
        notificationDate.getTime()
      )
    ) {
      return "";
    }

    const now = new Date();

    const difference =
      now.getTime() -
      notificationDate.getTime();

    const minutes = Math.floor(
      difference /
        (1000 * 60)
    );

    const hours = Math.floor(
      difference /
        (1000 * 60 * 60)
    );

    const days = Math.floor(
      difference /
        (1000 * 60 * 60 * 24)
    );

    if (minutes < 1) {
      return "Just now";
    }

    if (minutes < 60) {
      return `${minutes}m ago`;
    }

    if (hours < 24) {
      return `${hours}h ago`;
    }

    if (days < 7) {
      return `${days}d ago`;
    }

    return notificationDate.toLocaleDateString();
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <nav className="relative z-50 border-b border-gray-200 bg-white">

      {/* ======================================
          MAIN NAVBAR
      ====================================== */}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}

        <Link
          to="/"
          onClick={() => {
            setIsOpen(false);
            setShowNotifications(
              false
            );
          }}
        >
         <div className="flex items-center gap-4">
          <div className="h-10 w-10">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXd2hEN0IblCMqMqnsvII1E0wbX8AYSMjYpepe6AS2ew&s" alt="sustlogo"/>
          </div>

          <h1 className="text-xl font-bold text-black">
            SUST Auditorium & Ground
            Booking System
          </h1>
          </div>
        </Link>

        {/* ====================================
            DESKTOP MENU
        ==================================== */}

        <div className="hidden items-center gap-8 md:flex">

          <NavLink
            className={navLinkStyle}
            to="/"
          >
            Home
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/event"
          >
            Events
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/venues"
          >
            Venues
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/about"
          >
            About
          </NavLink>

          {currentUser && (
            <NavLink
              className={navLinkStyle}
              to="/my-bookings"
            >
              My Bookings
            </NavLink>
          )}

        </div>

        {/* ====================================
            DESKTOP AUTH
        ==================================== */}

        <div className="hidden items-center gap-3 md:flex">

          {!currentUser ? (
            <Link to="/register">

              <Button
                variant="primary"
                className="flex items-center gap-2"
              >
                Register

                <FaArrowRight className="text-sm" />
              </Button>

            </Link>
          ) : (
            <>

              {/* NOTIFICATION */}

              <div className="relative">

                <button
                  type="button"
                  onClick={() =>
                    setShowNotifications(
                      (prev) => !prev
                    )
                  }
                  className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-green-50 hover:text-green-800"
                >

                  <HiBell className="text-2xl" />

                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                      {unreadCount > 9
                        ? "9+"
                        : unreadCount}
                    </span>
                  )}

                </button>

                {/* DROPDOWN */}

                {showNotifications && (
                  <div className="absolute right-0 top-12 w-96 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

                    {/* HEADER */}

                    <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">

                      <div>

                        <h3 className="font-bold text-gray-900">
                          Notifications
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {unreadCount ===
                          0
                            ? "You're all caught up"
                            : `${unreadCount} unread notification${
                                unreadCount >
                                1
                                  ? "s"
                                  : ""
                              }`}
                        </p>

                      </div>

                      {unreadCount >
                        0 && (
                        <button
                          type="button"
                          onClick={
                            markAllAsRead
                          }
                          className="text-xs font-semibold text-green-700 hover:text-green-900"
                        >
                          Mark all read
                        </button>
                      )}

                    </div>

                    {/* LIST */}

                    <div className="max-h-[420px] overflow-y-auto">

                      {notifications.length ===
                      0 ? (
                        <div className="px-6 py-12 text-center">

                          <HiBell className="mx-auto text-4xl text-gray-300" />

                          <p className="mt-3 font-medium text-gray-700">
                            No notifications
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            You'll see booking
                            updates here.
                          </p>

                        </div>
                      ) : (
                        notifications.map(
                          (
                            notification
                          ) => (
                            <button
                              key={
                                notification.id
                              }
                              type="button"
                              onClick={() => {
                                if (
                                  !notification.read
                                ) {
                                  markAsRead(
                                    notification.id
                                  );
                                }
                              }}
                              className={`flex w-full gap-3 border-b border-gray-100 px-5 py-4 text-left transition hover:bg-gray-50 ${getNotificationBackground(
                                notification.type,
                                notification.read
                              )}`}
                            >

                              {/* ICON */}

                              <div className="mt-1 shrink-0 text-lg">
                                {getNotificationIcon(
                                  notification.type
                                )}
                              </div>

                              {/* CONTENT */}

                              <div className="min-w-0 flex-1">

                                <div className="flex items-start justify-between gap-2">

                                  <p
                                    className={`text-sm ${
                                      notification.read
                                        ? "font-medium text-gray-700"
                                        : "font-bold text-gray-900"
                                    }`}
                                  >
                                    {
                                      notification.title
                                    }
                                  </p>

                                  {!notification.read && (
                                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-600" />
                                  )}

                                </div>

                                <p className="mt-1 text-xs leading-5 text-gray-600">
                                  {
                                    notification.message
                                  }
                                </p>

                                <p className="mt-2 text-[11px] text-gray-400">
                                  {formatNotificationTime(
                                    notification.createdAt
                                  )}
                                </p>

                              </div>

                            </button>
                          )
                        )
                      )}

                    </div>

                    {/* FOOTER */}

                    {notifications.length >
                      0 && (
                      <div className="border-t border-gray-200 px-5 py-3">

                        <button
                          type="button"
                          onClick={() => {
                            setShowNotifications(
                              false
                            );

                            navigate(
                              "/notifications"
                            );
                          }}
                          className="w-full text-center text-sm font-semibold text-green-800 hover:text-green-900"
                        >
                          View all notifications
                        </button>

                      </div>
                    )}

                  </div>
                )}

              </div>

              {/* USER */}

              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 transition hover:bg-green-50"
              >

                <FaUser className="text-green-800" />

                <span className="font-medium text-gray-700">
                  {currentUser.name}
                </span>

              </Link>

              {/* LOGOUT */}

              <Button
                variant="danger"
                onClick={handleLogout}
              >
                Logout
              </Button>

            </>
          )}

        </div>

        {/* ====================================
            MOBILE BUTTONS
        ==================================== */}

        <div className="flex items-center gap-2 md:hidden">

          {/* MOBILE BELL */}

          {currentUser && (
            <button
              type="button"
              onClick={() =>
                setShowNotifications(
                  (prev) => !prev
                )
              }
              className="relative rounded-full p-2 text-gray-700 hover:bg-green-50"
            >

              <HiBell className="text-2xl" />

              {unreadCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                  {unreadCount > 9
                    ? "9+"
                    : unreadCount}
                </span>
              )}

            </button>
          )}

          {/* MENU */}

          <button
            type="button"
            className="text-3xl"
            onClick={() =>
              setIsOpen(
                (prev) => !prev
              )
            }
          >
            {isOpen ? (
              <HiXMark />
            ) : (
              <HiBars3 />
            )}
          </button>

        </div>

      </div>

      {/* ======================================
          MOBILE NOTIFICATIONS
      ====================================== */}

      {showNotifications && (
        <div className="border-t border-gray-200 bg-white md:hidden">

          <div className="p-4">

            <div className="mb-3 flex items-center justify-between">

              <div>

                <h3 className="font-bold text-gray-900">
                  Notifications
                </h3>

                <p className="text-xs text-gray-500">
                  {unreadCount} unread
                </p>

              </div>

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={
                    markAllAsRead
                  }
                  className="text-xs font-semibold text-green-700"
                >
                  Mark all read
                </button>
              )}

            </div>

            <div className="max-h-80 overflow-y-auto rounded-xl border border-gray-200">

              {notifications.length ===
              0 ? (
                <div className="px-5 py-8 text-center">

                  <HiBell className="mx-auto text-3xl text-gray-300" />

                  <p className="mt-2 text-sm font-medium text-gray-700">
                    No notifications
                  </p>

                </div>
              ) : (
                notifications.map(
                  (notification) => (
                    <button
                      key={
                        notification.id
                      }
                      type="button"
                      onClick={() => {
                        if (
                          !notification.read
                        ) {
                          markAsRead(
                            notification.id
                          );
                        }
                      }}
                      className={`flex w-full gap-3 border-b border-gray-100 p-4 text-left ${getNotificationBackground(
                        notification.type,
                        notification.read
                      )}`}
                    >

                      <div className="mt-1">
                        {getNotificationIcon(
                          notification.type
                        )}
                      </div>

                      <div className="flex-1">

                        <p className="text-sm font-semibold text-gray-800">
                          {
                            notification.title
                          }
                        </p>

                        <p className="mt-1 text-xs leading-5 text-gray-600">
                          {
                            notification.message
                          }
                        </p>

                        <p className="mt-1 text-[11px] text-gray-400">
                          {formatNotificationTime(
                            notification.createdAt
                          )}
                        </p>

                      </div>

                      {!notification.read && (
                        <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                      )}

                    </button>
                  )
                )
              )}

            </div>

            {notifications.length >
              0 && (
              <button
                type="button"
                onClick={() => {
                  setShowNotifications(
                    false
                  );

                  navigate(
                    "/notifications"
                  );
                }}
                className="mt-3 w-full rounded-xl bg-green-50 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-100"
              >
                View all notifications
              </button>
            )}

          </div>

        </div>
      )}

      {/* ======================================
          MOBILE MENU
      ====================================== */}

      {isOpen && (
        <div className="flex flex-col gap-4 bg-white p-6 shadow-lg md:hidden">

          <NavLink
            className={navLinkStyle}
            to="/"
            onClick={() =>
              setIsOpen(false)
            }
          >
            Home
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/event"
            onClick={() =>
              setIsOpen(false)
            }
          >
            Events
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/venues"
            onClick={() =>
              setIsOpen(false)
            }
          >
            Venues
          </NavLink>

          <NavLink
            className={navLinkStyle}
            to="/about"
            onClick={() =>
              setIsOpen(false)
            }
          >
            About
          </NavLink>

          {currentUser && (
            <NavLink
              className={navLinkStyle}
              to="/my-bookings"
              onClick={() =>
                setIsOpen(false)
              }
            >
              My Bookings
            </NavLink>
          )}

          {!currentUser ? (
            <Link
              to="/register"
              onClick={() =>
                setIsOpen(false)
              }
            >
              <Button
                variant="primary"
                className="ml-0 flex w-full items-center justify-center gap-2"
              >
                Register

                <FaArrowRight className="text-sm" />
              </Button>
            </Link>
          ) : (
            <>
              {/* USER */}

              <Link
                to="/profile"
                onClick={() =>
                  setIsOpen(false)
                }
                className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-3 transition hover:bg-green-50"
              >

                <FaUser className="text-green-800" />

                <div>

                  <p className="font-medium text-gray-700">
                    {currentUser.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    View Profile
                  </p>

                </div>

              </Link>

              {/* LOGOUT */}

              <Button
                variant="danger"
                className="ml-0 w-full"
                onClick={handleLogout}
              >
                Logout
              </Button>

            </>
          )}

        </div>
      )}

    </nav>
  );
};

export default Navbar;