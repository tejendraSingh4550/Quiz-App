import { useState } from "react";
import questions from "./questions";
import "./App.css";

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="container">
        <h1>Quiz Finished 🎉</h1>
        <h2>
          Your Score: {score} / {questions.length}
        </h2>
        <button onClick={restartQuiz}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>React Quiz App</h1>

      <h2>
        Question {current + 1} / {questions.length}
      </h2>

      <p>{questions[current].question}</p>

      {questions[current].options.map((option) => (
        <button
          key={option}
          className="option"
          onClick={() => handleAnswer(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default App;