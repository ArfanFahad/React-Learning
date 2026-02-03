import { useState } from "react";

export default function Important() {
  const [numbers, setNumber] = useState([1, 2, 3, 4, 5]);

  const removeNumber = (num) => {
    setNumber((prev) => {
      return prev.filter((n) => {
        return n !== num;
      });
    });
  };

  return (
    <>
      <div>
        <h2>{JSON.stringify(numbers)}</h2>
        <button onClick={() => removeNumber(3)}>Remove 3</button>
        <button onClick={() => removeNumber(1)}>Remove 1</button>
      </div>
    </>
  );
}
