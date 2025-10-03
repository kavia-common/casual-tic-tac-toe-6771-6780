import PropTypes from 'prop-types';
import { getPosition } from '../utils/game';

const HistoryPanel = ({ history, stepNumber, onJumpTo }) => {
  const moves = history.map((_, move) => {
    let description;
    if (move === 0) {
      description = 'Go to game start';
    } else {
      const { row, col } = getPosition(
        history[move].findIndex((square, i) => square !== history[move - 1][i])
      );
      description = `Go to move #${move} (row ${row}, col ${col})`;
    }

    return (
      <li key={move} style={{ margin: '0.5rem 0' }}>
        <button
          className={`btn${move === stepNumber ? ' btn-primary' : ''}`}
          onClick={() => onJumpTo(move)}
          aria-label={description}
          aria-current={move === stepNumber}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="history-panel">
      <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Game History</h2>
      <ol style={{ listStyle: 'none', padding: 0 }}>{moves}</ol>
    </div>
  );
};

HistoryPanel.propTypes = {
  history: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
  stepNumber: PropTypes.number.isRequired,
  onJumpTo: PropTypes.func.isRequired,
};

export default HistoryPanel;
