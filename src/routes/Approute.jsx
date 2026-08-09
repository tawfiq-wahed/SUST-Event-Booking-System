import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public pages
import Home from "../pages/Home";
import Event from "../pages/Event";
import EventDetails from "../pages/EventDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Venues from "../pages/Venues";
import Dashboard from "../pages/Dashboard";
import Notfound from "../pages/Notfound";
import About from "../pages/About";
import Booking from "../pages/Booking";
import MyBookings from "../pages/MyBookings";
import BookingDetails from "../pages/BookingDetails";
import Profile from "../pages/Profile";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../components/admin/AdminLayout";

// Admin
import AdminRoute from "../components/admin/AdminRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";

const Approute = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========================================= */}
        {/* PUBLIC ROUTES */}
        {/* ========================================= */}

        <Route element={<PublicLayout />}>

          <Route path="/" element={<Home />} />

          <Route
            path="/event"
            element={<Event />}
          />

          <Route
            path="/event/:eventId"
            element={<EventDetails />}
          />

          <Route
            path="/venues"
            element={<Venues />}
          />

          <Route
            path="/booking/:auditoriumId"
            element={<Booking />}
          />

          <Route
            path="/my-bookings"
            element={<MyBookings />}
          />

          <Route
            path="/booking-details/:bookingId"
            element={<BookingDetails />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

        </Route>


        {/* ========================================= */}
        {/* ADMIN ROUTES */}
        {/* ========================================= */}

        <Route element={<AdminRoute />}>

          <Route element={<AdminLayout />}>

            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

          </Route>

        </Route>


        {/* ========================================= */}
        {/* 404 */}
        {/* ========================================= */}

        <Route
          path="*"
          element={<Notfound />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default Approute;