import { useEffect } from 'react';

const Confetti = ({ count = 30 }) => {
  useEffect(() => {
    const colors = ['#f59e0b', '#10b981', '#6366f1', '#ef4444', '#8b5cf6', '#ec4899'];
    const confettiElements = [];

    for (let i = 0; i < count; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}vw;
        top: -10px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        pointer-events: none;
        z-index: 9999;
        animation: confetti-fall ${2 + Math.random() * 2}s linear forwards;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      document.body.appendChild(confetti);
      confettiElements.push(confetti);
    }

    const cleanup = setTimeout(() => {
      confettiElements.forEach(el => el.remove());
    }, 4000);

    return () => {
      clearTimeout(cleanup);
      confettiElements.forEach(el => el.remove());
    };
  }, [count]);

  return null;
};

export default Confetti;

