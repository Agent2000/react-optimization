import { Outlet } from "react-router-dom";
import { PrivateRoute } from "./privateRoute";

export function CategoryRoute() {
  return (
    <PrivateRoute>
      <Outlet />
    </PrivateRoute>
  );
}
