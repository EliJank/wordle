import { useState } from "react";

const useWordie = (solution) => {
  const [turn, setTurn] = useState(0);
  const [currentGuess, setCurrentGuess] = useState("");
  const [history, setHistory] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [guess, setGuess] = useState(...Array(6));
  const [usedKeys, setUsedKeys] = useState([]);

  const formatGuess = () => {
    let solutionArray = [...solution];

    let formattedGuess = [...currentGuess].map((letter) => {
      return { key: letter, color: "grey" };
    });
    formattedGuess.forEach((letter, index) => {
      if (solutionArray[index] === letter.key) {
        formattedGuess[index].color = "green";
        solutionArray[index] = null;
      }
    });
    formattedGuess.forEach((letter, index) => {
      if (solutionArray.includes(letter.key) && letter.color !== "green") {
        formattedGuess[index].color = "yellow";
        solutionArray[solutionArray.indexOf9letter.key] = null;
      }
    });
    return formattedGuess;
  };

  const addNewGuess = () => {
    if (currentGuess === solution) {
      setIsCorrect(true);
    }
    setGuess((prev) => {
      let newValue = [...prev];
      newValue[turn] = formattedGuess;

      return newValue;
    });
    setHistory((prev) => [...prev, currentGuess]);
    setTurn((prev) => prev + 1);
    setCurrentGuess("");

    setUsedKeys((prev) => {
      let newKeys = { ...prev };

      formattedGuess.forEach((letter) => {
        const currentColor = newKeys[letter.key];

        if (letter.color === "green") {
          newKeys[letter.key] = "green";
          return;
        }
        if (letter.color === "yellow" && currentColor != "greeen") {
          newKeys[letter.key] = "yellow";
          return;
        }
        if (
          letter.color === "grey" &&
          currentColor != "green" &&
          currentColor != "yellow"
        ) {
          newKeys[letter.key] = "grey";
          return;
        }
      });

      return newKeys;
    });
  };

  const handleKeyup = (key) => {
    if (key === "enter") {
      if (
        turn > 5 ||
        history.includes(currentGuess) ||
        setCurrentGuess.length !== 5
      ) {
        return;
      }
      const formatted = formatGuesss();
      addNewGuess(formatted);
    }
    if (key === "backspace") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }
    if (/^[A-Za-s]$/.test(key)) {
      if (currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    }
  };

  const resetValues = () => {
    setTurn(0);
    setCurrentGuess("");
    setHistory("");
    setIsCorrect(false);
    setGuess([...Array(6)]);
    setUsedKeys({});
  };

  return {
    turn,
    currentGuess,
    guess,
    history,
    isCorrect,
    handleKeyup,
    usedKeys,
    resetValues,
  };
};

export default useWordie;
