import { GAME_MODES } from '../constants/gameConfig';

// Generate a random integer between min and max (inclusive)
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Shuffle an array using Fisher-Yates
const shuffle = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Check if a number is prime
const isPrime = (n) => {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
};

// Get all factors of a number
const getFactors = (n) => {
  const factors = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) factors.push(i);
  }
  return factors;
};

// Generate grid data for MULTIPLES mode
const generateMultiples = (maxNumber) => {
  const base = randomInt(2, 9);
  const target = `Multiples of ${base}`;
  const correctAnswers = [];
  const wrongAnswers = [];

  for (let i = 1; i <= maxNumber; i++) {
    if (i % base === 0) {
      correctAnswers.push(i);
    } else {
      wrongAnswers.push(i);
    }
  }

  return { target, correctAnswers, wrongAnswers };
};

// Generate grid data for FACTORS mode
const generateFactors = (maxNumber) => {
  // Choose a number with several factors
  const goodNumbers = [12, 18, 24, 30, 36, 48, 60, 72];
  const base = goodNumbers[randomInt(0, goodNumbers.length - 1)];
  const target = `Factors of ${base}`;
  const correctAnswers = getFactors(base);
  const wrongAnswers = [];

  for (let i = 1; i <= Math.min(maxNumber, base + 10); i++) {
    if (base % i !== 0) {
      wrongAnswers.push(i);
    }
  }

  return { target, correctAnswers, wrongAnswers };
};

// Generate grid data for PRIMES mode
const generatePrimes = (maxNumber) => {
  const target = 'Prime Numbers';
  const correctAnswers = [];
  const wrongAnswers = [];

  for (let i = 2; i <= maxNumber; i++) {
    if (isPrime(i)) {
      correctAnswers.push(i);
    } else {
      wrongAnswers.push(i);
    }
  }

  return { target, correctAnswers, wrongAnswers };
};

// Generate grid data for EQUALITIES mode
const generateEqualities = (maxNumber) => {
  const result = randomInt(5, Math.min(20, maxNumber));
  const target = `Equals ${result}`;
  const correctAnswers = [];
  const wrongAnswers = [];

  // Generate correct expressions
  // Addition
  for (let a = 1; a < result; a++) {
    correctAnswers.push({ display: `${a}+${result - a}`, value: result });
  }
  // Subtraction
  for (let a = result + 1; a <= result + 10; a++) {
    correctAnswers.push({ display: `${a}-${a - result}`, value: result });
  }
  // Multiplication
  for (let a = 2; a <= Math.sqrt(result); a++) {
    if (result % a === 0) {
      correctAnswers.push({ display: `${a}x${result / a}`, value: result });
    }
  }
  // Division
  for (let a = 2; a <= 5; a++) {
    correctAnswers.push({ display: `${result * a}/${a}`, value: result });
  }

  // Generate wrong expressions
  for (let i = 0; i < 20; i++) {
    const wrongResult = result + randomInt(-5, 5);
    if (wrongResult !== result && wrongResult > 0) {
      const a = randomInt(1, 10);
      const b = wrongResult - a;
      if (b > 0) {
        wrongAnswers.push({ display: `${a}+${b}`, value: wrongResult });
      }
    }
  }

  return { target, correctAnswers, wrongAnswers, isExpression: true };
};

// Generate grid data for INEQUALITIES mode
const generateInequalities = (maxNumber) => {
  const threshold = randomInt(5, Math.min(15, maxNumber - 5));
  const isLessThan = Math.random() > 0.5;
  const target = isLessThan ? `Less than ${threshold}` : `Greater than ${threshold}`;
  const correctAnswers = [];
  const wrongAnswers = [];

  for (let i = 1; i <= maxNumber; i++) {
    if (isLessThan) {
      if (i < threshold) correctAnswers.push(i);
      else wrongAnswers.push(i);
    } else {
      if (i > threshold) correctAnswers.push(i);
      else wrongAnswers.push(i);
    }
  }

  return { target, correctAnswers, wrongAnswers };
};

// Main generator function
export const generateGridData = (mode, maxNumber, gridSize = 30) => {
  let data;

  switch (mode) {
    case GAME_MODES.MULTIPLES:
      data = generateMultiples(maxNumber);
      break;
    case GAME_MODES.FACTORS:
      data = generateFactors(maxNumber);
      break;
    case GAME_MODES.PRIMES:
      data = generatePrimes(maxNumber);
      break;
    case GAME_MODES.EQUALITIES:
      data = generateEqualities(maxNumber);
      break;
    case GAME_MODES.INEQUALITIES:
      data = generateInequalities(maxNumber);
      break;
    default:
      data = generateMultiples(maxNumber);
  }

  // Ensure we have enough correct answers for the grid (at least 5-10)
  const minCorrect = Math.min(8, data.correctAnswers.length);
  const correctCount = randomInt(minCorrect, Math.min(12, data.correctAnswers.length));
  const wrongCount = gridSize - correctCount;

  // Select items for the grid
  const selectedCorrect = shuffle(data.correctAnswers).slice(0, correctCount);
  const selectedWrong = shuffle(data.wrongAnswers).slice(0, wrongCount);

  // Combine and shuffle
  const gridItems = shuffle([
    ...selectedCorrect.map(item => ({
      display: data.isExpression ? item.display : item.toString(),
      value: data.isExpression ? item.value : item,
      isCorrect: true
    })),
    ...selectedWrong.map(item => ({
      display: data.isExpression ? item.display : item.toString(),
      value: data.isExpression ? item.value : item,
      isCorrect: false
    }))
  ]);

  return {
    target: data.target,
    grid: gridItems,
    correctCount
  };
};

export { isPrime, getFactors };
