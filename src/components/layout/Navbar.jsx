import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { FaArrowRight, FaUser } from "react-icons/fa";
import { useState } from "react";

import Button from "../ui/buttons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  // Get logged-in user
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-green-800 font-semibold"
      : "text-gray-900 hover:text-green-600 transition";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setIsOpen(false);
    navigate("/");
  };

  return (
    <nav className="bg-white">
      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4">
          <div className="h-10 w-10">
            <img
              src="https://services.student.sust.edu/_next/static/media/sust_logo.4c2f4b32.png"
              alt="SUST logo"
              className="h-full w-full object-contain"
            />
          </div>

          <h1 className="text-xl font-bold text-black">
            SUST Event Management System
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink className={navLinkStyle} to="/">
            Home
          </NavLink>

          <NavLink className={navLinkStyle} to="/event">
            Events
          </NavLink>

          <NavLink className={navLinkStyle} to="/venues">
            Venues
          </NavLink>

          <NavLink className={navLinkStyle} to="/about">
            About
          </NavLink>

          {/* My Bookings */}
          {currentUser && (
            <NavLink className={navLinkStyle} to="/my-bookings">
              My Bookings
            </NavLink>
          )}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          {!currentUser ? (
            /* Register */
            <Link to="/register">
              <Button variant="primary" className="flex items-center gap-2">
                Register
                <FaArrowRight className="text-sm" />
              </Button>
            </Link>
          ) : (
            <>
              {/* User */}
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 transition hover:bg-green-50"
              >
                <FaUser className="text-green-800" />

                <span className="font-medium text-gray-700">
                  {currentUser.name}
                </span>
              </Link>

              {/* Logout */}
              <Button variant="danger" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="text-3xl md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="flex flex-col gap-4 bg-white p-6 shadow-lg md:hidden">
          {/* Home */}
          <NavLink
            className={navLinkStyle}
            to="/"
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>

          {/* Events */}
          <NavLink
            className={navLinkStyle}
            to="/event"
            onClick={() => setIsOpen(false)}
          >
            Events
          </NavLink>

          {/* Venues */}
          <NavLink
            className={navLinkStyle}
            to="/venues"
            onClick={() => setIsOpen(false)}
          >
            Venues
          </NavLink>

          {/* About */}
          <NavLink
            className={navLinkStyle}
            to="/about"
            onClick={() => setIsOpen(false)}
          >
            About
          </NavLink>

          {/* My Bookings */}
          {currentUser && (
            <NavLink
              className={navLinkStyle}
              to="/my-bookings"
              onClick={() => setIsOpen(false)}
            >
              My Bookings
            </NavLink>
          )}

          {/* Mobile Authentication */}
          {!currentUser ? (
            <Link to="/register" onClick={() => setIsOpen(false)}>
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
              {/* Mobile User */}
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-3 transition hover:bg-green-50"
              >
                <FaUser className="text-green-800" />

                <div>
                  <p className="font-medium text-gray-700">
                    {currentUser.name}
                  </p>

                  <p className="text-xs text-gray-500">View Profile</p>
                </div>
              </Link>

              {/* Mobile Logout */}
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
