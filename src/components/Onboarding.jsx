import { useState, useEffect } from 'react';
import '../styles/Onboarding.css';

const Onboarding = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to Interview Prep Quest! 🎯',
      content: 'Your gamified journey to interview success. Track progress, earn rewards, and build consistency.',
      icon: '👋'
    },
    {
      title: 'Complete Questions',
      content: 'Mark questions as complete to earn XP and coins. Each question gives you 50 XP and 10 coins!',
      icon: '✅'
    },
    {
      title: 'Build Your Streak',
      content: 'Study daily to maintain your streak. Longer streaks unlock special achievements!',
      icon: '🔥'
    },
    {
      title: 'Track Your Progress',
      content: 'Use the dashboard to see your stats, achievements, and weekly goals. Export your progress anytime!',
      icon: '📊'
    },
    {
      title: 'Search & Filter',
      content: 'Use the search bar to find specific questions. Filter by category to focus on what you need.',
      icon: '🔍'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = () => {
    localStorage.setItem('onboardingCompleted', 'true');
    onComplete();
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-modal">
        <div className="onboarding-content">
          <div className="onboarding-icon">{steps[currentStep].icon}</div>
          <h2 className="onboarding-title">{steps[currentStep].title}</h2>
          <p className="onboarding-text">{steps[currentStep].content}</p>
          
          <div className="onboarding-progress">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`progress-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
              />
            ))}
          </div>

          <div className="onboarding-actions">
            <button className="btn btn-ghost" onClick={handleSkip}>
              Skip
            </button>
            <button className="btn btn-primary" onClick={handleNext}>
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
