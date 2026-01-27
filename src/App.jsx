import { useState } from 'react';
import MainMenu from './components/MainMenu';
import Game from './components/Game';
import Scoreboard from './components/Scoreboard';
import { useHighScores } from './hooks/useLocalStorage';
import { GAME_STATES } from './constants/gameConfig';
import './App.css';

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.MENU);
  const [currentMode, setCurrentMode] = useState(null);
  const { scores, addScore, isHighScore } = useHighScores();

  const handleStartGame = (mode) => {
    setCurrentMode(mode);
    setGameState(GAME_STATES.PLAYING);
  };

  const handleShowScoreboard = () => {
    setGameState(GAME_STATES.SCOREBOARD);
  };

  const handleMainMenu = () => {
    setGameState(GAME_STATES.MENU);
    setCurrentMode(null);
  };

  const handleGameOver = () => {
    setGameState(GAME_STATES.GAME_OVER);
  };

  return (
    <div className="app">
      {gameState === GAME_STATES.MENU && (
        <MainMenu
          onStartGame={handleStartGame}
          onShowScoreboard={handleShowScoreboard}
        />
      )}

      {gameState === GAME_STATES.PLAYING && currentMode && (
        <Game
          mode={currentMode}
          onGameOver={handleGameOver}
          onMainMenu={handleMainMenu}
          isHighScore={isHighScore}
          onSaveScore={addScore}
        />
      )}

      {gameState === GAME_STATES.SCOREBOARD && (
        <Scoreboard
          scores={scores}
          onBack={handleMainMenu}
        />
      )}
    </div>
  );
}

export default App;
