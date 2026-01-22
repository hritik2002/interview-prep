import { useCallback, useEffect } from 'react';
import { useGame } from '../context/GameContext';

export const useStudySession = () => {
  const { gameState, updateGameState } = useGame();

  const startSession = useCallback(() => {
    updateGameState({
      isStudying: true,
      sessionStartTime: Date.now()
    });
  }, [updateGameState]);

  const endSession = useCallback(() => {
    if (!gameState.sessionStartTime) return null;

    const sessionDuration = Math.floor((Date.now() - gameState.sessionStartTime) / 60000);
    const newStudyTime = gameState.studyTime + sessionDuration;
    const newLongestSession = Math.max(sessionDuration, gameState.longestSession);

    updateGameState({
      studyTime: newStudyTime,
      totalSessions: gameState.totalSessions + 1,
      longestSession: newLongestSession,
      isStudying: false,
      sessionStartTime: null
    });

    return sessionDuration;
  }, [gameState, updateGameState]);

  const toggleSession = useCallback(() => {
    if (gameState.isStudying) {
      return endSession();
    } else {
      startSession();
      return null;
    }
  }, [gameState.isStudying, startSession, endSession]);

  // Get current session duration
  const getCurrentSessionDuration = useCallback(() => {
    if (!gameState.isStudying || !gameState.sessionStartTime) {
      return 0;
    }
    return Math.floor((Date.now() - gameState.sessionStartTime) / 60000);
  }, [gameState.isStudying, gameState.sessionStartTime]);

  return {
    isStudying: gameState.isStudying,
    startSession,
    endSession,
    toggleSession,
    getCurrentSessionDuration
  };
};

