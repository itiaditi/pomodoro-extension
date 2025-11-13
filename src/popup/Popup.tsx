import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Coffee } from "lucide-react";

export default function Popup() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"work" | "break">("work");
  const [completedPomodoros, setCompletedPomodoros] = useState(0);

  useEffect(() => {
    let timer: number | undefined;
    if (running && time > 0) {
      timer = window.setInterval(() => setTime(t => t - 1), 1000);
    } else if (time === 0) {
      if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
        chrome.runtime.sendMessage({ type: "TIMER_COMPLETE" });
      }
      setRunning(false);
      
      if (mode === "work") {
        setCompletedPomodoros(prev => prev + 1);
        setMode("break");
        setTime(5 * 60);
      } else {
        setMode("work");
        setTime(25 * 60);
      }
    }
    return () => clearInterval(timer);
  }, [running, time, mode]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const progress = mode === "work" 
    ? ((25 * 60 - time) / (25 * 60)) * 100
    : ((5 * 60 - time) / (5 * 60)) * 100;

  const handleReset = () => {
    setRunning(false);
    if (mode === "work") {
      setTime(25 * 60);
    } else {
      setTime(5 * 60);
    }
  };

  const switchMode = () => {
    setRunning(false);
    if (mode === "work") {
      setMode("break");
      setTime(5 * 60);
    } else {
      setMode("work");
      setTime(25 * 60);
    }
  };

  return (
    <div className="w-[340px] bg-white font-sans rounded-lg">
      {/* Header Bar */}
      <div className={`px-4 py-3 rounded-lg ${mode === "work" ? "bg-rose-500" : "bg-emerald-500"}`}>
        <div className="flex items-center justify-between text-white">
          <h1 className="text-lg font-bold">Pomodoro</h1>
          <div className="flex items-center gap-1.5">
            <Coffee className="w-4 h-4" />
            <span className="text-sm font-medium">{completedPomodoros}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5">
        {/* Mode Tabs */}
        <div className="flex gap-2 mb-5">
          <button
            onClick={() => switchMode()}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              mode === "work"
                ? "bg-rose-100 text-rose-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Focus
          </button>
          <button
            onClick={() => switchMode()}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              mode === "break"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Break
          </button>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-6">
          <div className="text-7xl font-bold text-gray-800 tabular-nums mb-1">
            {formatTime(time)}
          </div>
          <div className="text-sm text-gray-500">
            {mode === "work" ? "Time to focus" : "Take a break"}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${
                mode === "work" ? "bg-rose-500" : "bg-emerald-500"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setRunning(!running)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white transition-all shadow-sm ${
              mode === "work"
                ? "bg-rose-500 hover:bg-rose-600"
                : "bg-emerald-500 hover:bg-emerald-600"
            }`}
          >
            {running ? (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start
              </>
            )}
          </button>
          
          <button
            onClick={handleReset}
            className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4 text-gray-700" />
          </button>
        </div>

        {/* Session Indicators */}
        <div className="flex justify-center gap-1.5 pt-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-8 h-1.5 rounded-full transition-all ${
                i < completedPomodoros % 4
                  ? mode === "work" ? "bg-rose-500" : "bg-emerald-500"
                  : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}