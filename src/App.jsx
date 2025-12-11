import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { getCharacters, getEpisodes, getLocations } from "./services/api";
import { MainLayout } from "./layout/mainLayout";
import { AuthProvider } from "./context/authProvider";
import { CategoryRoute } from "./components/categoryRoute";
import "./App.css";

const Home = lazy(() => import("./pages/home"));
const Character = lazy(() => import("./pages/character").then((module) => ({ default: module.Character })));
const Episode = lazy(() => import("./pages/episode").then((module) => ({ default: module.Episode })));
const Location = lazy(() => import("./pages/location").then((module) => ({ default: module.Location })));
const Login = lazy(() => import("./pages/login").then((module) => ({ default: module.Login })));
const NotFound = lazy(() => import("./pages/notFound").then((module) => ({ default: module.NotFound })));
const CategoryLayout = lazy(() =>
  import("./layout/categoryLayout").then((module) => ({
    default: module.CategoryLayout,
  }))
);

function App() {
  const characters = getCharacters();
  const episodes = getEpisodes();
  const locations = getLocations();

  return (
    <AuthProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={"/"} element={<Home />} />
          <Route element={<CategoryRoute />}>
            <Route path="/characterList" element={<CategoryLayout name={"Герои"} data={characters} />}>
              <Route path={":id"} element={<Character />} />
            </Route>
            <Route path={"/episodes"} element={<CategoryLayout name={"Эпизоды"} data={episodes} />}>
              <Route path={":id"} element={<Episode />} />
            </Route>
            <Route path={"/locations"} element={<CategoryLayout name={"Локации"} data={locations} />}>
              <Route path={":id"} element={<Location />} />
            </Route>
          </Route>
        </Route>
        <Route path={"/login"} element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
