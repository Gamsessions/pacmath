import { useState, useCallback, useEffect } from 'react';
import Grid from './Grid';
import HUD from './HUD';
import LevelComplete from './LevelComplete';
import GameOver from './GameOver';
import {
  GRID_WIDTH,
  GRID_HEIGHT,
  INITIAL_LIVES,
  POINTS_CORRECT,
  POINTS_LEVEL_BONUS,
  LEVEL_CONFIGS
} from '../constants/gameConfig';
import { generateGridData } from '../utils/mathGenerators';
import { getTroggleMove, spawnTroggle } from '../utils/troggleAI';
import { useKeyboard } from '../hooks/useKeyboard';
import { useGameLoop } from '../hooks/useGameLoop';
import './Game.css';

const Game = ({ mode, onGameOver, onMainMenu, isHighScore, onSaveScore }) => {
  // Game state
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [gameState, setGameState] = useState('playing'); // playing, level_complete, game_over

  // Grid state
  const [gridData, setGridData] = useState([]);
  const [target, setTarget] = useState('');
  const [correctRemaining, setCorrectRemaining] = useState(0);
  const [eatenCells, setEatenCells] = useState(new Set());

  // Character positions
  const [muncher, setMuncher] = useState({ x: 0, y: 0 });
  const [troggles, setTroggles] = useState([]);

  // Visual feedback
  const [feedback, setFeedback] = useState(null);
  const [isInvulnerable, setIsInvulnerable] = useState(false);

  // Get current level config
  const getLevelConfig = useCallback(() => {
    const configIndex = Math.min(level - 1, LEVEL_CONFIGS.length - 1);
    return LEVEL_CONFIGS[configIndex];
  }, [level]);

  // Initialize level
  const initLevel = useCallback(() => {
    const config = getLevelConfig();
    const { target: newTarget, grid, correctCount } = generateGridData(
      mode,
      config.maxNumber,
      GRID_WIDTH * GRID_HEIGHT
    );

    setGridData(grid);
    setTarget(newTarget);
    setCorrectRemaining(correctCount);
    setEatenCells(new Set());

    // Reset muncher to center
    const startX = Math.floor(GRID_WIDTH / 2);
    const startY = Math.floor(GRID_HEIGHT / 2);
    setMuncher({ x: startX, y: startY });

    // Spawn troggles
    const newTroggles = [];
    const playerPos = { x: startX, y: startY };
    for (let i = 0; i < config.troggles; i++) {
      newTroggles.push(spawnTroggle(playerPos, newTroggles, i));
    }
    setTroggles(newTroggles);

    setGameState('playing');
    setIsInvulnerable(true);
    setTimeout(() => setIsInvulnerable(false), 1500);
  }, [mode, getLevelConfig]);

  // Initialize on mount and level change
  useEffect(() => {
    initLevel();
  }, [level, initLevel]);

  // Handle muncher movement
  const handleMove = useCallback((dx, dy) => {
    if (gameState !== 'playing') return;

    setMuncher(prev => {
      const newX = Math.max(0, Math.min(GRID_WIDTH - 1, prev.x + dx));
      const newY = Math.max(0, Math.min(GRID_HEIGHT - 1, prev.y + dy));
      return { x: newX, y: newY };
    });
  }, [gameState]);

  // Handle munching
  const handleMunch = useCallback(() => {
    if (gameState !== 'playing') return;

    const index = muncher.y * GRID_WIDTH + muncher.x;

    // Check if cell already eaten
    if (eatenCells.has(index)) return;

    const cell = gridData[index];
    if (!cell) return;

    if (cell.isCorrect) {
      // Correct answer!
      setScore(prev => prev + POINTS_CORRECT);
      setEatenCells(prev => new Set([...prev, index]));
      setCorrectRemaining(prev => {
        const newRemaining = prev - 1;
        // Check for level complete
        if (newRemaining <= 0) {
          setScore(s => s + POINTS_LEVEL_BONUS);
          setGameState('level_complete');
        }
        return newRemaining;
      });
      setFeedback({ index, type: 'correct' });
    } else {
      // Wrong answer!
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameState('game_over');
        }
        return newLives;
      });
      setFeedback({ index, type: 'wrong' });
    }

    // Clear feedback after animation
    setTimeout(() => setFeedback(null), 300);
  }, [gameState, muncher, gridData, eatenCells]);

  // Handle troggle collision
  const checkTroggleCollision = useCallback(() => {
    if (isInvulnerable || gameState !== 'playing') return;

    const collision = troggles.some(t => t.x === muncher.x && t.y === muncher.y);
    if (collision) {
      setIsInvulnerable(true);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameState('game_over');
        }
        return newLives;
      });

      // Respawn muncher at center
      setMuncher({
        x: Math.floor(GRID_WIDTH / 2),
        y: Math.floor(GRID_HEIGHT / 2)
      });

      setTimeout(() => setIsInvulnerable(false), 1500);
    }
  }, [troggles, muncher, isInvulnerable, gameState]);

  // Move troggles
  const moveTroggles = useCallback(() => {
    if (gameState !== 'playing') return;

    setTroggles(prev => prev.map(troggle => {
      const newPos = getTroggleMove(troggle, muncher, level);
      return { ...troggle, ...newPos };
    }));
  }, [gameState, muncher, level]);

  // Check collision after each state update
  useEffect(() => {
    checkTroggleCollision();
  }, [muncher, troggles, checkTroggleCollision]);

  // Troggle movement loop
  const config = getLevelConfig();
  useGameLoop(moveTroggles, config.speed, gameState === 'playing');

  // Keyboard controls
  useKeyboard(handleMove, handleMunch, gameState === 'playing');

  // Handle level complete
  const handleContinue = useCallback(() => {
    setLevel(prev => prev + 1);
  }, []);

  // Handle restart
  const handleRestart = useCallback(() => {
    setLevel(1);
    setScore(0);
    setLives(INITIAL_LIVES);
    setGameState('playing');
  }, []);

  return (
    <div className={`game-container ${isInvulnerable ? 'invulnerable' : ''}`}>
      <HUD
        score={score}
        lives={lives}
        level={level}
        mode={mode}
        target={target}
        correctRemaining={correctRemaining}
      />

      <Grid
        gridData={gridData}
        muncher={muncher}
        troggles={troggles}
        eatenCells={eatenCells}
        feedback={feedback}
      />

      {gameState === 'level_complete' && (
        <LevelComplete
          level={level}
          score={score}
          onContinue={handleContinue}
        />
      )}

      {gameState === 'game_over' && (
        <GameOver
          score={score}
          level={level}
          mode={mode}
          isHighScore={isHighScore(score)}
          onSaveScore={onSaveScore}
          onRestart={handleRestart}
          onMainMenu={onMainMenu}
        />
      )}
    </div>
  );
};

export default Game;
