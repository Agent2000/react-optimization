import { Link } from "react-router-dom";

export function Category(props) {
  const { data } = props;
  return (
    <>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <Link to={`${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
