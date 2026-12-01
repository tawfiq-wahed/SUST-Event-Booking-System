
import {
  FaBuilding,
  FaCalendarAlt,
  FaUsers,
  FaBell,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import Button from "../components/ui/buttons";

const About = () => {
  return (
    <main className="bg-white">

      {/* ==================== HERO ==================== */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-green-800">
            About Our Platform
          </span>

          <h1 className="mt-4 text-4xl font-bold text-green-800 md:text-5xl">
             SUST Auditorium & Ground Booking System
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            A centralized platform designed to simplify university event
            organization, auditorium booking, and collaboration between
            students, clubs, and university administrators.
          </p>

        </div>
      </section>

      {/* ==================== ABOUT SYSTEM ==================== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Text */}
            <div>

              <span className="text-sm font-semibold uppercase tracking-widest text-green-800">
                About The System
              </span>

              <h2 className="mt-4 text-4xl font-bold text-green-800">
                Making University Events Easier
              </h2>

              <p className="mt-6 leading-8 text-gray-700">
                Organizing university events often involves multiple
                communication channels, manual booking processes, and
                difficulties in tracking auditorium availability.
              </p>

              <p className="mt-4 leading-8 text-gray-700">
                Our platform brings these activities together into one
                centralized system where students and clubs can discover
                venues, submit booking requests, and manage their events
                efficiently.
              </p>

              <div className="mt-8">
                <Link to="/venues">
                  <Button variant="primary" className="ml-0">
                    Explore Auditoriums & Grounds
                  </Button>
                </Link>
              </div>

            </div>

            {/* Feature Cards */}
            <div className="rounded-3xl bg-white p-8 shadow-md md:p-10">

              <div className="grid gap-6 sm:grid-cols-2">

                {/* Card 1 */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <FaBuilding className="text-3xl text-green-800" />

                  <h3 className="mt-4 text-lg font-bold text-green-800">
                    Smart Booking
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    Find suitable auditoriums and submit booking requests
                    easily.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <FaCalendarAlt className="text-3xl text-green-800" />

                  <h3 className="mt-4 text-lg font-bold text-green-800">
                    Event Management
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    Organize and keep track of upcoming university events.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <FaUsers className="text-3xl text-green-800" />

                  <h3 className="mt-4 text-lg font-bold text-green-800">
                    Club Collaboration
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    Help student clubs coordinate their activities and
                    manage events efficiently.
                  </p>
                </div>

                {/* Card 4 */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <FaBell className="text-3xl text-green-800" />

                  <h3 className="mt-4 text-lg font-bold text-green-800">
                    Notifications
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    Stay informed about booking approvals, event updates,
                    and announcements.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==================== WHAT WE PROVIDE ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-semibold uppercase tracking-widest text-green-800">
              What We Provide
            </span>

            <h2 className="mt-4 text-4xl font-bold text-green-800">
              One Platform For The Entire Event Process
            </h2>

            <p className="mt-5 leading-7 text-gray-700">
              Everything students, clubs, and administrators need to
              organize and manage university events.
            </p>

          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {/* Auditorium Booking */}
            <div className="rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <FaBuilding className="text-3xl text-green-800" />

              <h3 className="mt-5 text-xl font-bold text-green-800">
                Auditorium Booking
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Browse available venues and submit auditorium booking
                requests quickly and conveniently.
              </p>

            </div>

            {/* Event Management */}
            <div className="rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <FaCalendarAlt className="text-3xl text-green-800" />

              <h3 className="mt-5 text-xl font-bold text-green-800">
                Event Management
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Keep university events organized and make important event
                information easy to access.
              </p>

            </div>

            {/* Club Collaboration */}
            <div className="rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <FaUsers className="text-3xl text-green-800" />

              <h3 className="mt-5 text-xl font-bold text-green-800">
                Club Collaboration
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Give student clubs a convenient way to coordinate events
                and manage their activities.
              </p>

            </div>

            {/* Notifications */}
            <div className="rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <FaBell className="text-3xl text-green-800" />

              <h3 className="mt-5 text-xl font-bold text-green-800">
                Notifications
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Keep users informed about booking approvals, event changes,
                and important announcements.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-semibold uppercase tracking-widest text-green-800">
              How It Works
            </span>

            <h2 className="mt-4 text-4xl font-bold text-green-800">
              Simple From Start To Finish
            </h2>

            <p className="mt-5 leading-7 text-gray-700">
              A simple process for discovering venues, requesting bookings,
              and managing university events.
            </p>

          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-4">

            {/* Step 01 */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <span className="text-5xl font-bold text-green-100">
                01
              </span>

              <h3 className="mt-4 text-xl font-bold text-green-800">
                Explore
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Browse available auditoriums and discover upcoming
                university events.
              </p>

            </div>

            {/* Step 02 */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <span className="text-5xl font-bold text-green-100">
                02
              </span>

              <h3 className="mt-4 text-xl font-bold text-green-800">
                Submit Request
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Select a suitable auditorium and submit your event
                information.
              </p>

            </div>

            {/* Step 03 */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <span className="text-5xl font-bold text-green-100">
                03
              </span>

              <h3 className="mt-4 text-xl font-bold text-green-800">
                Get Approval
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Administrators review the request and process the
                auditorium booking.
              </p>

            </div>

            {/* Step 04 */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <span className="text-5xl font-bold text-green-100">
                04
              </span>

              <h3 className="mt-4 text-xl font-bold text-green-800">
                Manage Event
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                Keep track of your approved event and manage its
                information.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

  

          <h2 className="mt-5 text-4xl font-bold text-gray-900">
            Ready To Organize Your Next Event?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-700">
            Explore available auditoriums and discover upcoming university
            events from one convenient platform.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link to="/venues">
              <Button
                variant="primary"
                className="ml-0 bg-green-800 !text-white"
              >
                Explore Auditoriums and Ground
              </Button>
            </Link>

            <Link to="/event">
              <Button
                variant="secondary"
                className="ml-0 !bg-gray-700"
              >
                View Events
                <FaArrowRight className="ml-2 inline" />
              </Button>
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
};

export default About;
