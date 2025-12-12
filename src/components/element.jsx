export function Element(props) {
  const { data } = props;
  return (
    <>
      <h3>Описание</h3>
      {Object.values(data)
        .filter((value) => typeof value === "string" || typeof value === "number")
        .map((value, index) => (
          <div key={index}>{value}</div>
        ))}
    </>
  );
}
