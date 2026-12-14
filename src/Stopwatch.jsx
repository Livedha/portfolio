
import { useState, useEffect } from "react";

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  function reset() {
    setIsRunning(false);
    setSeconds(0);
  }

  return (
    <section>
      <h3>Stopwatch</h3>
      <h2>{seconds} seconds</h2>

      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>

      <button onClick={reset}>Reset</button>
    </section>
  );
}

export default Stopwatch;
