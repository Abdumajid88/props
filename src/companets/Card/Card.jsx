import React from "react";
import "./Card.css"
function Card(props) {
  return (
    <div className="card">
      <img src={props.img} alt="" />
      <h2>{props.name}</h2>
      <p>{props.ish}</p>
      <p>{props.soxa}</p>
    </div>
  );
}

export default Card;
