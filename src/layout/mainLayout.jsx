import { Outlet } from "react-router-dom";
import { NavItem } from "../components/navItem";
import { AuthStatus } from "../components/authStatus";
import { HeaderComponent } from "../components/Header/Header";

export function MainLayout() {
  return (
    <>
      <HeaderComponent />
      {/* <h2>Приветствую во Вселенной "Рика и Морти"! </h2> */}
      <AuthStatus />
      <Outlet />
    </>
  );
}
