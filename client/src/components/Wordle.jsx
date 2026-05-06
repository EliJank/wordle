import { useEffect, useState } from "react";
import useWordie from "../assets/hooks/useWordie";
import Grid from "./Grid";
import Keypad from "./Keypad";
import StatusLabel from "./StatusLabel";
import Timer from "./Timer";

const Wordle = ({ solution, setSolution, getSolutionValue }) => {
  const [gameFinished, setGameFinished] = useState(false);
  const [timeIsOver, setTimeIsOver] = useState(false);
  const {
    currentGuess,
    handleKeyup,
    turn,
    guess,
    isCorrect,
    usedKeys,
    resetValues,
  } = useWordie(solution);

  useEffect(() => {
    window.addEventListener("keyup", handleKeyup);
    if (isCorrect || turn > 5 || timeIsOver) {
      window.removeEventListener("keyup", handleKeyup);
      setGameFinished(true);
    }

    return () => window.removeEventListener("keyup", handleKeyup);
  }, [handleKeyup, isCorrect, turn, timeIsOver]);

  const onRestartGameHandler = () => {
    setGameFinished(false);
    resetValues();
    const fecthSolution = async () => {
      const result = await getSolutionValue();
      setSolution(result);

      setSolution(null);
    };

    fecthSolution();
  };

  return (
    <>
      current guess - {currentGuess}
      {!gameFinished && (
        <>
          <Timer timeIsOver={timeIsOver} />
          <Grid currentGuess={currentGuess} guess={guess} turn={turn} />;
          <Keypad usedKeys={usedKeys} />;
        </>
      )}
      {gameFinished && (
        <StatusLabel wordleWord={solution} isWinner={isCorrect} />
      )}
      {gameFinished && (
        <button onClick={onRestartGameHandler}>Restart Game</button>
      )}
    </>
  );
};
export default Wordle;
