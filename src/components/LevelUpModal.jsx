import { COINS_PER_LEVEL } from '../constants/gameConstants';
import '../styles/Modal.css';

const LevelUpModal = ({ level, onClose }) => {
  return (
    <div className="level-up-modal" onClick={onClose}>
      <div className="level-up-content" onClick={(e) => e.stopPropagation()}>
        <div className="level-up-title">🎉 LEVEL UP! 🎉</div>
        <div className="level-up-number">{level}</div>
        <div style={{ margin: '15px 0', fontSize: '1.5rem' }}>
          +{COINS_PER_LEVEL} 💰 Bonus!
        </div>
        <div>Keep up the great work!</div>
        <button className="btn-close-modal" onClick={onClose}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default LevelUpModal;

