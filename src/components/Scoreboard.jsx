import { GAME_MODE_LABELS } from '../constants/gameConfig';
import './Scoreboard.css';

const Scoreboard = ({ scores, onBack }) => {
  return (
    <div className="scoreboard-screen">
      <h1 className="scoreboard-title">High Scores</h1>

      {scores.length === 0 ? (
        <p className="no-scores">No scores yet. Be the first!</p>
      ) : (
        <div className="scores-table">
          <div className="table-header">
            <span className="rank-col">#</span>
            <span className="name-col">Name</span>
            <span className="score-col">Score</span>
            <span className="mode-col">Mode</span>
            <span className="level-col">Level</span>
          </div>
          {scores.map((entry, index) => (
            <div key={index} className={`score-row ${index < 3 ? `top-${index + 1}` : ''}`}>
              <span className="rank-col">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && index + 1}
              </span>
              <span className="name-col">{entry.name}</span>
              <span className="score-col">{entry.score}</span>
              <span className="mode-col">{GAME_MODE_LABELS[entry.mode] || entry.mode}</span>
              <span className="level-col">{entry.level}</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={onBack} className="back-button">
        Back to Menu
      </button>
    </div>
  );
};

export default Scoreboard;
