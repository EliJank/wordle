import { useState, useEffect } from "react";
import Wordle from "./Wordle";

const WordList = () => {
  const [solution, setSolution] = useState(null);

  const getSolutionValue = async () => {
    let newValue;

    fetch("http://localhost:6000/solutions")
      .then((res) => {
        res.json();
      })
      .then((data) => {
        newValue = data[Math.floor(Math.random() * data.length)].word;
      });
    return newValue;
  };

  useEffect(() => {
  
    const fecthSolution = async () => {
        const result = await getSolutionValue()

        setSolution(result)
    }
    fecthSolution()
  }, [setSolution]);

  return (
    <div className="solution">
      {solution && (
        <div>
          The Word is
          <Wordle solutio={solution}
           setSolution={setSolution}
           getSolutionValue={getSolutionValue} />
        </div>
      )}
    </div>
  );
};
export default WordList;
