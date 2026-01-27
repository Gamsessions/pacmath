export const GRID_WIDTH = 6;
export const GRID_HEIGHT = 5;
export const INITIAL_LIVES = 3;
export const POINTS_CORRECT = 10;
export const POINTS_LEVEL_BONUS = 100;

export const GAME_MODES = {
  MULTIPLES: 'multiples',
  FACTORS: 'factors',
  PRIMES: 'primes',
  EQUALITIES: 'equalities',
  INEQUALITIES: 'inequalities'
};

export const GAME_MODE_LABELS = {
  [GAME_MODES.MULTIPLES]: 'Multiples',
  [GAME_MODES.FACTORS]: 'Factors',
  [GAME_MODES.PRIMES]: 'Primes',
  [GAME_MODES.EQUALITIES]: 'Equalities',
  [GAME_MODES.INEQUALITIES]: 'Inequalities'
};

export const LEVEL_CONFIGS = [
  { troggles: 1, speed: 2000, maxNumber: 20 },
  { troggles: 1, speed: 1800, maxNumber: 30 },
  { troggles: 2, speed: 1600, maxNumber: 40 },
  { troggles: 2, speed: 1400, maxNumber: 50 },
  { troggles: 3, speed: 1200, maxNumber: 60 },
  { troggles: 3, speed: 1000, maxNumber: 70 },
  { troggles: 4, speed: 900, maxNumber: 80 },
  { troggles: 4, speed: 800, maxNumber: 90 },
  { troggles: 5, speed: 700, maxNumber: 100 },
  { troggles: 5, speed: 600, maxNumber: 100 }
];

export const GAME_STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
  LEVEL_COMPLETE: 'level_complete',
  GAME_OVER: 'game_over',
  SCOREBOARD: 'scoreboard'
};
