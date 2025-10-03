import PropTypes from 'prop-types';

const StatusBar = ({ winner, isDraw, xIsNext }) => {
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = 'Game ended in a draw';
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div 
      className="status-bar"
      aria-live="polite"
      aria-atomic="true"
    >
      {status}
    </div>
  );
};

StatusBar.propTypes = {
  winner: PropTypes.string,
  isDraw: PropTypes.bool.isRequired,
  xIsNext: PropTypes.bool.isRequired,
};

export default StatusBar;
