"use client";
import { useEffect, useState } from "react";

function NumberCounter({ className }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev < 15) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);
  return <h1 className={className}>{count}</h1>;
}

export default NumberCounter;
