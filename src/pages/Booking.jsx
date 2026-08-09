
import { useEffect, useMemo, useState } from "react";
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

const Booking = () => {
  const { auditoriumId } = useParams();
  const navigate = useNavigate();

  // --------------------------------------------------
  // Auditorium
  // --------------------------------------------------

  const auditorium = auditoriumData.find(
    (item) => item.id === Number(auditoriumId)
  );

  // --------------------------------------------------
  // State
  // --------------------------------------------------

  const [currentUser, setCurrentUser] = useState(null);

  const [selectedDate, setSelectedDate] = useState("");

  const [currentMonth, setCurrentMonth] = useState(
    new Date()
  );

  const [selectedSlot, setSelectedSlot] = useState(null);

  const [formData, setFormData] = useState({
    eventTitle: "",
    attendees: "",
    purpose: "",
    poster: null,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --------------------------------------------------
  // Get today's date
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Load current user
  // --------------------------------------------------

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!storedUser) {
      navigate("/login");
      return;
    }

    setCurrentUser(storedUser);
    setSelectedDate(getToday());
  }, [navigate]);

  // --------------------------------------------------
  // Date helpers
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Calendar days
  // --------------------------------------------------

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

    // Empty spaces
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days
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

  // --------------------------------------------------
  // Calendar navigation
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Past date
  // --------------------------------------------------

  const isPastDate = (date) => {
    if (!date) return false;

    return formatDate(date) < getToday();
  };

  // --------------------------------------------------
  // Choose date
  // --------------------------------------------------

  const chooseDate = (date) => {
    if (!date || isPastDate(date)) {
      return;
    }

    const formattedDate = formatDate(date);

    setSelectedDate(formattedDate);
    setSelectedSlot(null);
    setError("");
    setSuccess("");
  };

  // --------------------------------------------------
  // Get bookings
  // --------------------------------------------------

  const getBookings = () => {
    return (
      JSON.parse(
        localStorage.getItem("bookings")
      ) || []
    );
  };

  // --------------------------------------------------
  // Time overlap
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Get slot status
  // --------------------------------------------------

  const getSlotStatus = (slot) => {
    if (!selectedDate) {
      return "available";
    }

    const bookings = getBookings();

    // Only bookings for this auditorium/date
    // and not rejected/cancelled
    const activeBookings = bookings.filter(
      (booking) =>
        Number(booking.auditoriumId) ===
          Number(auditorium.id) &&
        booking.date === selectedDate &&
        booking.status !== "Rejected" &&
        booking.status !== "Cancelled"
    );

    // Approved booking has highest priority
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

    // Pending request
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

  // --------------------------------------------------
  // Select slot
  // --------------------------------------------------

  const chooseSlot = (slot) => {
    const status = getSlotStatus(slot);

    if (status !== "available") {
      return;
    }

    setSelectedSlot(slot);
    setError("");
    setSuccess("");
  };

  // --------------------------------------------------
  // Handle input
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Submit booking
  // --------------------------------------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Login check
    if (!currentUser) {
      navigate("/login");
      return;
    }

    // Date
    if (!selectedDate) {
      setError(
        "Please select a booking date."
      );
      return;
    }

    // Slot
    if (!selectedSlot) {
      setError(
        "Please select an available time slot."
      );
      return;
    }

    // Check slot again
    const currentStatus =
      getSlotStatus(selectedSlot);

    if (currentStatus !== "available") {
      setSelectedSlot(null);

      setError(
        "This time slot is no longer available. Please select another slot."
      );

      return;
    }

    // Required fields
    if (
      !formData.eventTitle.trim() ||
      !formData.attendees ||
      !formData.purpose.trim()
    ) {
      setError(
        "Please fill in all required fields."
      );
      return;
    }

    // Attendee count
    const attendeeCount =
      Number(formData.attendees);

    if (attendeeCount < 1) {
      setError(
        "Expected attendees must be at least 1."
      );
      return;
    }

    // Capacity
    if (
      attendeeCount >
      auditorium.capacity
    ) {
      setError(
        `This auditorium can accommodate a maximum of ${auditorium.capacity} people.`
      );
      return;
    }

    // Existing bookings
    const existingBookings =
      getBookings();

    // Final conflict check
    const conflict =
      existingBookings.some(
        (booking) => {
          // Different auditorium
          if (
            Number(booking.auditoriumId) !==
            Number(auditorium.id)
          ) {
            return false;
          }

          // Different date
          if (
            booking.date !==
            selectedDate
          ) {
            return false;
          }

          // Rejected/cancelled don't block
          if (
            booking.status ===
              "Rejected" ||
            booking.status ===
              "Cancelled"
          ) {
            return false;
          }

          // Check overlap
          return isTimeOverlapping(
            selectedSlot.start,
            selectedSlot.end,
            booking.startTime,
            booking.endTime
          );
        }
      );

    if (conflict) {
      setSelectedSlot(null);

      setError(
        "Someone has already requested or booked this time slot. Please select another slot."
      );

      return;
    }

    setIsSubmitting(true);

    // --------------------------------------------------
    // New booking
    // --------------------------------------------------

    const newBooking = {
      id: Date.now(),

      // User
      userId: currentUser.id,

      userName:
        currentUser.name,

      userRegistrationNumber:
        currentUser.registrationNumber ||
        "",

      userEmail:
        currentUser.email,

      userDepartment:
        currentUser.department ||
        "",

      userBatch:
        currentUser.batch ||
        "",

      userRole:
        currentUser.role ||
        "student",

      // Auditorium
      auditoriumId:
        auditorium.id,

      auditoriumName:
        auditorium.name,

      auditoriumLocation:
        auditorium.location,

      auditoriumCapacity:
        auditorium.capacity,

      // Event
      eventTitle:
        formData.eventTitle.trim(),

      date: selectedDate,

      startTime:
        selectedSlot.start,

      endTime:
        selectedSlot.end,

      timeSlot:
        selectedSlot.label,

      attendees:
        attendeeCount,

      purpose:
        formData.purpose.trim(),

      posterName:
        formData.poster
          ? formData.poster.name
          : null,

      // Status
      status: "Pending",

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

      setSuccess(
        "Booking request submitted successfully!"
      );

      setSelectedSlot(null);

      setFormData({
        eventTitle: "",
        attendees: "",
        purpose: "",
        poster: null,
      });

      // Redirect
      setTimeout(() => {
        navigate("/my-bookings");
      }, 1200);
    } catch (error) {
      setError(
        "Something went wrong while submitting your booking request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // --------------------------------------------------
  // Auditorium not found
  // --------------------------------------------------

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

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-white py-12">

      <div className="mx-auto max-w-6xl px-6">

        {/* Back */}
        <Link
          to="/venues"
          className="text-sm font-medium text-green-800 hover:underline"
        >
          ← Back to Venues
        </Link>

        {/* Header */}
        <div className="mb-10 mt-5">

          <p className="text-sm font-semibold uppercase tracking-wider text-green-800">
            Venue Booking
          </p>

          <h1 className="mt-2 text-4xl font-bold text-green-800">
            Book {auditorium.name}
          </h1>

          <p className="mt-3 max-w-2xl text-gray-700">
            Select a date and available time slot,
            then submit your event booking request.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">

          {/* ================================================= */}
          {/* LEFT SIDE */}
          {/* ================================================= */}

          <div className="space-y-6">

            {/* Auditorium */}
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

            {/* ================================================= */}
            {/* CALENDAR */}
            {/* ================================================= */}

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

              {/* Month navigation */}
              <div className="mb-5 flex items-center justify-between">

                <button
                  type="button"
                  onClick={previousMonth}
                  className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-green-800"
                >
                  <ChevronLeft size={20} />
                </button>

                <h3 className="font-semibold text-gray-900">
                  {monthName}
                </h3>

                <button
                  type="button"
                  onClick={nextMonth}
                  className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-green-800"
                >
                  <ChevronRight size={20} />
                </button>

              </div>

              {/* Weekdays */}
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

              {/* Calendar */}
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

              {/* Selected date */}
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

            {/* ================================================= */}
            {/* TIME SLOTS */}
            {/* ================================================= */}

            <div className="rounded-2xl bg-white p-6 shadow-lg">

              <div className="mb-5">

                <h2 className="text-xl font-bold text-gray-900">
                  Available Time Slots
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Availability for the selected date
                </p>

              </div>

              {/* Legend */}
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

              {/* Slots */}
              <div className="space-y-3">

                {TIME_SLOTS.map(
                  (slot) => {

                    const status =
                      getSlotStatus(slot);

                    const selected =
                      selectedSlot?.start ===
                        slot.start &&
                      selectedSlot?.end ===
                        slot.end;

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
                                  ? "Available for booking"
                                  : status ===
                                    "requested"
                                  ? "Someone already requested this slot"
                                  : "This slot has already been booked"}

                              </p>

                            </div>

                          </div>

                          {/* Selected */}
                          {status ===
                            "available" &&
                            selected && (
                              <CheckCircle2
                                size={22}
                                className="text-green-800"
                              />
                            )}

                          {/* Requested */}
                          {status ===
                            "requested" && (
                            <CircleAlert
                              size={21}
                              className="text-yellow-600"
                            />
                          )}

                          {/* Booked */}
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

              {/* Selected slot */}
              <div className="mt-5 rounded-xl bg-gray-50 p-4">

                <p className="text-xs text-gray-500">
                  Selected time
                </p>

                <p className="mt-1 font-semibold text-green-800">

                  {selectedSlot
                    ? selectedSlot.label
                    : "Please select an available slot"}

                </p>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* RIGHT SIDE */}
          {/* ================================================= */}

          <div className="h-fit rounded-2xl bg-white p-7 shadow-lg">

            <h2 className="text-2xl font-bold text-gray-900">
              Booking Information
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Provide the details of your event.
            </p>

            {/* Requester */}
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

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-6"
            >

              {/* Error */}
              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  {success}
                </div>
              )}

              {/* Event Title */}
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

              {/* Attendees */}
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

              {/* Purpose */}
              <div>

                <label
                  htmlFor="purpose"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Event Purpose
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

              {/* Poster */}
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

              </div>

              {/* Summary */}
              <div className="rounded-xl border border-green-100 bg-green-50 p-5">

                <h3 className="font-semibold text-green-800">
                  Booking Summary
                </h3>

                <div className="mt-4 space-y-2 text-sm text-gray-700">

                  <p>
                    <strong>
                      Venue:
                    </strong>{" "}
                    {auditorium.name}
                  </p>

                  <p>
                    <strong>
                      Date:
                    </strong>{" "}
                    {selectedDate ||
                      "Not selected"}
                  </p>

                  <p>
                    <strong>
                      Time:
                    </strong>{" "}
                    {selectedSlot
                      ? selectedSlot.label
                      : "Not selected"}
                  </p>

                  <p>
                    <strong>
                      Attendees:
                    </strong>{" "}
                    {formData.attendees ||
                      "Not specified"}
                  </p>

                </div>

              </div>

              {/* Submit */}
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

    </main>
  );
};

export default Booking;

