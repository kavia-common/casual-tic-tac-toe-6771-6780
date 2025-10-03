import PropTypes from 'prop-types';
import Square from './Square';

const Board = ({ squares, winningLine, onClick }) => (
  <div className="game-board">
    {squares.map((square, i) => (
      <Square
        key={i}
        value={square}
        isWinning={winningLine?.includes(i)}
        onClick={() => onClick(i)}
      />
    ))}
  </div>
);

Board.propTypes = {
  squares: PropTypes.arrayOf(PropTypes.string),
  winningLine: PropTypes.arrayOf(PropTypes.number),
  onClick: PropTypes.func.isRequired,
};

export default Board;
