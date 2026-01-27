import './Cell.css';

const Cell = ({ data, hasMuncher, hasTroggle, isEaten, feedback }) => {
  let cellClass = 'cell';
  if (isEaten) cellClass += ' eaten';
  if (hasMuncher) cellClass += ' has-muncher';
  if (hasTroggle) cellClass += ' has-troggle';
  if (feedback === 'correct') cellClass += ' feedback-correct';
  if (feedback === 'wrong') cellClass += ' feedback-wrong';

  return (
    <div className={cellClass}>
      {!isEaten && <span className="cell-value">{data?.display}</span>}
      {hasMuncher && (
        <div className="muncher">
          <div className="muncher-body">
            <div className="muncher-eye left"></div>
            <div className="muncher-eye right"></div>
            <div className="muncher-mouth"></div>
          </div>
        </div>
      )}
      {hasTroggle && (
        <div className="troggle">
          <div className="troggle-body">
            <div className="troggle-eye left"></div>
            <div className="troggle-eye right"></div>
            <div className="troggle-teeth"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cell;
