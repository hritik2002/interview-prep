import { useCallback, useEffect } from 'react';
import { XP_PER_QUESTION, XP_MULTIPLIER, COINS_PER_QUESTION, COINS_PER_LEVEL } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';

export const useGameLogic = () => {
  const { gameState, updateGameState } = useGame();

  // Update streak based on last visit
  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    const lastVisit = gameState.lastVisitDate;

    if (lastVisit !== today) {
      if (lastVisit) {
        const lastDate = new Date(lastVisit);
        const todayDate = new Date(today);
        const diffTime = Math.abs(todayDate - lastDate);
        const diffDays = diffTime / (1000 * 60 * 60 * 24);

        if (diffDays === 1) {
          const newStreak = gameState.streak + 1;
          updateGameState({
            streak: newStreak,
            bestStreak: Math.max(newStreak, gameState.bestStreak),
            lastVisitDate: today
          });
        } else if (diffDays > 1) {
          updateGameState({
            streak: 1,
            lastVisitDate: today
          });
        }
      } else {
        updateGameState({
          streak: 1,
          lastVisitDate: today
        });
      }
    }
  }, [gameState.lastVisitDate, gameState.streak, gameState.bestStreak, updateGameState]);

  // Add XP and handle level ups
  const addXP = useCallback((amount) => {
    let newXP = gameState.xp + amount;
    let newLevel = gameState.level;
    let newXPForNextLevel = gameState.xpForNextLevel;
    let newCoins = gameState.coins;
    const leveledUp = [];

    while (newXP >= newXPForNextLevel) {
      newXP -= newXPForNextLevel;
      newLevel++;
      newCoins += COINS_PER_LEVEL;
      newXPForNextLevel = Math.floor(newXPForNextLevel * XP_MULTIPLIER);
      leveledUp.push(newLevel);
    }

    updateGameState({
      xp: newXP,
      level: newLevel,
      xpForNextLevel: newXPForNextLevel,
      totalXP: gameState.totalXP + amount,
      coins: newCoins
    });

    return leveledUp;
  }, [gameState, updateGameState]);

  // Complete a question
  const completeQuestion = useCallback((questionId) => {
    if (gameState.completedQuestions[questionId]) {
      // Uncomplete
      const newCompleted = { ...gameState.completedQuestions };
      delete newCompleted[questionId];

      const newDates = { ...gameState.completionDates };
      delete newDates[questionId];

      updateGameState({
        completedQuestions: newCompleted,
        completionDates: newDates,
        xp: Math.max(0, gameState.xp - XP_PER_QUESTION),
        totalXP: Math.max(0, gameState.totalXP - XP_PER_QUESTION),
        coins: Math.max(0, gameState.coins - COINS_PER_QUESTION)
      });

      return { completed: false, xpGained: 0, coinsGained: 0 };
    } else {
      // Complete
      const now = new Date();
      const today = now.toDateString();
      const hour = now.getHours();

      // Track time of day for achievements
      const lateNight = hour >= 22 || hour < 6;
      const earlyMorning = hour >= 4 && hour < 6;

      // Track daily completions
      const dailyCompleted = { ...gameState.dailyQuestionsCompleted };
      dailyCompleted[today] = (dailyCompleted[today] || 0) + 1;

      updateGameState({
        completedQuestions: {
          ...gameState.completedQuestions,
          [questionId]: true
        },
        completionDates: {
          ...gameState.completionDates,
          [questionId]: now.toISOString()
        },
        dailyQuestionsCompleted: dailyCompleted,
        lateNightStudy: gameState.lateNightStudy || lateNight,
        earlyMorningStudy: gameState.earlyMorningStudy || earlyMorning,
        coins: gameState.coins + COINS_PER_QUESTION
      });

      const leveledUp = addXP(XP_PER_QUESTION);

      return {
        completed: true,
        xpGained: XP_PER_QUESTION,
        coinsGained: COINS_PER_QUESTION,
        leveledUp
      };
    }
  }, [gameState, updateGameState, addXP]);

  // Initialize on mount
  useEffect(() => {
    updateStreak();
  }, []);

  return {
    completeQuestion,
    addXP,
    updateStreak
  };
};

