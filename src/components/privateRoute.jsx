import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export function PrivateRoute({ children }) {
  const auth = useAuth();
  const location = useLocation();

  if (auth.user === null) {
    console.log(auth);
    return <Navigate to={"/login"} state={{ from: location.pathname }} replace />;
  }
  return children;
}
