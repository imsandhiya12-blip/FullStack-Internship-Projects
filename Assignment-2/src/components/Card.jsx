
function Card(props) {
  return (
    <div className="card">
      <h3>{props.name}</h3>
      <p>Department: {props.department}</p>
      <p>Year: {props.year}</p>
    </div>
  );
}

export default Card;
