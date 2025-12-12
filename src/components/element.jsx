export function Element(props) {
  const { data } = props;
  return (
    <>
      <h3>Описание</h3>
      {Object.entries(data)
        .filter(([key, value]) => {
          return typeof value === "string" || typeof value === "number";
        })
        .map(([key, value]) => (
          <div key={key}>{value}</div>
        ))}
    </>
  );
}
