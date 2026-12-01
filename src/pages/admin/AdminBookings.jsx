import { useEffect, useMemo, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { fetchAllBookings, getErrorMessage, setBookingStatus, toMediaUrl } from "../../api/client";
>>>>>>> origin/master
=======
import { fetchAllBookings, getErrorMessage, setBookingStatus, toMediaUrl } from "../../api/client";
>>>>>>> 94515b4 (full backend)

import {
  CalendarDays,
  Clock3,
  Users,
  MapPin,
  CheckCircle2,
  XCircle,
  Eye,
  ClipboardList,
  User,
  Mail,
  GraduationCap,
  Building2,
} from "lucide-react";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] =
    useState(null);

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================================
  // LOAD BOOKINGS
  // =========================================================

  const loadBookings = () => {
    let storedBookings = [];

    try {
      storedBookings =
        JSON.parse(
          localStorage.getItem("bookings")
        ) || [];
    } catch {
      storedBookings = [];
    }

    const activeBookings =
      storedBookings.filter(
        (booking) =>
          booking.status !== "Cancelled"
      );

    setBookings(
      [...activeBookings].sort(
        (a, b) =>
          Number(b.id) -
          Number(a.id)
      )
    );
  };

  // =========================================================
  // INITIAL LOAD + SYNC
  // =========================================================

  useEffect(() => {
    loadBookings();

    const handleBookingsUpdated = () => {
      loadBookings();
    };

    const handleStorageChange = (event) => {
      if (event.key === "bookings") {
        loadBookings();
      }
    };

    window.addEventListener(
      "bookingsUpdated",
      handleBookingsUpdated
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "bookingsUpdated",
        handleBookingsUpdated
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, []);

=======
=======
>>>>>>> 94515b4 (full backend)
  // Load booking requests from MySQL.
  const loadBookings = async () => {
    try {
      const rows = await fetchAllBookings();
      setBookings(rows);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    loadBookings();
    const interval = window.setInterval(loadBookings, 20000);
    return () => window.clearInterval(interval);
  }, []);

  const [error, setError] = useState("");

<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  // =========================================================
  // FILTER
  // =========================================================

  const filteredBookings = useMemo(() => {
    if (filter === "All") {
      return bookings;
    }

    return bookings.filter(
      (booking) =>
        booking.status === filter
    );
  }, [bookings, filter]);

  // =========================================================
  // GET BOOKING SLOTS
  // =========================================================

  const getBookingSlots = (booking) => {
    if (
      Array.isArray(
        booking?.selectedSlots
      ) &&
      booking.selectedSlots.length > 0
    ) {
      return booking.selectedSlots.map(
        (slot, index) => ({
          id:
            slot.id ||
            `selected-${index}`,
          label:
            slot.label ||
            `${slot.start} - ${slot.end}`,
          startTime:
            slot.start ||
            slot.startTime ||
            "",
          endTime:
            slot.end ||
            slot.endTime ||
            "",
        })
      );
    }

    if (
      Array.isArray(
        booking?.timeSlots
      ) &&
      booking.timeSlots.length > 0
    ) {
      return booking.timeSlots;
    }

    if (
      booking?.startTime &&
      booking?.endTime
    ) {
      return [
        {
          id: "legacy-slot",
          label: `${booking.startTime} - ${booking.endTime}`,
          startTime:
            booking.startTime,
          endTime:
            booking.endTime,
        },
      ];
    }

    if (booking?.timeSlot) {
      return [
        {
          id: "legacy-timeslot",
          label: booking.timeSlot,
          startTime:
            booking.startTime || "",
          endTime:
            booking.endTime || "",
        },
      ];
    }

    return [];
  };

  // =========================================================
  // SLOT LABEL
  // =========================================================

  const getSlotLabel = (slot) => {
    if (!slot) {
      return "Time not provided";
    }

    if (slot.label) {
      return slot.label;
    }

    if (
      slot.startTime &&
      slot.endTime
    ) {
      return `${slot.startTime} - ${slot.endTime}`;
    }

    return "Time not provided";
  };

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================================
  // TIME TEXT
  // =========================================================

  const getBookingTimeText = (booking) => {
    const slots =
      getBookingSlots(booking);

    if (slots.length === 0) {
      return "Time not provided";
    }

    return slots
      .map((slot) =>
        getSlotLabel(slot)
      )
      .join(", ");
  };

  // =========================================================
  // TIME OVERLAP
  // =========================================================

  const isTimeOverlapping = (
    start1,
    end1,
    start2,
    end2
  ) => {
    if (
      !start1 ||
      !end1 ||
      !start2 ||
      !end2
    ) {
      return false;
    }

    return (
      start1 < end2 &&
      end1 > start2
    );
  };

  // =========================================================
  // CONFLICT
  // =========================================================

  const hasBookingConflict = (
    targetBooking,
    existingBooking
  ) => {
    if (
      Number(
        existingBooking.auditoriumId
      ) !==
      Number(
        targetBooking.auditoriumId
      )
    ) {
      return false;
    }

    if (
      existingBooking.date !==
      targetBooking.date
    ) {
      return false;
    }

    if (
      existingBooking.status !==
      "Approved"
    ) {
      return false;
    }

    const targetSlots =
      getBookingSlots(
        targetBooking
      );

    const existingSlots =
      getBookingSlots(
        existingBooking
      );

    return targetSlots.some(
      (targetSlot) =>
        existingSlots.some(
          (existingSlot) =>
            isTimeOverlapping(
              targetSlot.startTime,
              targetSlot.endTime,
              existingSlot.startTime,
              existingSlot.endTime
            )
        )
    );
  };

  // =========================================================
  // CREATE NOTIFICATION
  // =========================================================

  const createBookingNotification = (
    booking,
    newStatus
  ) => {
    if (
      booking?.userId ===
        undefined ||
      booking?.userId === null
    ) {
      return;
    }

    let notifications = [];

    try {
      notifications =
        JSON.parse(
          localStorage.getItem(
            "notifications"
          )
        ) || [];
    } catch {
      notifications = [];
    }

    const isApproved =
      newStatus === "Approved";

    const slotText =
      getBookingTimeText(
        booking
      );

    const notification = {
      id:
        Date.now() +
        Math.floor(
          Math.random() * 1000
        ),

      userId:
        booking.userId,

      title: isApproved
        ? "Booking Approved"
        : "Booking Rejected",

      message: isApproved
        ? `Your booking request for "${booking.eventTitle}" at ${booking.auditoriumName} on ${booking.date} for ${slotText} has been approved.`
        : `Your booking request for "${booking.eventTitle}" at ${booking.auditoriumName} on ${booking.date} for ${slotText} has been rejected.`,

      type: isApproved
        ? "success"
        : "error",

      read: false,

      createdAt:
        new Date().toISOString(),

      bookingId:
        booking.id,

      eventTitle:
        booking.eventTitle || "",

      auditoriumName:
        booking.auditoriumName ||
        "",

      date:
        booking.date || "",

      selectedSlots:
        booking.selectedSlots ||
        [],

      startTime:
        booking.startTime ||
        "",

      endTime:
        booking.endTime ||
        "",
    };

    localStorage.setItem(
      "notifications",
      JSON.stringify([
        notification,
        ...notifications,
      ])
    );

    window.dispatchEvent(
      new Event(
        "notificationsUpdated"
      )
    );
  };

  // =========================================================
  // UPDATE BOOKING STATUS
  // =========================================================

  const updateBookingStatus = (
    bookingId,
    newStatus
  ) => {
    let currentBookings = [];

    try {
      currentBookings =
        JSON.parse(
          localStorage.getItem(
            "bookings"
          )
        ) || [];
    } catch {
      currentBookings = [];
    }

    const targetBooking =
      currentBookings.find(
        (booking) =>
          Number(booking.id) ===
          Number(bookingId)
      );

    if (!targetBooking) {
      return;
    }

    // =======================================================
    // APPROVE
    // =======================================================

    if (
      newStatus === "Approved"
    ) {
      const conflict =
        currentBookings.some(
          (existingBooking) => {
            if (
              Number(
                existingBooking.id
              ) ===
              Number(
                targetBooking.id
              )
            ) {
              return false;
            }

            return hasBookingConflict(
              targetBooking,
              existingBooking
            );
          }
        );

      if (conflict) {
        alert(
          "Cannot approve this request because one or more selected time slots are already occupied by another approved booking."
        );

        return;
      }
    }

    // =======================================================
    // UPDATE
    // =======================================================

    const updatedBookings =
      currentBookings.map(
        (booking) =>
          Number(booking.id) ===
          Number(bookingId)
            ? {
                ...booking,
                status:
                  newStatus,
                eventCreated:
                  newStatus ===
                  "Approved",
                eventId:
                  newStatus ===
                  "Approved"
                    ? `booking-${booking.id}`
                    : null,
                updatedAt:
                  new Date().toISOString(),
              }
            : booking
      );

    localStorage.setItem(
      "bookings",
      JSON.stringify(
        updatedBookings
      )
    );

    // =======================================================
    // NOTIFICATION
    // =======================================================

    if (
      newStatus === "Approved" ||
      newStatus === "Rejected"
    ) {
      createBookingNotification(
        targetBooking,
        newStatus
      );
    }

    // =======================================================
    // UPDATE APP
    // =======================================================

    window.dispatchEvent(
      new Event(
        "bookingsUpdated"
      )
    );

    // =======================================================
    // UPDATE ADMIN LIST
    // =======================================================

    const activeBookings =
      updatedBookings.filter(
        (booking) =>
          booking.status !==
          "Cancelled"
      );

    setBookings(
      [...activeBookings].sort(
        (a, b) =>
          Number(b.id) -
          Number(a.id)
      )
    );

    // =======================================================
    // UPDATE MODAL
    // =======================================================

    const updatedBooking =
      updatedBookings.find(
        (booking) =>
          Number(booking.id) ===
          Number(bookingId)
      );

    setSelectedBooking(
      updatedBooking || null
    );
=======
=======
>>>>>>> 94515b4 (full backend)
  // The backend validates conflicts, updates status, and creates the user notification transactionally.
  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      const result = await setBookingStatus(bookingId, newStatus);
      await loadBookings();
      setSelectedBooking(result.booking || null);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      window.alert(message);
    }
  };

  const getBookingPeriod = (booking) => {
    const start = booking.startDate || booking.date;
    const end = booking.endDate || booking.bookingEndDate || start;
    return end && end !== start ? `${start} – ${end}` : start || "Date not provided";
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  // =========================================================
  // STATUS STYLE
  // =========================================================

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

  // =========================================================
  // STATS
  // =========================================================

  const totalBookings =
    bookings.length;

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Pending"
    ).length;

  const approvedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Approved"
    ).length;

  const rejectedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Rejected"
    ).length;

  // =========================================================
  // UI
  // =========================================================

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

      {/* HEADER */}

      <div>

        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Administration
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Booking Requests
        </h1>

        <p className="mt-2 text-gray-600">
          Review and manage auditorium
          booking requests submitted
          by students.
        </p>

      </div>

      {/* STATS */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Requests
          </p>

          <p className="mt-2 text-3xl font-bold text-gray-900">
            {totalBookings}
          </p>
        </div>

        <div className="rounded-2xl bg-yellow-50 p-5">
          <p className="text-sm text-yellow-700">
            Pending
          </p>

          <p className="mt-2 text-3xl font-bold text-yellow-800">
            {pendingBookings}
          </p>
        </div>

        <div className="rounded-2xl bg-green-50 p-5">
          <p className="text-sm text-green-700">
            Approved
          </p>

          <p className="mt-2 text-3xl font-bold text-green-800">
            {approvedBookings}
          </p>
        </div>

        <div className="rounded-2xl bg-red-50 p-5">
          <p className="text-sm text-red-700">
            Rejected
          </p>

          <p className="mt-2 text-3xl font-bold text-red-800">
            {rejectedBookings}
          </p>
        </div>

      </div>

      {/* FILTERS */}

      <div className="flex flex-wrap gap-2">

        {[
          "All",
          "Pending",
          "Approved",
          "Rejected",
        ].map((status) => (

          <button
            key={status}
            type="button"
            onClick={() =>
              setFilter(status)
            }
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              filter === status
                ? "bg-green-800 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {status}
          </button>

        ))}

      </div>

      {/* BOOKINGS */}

      <div className="space-y-4">

        {filteredBookings.length ===
        0 ? (

          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

            <ClipboardList
              size={40}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              No booking requests
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              There are no requests
              under this filter.
            </p>

          </div>

        ) : (

          filteredBookings.map(
            (booking) => {

              const slots =
                getBookingSlots(
                  booking
                );

              return (
                <div
                  key={booking.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >

                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center gap-3">

                        <h2 className="text-xl font-bold text-gray-900">
                          {booking.eventTitle ||
                            "Untitled Event"}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>

                      </div>

                      <p className="mt-2 font-medium text-green-800">
                        {booking.auditoriumName ||
                          "Venue not provided"}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">

                        <div className="flex items-center gap-2">
                          <CalendarDays
                            size={16}
                            className="text-green-700"
                          />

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
                        </div>

                        <div className="flex items-start gap-2">

                          <Clock3
                            size={16}
                            className="mt-0.5 shrink-0 text-green-700"
                          />

                          <div className="flex flex-wrap gap-2">

                            {slots.length >
                            0 ? (
                              slots.map(
                                (
                                  slot,
                                  index
                                ) => (
                                  <span
                                    key={
                                      slot.id ||
                                      index
                                    }
                                    className="rounded-lg bg-green-50 px-2.5 py-1 text-xs font-medium text-green-800"
                                  >
                                    {getSlotLabel(
                                      slot
                                    )}
                                  </span>
                                )
                              )
                            ) : (
                              <span>
                                Time not provided
                              </span>
                            )}

                          </div>

                        </div>

                        <div className="flex items-center gap-2">

                          <Users
                            size={16}
                            className="text-green-700"
                          />

                          {booking.attendees ||
                            0}{" "}
                          attendees

                        </div>

                        <div className="flex items-center gap-2">

                          <MapPin
                            size={16}
                            className="text-green-700"
                          />

                          {booking.auditoriumLocation ||
                            "Location not provided"}

                        </div>

                      </div>

                      <div className="mt-5 flex items-center gap-3">

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50">

                          <User
                            size={17}
                            className="text-green-800"
                          />

                        </div>

                        <div>

                          <p className="text-sm font-semibold text-gray-800">
                            {booking.userName ||
                              "Unknown User"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {booking.userEmail ||
                              "Email not provided"}
                          </p>

                        </div>

                      </div>

                    </div>

                    <div className="flex flex-wrap gap-2 xl:w-64 xl:justify-end">

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedBooking(
                            booking
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <Eye size={17} />
                        View
                      </button>

                      {booking.status ===
                        "Pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              updateBookingStatus(
                                booking.id,
                                "Rejected"
                              )
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                          >
                            <XCircle
                              size={17}
                            />
                            Reject
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateBookingStatus(
                                booking.id,
                                "Approved"
                              )
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-4 py-2 text-sm font-semibold text-white hover:bg-green-900"
                          >
                            <CheckCircle2
                              size={17}
                            />
                            Approve
                          </button>
                        </>
                      )}

                    </div>

                  </div>

                </div>
              );
            }
          )

        )}

      </div>

      {/* MODAL */}

      {selectedBooking && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() =>
            setSelectedBooking(null)
          }
        >

          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="flex items-start justify-between border-b border-gray-200 p-6">

              <div>

                <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                  Booking Request
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {selectedBooking.eventTitle ||
                    "Untitled Event"}
                </h2>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedBooking(null)
                }
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <XCircle size={22} />
              </button>

            </div>

            <div className="space-y-7 p-6">

              <section>

                <h3 className="font-semibold text-gray-900">
                  Booking Information
                </h3>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">

                  <div className="flex gap-3">

                    <Building2
                      size={18}
                      className="mt-1 text-green-800"
                    />

                    <div>

                      <p className="text-xs text-gray-500">
                        Venue
                      </p>

                      <p className="mt-1 font-medium text-gray-800">
                        {selectedBooking.auditoriumName ||
                          "Not provided"}
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-3">

                    <MapPin
                      size={18}
                      className="mt-1 text-green-800"
                    />

                    <div>

                      <p className="text-xs text-gray-500">
                        Location
                      </p>

                      <p className="mt-1 font-medium text-gray-800">
                        {selectedBooking.auditoriumLocation ||
                          "Not provided"}
                      </p>

                    </div>

                  </div>

                  <div>

                    <p className="text-xs text-gray-500">
                      Date
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
<<<<<<< HEAD
<<<<<<< HEAD
                      {selectedBooking.date ||
                        "Not provided"}
=======
                      {getBookingPeriod(selectedBooking)}
>>>>>>> origin/master
=======
                      {getBookingPeriod(selectedBooking)}
>>>>>>> 94515b4 (full backend)
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-500">
                      Attendees
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
                      {selectedBooking.attendees ||
                        "Not provided"}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-500">
                      Status
                    </p>

                    <span
                      className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        selectedBooking.status
                      )}`}
                    >
                      {selectedBooking.status}
                    </span>

                  </div>

                  <div>

                    <p className="text-xs text-gray-500">
                      Category
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
                      {selectedBooking.category ||
                        "Campus Event"}
                    </p>

                  </div>

                </div>

                <div className="mt-5">

                  <div className="flex items-center gap-2">

                    <Clock3
                      size={18}
                      className="text-green-800"
                    />

                    <h4 className="font-medium text-gray-800">
                      Selected Time Slots
                    </h4>

                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">

                    {getBookingSlots(
                      selectedBooking
                    ).length > 0 ? (
                      getBookingSlots(
                        selectedBooking
                      ).map(
                        (
                          slot,
                          index
                        ) => (
                          <div
                            key={
                              slot.id ||
                              index
                            }
                            className="rounded-xl bg-green-50 px-4 py-2 text-sm font-medium text-green-800"
                          >
                            {getSlotLabel(
                              slot
                            )}
                          </div>
                        )
                      )
                    ) : (
                      <p className="text-sm text-gray-500">
                        No time slots provided.
                      </p>
                    )}

                  </div>

                </div>

              </section>

              <section>

                <h3 className="font-semibold text-gray-900">
                  Event Purpose
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {selectedBooking.purpose ||
                    "No purpose provided."}
                </p>

              </section>

              <section>

                <h3 className="font-semibold text-gray-900">
                  Organization
                </h3>

                <p className="mt-3 font-medium text-gray-800">
                  {selectedBooking.organizer ||
                    "Not provided"}
                </p>

              </section>

              <section>

                <h3 className="font-semibold text-gray-900">
                  Applicant Information
                </h3>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">

                  <div className="flex items-center gap-3">

                    <User
                      size={18}
                      className="text-green-800"
                    />

                    <div>

                      <p className="text-xs text-gray-500">
                        Name
                      </p>

                      <p className="font-medium text-gray-800">
                        {selectedBooking.userName ||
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

                      <p className="break-all font-medium text-gray-800">
                        {selectedBooking.userEmail ||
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
                        Department / Batch
                      </p>

                      <p className="font-medium text-gray-800">
                        {selectedBooking.userDepartment ||
                          selectedBooking.userBatch ||
                          "Not provided"}
                      </p>

                    </div>

                  </div>

                  <div>

                    <p className="text-xs text-gray-500">
                      Registration Number
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
                      {selectedBooking.userRegistrationNumber ||
                        "Not provided"}
                    </p>

                  </div>

                </div>

              </section>

              <section>

                <h3 className="font-semibold text-gray-900">
                  Event Poster
                </h3>

                {selectedBooking.posterUrl ? (

                  <img
<<<<<<< HEAD
<<<<<<< HEAD
                    src={
                      selectedBooking.posterUrl
                    }
=======
                    src={toMediaUrl(selectedBooking.posterUrl)}
>>>>>>> origin/master
=======
                    src={toMediaUrl(selectedBooking.posterUrl)}
>>>>>>> 94515b4 (full backend)
                    alt={
                      selectedBooking.eventTitle ||
                      "Event poster"
                    }
                    className="mt-3 max-h-96 w-full rounded-2xl bg-gray-50 object-contain"
                  />

                ) : selectedBooking.venuePoster ? (

                  <img
                    src={
                      selectedBooking.venuePoster
                    }
                    alt={
                      selectedBooking.eventTitle ||
                      "Venue"
                    }
                    className="mt-3 max-h-96 w-full rounded-2xl bg-gray-50 object-contain"
                  />

                ) : selectedBooking.posterName ? (

                  <div className="mt-3 rounded-xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-700">
                      {
                        selectedBooking.posterName
                      }
                    </p>
                  </div>

                ) : (

                  <p className="mt-3 text-sm text-gray-500">
                    No poster uploaded.
                  </p>

                )}

              </section>

            </div>

            {selectedBooking.status ===
              "Pending" && (

              <div className="flex justify-end gap-3 border-t border-gray-200 p-6">

                <button
                  type="button"
                  onClick={() =>
                    updateBookingStatus(
                      selectedBooking.id,
                      "Rejected"
                    )
                  }
                  className="rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100"
                >
                  Reject
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateBookingStatus(
                      selectedBooking.id,
                      "Approved"
                    )
                  }
                  className="rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
                >
                  Approve Request
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminBookings;