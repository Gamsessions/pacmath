import { useEffect, useCallback } from 'react';

export const useKeyboard = (onMove, onMunch, isActive) => {
  const handleKeyDown = useCallback((e) => {
    if (!isActive) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        e.preventDefault();
        onMove(0, -1);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        e.preventDefault();
        onMove(0, 1);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        e.preventDefault();
        onMove(-1, 0);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        e.preventDefault();
        onMove(1, 0);
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        onMunch();
        break;
      default:
        break;
    }
  }, [onMove, onMunch, isActive]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};
