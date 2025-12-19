import { useParams } from "react-router-dom";
import { Element } from "../components";
import { getLocationById } from "../services/api";

export function Location() {
  const params = useParams();
  const location = getLocationById(params.id);

  return (
    <>
      <Element data={location} />
    </>
  );
}
