import { useState } from 'react';
import './GameOver.css';

const GameOver = ({ score, level, mode, isHighScore, onSaveScore, onRestart, onMainMenu }) => {
  const [name, setName] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (name.trim()) {
      onSaveScore(name.trim(), score, mode, level);
      setSaved(true);
    }
  };

  return (
    <div className="game-over-overlay">
      <div className="game-over-modal">
        <h1 className="game-over-title">Game Over!</h1>

        <div className="final-stats">
          <div className="stat">
            <span className="stat-label">Final Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Level Reached</span>
            <span className="stat-value">{level}</span>
          </div>
        </div>

        {isHighScore && !saved && (
          <div className="high-score-form">
            <p className="high-score-message">New High Score!</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={15}
              className="name-input"
              autoFocus
            />
            <button onClick={handleSave} className="save-button" disabled={!name.trim()}>
              Save Score
            </button>
          </div>
        )}

        {saved && (
          <p className="saved-message">Score saved!</p>
        )}

        <div className="game-over-buttons">
          <button onClick={onRestart} className="restart-button">
            Play Again
          </button>
          <button onClick={onMainMenu} className="menu-button">
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOver;
