import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_GAME_STATE } from '../constants/gameConstants';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(() => {
    // Load from localStorage on initial mount
    const saved = localStorage.getItem('interviewPrepGameState');
    if (saved) {
      try {
        return { ...INITIAL_GAME_STATE, ...JSON.parse(saved) };
      } catch (error) {
        console.error('Error loading game state:', error);
        return INITIAL_GAME_STATE;
      }
    }
    return INITIAL_GAME_STATE;
  });

  // Save to localStorage whenever gameState changes
  useEffect(() => {
    localStorage.setItem('interviewPrepGameState', JSON.stringify(gameState));
  }, [gameState]);

  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const resetGameState = () => {
    setGameState(INITIAL_GAME_STATE);
    localStorage.removeItem('interviewPrepGameState');
  };

  const exportProgress = () => {
    const data = JSON.stringify(gameState, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-prep-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target.result);
          setGameState({ ...INITIAL_GAME_STATE, ...importedData });
          resolve(true);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const value = {
    gameState,
    updateGameState,
    resetGameState,
    exportProgress,
    importProgress
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

