import { useEffect, useState } from 'react';
import '../styles/XPPopup.css';

const XPPopup = ({ message, onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onComplete && onComplete(), 300);
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`xp-popup ${isVisible ? 'visible' : 'hidden'}`}>
      {message}
    </div>
  );
};

export default XPPopup;

