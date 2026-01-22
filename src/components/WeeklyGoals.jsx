import { WEEKLY_GOALS } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';
import '../styles/WeeklyGoals.css';

const WeeklyGoals = () => {
  const { gameState } = useGame();

  if (!gameState.weeklyProgress) return null;

  const getProgress = (goal) => {
    if (goal.id === 'weekly_15') {
      return gameState.weeklyProgress.questionsCompleted;
    } else if (goal.id === 'weekly_study_5h') {
      return gameState.studyTime;
    } else if (goal.id === 'weekly_streak_7') {
      return gameState.weeklyProgress.streakDays;
    }
    return 0;
  };

  return (
    <div className="weekly-goals-container">
      {WEEKLY_GOALS.map(goal => {
        const progress = getProgress(goal);
        const percentage = Math.min(100, (progress / goal.target) * 100);
        const completed = gameState.weeklyGoalsCompleted?.includes(goal.id);

        return (
          <div 
            key={goal.id} 
            className={`weekly-goal-card ${completed ? 'completed' : ''}`}
          >
            <div className="weekly-goal-header">
              <div className="weekly-goal-name">{goal.name}</div>
              <div className="weekly-goal-reward">🪙 {goal.reward}</div>
            </div>
            <div className="weekly-goal-desc">{goal.desc}</div>
            <div className="weekly-goal-progress-bar">
              <div 
                className={`weekly-goal-progress-fill ${completed ? 'completed' : ''}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <div className="weekly-goal-progress-text">
              {Math.floor(progress)} / {goal.target}
              {completed && (
                <span className="weekly-goal-completed-badge">  ✅ Completed!</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WeeklyGoals;

