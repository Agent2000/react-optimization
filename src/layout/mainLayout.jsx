import { Outlet } from "react-router-dom";
import { NavItem } from "../components/navItem";
import { AuthStatus } from "../components/authStatus";
import { HeaderComponent } from "../components/Header/Header";

export function MainLayout() {
  return (
    <>
      <HeaderComponent />
      <AuthStatus />
      <h2>Приветствую во Вселенной "Рика и Морти"! </h2>
      <ul>
        <li>
          <NavItem name={"Главная"} to={"/"} />
        </li>
        <li>
          <NavItem name={"Герои"} to={"characterList"} />
        </li>
        <li>
          <NavItem name={"Эпизоды"} to={"episodes"} />
        </li>
        <li>
          <NavItem name={"Локации"} to={"locations"} />
        </li>
      </ul>
      <Outlet />
    </>
  );
}
