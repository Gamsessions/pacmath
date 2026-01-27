import { GAME_MODES, GAME_MODE_LABELS } from '../constants/gameConfig';
import './MainMenu.css';

const MainMenu = ({ onStartGame, onShowScoreboard }) => {
  return (
    <div className="main-menu">
      <h1 className="game-title">Number Munchers</h1>
      <p className="subtitle">Choose a game mode!</p>

      <div className="mode-buttons">
        {Object.entries(GAME_MODES).map(([key, mode]) => (
          <button
            key={mode}
            className={`mode-button mode-${mode}`}
            onClick={() => onStartGame(mode)}
          >
            {GAME_MODE_LABELS[mode]}
          </button>
        ))}
      </div>

      <button className="scoreboard-button" onClick={onShowScoreboard}>
        View High Scores
      </button>

      <div className="instructions">
        <h3>How to Play</h3>
        <p>Use <strong>Arrow Keys</strong> or <strong>WASD</strong> to move</p>
        <p>Press <strong>Space</strong> or <strong>Enter</strong> to munch!</p>
        <p>Eat the correct answers and avoid the Troggles!</p>
      </div>
    </div>
  );
};

export default MainMenu;
