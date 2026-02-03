import { useState } from "react";

function slowCalculation(number) {
  console.log("slowCalculation running");

  // Block the CPU for 500ms
  const start = Date.now();
  while (Date.now() - start < 500) {}

  return number * 2;
}

export default function UseMemo() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  const doubled = slowCalculation(count);

  return (
    <div
      style={{
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <h1>Count: {count}</h1>
      <h2>Doubled: {doubled}</h2>

      <button onClick={() => setCount((c) => c + 1)}>Increment count</button>

      <button onClick={() => setCount((d) => !d)}>Toggle theme</button>
    </div>
  );
}
