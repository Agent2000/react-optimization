import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export function PrivateRoute({ children }) {
  const auth = useAuth();

  if (auth.user === null) {
    console.log(auth);
    return <Navigate to={"/login"} replace />;
  }
  return children;
}
