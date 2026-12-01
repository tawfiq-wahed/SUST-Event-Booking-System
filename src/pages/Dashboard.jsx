<<<<<<< HEAD
<<<<<<< HEAD
import React from 'react'

const Dashboard = () => {
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard
=======
=======
>>>>>>> 94515b4 (full backend)
import { Navigate } from "react-router-dom";

// Keep the legacy dashboard URL useful by sending users to their database-backed bookings.
const Dashboard = () => <Navigate to="/my-bookings" replace />;

export default Dashboard;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
