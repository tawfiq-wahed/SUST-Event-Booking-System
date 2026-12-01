
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUsers,
  FaUniversity,
  FaIdCard,
} from "react-icons/fa";

import Button from "../components/ui/buttons";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { registerUser, getErrorMessage } from "../api/client";
>>>>>>> origin/master
=======
import { registerUser, getErrorMessage } from "../api/client";
>>>>>>> 94515b4 (full backend)

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    registrationNumber: "",
    email: "",
    role: "",
    batch: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

<<<<<<< HEAD
<<<<<<< HEAD
  const handleSubmit = (e) => {
=======
  const handleSubmit = async (e) => {
>>>>>>> origin/master
=======
  const handleSubmit = async (e) => {
>>>>>>> 94515b4 (full backend)
    e.preventDefault();

    setError("");

    const {
      name,
      registrationNumber,
      email,
      role,
      batch,
      password,
      confirmPassword,
    } = formData;

<<<<<<< HEAD
<<<<<<< HEAD
    // Check empty fields
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    if (
      !name.trim() ||
      !registrationNumber.trim() ||
      !email.trim() ||
      !role ||
      !batch.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

<<<<<<< HEAD
<<<<<<< HEAD
    // Check password length
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

<<<<<<< HEAD
<<<<<<< HEAD
    // Check password match
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

<<<<<<< HEAD
<<<<<<< HEAD
    // Get existing users
    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // Check email
    const emailExists = existingUsers.some(
      (user) =>
        user.email?.toLowerCase() ===
        email.trim().toLowerCase()
    );

    if (emailExists) {
      setError("An account with this email already exists.");
      return;
    }

    // Check registration number
    const registrationExists = existingUsers.some(
      (user) =>
        user.registrationNumber?.toLowerCase() ===
        registrationNumber.trim().toLowerCase()
    );

    if (registrationExists) {
      setError(
        "An account with this registration number already exists."
      );
      return;
    }

    // Create user
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      registrationNumber: registrationNumber.trim(),
      email: email.trim(),
      role,
      batch: batch.trim(),
      phone: "",
      department: "",
      password,
    };

    // Save user
    localStorage.setItem(
      "users",
      JSON.stringify([
        ...existingUsers,
        newUser,
      ])
    );

    // Go to login
    navigate("/login");
=======
=======
>>>>>>> 94515b4 (full backend)
    try {
      await registerUser({
        name: name.trim(),
        registrationNumber: registrationNumber.trim(),
        email: email.trim(),
        role,
        batch: batch.trim(),
        password,
        confirmPassword,
      });

      navigate("/login");
    } catch (err) {
      setError(getErrorMessage(err));
    }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  return (
    <main className="min-h-screen bg-white py-16">

      <div className="mx-auto max-w-2xl px-6">

        {/* Header */}
        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-green-800">
            Create Your Account
          </h1>

          <p className="mt-3 text-gray-700">
            Join the University Auditorium & Event Management System
          </p>

        </div>

        {/* Register Card */}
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

            {/* Full Name */}
            <div>

              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <div className="relative">

                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Registration Number */}
            <div>

              <label
                htmlFor="registrationNumber"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Student Registration Number
              </label>

              <div className="relative">

                <FaIdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="registrationNumber"
                  name="registrationNumber"
                  type="text"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="Enter your registration number"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Email */}
            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Role */}
            <div>

              <label
                htmlFor="role"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Register As
              </label>

              <div className="relative">

                <FaUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                >

                  <option value="" disabled>
                    Select your role
                  </option>

                  <option value="student">
                    Student
                  </option>

                  <option value="batch-cr">
                    Batch CR
                  </option>

                  <option value="club-representative">
                    Club Representative
                  </option>

                </select>

              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                All registered students can book auditoriums.
              </p>

            </div>

            {/* Department / Batch */}
            <div>

              <label
                htmlFor="batch"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Department & Batch
              </label>

              <div className="relative">

                <FaUniversity className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="batch"
                  name="batch"
                  type="text"
                  value={formData.batch}
                  onChange={handleChange}
                  placeholder="e.g. SWE 32"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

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
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Confirm Password */}
            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Confirm Password
              </label>

              <div className="relative">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-gray-700 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />

              </div>

            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              className="ml-0 w-full"
            >
              Create Account
            </Button>

          </form>

          {/* Login */}
          <p className="mt-6 text-center text-sm text-gray-700">

            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-green-800 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
};

export default Register;

