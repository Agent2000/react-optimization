import { NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/home";
import { Character } from "./pages/character";
import { CategoryLayout } from "./layout/categoryLayout";
import { getCharacters, getEpisodes, getLocations } from "./services/api";
import { Episode } from "./pages/episode";
import { Location } from "./pages/location";
import { NotFound } from "./pages/notFound";
import { Login } from "./pages/login";
import { MainLayout } from "./layout/mainLayout";
import { AuthProvider } from "./context/authProvider";
import { CategoryRoute } from "./components/categoryRoute";
import { CategoryMainLayout } from "./layout/categoryMainLayout";
import { PrivateRoute } from "./components/privateRoute";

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
