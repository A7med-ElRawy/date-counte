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
  let [step, setNum] = useState(1);
  let [count, setCount] = useState(0);
  function changeStep(e) {
    setNum(e.target.value);
    console.log(step);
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
      setCount((num) => Number(num) + Number(step));
    }
  }
  function rest() {
    setNum(1);
    setCount(0);
  }
  const date = new Date();
  date.setDate(date.getDate() + count);
  return (
    <div className="number">
      <div className="steps">
        <input
          type="range"
          min={1}
          max={10}
          value={step}
          onChange={(e) => changeStep(e)}
        />
        Step: {step}
      </div>
      <div className="count">
        <button onClick={minasCount}>-</button>
        <input value={count} />
        <button onClick={plasCount}>+</button>
      </div>
      <div>
        <h3>
          {count === 0 && `${count} Today is ${date.toDateString()}`}
          {count < 0 && `${count} days ago was ${date.toDateString()}`}
          {count > 0 &&
            `${Math.abs(count)} days from today is ${date.toDateString()}`}
        </h3>
      </div>
      <button onClick={rest}>Rest</button>
    </div>
  );
}
function Day() {
  return;
}
