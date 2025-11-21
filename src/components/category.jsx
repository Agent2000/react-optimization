import { NavLink } from "react-router-dom";

export function Category(props) {
  const { data } = props;
  return (
    <>
      {data.map((item) => (
        <div key={item.id}>
          <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={`${item.id}`}>
            {item.name}
          </NavLink>
        </div>
      ))}
    </>
  );
}
