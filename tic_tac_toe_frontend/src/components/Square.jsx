import PropTypes from 'prop-types';

const Square = ({ value, isWinning, onClick }) => (
  <button
    className={`square${isWinning ? ' winning' : ''}`}
    onClick={onClick}
    aria-label={value ? `Square with ${value}` : 'Empty square'}
  >
    {value}
  </button>
);

Square.propTypes = {
  value: PropTypes.string,
  isWinning: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
};

export default Square;
