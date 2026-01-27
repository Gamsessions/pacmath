import { GRID_WIDTH, GRID_HEIGHT } from '../constants/gameConfig';

// Get all valid moves from a position
const getValidMoves = (x, y) => {
  const moves = [];
  if (x > 0) moves.push({ x: x - 1, y });
  if (x < GRID_WIDTH - 1) moves.push({ x: x + 1, y });
  if (y > 0) moves.push({ x, y: y - 1 });
  if (y < GRID_HEIGHT - 1) moves.push({ x, y: y + 1 });
  return moves;
};

// Calculate Manhattan distance between two points
const distance = (pos1, pos2) => {
  return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
};

// Random movement - Troggle moves to a random adjacent cell
export const randomMove = (troggle) => {
  const moves = getValidMoves(troggle.x, troggle.y);
  return moves[Math.floor(Math.random() * moves.length)];
};

// Chase movement - Troggle moves toward the player
export const chaseMove = (troggle, playerPos) => {
  const moves = getValidMoves(troggle.x, troggle.y);

  // Sort moves by distance to player (closest first)
  moves.sort((a, b) => distance(a, playerPos) - distance(b, playerPos));

  // 70% chance to move toward player, 30% random for unpredictability
  if (Math.random() < 0.7) {
    return moves[0];
  }
  return moves[Math.floor(Math.random() * moves.length)];
};

// Patrol movement - Troggle moves in a pattern
export const patrolMove = (troggle) => {
  const direction = troggle.patrolDirection || 'right';
  let newPos = { x: troggle.x, y: troggle.y };
  let newDirection = direction;

  switch (direction) {
    case 'right':
      if (troggle.x < GRID_WIDTH - 1) {
        newPos.x++;
      } else {
        newDirection = 'down';
        if (troggle.y < GRID_HEIGHT - 1) newPos.y++;
      }
      break;
    case 'down':
      if (troggle.y < GRID_HEIGHT - 1) {
        newPos.y++;
      } else {
        newDirection = 'left';
        if (troggle.x > 0) newPos.x--;
      }
      break;
    case 'left':
      if (troggle.x > 0) {
        newPos.x--;
      } else {
        newDirection = 'up';
        if (troggle.y > 0) newPos.y--;
      }
      break;
    case 'up':
      if (troggle.y > 0) {
        newPos.y--;
      } else {
        newDirection = 'right';
        if (troggle.x < GRID_WIDTH - 1) newPos.x++;
      }
      break;
  }

  return { ...newPos, patrolDirection: newDirection };
};

// Main AI function - determines how a troggle should move based on level
export const getTroggleMove = (troggle, playerPos, level) => {
  // Higher levels have smarter Troggles
  const chaseChance = Math.min(0.1 + (level * 0.08), 0.6);

  if (Math.random() < chaseChance) {
    return chaseMove(troggle, playerPos);
  }

  // Mix of patrol and random for lower levels
  if (troggle.type === 'patrol') {
    return patrolMove(troggle);
  }

  return randomMove(troggle);
};

// Spawn a new troggle at a position away from the player
export const spawnTroggle = (playerPos, existingTroggles, id) => {
  const types = ['random', 'patrol', 'chaser'];
  let attempts = 0;
  let pos;

  // Try to spawn away from player
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_WIDTH),
      y: Math.floor(Math.random() * GRID_HEIGHT)
    };
    attempts++;
  } while (
    attempts < 20 &&
    (distance(pos, playerPos) < 3 ||
     existingTroggles.some(t => t.x === pos.x && t.y === pos.y))
  );

  return {
    id,
    x: pos.x,
    y: pos.y,
    type: types[Math.floor(Math.random() * types.length)],
    patrolDirection: 'right'
  };
};
