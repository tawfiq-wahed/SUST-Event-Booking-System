import { useEffect, useMemo, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock3,
  CircleAlert,
  CalendarDays,
} from "lucide-react";

import auditoriumData from "../data/auditoriumData";

const TIME_SLOTS = [
  {
    start: "09:00",
    end: "11:00",
    label: "09:00 AM - 11:00 AM",
  },
  {
    start: "11:00",
    end: "13:00",
    label: "11:00 AM - 01:00 PM",
  },
  {
    start: "13:00",
    end: "15:00",
    label: "01:00 PM - 03:00 PM",
  },
  {
    start: "15:00",
    end: "17:00",
    label: "03:00 PM - 05:00 PM",
  },
  {
    start: "17:00",
    end: "19:00",
    label: "05:00 PM - 07:00 PM",
  },
  {
    start: "19:00",
    end: "21:00",
    label: "07:00 PM - 09:00 PM",
  },
];
=======
=======
>>>>>>> 94515b4 (full backend)
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, Users, MapPin, CheckCircle2 } from "lucide-react";
import { createBooking, fetchCurrentUser, fetchVenue, getErrorMessage, toMediaUrl } from "../api/client";

const FULL_DAY = [{ start: "09:00", end: "21:00", label: "09:00 AM - 09:00 PM (Full Day)" }];
const CATEGORIES = ["Campus Event", "Cultural", "Festival", "Sports", "Technology", "Workshop", "Career"];

const localToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const readAsDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error("Could not read the selected poster."));
  reader.readAsDataURL(file);
});

const getDaysInRange = (from, to) => {
  if (!from || !to || to < from) return [];
  const dates = [];
  const cursor = new Date(`${from}T12:00:00`);
  const last = new Date(`${to}T12:00:00`);
  while (cursor <= last) {
    dates.push(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
};
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

const Booking = () => {
  const { auditoriumId } = useParams();
  const navigate = useNavigate();
<<<<<<< HEAD
<<<<<<< HEAD

  // =========================================================
  // AUDITORIUM
  // =========================================================

  const auditorium = auditoriumData.find(
    (item) => item.id === Number(auditoriumId)
  );

  // =========================================================
  // STATE
  // =========================================================

  const [currentUser, setCurrentUser] = useState(null);

  const [selectedDate, setSelectedDate] = useState("");

  const [currentMonth, setCurrentMonth] = useState(
    new Date()
  );

  const [selectedSlots, setSelectedSlots] = useState([]);

  const [formData, setFormData] = useState({
    eventTitle: "",
    organizer: "",
    attendees: "",
    purpose: "",
    poster: null,
    category: "Campus Event",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // =========================================================
  // TODAY
  // =========================================================

  const getToday = () => {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // =========================================================
  // LOAD CURRENT USER
  // =========================================================

  useEffect(() => {
    let storedUser = null;

    try {
      storedUser = JSON.parse(
        localStorage.getItem("currentUser")
      );
    } catch {
      storedUser = null;
    }

    if (!storedUser) {
      navigate("/login");
      return;
    }

    setCurrentUser(storedUser);
    setSelectedDate(getToday());
  }, [navigate]);

  // =========================================================
  // DATE HELPERS
  // =========================================================

  const formatDate = (date) => {
    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const monthName = currentMonth.toLocaleString(
    "default",
    {
      month: "long",
      year: "numeric",
    }
  );

  // =========================================================
  // CALENDAR DAYS
  // =========================================================

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (
      let day = 1;
      day <= daysInMonth;
      day++
    ) {
      days.push(
        new Date(year, month, day)
      );
    }

    return days;
  }, [currentMonth]);

  // =========================================================
  // CALENDAR NAVIGATION
  // =========================================================

  const previousMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1
      )
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
      )
    );
  };

  // =========================================================
  // PAST DATE
  // =========================================================

  const isPastDate = (date) => {
    if (!date) return false;

    return formatDate(date) < getToday();
  };

  // =========================================================
  // CHOOSE DATE
  // =========================================================

  const chooseDate = (date) => {
    if (!date || isPastDate(date)) {
      return;
    }

    const formattedDate = formatDate(date);

    setSelectedDate(formattedDate);
    setSelectedSlots([]);
    setError("");
    setSuccess("");
  };

  // =========================================================
  // GET BOOKINGS
  // =========================================================

  const getBookings = () => {
    try {
      return (
        JSON.parse(
          localStorage.getItem("bookings")
        ) || []
      );
    } catch {
      return [];
    }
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
    return (
      start1 < end2 &&
      end1 > start2
    );
  };

  // =========================================================
  // SLOT STATUS
  // =========================================================

  const getSlotStatus = (slot) => {
    if (!selectedDate || !auditorium) {
      return "available";
    }

    const bookings = getBookings();

    const activeBookings =
      bookings.filter(
        (booking) =>
          Number(booking.auditoriumId) ===
            Number(auditorium.id) &&
          booking.date === selectedDate &&
          booking.status !== "Rejected" &&
          booking.status !== "Cancelled"
      );

    const hasApprovedBooking =
      activeBookings.some(
        (booking) =>
          booking.status === "Approved" &&
          isTimeOverlapping(
            slot.start,
            slot.end,
            booking.startTime,
            booking.endTime
          )
      );

    if (hasApprovedBooking) {
      return "booked";
    }

    const hasPendingRequest =
      activeBookings.some(
        (booking) =>
          booking.status === "Pending" &&
          isTimeOverlapping(
            slot.start,
            slot.end,
            booking.startTime,
            booking.endTime
          )
      );

    if (hasPendingRequest) {
      return "requested";
    }

    return "available";
  };

  // =========================================================
  // SELECT / UNSELECT SLOTS
  // =========================================================

  const chooseSlot = (slot) => {
    const status = getSlotStatus(slot);

    if (status !== "available") {
      return;
    }

    const alreadySelected =
      selectedSlots.some(
        (item) =>
          item.start === slot.start &&
          item.end === slot.end
      );

    if (alreadySelected) {
      setSelectedSlots((prev) =>
        prev.filter(
          (item) =>
            item.start !== slot.start ||
            item.end !== slot.end
        )
      );
    } else {
      setSelectedSlots((prev) =>
        [...prev, slot].sort(
          (a, b) =>
            a.start.localeCompare(b.start)
        )
      );
    }

    setError("");
    setSuccess("");
  };

  // =========================================================
  // SELECTED SLOT SUMMARY
  // =========================================================

  const selectedSlotSummary = useMemo(() => {
    if (!selectedSlots.length) {
      return null;
    }

    const sortedSlots = [...selectedSlots].sort(
      (a, b) =>
        a.start.localeCompare(b.start)
    );

    return {
      startTime: sortedSlots[0].start,

      endTime:
        sortedSlots[
          sortedSlots.length - 1
        ].end,

      label: sortedSlots
        .map((slot) => slot.label)
        .join(" + "),

      slots: sortedSlots,
    };
  }, [selectedSlots]);

  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      files,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files
        ? files[0]
        : value,
    }));

    setError("");
    setSuccess("");
  };

  // =========================================================
  // SUBMIT BOOKING
  // =========================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (!selectedDate) {
      setError(
        "Please select a booking date."
      );
      return;
    }

    if (!selectedSlots.length) {
      setError(
        "Please select at least one available time slot."
      );
      return;
    }

    const unavailableSlot =
      selectedSlots.find(
        (slot) =>
          getSlotStatus(slot) !==
          "available"
      );

    if (unavailableSlot) {
      setSelectedSlots((prev) =>
        prev.filter(
          (slot) =>
            getSlotStatus(slot) ===
            "available"
        )
      );

      setError(
        "One of your selected time slots is no longer available. Please select again."
      );

      return;
    }

    if (
      !formData.eventTitle.trim() ||
      !formData.organizer.trim() ||
      !formData.attendees ||
      !formData.purpose.trim()
    ) {
      setError(
        "Please fill in all required fields."
      );
      return;
    }

    const attendeeCount =
      Number(formData.attendees);

    if (attendeeCount < 1) {
      setError(
        "Expected attendees must be at least 1."
      );
      return;
    }

    if (
      attendeeCount >
      auditorium.capacity
    ) {
      setError(
        `This auditorium can accommodate a maximum of ${auditorium.capacity} people.`
      );
      return;
    }

    // =======================================================
    // EXISTING BOOKINGS
    // =======================================================

    const existingBookings =
      getBookings();

    // =======================================================
    // FINAL CONFLICT CHECK
    // =======================================================

    const conflict =
      existingBookings.some(
        (booking) => {
          if (
            Number(booking.auditoriumId) !==
            Number(auditorium.id)
          ) {
            return false;
          }

          if (
            booking.date !==
            selectedDate
          ) {
            return false;
          }

          if (
            booking.status ===
              "Rejected" ||
            booking.status ===
              "Cancelled"
          ) {
            return false;
          }

          return selectedSlots.some(
            (slot) =>
              isTimeOverlapping(
                slot.start,
                slot.end,
                booking.startTime,
                booking.endTime
              )
          );
        }
      );

    if (conflict) {
      setSelectedSlots([]);

      setError(
        "Someone has already requested or booked one of your selected time slots. Please select another slot."
      );

      return;
    }

    setIsSubmitting(true);

    // =======================================================
    // NEW BOOKING
    // =======================================================

    const newBooking = {
      id: Date.now(),

      // USER
      userId: currentUser.id,

      userName:
        currentUser.name || "",

      userRegistrationNumber:
        currentUser.registrationNumber ||
        "",

      userEmail:
        currentUser.email || "",

      userDepartment:
        currentUser.department || "",

      userBatch:
        currentUser.batch || "",

      userRole:
        currentUser.role || "student",

      // AUDITORIUM
      auditoriumId:
        auditorium.id,

      auditoriumName:
        auditorium.name,

      auditoriumLocation:
        auditorium.location,

      auditoriumCapacity:
        auditorium.capacity,

      auditoriumImage:
        auditorium.image || null,

      // EVENT
      eventTitle:
        formData.eventTitle.trim(),

      organizer:
        formData.organizer.trim(),

      category:
        formData.category || "Campus Event",

      date:
        selectedDate,

      startTime:
        selectedSlotSummary.startTime,

      endTime:
        selectedSlotSummary.endTime,

      timeSlot:
        selectedSlotSummary.label,

      selectedSlots:
        selectedSlotSummary.slots.map(
          (slot) => ({
            start: slot.start,
            end: slot.end,
            label: slot.label,
          })
        ),

      attendees:
        attendeeCount,

      purpose:
        formData.purpose.trim(),

      // POSTER
      posterName:
        formData.poster
          ? formData.poster.name
          : null,

      posterUrl: null,

      // Venue image fallback
      venuePoster:
        auditorium.image || null,

      // STATUS
      status: "Pending",

      // EVENT
      eventCreated: false,

      eventId: null,

      createdAt:
        new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        "bookings",
        JSON.stringify([
          ...existingBookings,
          newBooking,
        ])
      );

      window.dispatchEvent(
        new Event("bookingsUpdated")
      );

      setSuccess(
        "Booking request submitted successfully!"
      );

      setSelectedSlots([]);

      setFormData({
        eventTitle: "",
        organizer: "",
        attendees: "",
        purpose: "",
        poster: null,
        category: "Campus Event",
      });

      setTimeout(() => {
        navigate("/my-bookings");
      }, 1200);
    } catch {
      setError(
        "Something went wrong while submitting your booking request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================
  // AUDITORIUM NOT FOUND
  // =========================================================

  if (!auditorium) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-green-800">
            Auditorium Not Found
          </h1>

          <p className="mt-3 text-gray-700">
            The auditorium you are trying to
            book does not exist.
          </p>

          <Link
            to="/venues"
            className="mt-6 inline-block rounded-full bg-green-800 px-6 py-3 font-medium text-white transition hover:bg-green-900"
          >
            Back to Venues
          </Link>
        </div>
      </main>
    );
  }

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-white py-12">

      <div className="mx-auto max-w-6xl px-6">

        <Link
          to="/venues"
          className="text-sm font-medium text-green-800 hover:underline"
        >
          ← Back to Venues
        </Link>

        <div className="mb-10 mt-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-green-800">
            Venue Booking
          </p>

          <h1 className="mt-2 text-4xl font-bold text-green-800">
            Book {auditorium.name}
          </h1>

          <p className="mt-3 max-w-2xl text-gray-700">
            Select a date and one or more available
            time slots, then submit your event
            booking request.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">

          {/* =================================================
              LEFT
          ================================================= */}

          <div className="space-y-6">

            {/* AUDITORIUM */}

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

              <img
                src={auditorium.image}
                alt={auditorium.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-gray-900">
                  {auditorium.name}
                </h2>

                <div className="mt-3 flex flex-wrap gap-5 text-sm text-gray-600">

                  <span>
                    Capacity:{" "}
                    <strong className="text-gray-800">
                      {auditorium.capacity}
                    </strong>
                  </span>

                  <span>
                    Location:{" "}
                    <strong className="text-gray-800">
                      {auditorium.location}
                    </strong>
                  </span>

                </div>

              </div>
            </div>

            {/* CALENDAR */}

            <div className="rounded-2xl bg-white p-6 shadow-lg">

              <div className="mb-5 flex items-center gap-3">

                <div className="rounded-lg bg-green-50 p-2">
                  <CalendarDays
                    size={20}
                    className="text-green-800"
                  />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Select Date
                  </h2>

                  <p className="text-sm text-gray-500">
                    Choose your event date
                  </p>
                </div>

              </div>

              <div className="mb-5 flex items-center justify-between">

                <button
                  type="button"
                  onClick={previousMonth}
                  className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-green-800"
                >
                  <ChevronLeft size={20} />
                </button>

                <h3 className="font-semibold text-gray-900">
                  {monthName}
                </h3>

                <button
                  type="button"
                  onClick={nextMonth}
                  className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-green-800"
                >
                  <ChevronRight size={20} />
                </button>

              </div>

              <div className="mb-2 grid grid-cols-7 text-center text-xs font-semibold text-gray-500">

                {[
                  "Sun",
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                ].map((day) => (
                  <div
                    key={day}
                    className="py-2"
                  >
                    {day}
                  </div>
                ))}

              </div>

              <div className="grid grid-cols-7 gap-1">

                {calendarDays.map(
                  (date, index) => {

                    if (!date) {
                      return (
                        <div
                          key={`empty-${index}`}
                          className="h-10"
                        />
                      );
                    }

                    const formatted =
                      formatDate(date);

                    const selected =
                      formatted ===
                      selectedDate;

                    const past =
                      isPastDate(date);

                    const today =
                      formatted ===
                      getToday();

                    return (
                      <button
                        key={formatted}
                        type="button"
                        disabled={past}
                        onClick={() =>
                          chooseDate(date)
                        }
                        className={`
                          relative h-10 rounded-lg text-sm font-medium transition
                          ${
                            past
                              ? "cursor-not-allowed text-gray-300"
                              : selected
                              ? "bg-green-800 text-white"
                              : "text-gray-700 hover:bg-green-50 hover:text-green-800"
                          }
                        `}
                      >
                        {date.getDate()}

                        {today &&
                          !selected && (
                            <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-green-800" />
                          )}
                      </button>
                    );
                  }
                )}

              </div>

              <div className="mt-5 rounded-xl bg-green-50 px-4 py-3">

                <p className="text-xs text-gray-500">
                  Selected date
                </p>

                <p className="mt-1 font-semibold text-green-800">

                  {selectedDate
                    ? new Date(
                        `${selectedDate}T00:00:00`
                      ).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )
                    : "Choose a date"}

                </p>

              </div>

            </div>

            {/* TIME SLOTS */}

            <div className="rounded-2xl bg-white p-6 shadow-lg">

              <div className="mb-5">

                <h2 className="text-xl font-bold text-gray-900">
                  Available Time Slots
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select one or more slots for your event.
                </p>

              </div>

              <div className="mb-5 flex flex-wrap gap-4 text-xs">

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-600" />
                  <span className="text-gray-600">
                    Available
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span className="text-gray-600">
                    Requested
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="text-gray-600">
                    Booked
                  </span>
                </div>

              </div>

              <div className="space-y-3">

                {TIME_SLOTS.map(
                  (slot) => {

                    const status =
                      getSlotStatus(slot);

                    const selected =
                      selectedSlots.some(
                        (item) =>
                          item.start ===
                            slot.start &&
                          item.end ===
                            slot.end
                      );

                    return (
                      <button
                        key={slot.start}
                        type="button"
                        disabled={
                          status !==
                          "available"
                        }
                        onClick={() =>
                          chooseSlot(slot)
                        }
                        className={`
                          w-full rounded-xl border p-4 text-left transition
                          ${
                            status ===
                            "available"
                              ? selected
                                ? "border-green-800 bg-green-50 ring-2 ring-green-800/20"
                                : "border-gray-200 hover:border-green-700 hover:bg-green-50"
                              : status ===
                                "requested"
                              ? "cursor-not-allowed border-yellow-200 bg-yellow-50"
                              : "cursor-not-allowed border-red-200 bg-red-50"
                          }
                        `}
                      >

                        <div className="flex items-center justify-between">

                          <div className="flex items-center gap-3">

                            <Clock3
                              size={19}
                              className={
                                status ===
                                "available"
                                  ? "text-green-800"
                                  : status ===
                                    "requested"
                                  ? "text-yellow-600"
                                  : "text-red-500"
                              }
                            />

                            <div>

                              <p className="font-semibold text-gray-800">
                                {slot.label}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">

                                {status ===
                                "available"
                                  ? selected
                                    ? "Selected"
                                    : "Available for booking"
                                  : status ===
                                    "requested"
                                  ? "Someone already requested this slot"
                                  : "This slot has already been booked"}

                              </p>

                            </div>

                          </div>

                          {status ===
                            "available" &&
                            selected && (
                              <CheckCircle2
                                size={22}
                                className="text-green-800"
                              />
                            )}

                          {status ===
                            "requested" && (
                            <CircleAlert
                              size={21}
                              className="text-yellow-600"
                            />
                          )}

                          {status ===
                            "booked" && (
                            <CircleAlert
                              size={21}
                              className="text-red-500"
                            />
                          )}

                        </div>

                      </button>
                    );
                  }
                )}

              </div>

              <div className="mt-5 rounded-xl bg-gray-50 p-4">

                <p className="text-xs text-gray-500">
                  Selected time slots
                </p>

                {selectedSlots.length ? (
                  <div className="mt-2 space-y-1">

                    {selectedSlots.map(
                      (slot) => (
                        <p
                          key={slot.start}
                          className="font-semibold text-green-800"
                        >
                          {slot.label}
                        </p>
                      )
                    )}

                    <p className="pt-2 text-xs text-gray-500">
                      Event time:{" "}
                      {
                        selectedSlotSummary.startTime
                      }{" "}
                      -{" "}
                      {
                        selectedSlotSummary.endTime
                      }
                    </p>

                  </div>
                ) : (
                  <p className="mt-1 font-semibold text-gray-500">
                    Please select at least one slot
                  </p>
                )}

              </div>

            </div>

          </div>

          {/* =================================================
              RIGHT
          ================================================= */}

          <div className="h-fit rounded-2xl bg-white p-7 shadow-lg">

            <h2 className="text-2xl font-bold text-gray-900">
              Booking Information
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Provide the details of your event.
            </p>

            {currentUser && (
              <div className="mt-6 rounded-xl bg-gray-50 p-5">

                <h3 className="font-semibold text-green-800">
                  Requester Information
                </h3>

                <div className="mt-4 space-y-3 text-sm">

                  <div>
                    <p className="text-xs text-gray-500">
                      Name
                    </p>

                    <p className="font-medium text-gray-800">
                      {currentUser.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Registration Number
                    </p>

                    <p className="font-medium text-gray-800">
                      {currentUser.registrationNumber ||
                        "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Email
                    </p>

                    <p className="font-medium text-gray-800">
                      {currentUser.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Department / Batch
                    </p>

                    <p className="font-medium text-gray-800">
                      {currentUser.department ||
                        currentUser.batch ||
                        "Not provided"}
                    </p>
                  </div>

                </div>

              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-6"
            >

              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  {success}
                </div>
              )}

              {/* EVENT TITLE */}

              <div>

                <label
                  htmlFor="eventTitle"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Title
                </label>

                <input
                  id="eventTitle"
                  name="eventTitle"
                  type="text"
                  value={
                    formData.eventTitle
                  }
                  onChange={handleChange}
                  placeholder="e.g. SWE Freshers Orientation"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

              {/* ORGANIZER */}

              <div>

                <label
                  htmlFor="organizer"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Organizer
                </label>

                <input
                  id="organizer"
                  name="organizer"
                  type="text"
                  value={
                    formData.organizer
                  }
                  onChange={handleChange}
                  placeholder="e.g. SUST Software Engineering Club"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Enter the club, organization,
                  department, or group organizing
                  the event.
                </p>

              </div>

              {/* CATEGORY */}

              <div>

                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={
                    formData.category
                  }
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                >
                  <option value="Campus Event">
                    Campus Event
                  </option>

                  <option value="Technology">
                    Technology
                  </option>

                  <option value="Workshop">
                    Workshop
                  </option>

                  <option value="Career">
                    Career
                  </option>
                </select>

              </div>

              {/* ATTENDEES */}

              <div>

                <label
                  htmlFor="attendees"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Expected Attendees
                </label>

                <input
                  id="attendees"
                  name="attendees"
                  type="number"
                  min="1"
                  max={
                    auditorium.capacity
                  }
                  value={
                    formData.attendees
                  }
                  onChange={handleChange}
                  placeholder={`Maximum ${auditorium.capacity} people`}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Auditorium capacity:{" "}
                  {auditorium.capacity}
                </p>

              </div>

              {/* PURPOSE */}

              <div>

                <label
                  htmlFor="purpose"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Description / Purpose
                </label>

                <textarea
                  id="purpose"
                  name="purpose"
                  rows="5"
                  value={
                    formData.purpose
                  }
                  onChange={handleChange}
                  placeholder="Describe the purpose of your event..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

              {/* POSTER */}

              <div>

                <label
                  htmlFor="poster"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Poster{" "}
                  <span className="font-normal text-gray-500">
                    (Optional)
                  </span>
                </label>

                <input
                  id="poster"
                  name="poster"
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-600"
                />

                <p className="mt-2 text-xs text-gray-500">
                  If you don't upload a poster,
                  the auditorium image will be
                  used automatically.
                </p>

              </div>

              {/* SUMMARY */}

              <div className="rounded-xl border border-green-100 bg-green-50 p-5">

                <h3 className="font-semibold text-green-800">
                  Booking Summary
                </h3>

                <div className="mt-4 space-y-2 text-sm text-gray-700">

                  <p>
                    <strong>Venue:</strong>{" "}
                    {auditorium.name}
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {selectedDate ||
                      "Not selected"}
                  </p>

                  <p>
                    <strong>Time:</strong>{" "}
                    {selectedSlotSummary
                      ? `${selectedSlotSummary.startTime} - ${selectedSlotSummary.endTime}`
                      : "Not selected"}
                  </p>

                  <p>
                    <strong>Slots:</strong>{" "}
                    {selectedSlots.length}
                  </p>

                  <p>
                    <strong>Organizer:</strong>{" "}
                    {formData.organizer ||
                      "Not specified"}
                  </p>

                  <p>
                    <strong>Attendees:</strong>{" "}
                    {formData.attendees ||
                      "Not specified"}
                  </p>

                </div>

              </div>

              <button
                type="submit"
                disabled={
                  isSubmitting
                }
                className="w-full rounded-full bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Submitting Request..."
                  : "Submit Booking Request"}
              </button>

              <p className="text-center text-xs text-gray-500">
                Booking requests must be approved
                by the administrator before the
                venue is officially booked.
              </p>

            </form>

          </div>

        </div>

      </div>

=======
=======
>>>>>>> 94515b4 (full backend)
  const [venue, setVenue] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [startDate, setStartDate] = useState(localToday());
  const [endDate, setEndDate] = useState(localToday());
  const [formData, setFormData] = useState({
    eventTitle: "", organizer: "", category: "Campus Event", attendees: "", purpose: "", poster: null,
  });
  const [posterPreview, setPosterPreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([fetchVenue(auditoriumId), fetchCurrentUser()])
      .then(([venueData, userData]) => {
        if (!active) return;
        setVenue(venueData);
        setCurrentUser(userData);
      })
      .catch((err) => {
        if (!active) return;
        if (!localStorage.getItem("token") || err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        } else {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [auditoriumId, navigate]);

  const bookingDates = useMemo(() => getDaysInRange(startDate, endDate), [startDate, endDate]);

  // The preview URL exists only in browser memory. The actual image bytes are sent
  // to the backend and stored in the booking row in MySQL.
  useEffect(() => () => {
    if (posterPreview.startsWith("blob:")) URL.revokeObjectURL(posterPreview);
  }, [posterPreview]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (name === "poster") {
      const file = files?.[0] || null;
      if (file && !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
        setError("Please select a JPG, PNG, WEBP, or GIF image.");
        event.target.value = "";
        setFormData((prev) => ({ ...prev, poster: null }));
        setPosterPreview("");
        return;
      }
      if (file && file.size > 5 * 1024 * 1024) {
        setError("Poster image must be 5 MB or smaller.");
        event.target.value = "";
        setFormData((prev) => ({ ...prev, poster: null }));
        setPosterPreview("");
        return;
      }
      setFormData((prev) => ({ ...prev, poster: file }));
      setPosterPreview(file ? URL.createObjectURL(file) : "");
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setError("");
    setSuccess("");
  };

  const handleStartDate = (value) => {
    setStartDate(value);
    if (endDate < value) setEndDate(value);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!currentUser) {
      navigate("/login", { replace: true });
      return;
    }
    if (!startDate || !endDate || endDate < startDate) {
      setError("Please select a valid start and end date.");
      return;
    }
    if (bookingDates.length > 31) {
      setError("A single booking can cover up to 31 consecutive days.");
      return;
    }
    if (!formData.eventTitle.trim() || !formData.organizer.trim() || !formData.purpose.trim() || !formData.attendees) {
      setError("Please complete all required event details.");
      return;
    }
    const attendeeCount = Number(formData.attendees);
    if (!Number.isInteger(attendeeCount) || attendeeCount < 1 || attendeeCount > Number(venue.capacity)) {
      setError(`Expected attendees must be between 1 and ${venue.capacity}.`);
      return;
    }

    setSubmitting(true);
    try {
      const posterData = formData.poster ? await readAsDataUrl(formData.poster) : null;
      const result = await createBooking({
        auditoriumId: venue.id,
        eventTitle: formData.eventTitle.trim(),
        organizer: formData.organizer.trim(),
        category: formData.category,
        startDate,
        endDate,
        selectedSlots: FULL_DAY,
        attendees: attendeeCount,
        purpose: formData.purpose.trim(),
        posterData,
      });
      setSuccess(result.message || "Your booking request was sent to the administrator.");
      setTimeout(() => navigate("/my-bookings", { replace: true }), 900);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <main className="mx-auto max-w-5xl px-6 py-20 text-center text-gray-600">Loading venue and account information…</main>;
  if (!venue) return <main className="mx-auto max-w-3xl px-6 py-20 text-center"><h1 className="text-3xl font-bold text-green-800">Venue not found</h1><p className="mt-3 text-gray-600">This venue may have been removed or is unavailable.</p><Link to="/venues" className="mt-6 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white">Back to venues</Link></main>;

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Link to={`/venues/${venue.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-800"><ArrowLeft size={17} /> Back to venue</Link>
        <div className="mt-6 grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img src={toMediaUrl(venue.image)} alt={venue.name} className="h-64 w-full object-cover" />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">Booking venue</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">{venue.name}</h1>
              <div className="mt-5 space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2"><MapPin size={17} /> {venue.location}</p>
                <p className="flex items-center gap-2"><Users size={17} /> Maximum capacity: {Number(venue.capacity).toLocaleString()} people</p>
                <p className="flex items-center gap-2"><Clock3 size={17} /> Full Day: 09:00 AM – 09:00 PM</p>
              </div>
              {venue.facilities?.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{venue.facilities.map((item) => <span key={item} className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">{item}</span>)}</div>}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Create a booking request</h2>
            <p className="mt-2 text-sm text-gray-600">Select consecutive dates. All selected dates are submitted to the admin as one request.</p>
            {currentUser && <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm"><p className="font-semibold text-gray-800">{currentUser.name}</p><p className="mt-1 text-gray-500">{currentUser.email} · {currentUser.registrationNumber}</p></div>}
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
              {success && <div role="status" className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-gray-700">Start date<input required type="date" min={localToday()} value={startDate} onChange={(e) => handleStartDate(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 font-normal" /></label>
                <label className="block text-sm font-semibold text-gray-700">End date<input required type="date" min={startDate || localToday()} value={endDate} onChange={(e) => { setEndDate(e.target.value); setError(""); }} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 font-normal" /></label>
              </div>
              <div className="rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-900">
                <div className="flex items-center gap-2 font-semibold"><CalendarDays size={17} /> {bookingDates.length} consecutive day{bookingDates.length === 1 ? "" : "s"} · one admin request</div>
                <p className="mt-1">{startDate} {startDate !== endDate && `to ${endDate}`} · 09:00 AM–09:00 PM each day</p>
              </div>

              <label className="block text-sm font-semibold text-gray-700">Event title<input name="eventTitle" required value={formData.eventTitle} onChange={handleChange} placeholder="e.g. SUST Cultural Festival" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>
              <label className="block text-sm font-semibold text-gray-700">Event organizer<input name="organizer" required value={formData.organizer} onChange={handleChange} placeholder="Club, department, or organization" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>
              <label className="block text-sm font-semibold text-gray-700">Event category<select name="category" value={formData.category} onChange={handleChange} className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-normal">{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
              <label className="block text-sm font-semibold text-gray-700">Expected attendees<input name="attendees" type="number" min="1" max={venue.capacity} required value={formData.attendees} onChange={handleChange} placeholder={`Maximum ${venue.capacity}`} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /><span className="mt-1 block text-xs font-normal text-gray-500">Venue capacity: {Number(venue.capacity).toLocaleString()}</span></label>
              <label className="block text-sm font-semibold text-gray-700">Event description / purpose<textarea name="purpose" rows="4" required value={formData.purpose} onChange={handleChange} placeholder="Describe the event and its purpose…" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 font-normal" /></label>

              <div>
                <label htmlFor="poster" className="block text-sm font-semibold text-gray-700">Event poster <span className="font-normal text-gray-400">(optional)</span></label>
                <input id="poster" name="poster" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} className="mt-2 w-full rounded-xl border border-gray-300 px-3 py-3 text-sm font-normal" />
                <p className="mt-1 text-xs font-normal text-gray-500">JPG, PNG, WEBP, or GIF · maximum 5 MB. The image bytes are saved in MySQL with your booking; admin approval publishes it with the event.</p>
                {posterPreview && <div className="mt-3 overflow-hidden rounded-xl border border-gray-200"><img src={posterPreview} alt="Selected event poster preview" className="max-h-64 w-full object-contain" /></div>}
              </div>

              <div className="rounded-xl border border-gray-200 p-4 text-sm text-gray-600"><p className="flex items-center gap-2 font-semibold text-gray-900"><CheckCircle2 size={17} className="text-green-700" /> Booking summary</p><p className="mt-2"><strong>Venue:</strong> {venue.name}</p><p><strong>Dates:</strong> {startDate} to {endDate}</p><p><strong>Time:</strong> 09:00 AM – 09:00 PM (Full Day)</p><p><strong>Request count:</strong> 1</p></div>
              <button disabled={submitting || venue.availability === "Unavailable"} type="submit" className="w-full rounded-xl bg-green-800 px-5 py-3.5 font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Submitting request…" : "Submit one booking request"}</button>
            </form>
          </section>
        </div>
      </div>
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    </main>
  );
};

<<<<<<< HEAD
<<<<<<< HEAD
export default Booking;
=======
export default Booking;
>>>>>>> origin/master
=======
export default Booking;
>>>>>>> 94515b4 (full backend)
