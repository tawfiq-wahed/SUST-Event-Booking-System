
import { NavLink, Outlet, useNavigate } from "react-router-dom";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { useEffect, useState } from "react";
import { fetchCurrentUser } from "../../api/client";
>>>>>>> origin/master
=======
import { useEffect, useState } from "react";
import { fetchCurrentUser } from "../../api/client";
>>>>>>> 94515b4 (full backend)
import {
  LayoutDashboard,
  ClipboardList,
  Building2,
  Users,
  LogOut,
  CalendarDays,
} from "lucide-react";

const AdminLayout = () => {
  const navigate = useNavigate();

<<<<<<< HEAD
<<<<<<< HEAD
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
=======
=======
>>>>>>> 94515b4 (full backend)
  const [currentUser, setCurrentUser] = useState(null);
  useEffect(() => {
    fetchCurrentUser().then(setCurrentUser).catch(() => setCurrentUser(null));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "Booking Requests",
      path: "/admin/bookings",
      icon: ClipboardList,
    },
    {
      name: "Schedule",
      path: "/admin/schedule",
      icon: CalendarDays,
    },
    {
      name: "Venues",
      path: "/admin/venues",
      icon: Building2,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8f6]">

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-gray-200 bg-white lg:flex lg:flex-col">

        {/* Logo */}
        <div className="border-b border-gray-200 px-6 py-6">
          <h1 className="text-xl font-bold text-green-800">
            VenueHub
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            Administration Panel
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-4 py-6">

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-green-50 text-green-800"
                      : "text-gray-600 hover:bg-gray-50 hover:text-green-800"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}

        </nav>

        {/* Admin Profile */}
        <div className="border-t border-gray-200 p-4">

          <div className="mb-4 rounded-xl bg-gray-50 p-4">

            <p className="text-xs text-gray-500">
              Signed in as
            </p>

            <p className="mt-1 truncate text-sm font-semibold text-gray-800">
              {currentUser?.name || "Administrator"}
            </p>

            <p className="mt-1 truncate text-xs text-gray-500">
              {currentUser?.email || ""}
            </p>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </aside>

      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 lg:hidden">

        <div>
          <h1 className="font-bold text-green-800">
            VenueHub Admin
          </h1>

          <p className="text-xs text-gray-500">
            Administration Panel
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
        >
          <LogOut size={19} />
        </button>

      </div>

      {/* Main */}
      <main className="lg:pl-64">
        <div className="min-h-screen p-5 sm:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;

