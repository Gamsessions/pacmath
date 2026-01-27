import { GAME_MODE_LABELS } from '../constants/gameConfig';
import './HUD.css';

const HUD = ({ score, lives, level, mode, target, correctRemaining }) => {
  return (
    <div className="hud">
      <div className="hud-section">
        <span className="hud-label">Score</span>
        <span className="hud-value score-value">{score}</span>
      </div>

      <div className="hud-section lives-section">
        <span className="hud-label">Lives</span>
        <div className="lives-display">
          {[...Array(3)].map((_, i) => (
            <span key={i} className={`life ${i < lives ? 'active' : 'lost'}`}>
              {i < lives ? '💚' : '🖤'}
            </span>
          ))}
        </div>
      </div>

      <div className="hud-section">
        <span className="hud-label">Level</span>
        <span className="hud-value">{level}</span>
      </div>

      <div className="hud-section mode-section">
        <span className="hud-label">{GAME_MODE_LABELS[mode]}</span>
        <span className="hud-target">{target}</span>
      </div>

      <div className="hud-section">
        <span className="hud-label">Remaining</span>
        <span className="hud-value remaining-value">{correctRemaining}</span>
      </div>
    </div>
  );
};

export default HUD;
