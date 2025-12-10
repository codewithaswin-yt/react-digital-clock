import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num) => (num < 10 ? `0${num}` : num);

  return (
    <div className="clock-container">
      <h1 className="clock-title">Digital Clock</h1>

      <div className="clock-box">
        <span>{formatTime(time.getHours())}</span>:
        <span>{formatTime(time.getMinutes())}</span>:
        <span>{formatTime(time.getSeconds())}</span>
      </div>
    </div>
  );
}

export default App;