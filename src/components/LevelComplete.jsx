import { useEffect, useState } from 'react';
import { POINTS_LEVEL_BONUS } from '../constants/gameConfig';
import './LevelComplete.css';

const LevelComplete = ({ level, score, onContinue }) => {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onContinue();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onContinue]);

  return (
    <div className="level-complete-overlay">
      <div className="level-complete-modal">
        <h1 className="level-complete-title">Level {level} Complete!</h1>

        <div className="level-stats">
          <div className="bonus">
            <span className="bonus-label">Level Bonus</span>
            <span className="bonus-value">+{POINTS_LEVEL_BONUS}</span>
          </div>
          <div className="total">
            <span className="total-label">Total Score</span>
            <span className="total-value">{score}</span>
          </div>
        </div>

        <p className="next-level">
          Get ready for Level {level + 1}!
        </p>

        <div className="countdown">
          <span className="countdown-number">{countdown}</span>
        </div>

        <button onClick={onContinue} className="continue-button">
          Continue Now
        </button>
      </div>
    </div>
  );
};

export default LevelComplete;
