import { useParams } from "react-router-dom";
import { getCharacterById } from "../services/api";
import { Element } from "../components/element";

export function Character() {
  const params = useParams();
  const character = getCharacterById(params.id);

  return (
    <>
      <Element data={character} name={"Герои"} />
    </>
  );
}
