import { NavLink } from "react-router-dom";

export function NavItem({ name, to }) {
  return (
    <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={to}>
      {name}
    </NavLink>
  );
}
