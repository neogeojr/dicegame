import { useState } from "react";
import Dice from "./Dice";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <Dice numDice={9} maxValue={6} />
      <Dice numDice={3} maxValue={10} title="Second Game" />
    </div>
  );
}

export default App;
