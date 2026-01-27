import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};

// High score specific hook
export const useHighScores = () => {
  const [scores, setScores] = useLocalStorage('numberMunchersHighScores', []);

  const addScore = (name, score, mode, level) => {
    const newScore = {
      name,
      score,
      mode,
      level,
      date: new Date().toISOString()
    };

    setScores(prev => {
      const updated = [...prev, newScore]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10); // Keep top 10
      return updated;
    });
  };

  const isHighScore = (score) => {
    if (scores.length < 10) return true;
    return score > scores[scores.length - 1].score;
  };

  return { scores, addScore, isHighScore };
};
