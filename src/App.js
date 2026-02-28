import "./styles.css";
import { useState } from "react";

export default function App() {
  return (
    <>
      <Count />
      <Day />
    </>
  );
}

function Count() {
  let [step, setNum] = useState(0);
  let [count, setCount] = useState(0);
  function minasStep() {
    setNum((num) => num - 1);
  }
  function plasStpe() {
    setNum((num) => num + 1);
  }
  function minasCount() {
    if (step === 0) {
      setCount((num) => num - 1);
    } else {
      setCount((num) => num - step);
    }
  }
  function plasCount() {
    if (step === 0) {
      setCount((num) => num + 1);
    } else {
      setCount((num) => num + step);
    }
  }
  const date = new Date();
  date.setDate(date.getDate() + count);
  return (
    <div className="number">
      <div className="steps">
        <button onClick={minasStep}>-</button>
        Steps: {step}
        <button onClick={plasStpe}>+</button>
      </div>
      <div className="count">
        <button onClick={minasCount}>-</button>
        Count: {count}
        <button onClick={plasCount}>+</button>
      </div>
      <div>
        <h3>
          {count === 0 && `${count} Today is ${date.toDateString()}`}
          {count < 0 &&
            `${Math.abs(count)} days from today is ${date.toDateString()}`}
          {count > 0 && `${count} days ago was ${date.toDateString()}`}
        </h3>
      </div>
    </div>
  );
}
function Day() {
  return;
}
