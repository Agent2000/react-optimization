import { Outlet } from "react-router-dom";
import { Category } from "../components/category";
import ErrorBoundary from "../components/ErrorBoundary";

export function CategoryLayout(props) {
  const { name, categoryName } = props;
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ width: "300px", height: "100vh", overflowY: "auto" }}>
        <h3>{name}</h3>
        <Category categoryName={categoryName} />
      </div>

      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
  // return (
  //   <>
  //     <h3>{name}</h3>
  //     <ErrorBoundary>
  //       <Category categoryName={categoryName} />
  //       <Outlet />
  //     </ErrorBoundary>
  //   </>
  // );
}
