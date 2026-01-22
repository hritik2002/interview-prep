// Format category name from slug
export const formatCategoryName = (category) => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Format question title from slug
export const formatQuestionTitle = (title) => {
  return title
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Format study time
export const formatStudyTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
};

// Get random item from array
export const getRandomItem = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

// Create confetti element
export const createConfettiElement = () => {
  const colors = ['#f59e0b', '#10b981', '#6366f1', '#ef4444', '#8b5cf6', '#ec4899'];
  const confetti = document.createElement('div');
  confetti.style.cssText = `
    position: fixed;
    width: 10px;
    height: 10px;
    background: ${colors[Math.floor(Math.random() * colors.length)]};
    left: ${Math.random() * 100}vw;
    top: -10px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    animation: confetti-fall 3s linear forwards;
  `;
  return confetti;
};

// Search utility functions
export const filterQuestions = (questionsData, searchQuery, categoryFilter) => {
  const filtered = {};
  
  Object.entries(questionsData).forEach(([category, questions]) => {
    // Filter by category
    if (categoryFilter && categoryFilter !== 'all' && category !== categoryFilter) {
      return;
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchingQuestions = questions.filter(q => 
        q.title.toLowerCase().includes(query) ||
        q.desc.toLowerCase().includes(query)
      );
      
      if (matchingQuestions.length > 0) {
        filtered[category] = matchingQuestions;
      }
    } else {
      filtered[category] = questions;
    }
  });
  
  return filtered;
};

