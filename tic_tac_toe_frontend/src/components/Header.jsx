import PropTypes from 'prop-types';

const Header = ({ isVsAI, onToggleAI, onReset }) => (
  <div className="header">
    <h1 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Tic Tac Toe</h1>
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
      <button 
        className="btn btn-primary"
        onClick={onToggleAI}
        aria-label={`Switch to ${isVsAI ? 'Player vs Player' : 'Player vs AI'} mode`}
      >
        {isVsAI ? 'Player vs AI' : 'Player vs Player'}
      </button>
      <button 
        className="btn"
        onClick={onReset}
        aria-label="Reset game"
      >
        Reset Game
      </button>
    </div>
  </div>
);

Header.propTypes = {
  isVsAI: PropTypes.bool.isRequired,
  onToggleAI: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Header;
