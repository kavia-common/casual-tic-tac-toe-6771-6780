import './styles/theme.css';
import Header from './components/Header';
import Board from './components/Board';
import StatusBar from './components/StatusBar';
import HistoryPanel from './components/HistoryPanel';
import useTicTacToe from './hooks/useTicTacToe';

function App() {
  const {
    currentBoard,
    history,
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
  } = useTicTacToe();

  return (
    <div className="game-container">
      <Header
        isVsAI={isVsAI}
        onToggleAI={toggleAI}
        onReset={reset}
      />
      
      <StatusBar
        winner={winner}
        isDraw={gameIsDraw}
        xIsNext={xIsNext}
      />

      <div className="game-layout">
        <Board
          squares={currentBoard}
          winningLine={line}
          onClick={handleClick}
        />
        
        <HistoryPanel
          history={history}
          stepNumber={stepNumber}
          onJumpTo={jumpTo}
        />
      </div>
    </div>
  );
}

export default App;
