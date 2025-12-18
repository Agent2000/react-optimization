import { Outlet } from "react-router-dom";
import { Category } from "../components/category";
import ErrorBoundary from "../components/ErrorBoundary";

export function CategoryLayout(props) {
  const { name, categoryName } = props;
  return (
    <div style={{ display: "flex", gap: "20px", height: "100vh", width: "100%", minHeight: 0 }}>
      <div style={{ flex: 1, padding: "20px", overflowY: "auto", minHeight: 0 }}>
        <h3>{name}</h3>
        <Category categoryName={categoryName} />
      </div>

      <div style={{ flex: 1, padding: "20px", minWidth: 0 }}>
        <Outlet />
      </div>
    </div>
  );
}
