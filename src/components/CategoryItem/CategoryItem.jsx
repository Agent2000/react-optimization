import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { Element } from "../Element/Element";

export function CategoryItem({ categoryName }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    axios
      .get(`https://rickandmortyapi.com/api/${categoryName}/${id}`)
      .then((res) => {
        setItem(res.data);
        setLoading(false);
      })
      .catch(() => setError(true));
  }, [id, categoryName]);

  if (loading) return <div>Загрузка…</div>;
  if (error) return <div>Ошибка загрузки</div>;

  return <Element data={item} />;
}
