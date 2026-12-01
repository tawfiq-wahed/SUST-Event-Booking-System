<<<<<<< HEAD
<<<<<<< HEAD

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaIdCard,
} from "react-icons/fa";

import Button from "../components/ui/buttons";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const { identifier, password } = formData;

    // Check empty fields
    if (!identifier || !password) {
      setError(
        "Please enter your email or registration number and password."
      );
      return;
    }

    // Get registered users
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const user = users.find((user) => {
      const emailMatch =
        user.email?.toLowerCase() ===
        identifier.toLowerCase();

      const registrationMatch =
        user.registrationNumber?.toLowerCase() ===
        identifier.toLowerCase();

      return (
        (emailMatch || registrationMatch) &&
        user.password === password
      );
    });

    // Invalid login
    if (!user) {
      setError(
        "Invalid email/registration number or password."
      );
      return;
    }

    // Store logged-in user
    const loggedInUser = {
      id: user.id,
      name: user.name,
      registrationNumber: user.registrationNumber,
      email: user.email,
      role: user.role,
      batch: user.batch,
      phone: user.phone || "",
      department: user.department || "",
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    );

    // Go to home
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-white py-16">

      <div className="mx-auto max-w-md px-6">

        {/* Header */}
        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-green-800">
            Welcome Back
          </h1>

          <p className="mt-3 text-gray-700">
            Login to manage your university events and bookings.
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Email / Registration Number */}
            <div>

              <label
                htmlFor="identifier"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email or Registration Number
              </label>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  value={formData.identifier}
                  onChange={handleChange}
                  placeholder="Email or registration number"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

              <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                <FaIdCard />
                You can use either your email or student registration number.
              </p>

            </div>

            {/* Password */}
            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <div className="relative">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Login Button */}
            <Button
              type="submit"
              variant="primary"
              className="ml-0 w-full"
            >
              Login
            </Button>

          </form>

          {/* Register Link */}
          <p className="mt-6 text-center text-sm text-gray-700">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-semibold text-green-800 hover:underline"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
};

=======
=======
>>>>>>> 94515b4 (full backend)
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaIdCard } from "react-icons/fa";
import Button from "../components/ui/buttons";
import { loginUser, getErrorMessage } from "../api/client";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.identifier.trim() || !formData.password) {
      setError("Please enter your email or registration number and password.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const { token, user } = await loginUser({ identifier: formData.identifier.trim(), password: formData.password });
      localStorage.setItem("token", token);
      localStorage.removeItem("currentUser"); // clear old app-version cache; user profile is fetched from MySQL
      navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return <main className="min-h-screen bg-white py-16"><div className="mx-auto max-w-md px-6">
    <div className="mb-10 text-center"><h1 className="text-4xl font-bold text-green-800">Welcome Back</h1><p className="mt-3 text-gray-700">Login to manage your university events and bookings.</p></div>
    <div className="rounded-2xl bg-white p-8 shadow-lg"><form onSubmit={handleSubmit} className="space-y-6">
      {error && <div role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}
      <div><label htmlFor="identifier" className="mb-2 block text-sm font-semibold text-gray-700">Email or Registration Number</label><div className="relative"><FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800"/><input id="identifier" name="identifier" type="text" autoComplete="username" required value={formData.identifier} onChange={handleChange} placeholder="Email or registration number" className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800"/></div><p className="mt-2 flex items-center gap-1 text-xs text-gray-500"><FaIdCard/> You can use either your email or student registration number.</p></div>
      <div><label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">Password</label><div className="relative"><FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800"/><input id="password" name="password" type="password" autoComplete="current-password" required value={formData.password} onChange={handleChange} placeholder="Enter your password" className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800"/></div></div>
      <Button type="submit" variant="primary" className="ml-0 w-full" disabled={submitting}>{submitting ? "Logging in…" : "Login"}</Button>
    </form><p className="mt-6 text-center text-sm text-gray-700">Don't have an account? <Link to="/register" className="font-semibold text-green-800 hover:underline">Register</Link></p></div>
  </div></main>;
};
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
export default Login;
