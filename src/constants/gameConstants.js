// Game Configuration
export const XP_PER_QUESTION = 50;
export const XP_MULTIPLIER = 1.5;
export const COINS_PER_QUESTION = 10;
export const COINS_PER_LEVEL = 100;

// Initial Game State
export const INITIAL_GAME_STATE = {
  level: 1,
  xp: 0,
  xpForNextLevel: 100,
  completedQuestions: {},
  streak: 0,
  lastVisitDate: null,
  bestStreak: 0,
  totalXP: 0,
  achievements: {},
  studyTime: 0,
  sessionStartTime: null,
  isStudying: false,
  dailyChallenge: null,
  dailyChallengeDate: null,
  weeklyGoals: {},
  completionDates: {},
  motivationalQuotesShown: 0,
  totalSessions: 0,
  longestSession: 0,
  coins: 0,
  powerUps: [],
  dailyChallengesCompleted: 0,
  lateNightStudy: false,
  earlyMorningStudy: false,
  dailyQuestionsCompleted: {},
  currentWeek: null,
  weeklyProgress: null,
  weeklyGoalsCompleted: []
};

// Motivational Quotes
export const MOTIVATIONAL_QUOTES = [
  "Every question you solve makes you interview-ready! 💪",
  "You're building your dream career, one problem at a time! 🚀",
  "Consistency is key - keep going! 🔥",
  "Your future self will thank you for this preparation! ⭐",
  "Great developers are made through practice! 👨‍💻",
  "You're closer to your goal than you think! 🎯",
  "Small progress is still progress! 🌟",
  "Your dedication is inspiring! Keep it up! 💡",
  "Champions are made in practice! 🏆",
  "Each problem solved is a step toward success! 🎉",
  "You're investing in yourself - that's powerful! 💎",
  "Believe in yourself! You've got this! 🌈",
  "Practice makes permanent - you're doing amazing! ⚡",
  "The best time to start was yesterday, the next best is now! 🕐",
  "You're not just learning, you're leveling up! 📈"
];

// Pro Tips
export const PRO_TIPS = [
  "💡 Pro Tip: Study sessions help track your progress. Start one now!",
  "🎯 Pro Tip: Daily challenges give bonus coins. Check them daily!",
  "⏰ Pro Tip: Early morning or late night study sessions unlock special achievements!",
  "📊 Pro Tip: Export your progress regularly to keep a backup!",
  "🔥 Pro Tip: Maintain your streak to earn multiplier bonuses!",
  "💰 Pro Tip: Coins can be tracked to measure your overall dedication!",
  "🏆 Pro Tip: Complete all questions in a category to earn Category Master!",
  "📈 Pro Tip: Check the dashboard to see your progress at a glance!",
  "🎉 Pro Tip: Level up rewards you with bonus coins!",
  "⭐ Pro Tip: Weekly goals reset every week - don't miss them!"
];

// Daily Challenge Types
export const DAILY_CHALLENGE_TYPES = [
  { id: 'complete_3', name: 'Triple Threat', desc: 'Complete 3 questions today', target: 3, reward: 50 },
  { id: 'complete_5', name: 'High Five', desc: 'Complete 5 questions today', target: 5, reward: 100 },
  { id: 'study_30min', name: 'Power Hour', desc: 'Study for 30 minutes', target: 30, reward: 75 },
  { id: 'study_60min', name: 'Dedication', desc: 'Study for 60 minutes', target: 60, reward: 150 },
  { id: 'new_category', name: 'Explorer', desc: 'Try a new category', target: 1, reward: 80 }
];

// Weekly Goals
export const WEEKLY_GOALS = [
  { id: 'weekly_15', name: 'Weekly Warrior', desc: 'Complete 15 questions this week', target: 15, reward: 250 },
  { id: 'weekly_study_5h', name: 'Study Marathon', desc: 'Study for 5 hours this week', target: 300, reward: 300 },
  { id: 'weekly_streak_7', name: 'Perfect Week', desc: 'Maintain your streak all week', target: 7, reward: 400 }
];

// Achievements Configuration
export const ACHIEVEMENTS = [
  { id: 'first_question', name: 'First Step', icon: '🎯', desc: 'Complete your first question' },
  { id: 'five_questions', name: 'Getting Started', icon: '🚀', desc: 'Complete 5 questions' },
  { id: 'ten_questions', name: 'Dedicated', icon: '💪', desc: 'Complete 10 questions' },
  { id: 'twentyfive_questions', name: 'Persistent', icon: '⭐', desc: 'Complete 25 questions' },
  { id: 'fifty_questions', name: 'Expert', icon: '🏆', desc: 'Complete 50 questions' },
  { id: 'hundred_questions', name: 'Master', icon: '👑', desc: 'Complete 100 questions' },
  { id: 'level_five', name: 'Rising Star', icon: '🌟', desc: 'Reach level 5' },
  { id: 'level_ten', name: 'Champion', icon: '🎖️', desc: 'Reach level 10' },
  { id: 'three_day_streak', name: 'Consistent', icon: '🔥', desc: 'Maintain a 3-day streak' },
  { id: 'seven_day_streak', name: 'Warrior', icon: '⚔️', desc: 'Maintain a 7-day streak' },
  { id: 'thirty_day_streak', name: 'Unstoppable', icon: '💥', desc: 'Maintain a 30-day streak' },
  { id: 'complete_category', name: 'Category Master', icon: '📚', desc: 'Complete all questions in a category' },
  { id: 'first_session', name: 'Getting Started', icon: '⏰', desc: 'Complete your first study session' },
  { id: 'study_hour', name: 'Time Keeper', icon: '⏳', desc: 'Study for a total of 60 minutes' },
  { id: 'study_10hours', name: 'Dedicated Learner', icon: '📖', desc: 'Study for a total of 10 hours' },
  { id: 'first_challenge', name: 'Challenge Accepted', icon: '🎖️', desc: 'Complete your first daily challenge' },
  { id: 'coin_collector', name: 'Treasure Hunter', icon: '💰', desc: 'Collect 1000 coins' },
  { id: 'speedrun', name: 'Speed Demon', icon: '⚡', desc: 'Complete 10 questions in one day' },
  { id: 'night_owl', name: 'Night Owl', icon: '🦉', desc: 'Study after 10 PM' },
  { id: 'early_bird', name: 'Early Bird', icon: '🐦', desc: 'Study before 6 AM' }
];

