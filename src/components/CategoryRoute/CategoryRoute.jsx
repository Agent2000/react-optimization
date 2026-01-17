import { Outlet } from "react-router-dom";
import { PrivateRoute } from "../PrivateRoute/privateRoute";

export function CategoryRoute() {
  return (
    <PrivateRoute>
      <Outlet />
    </PrivateRoute>
  );
}
