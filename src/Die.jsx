import React from "react";
import "./Die.css";

const Die = ({ val, index }) => {
  return (
    <div className="Die" index={index}>
      {val}
    </div>
  );
};

export default Die;
