import { NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/home";
import { Character } from "./pages/character";
import { CategoryLayout } from "./layout/categoryLayout";
import { getCharacters, getEpisodes, getLocations } from "./services/api";
import { Episode } from "./pages/episode";
import { Location } from "./pages/location";
import { NotFound } from "./pages/notFound";

function App() {
  const characters = getCharacters();
  const episodes = getEpisodes();
  const locations = getLocations();

  return (
    <>
      <h2>Приветствую во Вселенной "Рика и Морти"! </h2>
      <ul>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={"/"}>
            Главная
          </NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={"/characterList"}>
            Герои
          </NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={"/episodes"}>
            Эпизоды
          </NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={"/locations"}>
            Локации
          </NavLink>
        </li>
      </ul>
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path="/characterList" element={<CategoryLayout name={"Герои"} data={characters} />}>
          <Route path={":id"} element={<Character />} />
        </Route>
        <Route path={"/episodes"} element={<CategoryLayout name={"Эпизоды"} data={episodes} />}>
          <Route path={":id"} element={<Episode />} />
        </Route>
        <Route path={"/locations"} element={<CategoryLayout name={"Локации"} data={locations} />}>
          <Route path={":id"} element={<Location />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
