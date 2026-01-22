import { useGame } from '../context/GameContext';
import { formatStudyTime } from '../utils/helpers';
import DailyChallenge from './DailyChallenge';
import WeeklyGoals from './WeeklyGoals';
import Achievements from './Achievements';
import Insights from './Insights';
import '../styles/Dashboard.css';

const Dashboard = ({ isOpen, allData }) => {
  const { gameState, exportProgress, importProgress } = useGame();

  if (!isOpen) return null;

  const getTotalQuestionCount = () => {
    if (!allData) return 0;
    return Object.values(allData).reduce((sum, questions) => sum + questions.length, 0);
  };

  const totalQuestions = getTotalQuestionCount();
  const completedCount = Object.keys(gameState.completedQuestions).length;
  const completionRate = totalQuestions > 0 
    ? Math.round((completedCount / totalQuestions) * 100) 
    : 0;

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    importProgress(file)
      .then(() => {
        alert('Progress imported successfully!');
      })
      .catch(() => {
        alert('Error importing file. Please check the file format.');
      });
  };

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">📊 Your Progress</h2>

      {/* Daily Challenge */}
      {gameState.dailyChallenge && (
        <DailyChallenge challenge={gameState.dailyChallenge} />
      )}

      {/* Progress Overview */}
      <div className="progress-overview">
        <div className="progress-card">
          <div className="progress-card-title">Total Questions</div>
          <div className="progress-card-value">{totalQuestions}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Completion Rate</div>
          <div className="progress-card-value">{completionRate}%</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Total XP Earned</div>
          <div className="progress-card-value">{gameState.totalXP}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Best Streak</div>
          <div className="progress-card-value">🔥 {gameState.bestStreak}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Total Study Time</div>
          <div className="progress-card-value">⏱️ {formatStudyTime(gameState.studyTime)}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Study Sessions</div>
          <div className="progress-card-value">📚 {gameState.totalSessions}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Total Coins</div>
          <div className="progress-card-value">💰 {gameState.coins}</div>
        </div>
        <div className="progress-card">
          <div className="progress-card-title">Challenges Done</div>
          <div className="progress-card-value">🎯 {gameState.dailyChallengesCompleted || 0}</div>
        </div>
      </div>

      {/* Data Controls */}
      <div className="data-controls">
        <button className="btn-export" onClick={exportProgress}>
          📥 Export Progress
        </button>
        <label className="btn-import">
          📤 Import Progress
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Weekly Goals */}
      <h3 className="dashboard-title" style={{ marginTop: '30px' }}>🎯 Weekly Goals</h3>
      <WeeklyGoals />

      {/* Achievements */}
      <h3 className="dashboard-title" style={{ marginTop: '30px' }}>🏆 Achievements</h3>
      <Achievements />

      {/* Insights & Recommendations */}
      {allData && <Insights allData={allData} />}
    </div>
  );
};

export default Dashboard;

