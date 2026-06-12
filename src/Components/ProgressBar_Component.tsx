import { useState } from "react";
import "../styles/ProgressBar.css";

export const ProgressBar = () => {
  const [count, setCount] = useState<number>(0);
  const [buttonClicked, setButtonClicked] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  const handleSubmit = () => {
    if (count <= 0) return;

    setButtonClicked(true);
    setProgress(0);

    const totalDuration = count * 1000;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsedTime = Date.now() - startTime;

      const percentage = Math.min(
        (elapsedTime / totalDuration) * 100,
        100
      );

      setProgress(percentage);

      if (percentage >= 100) {
        clearInterval(interval);
        setButtonClicked(false);
      }
    }, 50);
  };

  return (
    <div className="progress-wrapper">
      <div className="input-div">
        <input
          type="number"
          className={buttonClicked ? "button-clicked-input" : "input-mek"}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          disabled={buttonClicked}
          placeholder="Duration (seconds)"
        />

        <button
          onClick={handleSubmit}
          disabled={buttonClicked}
          className={buttonClicked ? "button-clicked" : "submit-button"}
        >
          Start
        </button>
      </div>

      <div className="progress-container">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        >
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};
