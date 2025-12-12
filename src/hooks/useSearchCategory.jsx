import axios from "axios";
import { useEffect, useState } from "react";

export function useSearchCategory(pageNumber, categoryName) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    let cancel;

    axios({
      method: "GET",
      url: `https://rickandmortyapi.com/api/${categoryName}`,
      params: { page: pageNumber },
      cancelToken: new axios.CancelToken((c) => (cancel = c)),
    })
      .then((res) => {
        setData((prevState) => {
          if (pageNumber === 1) {
            return res.data.results;
          }

          return [...new Set([...prevState, ...res.data.results])];
        });

        setHasMore(res.data.results.length > 0);
        setLoading(false);
      })
      .catch((e) => {
        if (axios.isCancel(e)) {
          return;
        }

        setError(false);

        console.error(e);
      });

    return () => cancel();
  }, [categoryName, pageNumber]);

  return { loading, error, data, hasMore };
}
