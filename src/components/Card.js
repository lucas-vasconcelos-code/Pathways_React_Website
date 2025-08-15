import React from "react";

const Card = (props) => {
  return (
    <div className="card-wrapper">
      {props.icon && (
        <div className="card-icon">
          <img alt={props.iconAlt} src={props.icon} />
        </div>
      )}
      <h3 className="card-title">{props.title}</h3>
      {props.message && <p className="card-message">{props.message}</p>}
      {props.list && (
        <ul>
          <li>{props.list[0]}</li>
          <li>{props.list[1]}</li>
          <li>{props.list[2]}</li>
        </ul>
      )}
      {props.btnContent && (
        <button className="btn card-btn" onClick={props.btnFunction}>
          {props.btnContent}
        </button>
      )}
      {props.hiddenText && (
        <div className="hiddenText hidden">
          <p>{props.hiddenText}</p>
        </div>
      )}
    </div>
  );
};

export default Card;
