import { useState, useCallback, useMemo } from "react";

export default function HeavyCalculation() {
  return (
    <div>
      <MyChild>Fine</MyChild>
    </div>
  );
}

const MyChild = ({ children }) => {
  return (
    <div>
      <h1>Something is happening</h1>
      {children}
    </div>
  );
};
