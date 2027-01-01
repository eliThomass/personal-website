function Points({ items }) {
  return <ul className="points">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default Points;
