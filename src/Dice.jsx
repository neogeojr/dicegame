import React, { useState } from "react";
import Die from "./Die";
import "./Dice.css";

const Dice = ({ numDice = 6, title = "Main Game", maxValue = 20 }) => {
  // Set default to empty numDice slots
  const [numbers, setNumbers] = useState(Array.from({ length: numDice }));
  const rollDice = () =>
    setNumbers((numbers) =>
      numbers.map((n) => Math.floor(Math.random() * maxValue) + 1),
    );

  //   const dice = [];
  //   for (let i = 0; i < numDice; i++) {
  //     const num = Math.floor(Math.random() * maxValue) + 1;
  //     dice.push(num);
  //   }

  return (
    <div className="Dice">
      <h2>{title}</h2>
      <div>
        {numbers.map(
          (die, index) => (
            <Die val={die} index={index} />
          ),
          //   (<div key={index}> {die} </div>)
        )}
      </div>
      <button onClick={rollDice}>Roll</button>
    </div>
  );
};

export default Dice;
