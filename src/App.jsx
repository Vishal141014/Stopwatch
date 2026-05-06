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
    <div className="flex flex-col bg-zinc-950 min-h-screen w-full items-center justify-center gap-3 sm:gap-4 text-white px-4 py-6">
      
      <div className="text-lg sm:text-2xl md:text-3xl w-full sm:w-auto">
        <h2>Hour</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-2 sm:px-3 sm:py-2 text-emerald-400 w-full sm:w-auto text-base"
          type="number"
          value={hour}
          onChange={(e) => setHour(e.target.value)}
          placeholder="Hour"
        />
      </div>

      <div className="text-lg sm:text-2xl md:text-3xl w-full sm:w-auto">
        <h2>Minutes</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-2 sm:px-3 sm:py-2 text-emerald-400 w-full sm:w-auto text-base"
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          placeholder="Minutes"
        />
      </div>

      <div className="text-lg sm:text-2xl md:text-3xl w-full sm:w-auto">
        <h2>Seconds</h2>
        <input
          className="border border-gray-300 rounded-md px-2 py-2 sm:px-3 sm:py-2 text-emerald-400 w-full sm:w-auto text-base"
          type="number"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
          placeholder="Seconds"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 w-full sm:w-auto">
        <button
          className="bg-green-500 px-4 py-2 sm:px-4 sm:py-2 rounded-md active:scale-90 cursor-pointer text-sm sm:text-base font-semibold hover:bg-green-600 transition"
          onClick={startTimer}
        >
          Start
        </button>

        <button
          className="bg-amber-500 px-4 py-2 sm:px-4 sm:py-2 rounded-md active:scale-90 cursor-pointer text-sm sm:text-base font-semibold hover:bg-amber-600 transition"
          onClick={isRunning ? pauseTimer : resumeTimer}
        >
          {isRunning ? "Pause" : "Resume"}
        </button>

        <button
          className="bg-red-500 px-4 py-2 sm:px-4 sm:py-2 rounded-md active:scale-90 cursor-pointer text-sm sm:text-base font-semibold hover:bg-red-600 transition"
          onClick={resetTimer}
        >
          Reset
        </button>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-4">
        {formatTime(remainingTime)}
      </h1>
    </div>
  );
};

export default App;