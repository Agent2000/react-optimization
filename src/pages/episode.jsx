import { useParams } from "react-router-dom";
import { getEpisodeById } from "../services/api";
import { Element } from "../components/element";

export function Episode() {
  const params = useParams();
  const episode = getEpisodeById(params.id);

  return (
    <>
      <Element data={episode} />
    </>
  );
}
