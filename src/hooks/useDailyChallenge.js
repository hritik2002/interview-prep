import { useCallback, useEffect } from 'react';
import { DAILY_CHALLENGE_TYPES } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';

export const useDailyChallenge = () => {
  const { gameState, updateGameState } = useGame();

  const generateDailyChallenge = useCallback(() => {
    const today = new Date().toDateString();

    if (gameState.dailyChallengeDate === today && gameState.dailyChallenge) {
      return; // Already have today's challenge
    }

    const challenge = DAILY_CHALLENGE_TYPES[Math.floor(Math.random() * DAILY_CHALLENGE_TYPES.length)];
    updateGameState({
      dailyChallenge: {
        ...challenge,
        progress: 0,
        completed: false
      },
      dailyChallengeDate: today
    });
  }, [gameState.dailyChallengeDate, gameState.dailyChallenge, updateGameState]);

  const checkDailyChallenge = useCallback(() => {
    if (!gameState.dailyChallenge || gameState.dailyChallenge.completed) return false;

    const today = new Date().toDateString();
    const challenge = gameState.dailyChallenge;
    let progress = 0;

    if (challenge.id === 'complete_3' || challenge.id === 'complete_5') {
      progress = gameState.dailyQuestionsCompleted[today] || 0;
    }

    if (progress >= challenge.target) {
      return true;
    }

    // Update progress
    if (progress !== challenge.progress) {
      updateGameState({
        dailyChallenge: { ...challenge, progress }
      });
    }

    return false;
  }, [gameState, updateGameState]);

  const completeDailyChallenge = useCallback(() => {
    if (!gameState.dailyChallenge || gameState.dailyChallenge.completed) return;

    const reward = gameState.dailyChallenge.reward;
    updateGameState({
      dailyChallenge: { ...gameState.dailyChallenge, completed: true },
      coins: gameState.coins + reward,
      dailyChallengesCompleted: gameState.dailyChallengesCompleted + 1
    });

    return reward;
  }, [gameState, updateGameState]);

  // Generate challenge on mount and when date changes
  useEffect(() => {
    generateDailyChallenge();
  }, []);

  return {
    dailyChallenge: gameState.dailyChallenge,
    checkDailyChallenge,
    completeDailyChallenge,
    generateDailyChallenge
  };
};

