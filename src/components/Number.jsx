// import { useState } from "react";

import { useState } from "react";

export default function Number() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <hr />
      <h1 className="mt-5">Counting Numbers</h1>
      <h1>Count: {count}</h1>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 mt-4 px-4 py-2 text-white ml-5 rounded-md"
      >
        Increase
      </button>
    </div>
  );
}
