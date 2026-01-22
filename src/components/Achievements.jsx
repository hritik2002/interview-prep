import { ACHIEVEMENTS } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';
import '../styles/Achievements.css';

const Achievements = () => {
  const { gameState } = useGame();

  return (
    <div className="achievement-grid">
      {ACHIEVEMENTS.map(achievement => {
        const unlocked = gameState.achievements[achievement.id];
        
        return (
          <div 
            key={achievement.id}
            className={`achievement ${unlocked ? '' : 'locked'}`}
          >
            <div className="achievement-icon">{achievement.icon}</div>
            <div className="achievement-name">{achievement.name}</div>
            <div className="achievement-desc">{achievement.desc}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Achievements;

