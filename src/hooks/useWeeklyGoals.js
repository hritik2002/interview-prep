import { useCallback, useEffect } from 'react';
import { WEEKLY_GOALS } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';

export const useWeeklyGoals = () => {
  const { gameState, updateGameState } = useGame();

  const getWeekNumber = useCallback(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now - start;
    const oneWeek = 1000 * 60 * 60 * 24 * 7;
    return Math.floor(diff / oneWeek);
  }, []);

  const initializeWeeklyGoals = useCallback(() => {
    const currentWeek = getWeekNumber();

    if (!gameState.currentWeek || gameState.currentWeek !== currentWeek) {
      updateGameState({
        currentWeek,
        weeklyProgress: {
          questionsCompleted: 0,
          studyTime: 0,
          streakDays: 0,
          startStreak: gameState.streak
        },
        weeklyGoalsCompleted: []
      });
    }
  }, [gameState.currentWeek, gameState.streak, getWeekNumber, updateGameState]);

  const updateWeeklyProgress = useCallback(() => {
    if (!gameState.weeklyProgress) return;

    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const questionsCompletedThisWeek = Object.values(gameState.completionDates || {})
      .filter(date => new Date(date) >= weekStart).length;

    const streakDays = Math.min(
      gameState.streak - (gameState.weeklyProgress.startStreak || 0),
      7
    );

    updateGameState({
      weeklyProgress: {
        ...gameState.weeklyProgress,
        questionsCompleted: questionsCompletedThisWeek,
        streakDays
      }
    });
  }, [gameState, updateGameState]);

  const checkWeeklyGoals = useCallback(() => {
    if (!gameState.weeklyProgress) return [];

    const completedGoals = [];

    WEEKLY_GOALS.forEach(goal => {
      if (gameState.weeklyGoalsCompleted?.includes(goal.id)) {
        return;
      }

      let progress = 0;
      if (goal.id === 'weekly_15') {
        progress = gameState.weeklyProgress.questionsCompleted;
      } else if (goal.id === 'weekly_study_5h') {
        progress = gameState.studyTime;
      } else if (goal.id === 'weekly_streak_7') {
        progress = gameState.weeklyProgress.streakDays;
      }

      if (progress >= goal.target) {
        completedGoals.push(goal);
      }
    });

    return completedGoals;
  }, [gameState]);

  const completeWeeklyGoal = useCallback((goal) => {
    if (gameState.weeklyGoalsCompleted?.includes(goal.id)) return;

    const updatedCompleted = [...(gameState.weeklyGoalsCompleted || []), goal.id];
    updateGameState({
      weeklyGoalsCompleted: updatedCompleted,
      coins: gameState.coins + goal.reward
    });

    return goal.reward;
  }, [gameState, updateGameState]);

  // Initialize on mount
  useEffect(() => {
    initializeWeeklyGoals();
  }, []);

  return {
    weeklyProgress: gameState.weeklyProgress,
    initializeWeeklyGoals,
    updateWeeklyProgress,
    checkWeeklyGoals,
    completeWeeklyGoal
  };
};

