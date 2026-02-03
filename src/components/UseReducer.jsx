import { useReducer } from "react";

const initialState = 0;

const reducer = (state, action) => {
  if (action.type === "increment") {
    return state + 1;
  }
  if (action.type === "decrement") {
    return state - 1;
  }
  return state;
};

export default function UseReducer() {
  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="flex flex-col gap-4 w-40">
      <p>Count: {count} </p>
      <button
        onClick={() => dispatch({ type: "increment" })}
        className="bg-blue-600 py-2 px-2 cursor-pointer"
      >
        Decrement
      </button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        className="bg-blue-600 py-2 px-2 cursor-pointer"
      >
        Increment
      </button>
    </div>
  );
}
