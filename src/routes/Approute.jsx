import { BrowserRouter, Routes, Route } from "react-router-dom";

// =========================================================
// PUBLIC PAGES
// =========================================================

import Home from "../pages/Home";
import Event from "../pages/Event";
import EventDetails from "../pages/EventDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Venues from "../pages/Venues";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import VenueDetails from "../pages/VenueDetails";
>>>>>>> origin/master
=======
import VenueDetails from "../pages/VenueDetails";
>>>>>>> 94515b4 (full backend)
import Dashboard from "../pages/Dashboard";
import Notfound from "../pages/Notfound";
import About from "../pages/About";
import Booking from "../pages/Booking";
import MyBookings from "../pages/MyBookings";
import BookingDetails from "../pages/BookingDetails";
import Profile from "../pages/Profile";
import Notifications from "../pages/Notifications";

// =========================================================
// ADMIN PAGES
// =========================================================

import AdminUsers from "../pages/admin/AdminUsers";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminBookings from "../pages/admin/AdminBookings";
import AdminSchedule from "../pages/admin/AdminSchedule";
import AdminVenues from "../pages/admin/AdminVenues";

// =========================================================
// LAYOUTS
// =========================================================

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../components/admin/AdminLayout";

// =========================================================
// ADMIN ROUTE PROTECTION
// =========================================================

import AdminRoute from "../components/admin/AdminRoute";

const Approute = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* =====================================================
            PUBLIC ROUTES
        ===================================================== */}

        <Route element={<PublicLayout />}>

          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* Events */}
          <Route
            path="/event"
            element={<Event />}
          />

          <Route
            path="/event/:eventId"
            element={<EventDetails />}
          />

          {/* Venues */}
          <Route
            path="/venues"
            element={<Venues />}
          />
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> 94515b4 (full backend)
          <Route
            path="/venues/:venueId"
            element={<VenueDetails />}
          />
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

          {/* Booking */}
          <Route
            path="/booking/:auditoriumId"
            element={<Booking />}
          />

          {/* My Bookings */}
          <Route
            path="/my-bookings"
            element={<MyBookings />}
          />

          {/* Booking Details */}
          <Route
            path="/booking-details/:bookingId"
            element={<BookingDetails />}
          />

          {/* Notifications */}
          <Route
            path="/notifications"
            element={<Notifications />}
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* About */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

        </Route>

        {/* =====================================================
            AUTH ROUTES
        ===================================================== */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* =====================================================
            ADMIN ROUTES
        ===================================================== */}

        <Route element={<AdminRoute />}>

          <Route element={<AdminLayout />}>

            {/* Admin Dashboard */}
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            {/* Booking Requests */}
            <Route
              path="/admin/bookings"
              element={<AdminBookings />}
            />

            {/* Schedule Management */}
            <Route
              path="/admin/schedule"
              element={<AdminSchedule />}
            />

            {/* Venue Management */}
            <Route
              path="/admin/venues"
              element={<AdminVenues />}
            />

            {/* Users */}
            <Route
              path="/admin/users"
              element={<AdminUsers />}
            />

          </Route>

        </Route>

        {/* =====================================================
            404
        ===================================================== */}

        <Route
          path="*"
          element={<Notfound />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default Approute;