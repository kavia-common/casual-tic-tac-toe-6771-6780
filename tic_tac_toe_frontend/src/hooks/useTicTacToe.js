import { useState, useCallback } from 'react';
import { calculateWinner, isDraw, getAIMove } from '../utils/game';

/**
 * Custom hook for Tic Tac Toe game logic
 * @returns {Object} Game state and methods
 */
const useTicTacToe = () => {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);
  const [isVsAI, setIsVsAI] = useState(false);

  const currentBoard = history[stepNumber];
  const { winner, line } = calculateWinner(currentBoard);
  const gameIsDraw = isDraw(currentBoard);
  const gameOver = winner || gameIsDraw;

  const handleClick = useCallback((i) => {
    const newHistory = history.slice(0, stepNumber + 1);
    const current = newHistory[newHistory.length - 1];
    const squares = [...current];

    // Return if clicked square is filled or game is over
    if (squares[i] || winner) return;

    squares[i] = xIsNext ? 'X' : 'O';
    
    setHistory([...newHistory, squares]);
    setStepNumber(newHistory.length);
    setXIsNext(!xIsNext);

    // AI move
    if (isVsAI && !xIsNext && !calculateWinner(squares).winner) {
      setTimeout(() => {
        const aiSquares = [...squares];
        const aiMove = getAIMove(squares, 'O');
        
        if (aiMove !== -1) {
          aiSquares[aiMove] = 'O';
          setHistory([...newHistory, squares, aiSquares]);
          setStepNumber(newHistory.length + 1);
          setXIsNext(true);
        }
      }, 500); // Small delay for better UX
    }
  }, [history, stepNumber, xIsNext, winner, isVsAI]);

  const jumpTo = useCallback((step) => {
    setStepNumber(step);
    setXIsNext((step % 2) === 0);
  }, []);

  const reset = useCallback(() => {
    setHistory([Array(9).fill(null)]);
    setStepNumber(0);
    setXIsNext(true);
  }, []);

  const toggleAI = useCallback(() => {
    setIsVsAI(!isVsAI);
    reset();
  }, [isVsAI, reset]);

  return {
    history,
    currentBoard,
    stepNumber,
    xIsNext,
    isVsAI,
    winner,
    line,
    gameIsDraw,
    handleClick,
    jumpTo,
    reset,
    toggleAI,
  };
};

export default useTicTacToe;
