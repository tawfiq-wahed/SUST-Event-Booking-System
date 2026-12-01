import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
<<<<<<< HEAD
<<<<<<< HEAD
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaGraduationCap,
  FaUsers,
  FaIdCard,
  FaLock,
  FaSave,
} from "react-icons/fa";

const Profile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    registrationNumber: "",
    email: "",
    phone: "",
    department: "",
    batch: "",
    role: "student",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

=======
=======
>>>>>>> 94515b4 (full backend)
import { FaUser, FaEnvelope, FaPhone, FaGraduationCap, FaUsers, FaIdCard, FaLock, FaSave } from "react-icons/fa";
import { changePassword, fetchCurrentUser, getErrorMessage, updateProfile } from "../api/client";

const Profile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", registrationNumber: "", email: "", phone: "", department: "", batch: "", role: "student" });
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
<<<<<<< HEAD
<<<<<<< HEAD
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      navigate("/login");
      return;
    }

    setFormData({
      name: currentUser.name || "",
      registrationNumber: currentUser.registrationNumber || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      department: currentUser.department || "",
      batch: currentUser.batch || "",
      role: currentUser.role || "student",
    });
=======
=======
>>>>>>> 94515b4 (full backend)
    if (!localStorage.getItem("token")) { navigate("/login", { replace: true }); return; }
    fetchCurrentUser().then((user) => setFormData({
      name: user.name || "", registrationNumber: user.registrationNumber || "", email: user.email || "",
      phone: user.phone || "", department: user.department || "", batch: user.batch || "", role: user.role || "student",
    })).catch(() => navigate("/login", { replace: true }));
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
<<<<<<< HEAD
<<<<<<< HEAD

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setProfileMessage("");
    setProfileError("");
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordMessage("");
    setPasswordError("");
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      navigate("/login");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    const emailExists = users.some(
      (user) =>
        user.id !== currentUser.id &&
        user.email?.toLowerCase() === formData.email.trim().toLowerCase(),
    );

    if (emailExists) {
      setProfileError("This email is already registered with another account.");
      return;
    }

    // Check duplicate registration number
    const registrationExists = users.some(
      (user) =>
        user.id !== currentUser.id &&
        user.registrationNumber?.toLowerCase() ===
          formData.registrationNumber.trim().toLowerCase(),
    );

    if (registrationExists) {
      setProfileError("This registration number is already registered.");
      return;
    }

    // Updated user
    const updatedUser = {
      ...currentUser,
      name: formData.name.trim(),
      registrationNumber: formData.registrationNumber.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      department: formData.department.trim(),
      batch: formData.batch.trim(),
      role: formData.role,
    };

    // Update users
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? {
            ...user,
            ...updatedUser,
          }
        : user,
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // Update current user
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // Notify Navbar
    window.dispatchEvent(new Event("userUpdated"));

    // Success message
    setProfileMessage("Profile updated successfully!");

    // Hide message after 3 seconds
    setTimeout(() => {
      setProfileMessage("");
    }, 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      navigate("/login");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find((item) => item.id === currentUser.id);

    if (!user) {
      setPasswordError("User account could not be found.");
      return;
    }

    // Check current password
    if (passwordData.currentPassword !== user.password) {
      setPasswordError("Current password is incorrect.");
      return;
    }

    // Check new password length
    if (passwordData.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    // Check password confirmation
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    // Update password
    const updatedUsers = users.map((item) =>
      item.id === currentUser.id
        ? {
            ...item,
            password: passwordData.newPassword,
          }
        : item,
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // Clear password fields
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    // Success message
    setPasswordMessage("Password changed successfully!");

    // Hide message after 3 seconds
    setTimeout(() => {
      setPasswordMessage("");
    }, 3000);
=======
=======
>>>>>>> 94515b4 (full backend)
    setFormData((prev) => ({ ...prev, [name]: value }));
    setProfileMessage(""); setProfileError("");
  };
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
    setPasswordMessage(""); setPasswordError("");
  };
  const handleProfileSubmit = async (e) => {
    e.preventDefault(); setProfileMessage(""); setProfileError("");
    try {
      const result = await updateProfile({ ...formData, name: formData.name.trim(), registrationNumber: formData.registrationNumber.trim(), email: formData.email.trim() });
      const user = result.user;
      setFormData({ name: user.name || "", registrationNumber: user.registrationNumber || "", email: user.email || "", phone: user.phone || "", department: user.department || "", batch: user.batch || "", role: user.role || "student" });
      window.dispatchEvent(new Event("userUpdated"));
      setProfileMessage(result.message || "Profile updated successfully!");
    } catch (err) { setProfileError(getErrorMessage(err)); }
  };
  const handlePasswordSubmit = async (e) => {
    e.preventDefault(); setPasswordMessage(""); setPasswordError("");
    try {
      const result = await changePassword(passwordData);
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setPasswordMessage(result.message || "Password changed successfully!");
    } catch (err) { setPasswordError(getErrorMessage(err)); }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  return (
    <main className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-green-800">My Profile</h1>

          <p className="mt-3 text-gray-700">
            Manage your account and personal information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="flex items-center gap-5 border-b border-gray-200 p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <FaUser className="text-3xl text-green-800" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {formData.name || "User"}
              </h2>

              <p className="mt-1 text-gray-600">{formData.email}</p>

              <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                {formData.role}
              </span>
            </div>
          </div>

          {/* Profile Error */}
          {profileError && (
            <div className="mx-8 mt-8 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {profileError}
            </div>
          )}

          {/* Personal Information */}
          <form onSubmit={handleProfileSubmit} className="space-y-6 p-8">
            {/* Section Heading */}
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-green-800">
                Personal Information
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Update your registration and personal details.
              </p>
            </div>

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
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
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
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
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
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Phone Number
              </label>

              <div className="relative">
                <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label
                htmlFor="department"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Department
              </label>

              <div className="relative">
                <FaGraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="department"
                  name="department"
                  type="text"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineering"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Batch */}
            <div>
              <label
                htmlFor="batch"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Department & Batch
              </label>

              <div className="relative">
                <FaUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="batch"
                  name="batch"
                  type="text"
                  value={formData.batch}
                  onChange={handleChange}
                  placeholder="e.g. SWE 32"
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label
                htmlFor="role"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Role
              </label>

              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
              >
                <option value="student">Student</option>

                <option value="batch-cr">Batch CR</option>

                <option value="club-representative">Club Representative</option>
              </select>
            </div>

            {/* Save Profile */}
            <div className="border-t border-gray-200 pt-6">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900 sm:w-auto"
              >
                <FaSave />
                Save Profile Changes
              </button>

              {/* Success Message */}
              {profileMessage && (
                <p className="mt-3 text-sm font-medium text-green-700">
                  {profileMessage}
                </p>
              )}
            </div>
          </form>

          {/* Security */}
          {passwordError && (
            <div className="mx-8 mb-0 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {passwordError}
            </div>
          )}

          <form
            onSubmit={handlePasswordSubmit}
            className="space-y-6 border-t border-gray-200 p-8"
          >
            {/* Security Heading */}
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-green-800">Security</h3>

              <p className="mt-1 text-sm text-gray-500">
                Change your account password.
              </p>
            </div>

            {/* Current Password */}
            <div>
              <label
                htmlFor="currentPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Current Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                New Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password"
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Confirm New Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Confirm New Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm new password"
                  required
                  className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-green-800 focus:ring-1 focus:ring-green-800"
                />
              </div>
            </div>

            {/* Change Password */}
            <div className="flex flex-col gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-green-800 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50 sm:w-auto"
              >
                <FaLock />
                Change Password
              </button>

              {/* Password Success */}
              {passwordMessage && (
                <span className="text-sm font-medium text-green-700">
                  {passwordMessage}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Profile;
