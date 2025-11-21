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

export function getEpisodeById(id) {
  return episodes.find((episode) => episode.id === Number(id));
}

export function getLocations() {
  return locations;
}

export function getLocationById(id) {
  return locations.find((location) => location.id === Number(id));
}
