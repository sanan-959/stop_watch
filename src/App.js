import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const handleStart = () => {
    if (intervalRef.current !== null) return; 
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1000); 
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  
  const formatTime = () => {
    const seconds = Math.floor(time / 1000);
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };
  return (
    <div className='main'>
      <h1>Stop Watch</h1>
      <div className='stopwatch'>
        <div className='display'>{formatTime()}</div>
        <div className='buttons'>
          <button onClick={handleStart} className='start'>Start</button>
          <button onClick={handleStop} className='stop'>Stop</button>
          <button onClick={handleReset} className='reset'>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
