// components/apps/TimerApp.jsx
import { useState, useEffect, useRef } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const TimerApp = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("work"); // 'work', 'break'
  const audioRef = useRef(null);

  const presets = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      audioRef.current?.play();
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const percentage = (timeLeft / presets[mode]) * 100;

  return (
    <div className="timer-app">
      <div className="timer-display">
        <CircularProgressbar
          value={percentage}
          text={formatTime(timeLeft)}
          styles={buildStyles({
            textSize: "16px",
            pathColor: mode === "work" ? "#ff6b6b" : "#4ecdc4",
            textColor: "#333",
          })}
        />
      </div>

      <div className="timer-controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={() => setTimeLeft(presets.work)}>Reset</button>
      </div>

      <div className="timer-presets">
        {Object.entries(presets).map(([key, value]) => (
          <button
            key={key}
            onClick={() => {
              setMode(key);
              setTimeLeft(value);
              setIsRunning(false);
            }}
            className={mode === key ? "active" : ""}
          >
            {key.replace(/([A-Z])/g, " $1")}
          </button>
        ))}
      </div>

      <audio ref={audioRef} src="/notification.mp3" preload="auto" />
    </div>
  );
};
