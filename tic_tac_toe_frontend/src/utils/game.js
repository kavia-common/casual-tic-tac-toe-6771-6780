// Winning line combinations
export const LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
];

/**
 * Calculate winner and winning line
 * @param {Array} squares Board state
 * @returns {Object} Winner info {winner: 'X'|'O'|null, line: number[]|null}
 */
export const calculateWinner = (squares) => {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
};

/**
 * Check if game is a draw
 * @param {Array} squares Board state
 * @returns {boolean}
 */
export const isDraw = (squares) => {
  return squares.every(square => square !== null) && !calculateWinner(squares).winner;
};

/**
 * Get AI move based on current board state
 * @param {Array} squares Current board state
 * @param {string} aiMark AI's mark (X or O)
 * @returns {number} Square index for AI move
 */
export const getAIMove = (squares, aiMark) => {
  const opponent = aiMark === 'X' ? 'O' : 'X';
  
  // Try to win
  const winMove = findWinningMove(squares, aiMark);
  if (winMove !== -1) return winMove;
  
  // Block opponent
  const blockMove = findWinningMove(squares, opponent);
  if (blockMove !== -1) return blockMove;
  
  // Take center if available
  if (squares[4] === null) return 4;
  
  // Take corner
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(i => squares[i] === null);
  if (availableCorners.length > 0) return availableCorners[0];
  
  // Take side
  const sides = [1, 3, 5, 7];
  const availableSides = sides.filter(i => squares[i] === null);
  if (availableSides.length > 0) return availableSides[0];
  
  return -1;
};

/**
 * Find winning move for given mark
 * @param {Array} squares Current board state
 * @param {string} mark Player mark (X or O)
 * @returns {number} Square index for winning move or -1
 */
const findWinningMove = (squares, mark) => {
  for (const [a, b, c] of LINES) {
    const line = [squares[a], squares[b], squares[c]];
    const nullCount = line.filter(x => x === null).length;
    const markCount = line.filter(x => x === mark).length;
    
    if (nullCount === 1 && markCount === 2) {
      const moveIndex = [a, b, c][line.findIndex(x => x === null)];
      return moveIndex;
    }
  }
  return -1;
};

/**
 * Get row and column for move description
 * @param {number} index Board square index
 * @returns {Object} {row: number, col: number}
 */
export const getPosition = (index) => ({
  row: Math.floor(index / 3) + 1,
  col: (index % 3) + 1,
});
