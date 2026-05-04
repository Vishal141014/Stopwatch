import React, { useRef, useState } from "react";

const App = () => {
  const [hour, setHour] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const intervalRef = useRef(null);
  const alarmRef = useRef(new Audio("/alarm.mp3"));

  const startTimer = () => {
    const totalTime =
      (Number(hour || 0) * 3600 +
        Number(minutes || 0) * 60 +
        Number(seconds || 0)) *
      1000;

    if (totalTime <= 0) return;

    const endTime = Date.now() + totalTime;

    setRemainingTime(totalTime);
    setIsRunning(true);

    setHour("");
    setMinutes("");
    setSeconds("");

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const newRemainingTime = endTime - Date.now();

      if (newRemainingTime <= 0) {
        clearInterval(intervalRef.current);
        setRemainingTime(0);
        setIsRunning(false);

        // PLAY SOUND
        alarmRef.current.currentTime = 0;
        alarmRef.current.play();
      } else {
        setRemainingTime(newRemainingTime);
      }
    }, 1000);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resumeTimer = () => {
    if (remainingTime <= 0) return;

    const endTime = Date.now() + remainingTime;

    setIsRunning(true);

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const newRemainingTime = endTime - Date.now();

      if (newRemainingTime <= 0) {
        clearInterval(intervalRef.current);
        setRemainingTime(0);
        setIsRunning(false);

        // PLAY SOUND
        alarmRef.current.currentTime = 0;
        alarmRef.current.play();
      } else {
        setRemainingTime(newRemainingTime);
      }
    }, 1000);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);

    setHour("");
    setMinutes("");
    setSeconds("");
    setIsRunning(false);
    setRemainingTime(0);

    // STOP SOUND
    alarmRef.current.pause();
    alarmRef.current.currentTime = 0;
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col bg-zinc-950 h-screen w-full items-center justify-center gap-4 text-white">
      
      <div className="text-3xl">
        <h2>Hour</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-1 text-emerald-400"
          type="number"
          value={hour}
          onChange={(e) => setHour(e.target.value)}
          placeholder="Hour"
        />
      </div>

      <div className="text-3xl">
        <h2>Minutes</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-1 text-emerald-400"
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          placeholder="Minutes"
        />
      </div>

      <div className="text-3xl">
        <h2>Seconds</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-1 text-emerald-400"
          type="number"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
          placeholder="Seconds"
        />
      </div>

      <div className="flex gap-5">
        <button
          className="bg-green-500 px-4 py-2 rounded-md active:scale-90 cursor-pointer"
          onClick={startTimer}
        >
          Start
        </button>

        <button
          className="bg-amber-500 px-4 py-2 rounded-md active:scale-90 cursor-pointer"
          onClick={isRunning ? pauseTimer : resumeTimer}
        >
          {isRunning ? "Pause" : "Resume"}
        </button>

        <button
          className="bg-red-500 px-4 py-2 rounded-md active:scale-90 cursor-pointer"
          onClick={resetTimer}
        >
          Reset
        </button>
      </div>

      <h1 className="text-5xl">
        {formatTime(remainingTime)}
      </h1>
    </div>
  );
};

export default App;