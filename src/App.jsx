import { useState } from "react";
import Dice from "./Dice";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <Dice numDice={9} maxValue={6} />
    </div>
  );
}

export default App;
