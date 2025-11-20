import { Outlet } from "react-router-dom";
import { Category } from "../components/category";

export function CategoryLayout(props) {
  const { data } = props;
  return (
    <>
      <h1>Герои</h1>
      <Category data={data} />
      <Outlet />
    </>
  );
}
