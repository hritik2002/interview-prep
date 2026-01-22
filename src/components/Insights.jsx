import { useGame } from '../context/GameContext';
import { formatStudyTime } from '../utils/helpers';
import '../styles/Insights.css';

const Insights = ({ allData }) => {
  const { gameState } = useGame();

  const getTotalQuestions = () => {
    if (!allData) return 0;
    return Object.values(allData).reduce((sum, questions) => sum + questions.length, 0);
  };

  const getCategoryProgress = () => {
    if (!allData) return [];
    return Object.entries(allData).map(([category, questions]) => {
      const completed = questions.filter((_, index) => 
        gameState.completedQuestions[`${category}-${index}`]
      ).length;
      return {
        category,
        completed,
        total: questions.length,
        percentage: questions.length > 0 ? Math.round((completed / questions.length) * 100) : 0
      };
    }).sort((a, b) => b.percentage - a.percentage);
  };

  const getStreakInfo = () => {
    if (gameState.streak === 0) {
      return { message: "Start your streak today!", color: "info" };
    } else if (gameState.streak < 7) {
      return { message: `Keep going! ${7 - gameState.streak} more days for a week streak!`, color: "warning" };
    } else if (gameState.streak < 30) {
      return { message: `Amazing! ${30 - gameState.streak} more days for a month streak!`, color: "success" };
    } else {
      return { message: "You're unstoppable! 🔥", color: "success" };
    }
  };

  const getRecommendations = () => {
    const recommendations = [];
    const categoryProgress = getCategoryProgress();
    
    // Find category with lowest progress
    const lowestCategory = categoryProgress.find(cat => cat.percentage < 100);
    if (lowestCategory && lowestCategory.percentage < 50) {
      recommendations.push({
        type: 'category',
        message: `Focus on ${lowestCategory.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} - only ${lowestCategory.percentage}% complete`,
        priority: 'high'
      });
    }

    // Streak recommendation
    if (gameState.streak === 0) {
      recommendations.push({
        type: 'streak',
        message: 'Start a study session today to begin your streak!',
        priority: 'high'
      });
    }

    // Study time recommendation
    const avgSessionTime = gameState.totalSessions > 0 
      ? gameState.studyTime / gameState.totalSessions 
      : 0;
    if (avgSessionTime < 30 && gameState.totalSessions > 0) {
      recommendations.push({
        type: 'time',
        message: 'Try longer study sessions for better retention',
        priority: 'medium'
      });
    }

    return recommendations;
  };

  const totalQuestions = getTotalQuestions();
  const completedCount = Object.keys(gameState.completedQuestions).length;
  const categoryProgress = getCategoryProgress();
  const streakInfo = getStreakInfo();
  const recommendations = getRecommendations();

  return (
    <div className="insights-container">
      <h3 className="insights-title">📈 Insights & Recommendations</h3>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon">🎯</div>
          <div className="insight-content">
            <div className="insight-label">Overall Progress</div>
            <div className="insight-value">{Math.round((completedCount / totalQuestions) * 100)}%</div>
            <div className="insight-bar">
              <div 
                className="insight-bar-fill" 
                style={{ width: `${(completedCount / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">🔥</div>
          <div className="insight-content">
            <div className="insight-label">Current Streak</div>
            <div className="insight-value">{gameState.streak} days</div>
            <div className={`insight-message ${streakInfo.color}`}>
              {streakInfo.message}
            </div>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">⏱️</div>
          <div className="insight-content">
            <div className="insight-label">Avg Session Time</div>
            <div className="insight-value">
              {gameState.totalSessions > 0 
                ? formatStudyTime(Math.round(gameState.studyTime / gameState.totalSessions))
                : '0m'}
            </div>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="recommendations">
          <h4 className="recommendations-title">💡 Recommendations</h4>
          {recommendations.map((rec, index) => (
            <div key={index} className={`recommendation ${rec.priority}`}>
              <span className="recommendation-icon">
                {rec.type === 'category' ? '📚' : rec.type === 'streak' ? '🔥' : '⏰'}
              </span>
              <span className="recommendation-text">{rec.message}</span>
            </div>
          ))}
        </div>
      )}

      <div className="category-breakdown">
        <h4 className="breakdown-title">📊 Category Breakdown</h4>
        <div className="breakdown-list">
          {categoryProgress.map((cat) => (
            <div key={cat.category} className="breakdown-item">
              <div className="breakdown-name">
                {cat.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </div>
              <div className="breakdown-progress">
                <div className="breakdown-bar">
                  <div 
                    className="breakdown-fill" 
                    style={{ width: `${cat.percentage}%` }}
                  ></div>
                </div>
                <div className="breakdown-stats">
                  {cat.completed}/{cat.total} ({cat.percentage}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insights;
