# 🎯 Interview Prep Quest - React Application

A fully gamified interview preparation platform built with React, featuring comprehensive tracking, achievements, and motivational systems.

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # App header with stats
│   ├── Dashboard.jsx   # Main dashboard
│   ├── DailyChallenge.jsx
│   ├── WeeklyGoals.jsx
│   ├── Achievements.jsx
│   ├── QuestionCard.jsx
│   ├── CategorySection.jsx
│   ├── Notification.jsx
│   ├── LevelUpModal.jsx
│   ├── XPPopup.jsx
│   └── Confetti.jsx
├── context/            # React context providers
│   └── GameContext.jsx # Global game state management
├── hooks/              # Custom React hooks
│   ├── useGameLogic.js
│   ├── useAchievements.js
│   ├── useStudySession.js
│   ├── useDailyChallenge.js
│   ├── useWeeklyGoals.js
│   └── useNotifications.js
├── constants/          # Constants and configuration
│   ├── gameConstants.js
│   └── questionsData.json
├── utils/              # Utility functions
│   └── helpers.js
└── styles/             # CSS files
    ├── Header.css
    ├── Dashboard.css
    ├── Questions.css
    ├── Achievements.css
    ├── DailyChallenge.css
    ├── WeeklyGoals.css
    ├── Notification.css
    ├── Modal.css
    └── XPPopup.css
```

## ✨ Features

### Core Gamification
- **XP & Leveling** - Progress through levels by completing questions
- **Coin Economy** - Earn and collect coins
- **Achievements** - 20+ achievements to unlock
- **Streaks** - Build daily streaks for consistency

### Study Tracking
- **Session Timer** - Track active study time
- **Study Analytics** - Monitor total time and sessions
- **Time-based Achievements** - Unlock rewards for study milestones

### Goals & Challenges
- **Daily Challenges** - New challenge every day
- **Weekly Goals** - Longer-term objectives
- **Progress Tracking** - Visual progress bars

### Motivation System
- **Motivational Quotes** - Inspiring messages
- **Pro Tips** - Helpful hints
- **Visual Feedback** - Confetti, animations, level-up modals

### Data Management
- **Local Storage** - Automatic save
- **Export/Import** - Backup and restore progress

## 🎮 Architecture Highlights

### State Management
- **React Context** - Global game state
- **Custom Hooks** - Modular game logic
- **Local Storage** - Persistent state

### Component Architecture
- **Functional Components** - Modern React patterns
- **Custom Hooks** - Reusable logic
- **CSS Modules** - Scoped styling

### Performance
- **Optimized Renders** - Minimal re-renders
- **Code Splitting** - Fast load times
- **Efficient Updates** - Smart state updates

## 🛠️ Tech Stack

- **React** 19.2.0 - UI library
- **Vite** 5.4.x - Build tool
- **JavaScript** - ES6+
- **CSS3** - Styling
- **LocalStorage** - State persistence

## 📊 Game Mechanics

### XP System
- 50 XP per question completed
- XP requirements increase by 1.5x per level
- Level up animations and celebrations

### Coin System
- 10 coins per question
- 100 coins per level up
- 50-400 coins from challenges

### Achievement System
- Progress-based achievements
- Time-based achievements
- Streak achievements
- Special achievements

### Daily Challenges (5 types)
1. Triple Threat (3 questions)
2. High Five (5 questions)
3. Power Hour (30 min study)
4. Dedication (60 min study)
5. Explorer (new category)

### Weekly Goals (3 goals)
1. Weekly Warrior (15 questions)
2. Study Marathon (5 hours)
3. Perfect Week (7-day streak)

## 🎨 Customization

### Adding New Questions

Edit `src/constants/questionsData.json`:

```json
{
  "category-name": [
    {
      "title": "question-slug",
      "desc": "Question description"
    }
  ]
}
```

### Adding New Achievements

Edit `src/constants/gameConstants.js` and add to `ACHIEVEMENTS` array.

### Modifying Game Constants

All game constants are in `src/constants/gameConstants.js`:
- XP_PER_QUESTION
- COINS_PER_QUESTION
- XP_MULTIPLIER
- etc.

## 🐛 Troubleshooting

### Development Server Won't Start

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### State Not Persisting

Check browser console for localStorage errors. Some browsers block localStorage in incognito mode.

### Build Errors

```bash
# Clean build and retry
rm -rf dist
npm run build
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

The project is modular and easy to extend:
1. Add new hooks in `src/hooks/`
2. Create new components in `src/components/`
3. Update constants in `src/constants/`
4. Add styles in `src/styles/`

## 📄 License

This project is open source and available for educational purposes.

## 🎯 Future Enhancements

- [ ] Leaderboards
- [ ] Social sharing
- [ ] Custom themes
- [ ] Additional question categories
- [ ] Study reminders
- [ ] Mobile app version

---

**Built with ❤️ for interview preparation**

Start your journey at `http://localhost:5173/` after running `npm run dev`!
