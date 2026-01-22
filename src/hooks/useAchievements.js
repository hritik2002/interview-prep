import { useCallback } from 'react';
import { ACHIEVEMENTS } from '../constants/gameConstants';
import { useGame } from '../context/GameContext';

export const useAchievements = (allData) => {
  const { gameState, updateGameState } = useGame();

  const checkCategoryCompletion = useCallback(() => {
    if (!allData) return false;
    for (let category in allData) {
      const questions = allData[category];
      const allCompleted = questions.every((_, index) => 
        gameState.completedQuestions[`${category}-${index}`]
      );
      if (allCompleted && questions.length > 0) return true;
    }
    return false;
  }, [allData, gameState.completedQuestions]);

  const checkDailyCompletion = useCallback((target) => {
    const today = new Date().toDateString();
    return (gameState.dailyQuestionsCompleted[today] || 0) >= target;
  }, [gameState.dailyQuestionsCompleted]);

  const checkAchievements = useCallback(() => {
    const newAchievements = [];
    const completedCount = Object.keys(gameState.completedQuestions).length;

    ACHIEVEMENTS.forEach(achievement => {
      if (gameState.achievements[achievement.id]) return;

      let shouldUnlock = false;

      switch (achievement.id) {
        case 'first_question':
          shouldUnlock = completedCount >= 1;
          break;
        case 'five_questions':
          shouldUnlock = completedCount >= 5;
          break;
        case 'ten_questions':
          shouldUnlock = completedCount >= 10;
          break;
        case 'twentyfive_questions':
          shouldUnlock = completedCount >= 25;
          break;
        case 'fifty_questions':
          shouldUnlock = completedCount >= 50;
          break;
        case 'hundred_questions':
          shouldUnlock = completedCount >= 100;
          break;
        case 'level_five':
          shouldUnlock = gameState.level >= 5;
          break;
        case 'level_ten':
          shouldUnlock = gameState.level >= 10;
          break;
        case 'three_day_streak':
          shouldUnlock = gameState.streak >= 3;
          break;
        case 'seven_day_streak':
          shouldUnlock = gameState.streak >= 7;
          break;
        case 'thirty_day_streak':
          shouldUnlock = gameState.streak >= 30;
          break;
        case 'complete_category':
          shouldUnlock = checkCategoryCompletion();
          break;
        case 'first_session':
          shouldUnlock = gameState.totalSessions >= 1;
          break;
        case 'study_hour':
          shouldUnlock = gameState.studyTime >= 60;
          break;
        case 'study_10hours':
          shouldUnlock = gameState.studyTime >= 600;
          break;
        case 'first_challenge':
          shouldUnlock = gameState.dailyChallengesCompleted >= 1;
          break;
        case 'coin_collector':
          shouldUnlock = gameState.coins >= 1000;
          break;
        case 'speedrun':
          shouldUnlock = checkDailyCompletion(10);
          break;
        case 'night_owl':
          shouldUnlock = gameState.lateNightStudy;
          break;
        case 'early_bird':
          shouldUnlock = gameState.earlyMorningStudy;
          break;
        default:
          break;
      }

      if (shouldUnlock) {
        newAchievements.push(achievement);
      }
    });

    if (newAchievements.length > 0) {
      const updatedAchievements = { ...gameState.achievements };
      newAchievements.forEach(achievement => {
        updatedAchievements[achievement.id] = true;
      });
      updateGameState({ achievements: updatedAchievements });
    }

    return newAchievements;
  }, [gameState, updateGameState, checkCategoryCompletion, checkDailyCompletion]);

  return { checkAchievements };
};

