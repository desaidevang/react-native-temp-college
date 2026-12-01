import {useState, useEffect} from "react";
function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    });

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Current Time: {time}</h2>
    </div>
  );
} 
export default Clock;