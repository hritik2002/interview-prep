import '../styles/DailyChallenge.css';

const DailyChallenge = ({ challenge }) => {
  if (!challenge) return null;

  const progressPercent = Math.min(100, (challenge.progress / challenge.target) * 100);

  return (
    <div className="daily-challenge-section">
      <div className="challenge-header">
        <div className="challenge-title">{challenge.name}</div>
        <div className="challenge-reward">🪙 {challenge.reward}</div>
      </div>
      <div className="challenge-desc">{challenge.desc}</div>
      <div className="challenge-progress-bar">
        <div 
          className="challenge-progress-fill" 
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      <div className="challenge-progress-text">
        {challenge.progress} / {challenge.target}
      </div>
      {challenge.completed && (
        <div className="challenge-completed">✅ Completed!</div>
      )}
    </div>
  );
};

export default DailyChallenge;

