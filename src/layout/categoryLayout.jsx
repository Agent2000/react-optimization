import { Outlet } from "react-router-dom";
import { Category } from "../components/category";

export function CategoryLayout(props) {
  const { name, data } = props;
  return (
    <>
      <h3>{name}</h3>
      <Category data={data} />
      <Outlet />
    </>
  );
}
