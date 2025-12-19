import { Outlet } from "react-router-dom";
import { AuthStatus } from "../components";
import { Header } from "../components";

export function MainLayout() {
  return (
    <>
      <Header />
      <AuthStatus />
      <Outlet />
    </>
  );
}
