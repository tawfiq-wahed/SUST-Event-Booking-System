import { Navigate } from "react-router-dom";

// Keep the legacy dashboard URL useful by sending users to their database-backed bookings.
const Dashboard = () => <Navigate to="/my-bookings" replace />;

export default Dashboard;
