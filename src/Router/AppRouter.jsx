import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../layout/mainLayout";
import { CategoryRoute } from "../components";
import { CategoryItem } from "../components/";
import { lazy } from "react";

const Home = lazy(() => import("../pages/home"));
const Login = lazy(() => import("../pages/login").then((module) => ({ default: module.Login })));
const NotFound = lazy(() => import("../pages/notFound").then((module) => ({ default: module.NotFound })));
const CategoryLayout = lazy(() =>
  import("../layout/categoryLayout").then((module) => ({
    default: module.CategoryLayout,
  }))
);

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={"/"} element={<Home />} />
        <Route element={<CategoryRoute />}>
          <Route path="/characterList" element={<CategoryLayout name={"Герои"} categoryName={"character"} />}>
            <Route path={":id"} element={<CategoryItem categoryName={"character"} />} />
          </Route>
          <Route path={"/episodes"} element={<CategoryLayout name={"Эпизоды"} categoryName={"episode"} />}>
            <Route path={":id"} element={<CategoryItem categoryName={"episode"} />} />
          </Route>
          <Route path={"/locations"} element={<CategoryLayout name={"Локации"} categoryName={"location"} />}>
            <Route path={":id"} element={<CategoryItem categoryName={"location"} />} />
          </Route>
        </Route>
      </Route>
      <Route path={"/login"} element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
