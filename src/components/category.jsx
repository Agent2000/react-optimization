import { Link } from "react-router-dom";

export function Category(props) {
  const { data } = props;
  return (
    <>
      {data.map((item) => (
        <div key={item.id}>
          <Link to={`${item.id}`}>{item.name}</Link>
        </div>
      ))}
    </>
  );
}
