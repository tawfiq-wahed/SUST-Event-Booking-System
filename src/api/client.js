import axios from "axios";
import auditoriumData from "../data/auditoriumData.js";

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Only authentication credentials live in localStorage.
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const toMediaUrl = (value) => {
  if (!value) return "";
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  return `${API_ORIGIN}${value.startsWith("/") ? "" : "/"}${value}`;
};

export const getErrorMessage = (err) =>
  err.response?.data?.message || err.message || "Cannot reach the server. Is the backend running?";

// The five original venue pictures are fixed. API/database changes to venue
// details must never replace these images in the user interface.
const normalizeVenueName = (value) =>
  String(value || "").trim().toLowerCase().replace(/\s+/g, " ");

const fixedVenueById = new Map(auditoriumData.map((venue) => [Number(venue.id), venue]));
const fixedVenueByName = new Map(auditoriumData.map((venue) => [normalizeVenueName(venue.name), venue]));

const fixedVenueFor = (id, name) =>
  fixedVenueByName.get(normalizeVenueName(name)) || fixedVenueById.get(Number(id));

const withFixedVenueImage = (venue) => {
  if (!venue) return venue;
  const fixed = fixedVenueFor(venue.id, venue.name);
  return fixed ? { ...venue, image: fixed.image } : venue;
};

const withFixedBookingVenueImage = (booking) => {
  if (!booking) return booking;
  const fixed = fixedVenueFor(booking.auditoriumId, booking.auditoriumName);
  return fixed ? { ...booking, auditoriumImage: fixed.image } : booking;
};

const withFixedBookingVenueImages = (bookings) =>
  Array.isArray(bookings) ? bookings.map(withFixedBookingVenueImage) : bookings;

// Auth
export const registerUser = (data) => api.post("/auth/register", data).then((r) => r.data);
export const loginUser = (data) => api.post("/auth/login", data).then((r) => r.data);
export const fetchCurrentUser = () => api.get("/auth/me").then((r) => r.data.user);

// Profile
export const updateProfile = (data) => api.put("/users/me", data).then((r) => r.data);
export const changePassword = (data) => api.put("/users/me/password", data).then((r) => r.data);

// Venues. The data itself remains in MySQL; only the five original image URLs
// are fixed client-side so their pictures stay unchanged across DB updates.
export const fetchVenues = () => api.get("/venues").then((r) => r.data.map(withFixedVenueImage));
export const fetchVenue = (id) => api.get(`/venues/${id}`).then((r) => withFixedVenueImage(r.data));
export const fetchAvailability = (id, date) => api.get(`/venues/${id}/availability`, { params: { date } }).then((r) => r.data);
export const fetchRangeAvailability = (id, startDate, endDate) => api.get(`/venues/${id}/availability`, { params: { startDate, endDate } }).then((r) => r.data);
export const createVenue = (data) => api.post("/venues", data).then((r) => withFixedVenueImage(r.data));
export const updateVenueApi = (id, data) => api.put(`/venues/${id}`, data).then((r) => withFixedVenueImage(r.data));
export const deleteVenueApi = (id) => api.delete(`/venues/${id}`).then((r) => r.data);

// Events
export const fetchEvents = () => api.get("/events").then((r) => withFixedBookingVenueImages(r.data));
export const fetchEvent = (id) => api.get(`/events/${id}`).then((r) => withFixedBookingVenueImage(r.data));

// Bookings
export const createBooking = (data) => api.post("/bookings", data).then((r) => ({
  ...r.data,
  booking: withFixedBookingVenueImage(r.data?.booking),
}));
export const fetchMyBookings = () => api.get("/bookings/mine").then((r) => withFixedBookingVenueImages(r.data));
export const fetchBooking = (id) => api.get(`/bookings/${id}`).then((r) => withFixedBookingVenueImage(r.data));
export const cancelBooking = (id) => api.patch(`/bookings/${id}/cancel`).then((r) => ({
  ...r.data,
  booking: withFixedBookingVenueImage(r.data?.booking),
}));
export const fetchAllBookings = (status) => api.get("/bookings", { params: status && status !== "All" ? { status } : {} }).then((r) => withFixedBookingVenueImages(r.data));
export const setBookingStatus = (id, status) => api.patch(`/bookings/${id}/status`, { status }).then((r) => ({
  ...r.data,
  booking: withFixedBookingVenueImage(r.data?.booking),
}));

// Notifications
export const fetchNotifications = () => api.get("/notifications").then((r) => r.data);
export const fetchUnreadCount = () => api.get("/notifications/unread-count").then((r) => r.data.count);
export const markNotificationRead = (id) => api.patch(`/notifications/${id}/read`).then((r) => r.data);
export const markAllNotificationsRead = () => api.patch("/notifications/read-all").then((r) => r.data);
export const deleteNotificationApi = (id) => api.delete(`/notifications/${id}`).then((r) => r.data);
export const clearNotificationsApi = () => api.delete("/notifications").then((r) => r.data);

// Public aggregate statistics
export const fetchPublicStats = () => api.get("/public/stats").then((r) => r.data);

// Admin
export const fetchAdminStats = () => api.get("/admin/stats").then((r) => r.data);
export const fetchUsers = () => api.get("/users").then((r) => r.data);
export const setUserStatus = (id, status) => api.patch(`/users/${id}/status`, { status }).then((r) => r.data);

export default api;
