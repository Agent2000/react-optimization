import { NavLink } from "react-router-dom";
import { useSearchCategory } from "../../hooks/useSearchCategory";
import { useCallback, useEffect, useRef, useState } from "react";

export function Category(props) {
  const { categoryName } = props;
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    setPageNumber(1);
  }, [categoryName]);

  const { loading, error, data, hasMore } = useSearchCategory(pageNumber, categoryName);

  const observer = useRef();
  const lastElementRef = useCallback(
    (node) => {
      if (loading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPageNumber((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  return (
    <>
      {data.map((item, index) => {
        if (data.length - 2 === index) {
          return (
            <div key={item.id} ref={lastElementRef}>
              <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={`${item.id}`}>
                {item.name}
              </NavLink>
            </div>
          );
        }
        return (
          <div key={item.id}>
            <NavLink className={({ isActive }) => (isActive ? "red" : null)} to={`${item.id}`}>
              {item.name}
            </NavLink>
          </div>
        );
      })}

      {loading && <div>Загрузка...</div>}
      {error && <div>Ошибка!</div>}
    </>
  );
}
