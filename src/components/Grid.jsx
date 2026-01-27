import Cell from './Cell';
import { GRID_WIDTH, GRID_HEIGHT } from '../constants/gameConfig';
import './Grid.css';

const Grid = ({ gridData, muncher, troggles, eatenCells, feedback }) => {
  const cells = [];

  for (let y = 0; y < GRID_HEIGHT; y++) {
    for (let x = 0; x < GRID_WIDTH; x++) {
      const index = y * GRID_WIDTH + x;
      const hasMuncher = muncher.x === x && muncher.y === y;
      const hasTroggle = troggles.some(t => t.x === x && t.y === y);
      const isEaten = eatenCells.has(index);
      const cellFeedback = feedback?.index === index ? feedback.type : null;

      cells.push(
        <Cell
          key={index}
          data={gridData[index]}
          hasMuncher={hasMuncher}
          hasTroggle={hasTroggle}
          isEaten={isEaten}
          feedback={cellFeedback}
        />
      );
    }
  }

  return (
    <div className="grid-container">
      <div className="grid">
        {cells}
      </div>
    </div>
  );
};

export default Grid;
