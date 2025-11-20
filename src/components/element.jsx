export function Element(props) {
  const { data } = props;
  return (
    <>
      {Object.entries(data)
        .filter(([key]) => key !== "id")
        .map(([key, value]) => (
          <div key={key}>{value}</div>
        ))}
    </>
  );
}
