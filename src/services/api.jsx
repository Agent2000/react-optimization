import { characters, episodes, locations } from "../data";

export function getCharacters() {
  return characters;
}

export function getCharacterById(id) {
  return characters.find((character) => character.id === Number(id));
}

export function getEpisodes() {
  return episodes;
}

export function getLocations() {
  return locations;
}
