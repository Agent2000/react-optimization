import { NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { CharactersList } from "./pages/characterList";
import { Episodes } from "./pages/episodes";
import { Locations } from "./pages/locations";
import { Home } from "./pages/home";
import { Character } from "./pages/character";
import { CategoryLayout } from "./layout/categoryLayout";
import { getCharacters } from "./services/api";

function App() {
  const characters = getCharacters();
  return (
    <>
      <h3>Приветствую во Вселенной "Рика и Морти"! </h3>
      <ul>
        <li>
          <NavLink to={"/"}>Главная</NavLink>
        </li>
        <li>
          <NavLink to={"/characterList"}>Герои</NavLink>
        </li>
        <li>
          <NavLink to={"/episodes"}>Эпизоды</NavLink>
        </li>
        <li>
          <NavLink to={"/locations"}>Локации</NavLink>
        </li>
      </ul>
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path="/characterList" element={<CategoryLayout data={characters} />}>
          <Route index element={<CharactersList />} />
          <Route path={":id"} element={<Character />} />
        </Route>
        <Route path={"/episodes"} element={<Episodes />} />
        <Route path={"/locations"} element={<Locations />} />
      </Routes>
    </>
  );
}

export default App;
