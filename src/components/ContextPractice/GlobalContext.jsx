import { createContext, useContext, useState } from "react";

const CounterContext = createContext();

export default function GlobalContext({ children }) {
  const [count, setCount] = useState(0);

  return (
    <>
      <CounterContext.Provider value={{ count, setCount }}>
        <Counter />
      </CounterContext.Provider>
    </>
  );
}

const Counter = () => {
  const { count, setCount } = useContext(CounterContext);
  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </>
  );
};
