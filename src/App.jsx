import { useState, useEffect, useMemo } from 'react';
import { GameProvider } from './context/GameContext';
import { useGame } from './context/GameContext';
import { useGameLogic } from './hooks/useGameLogic';
import { useAchievements } from './hooks/useAchievements';
import { useDailyChallenge } from './hooks/useDailyChallenge';
import { useWeeklyGoals } from './hooks/useWeeklyGoals';
import { useNotifications } from './hooks/useNotifications';
import { useStudySession } from './hooks/useStudySession';
import { MOTIVATIONAL_QUOTES, PRO_TIPS } from './constants/gameConstants';
import { getRandomItem, filterQuestions } from './utils/helpers';
import questionsData from './constants/questionsData.json';

// Components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CategorySection from './components/CategorySection';
import SearchBar from './components/SearchBar';
import DarkModeToggle from './components/DarkModeToggle';
import NotificationContainer from './components/Notification';
import LevelUpModal from './components/LevelUpModal';
import XPPopup from './components/XPPopup';
import Confetti from './components/Confetti';

import './App.css';
import ErrorBoundary from './components/ErrorBoundary';
import Onboarding from './components/Onboarding';

function AppContent() {
  const { gameState } = useGame();
  const { completeQuestion } = useGameLogic();
  const { checkAchievements } = useAchievements(questionsData);
  const { checkDailyChallenge, completeDailyChallenge } = useDailyChallenge();
  const { updateWeeklyProgress, checkWeeklyGoals, completeWeeklyGoal } = useWeeklyGoals();
  const { notifications, removeNotification, showSuccess, showMotivational, showInfo } = useNotifications();

  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpNumber, setLevelUpNumber] = useState(1);
  const [showXP, setShowXP] = useState(false);
  const [xpMessage, setXPMessage] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('onboardingCompleted');
  });

  // Filter questions based on search and category
  const filteredQuestions = useMemo(() => {
    return filterQuestions(questionsData, searchQuery, filterCategory);
  }, [searchQuery, filterCategory]);

  const categories = useMemo(() => {
    return Object.keys(questionsData);
  }, []);

  // Handle question completion
  const handleQuestionComplete = (questionId) => {
    const result = completeQuestion(questionId);

    if (result.completed) {
      // Show XP popup
      setXPMessage(`+${result.xpGained} XP, +${result.coinsGained} 💰`);
      setShowXP(true);

      // Show confetti
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 100);

      // Show motivational quote
      const quote = getRandomItem(MOTIVATIONAL_QUOTES);
      showMotivational(quote);

      // Check for level up
      if (result.leveledUp && result.leveledUp.length > 0) {
        setLevelUpNumber(result.leveledUp[result.leveledUp.length - 1]);
        setShowLevelUp(true);

        // Show additional motivational quote for level up
        setTimeout(() => {
          const levelUpQuote = getRandomItem(MOTIVATIONAL_QUOTES);
          showMotivational(levelUpQuote);
        }, 1000);
      }

      // Check daily challenge
      if (checkDailyChallenge()) {
        const reward = completeDailyChallenge();
        if (reward) {
          setTimeout(() => {
            showSuccess(`🎉 Daily Challenge Complete! +${reward} coins!`);
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 100);
          }, 500);
        }
      }

      // Update weekly progress
      updateWeeklyProgress();
      const weeklyGoals = checkWeeklyGoals();
      weeklyGoals.forEach(goal => {
        const reward = completeWeeklyGoal(goal);
        if (reward) {
          setTimeout(() => {
            showSuccess(`🎊 Weekly Goal Complete: ${goal.name}! +${reward} coins!`);
          }, 1000);
        }
      });

      // Check achievements
      setTimeout(() => {
        const newAchievements = checkAchievements();
        newAchievements.forEach((achievement, index) => {
          setTimeout(() => {
            showSuccess(`🏆 Achievement Unlocked: ${achievement.name}!`);
          }, 1500 + (index * 500));
        });
      }, 1500);
    }
  };

  // Show pro tip occasionally on mount (only if onboarding is done)
  useEffect(() => {
    if (!showOnboarding && Math.random() < 0.2) {
      setTimeout(() => {
        const tip = getRandomItem(PRO_TIPS);
        showInfo(tip);
      }, 2000);
    }
  }, [showOnboarding]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = ({ category }) => {
    setFilterCategory(category || 'all');
  };

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header 
        onToggleDashboard={() => setIsDashboardOpen(!isDashboardOpen)}
        rightAction={<DarkModeToggle />}
      />

      <div className="container main-container">
        <Dashboard 
          isOpen={isDashboardOpen} 
          allData={questionsData}
        />

        {!isDashboardOpen && (
          <>
            <SearchBar
              onSearch={handleSearch}
              onFilterChange={handleFilterChange}
              categories={categories}
            />

            <main id="main-content" className="main-content" role="main">
              {Object.keys(filteredQuestions).length === 0 ? (
                <div className="empty-state animate-fade-in-up">
                  <div className="empty-state-icon">🔍</div>
                  <div className="empty-state-title">No questions found</div>
                  <div className="empty-state-description">
                    Try adjusting your search or filter criteria
                  </div>
                </div>
              ) : (
                Object.entries(filteredQuestions).map(([category, questions], index) => (
                  <CategorySection
                    key={category}
                    category={category}
                    questions={questions}
                    completedQuestions={gameState.completedQuestions}
                    onQuestionComplete={handleQuestionComplete}
                    searchQuery={searchQuery}
                    animationDelay={index * 100}
                  />
                ))
              )}
            </main>
          </>
        )}
      </div>

      {/* Notifications */}
      <NotificationContainer 
        notifications={notifications}
        onRemove={removeNotification}
      />

      {/* Level Up Modal */}
      {showLevelUp && (
        <LevelUpModal 
          level={levelUpNumber}
          onClose={() => setShowLevelUp(false)}
        />
      )}

      {/* XP Popup */}
      {showXP && (
        <XPPopup 
          message={xpMessage}
          onComplete={() => setShowXP(false)}
        />
      )}

      {/* Confetti */}
      {showConfetti && <Confetti count={30} />}

      {/* Onboarding */}
      {showOnboarding && (
        <Onboarding onComplete={() => setShowOnboarding(false)} />
      )}
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </ErrorBoundary>
  );
}

export default App;
