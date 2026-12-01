<<<<<<< HEAD
<<<<<<< HEAD

import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;

=======
=======
>>>>>>> 94515b4 (full backend)
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { fetchCurrentUser } from "../../api/client";

const AdminRoute = () => {
  const [state, setState] = useState({ loading: true, user: null });
  useEffect(() => {
    let active = true;
    if (!localStorage.getItem("token")) { setState({ loading: false, user: null }); return; }
    fetchCurrentUser().then((user) => active && setState({ loading: false, user }))
      .catch(() => { localStorage.removeItem("token"); active && setState({ loading: false, user: null }); });
    return () => { active = false; };
  }, []);
  if (state.loading) return <div className="flex min-h-screen items-center justify-center text-gray-500">Checking administrator access…</div>;
  if (!state.user) return <Navigate to="/login" replace />;
  if (state.user.role !== "admin") return <Navigate to="/" replace />;
  return <Outlet />;
};
export default AdminRoute;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
