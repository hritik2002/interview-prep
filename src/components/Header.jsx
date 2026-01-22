import { useGame } from '../context/GameContext';
import { useStudySession } from '../hooks/useStudySession';
import { formatStudyTime } from '../utils/helpers';
import Logo from './Logo';
import '../styles/Header.css';

const Header = ({ onToggleDashboard, rightAction }) => {
  const { gameState } = useGame();
  const { isStudying, toggleSession } = useStudySession();

  const xpPercentage = (gameState.xp / gameState.xpForNextLevel) * 100;
  const completedCount = Object.keys(gameState.completedQuestions).length;

  return (
    <header className="app-header">
      <div className="container">
        <div className="header-content">
          <div className="header-logo-section">
            <Logo variant="icon" />
            <h1 className="app-title">Interview Prep Quest</h1>
          </div>
          
          <div className="stats-bar">
            <div className="stat-item">
              <div className="stat-label">Level</div>
              <div className="stat-value">
                <span className="level-badge">{gameState.level}</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-label">XP</div>
              <div className="stat-value">
                {gameState.xp} / {gameState.xpForNextLevel}
              </div>
              <div className="xp-bar-container">
                <div className="xp-bar" style={{ width: `${xpPercentage}%` }}></div>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Streak</div>
              <div className="stat-value">
                <span className="streak-flame">🔥</span>
                <span>{gameState.streak}</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Completed</div>
              <div className="stat-value">{completedCount}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Coins</div>
              <div className="stat-value">
                💰 {gameState.coins}
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Study Time</div>
              <div className="stat-value">
                {formatStudyTime(gameState.studyTime)}
              </div>
            </div>
          </div>

          <div className="header-actions">
            <button
              className={`session-btn ${isStudying ? 'active' : ''}`}
              onClick={toggleSession}
            >
              {isStudying ? '⏸️ End Session' : '▶️ Start Session'}
            </button>
            <button className="toggle-dashboard" onClick={onToggleDashboard}>
              📊 Dashboard
            </button>
            {rightAction}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

