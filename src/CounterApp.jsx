import { useState } from "react";

function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <div
      style={{
        width: "150px",
        textAlign: "center",
        margin: "20px 0",
        backgroundColor: "#5c5858",
        padding: "20px",
        borderRadius: "15px",
        position: "relative",
        left: "50px",
      }}
    >
      <h2 style={{ color: "#fff" }}>Counter</h2>
      <p style={{ fontSize: "2rem", margin: "10px 0", color: "#d9d6d6" }}>
        {count}
      </p>
      <p style={{ color: "#d9d6d6" }}>
        Count is {count % 2 === 0 ? "even" : "odd"}
      </p>
      <button onClick={decrement} style={{ marginRight: "8px" }}>
        -
      </button>
      <button onClick={reset} style={{ marginRight: "8px" }}>
        Reset
      </button>
      <button onClick={increment}>+</button>
    </div>
  );
}

export default CounterApp;
