import { useState } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(30);

  useEffect(
    ({ setTimeIsOver }) => {
      const interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev < 0) {
            setTimeIsOver(true);
            return 30
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    },
    [setTimeIsOver],
  );

  return <p>time remaining: {seconds} sec</p>;
};
export default Timer;
