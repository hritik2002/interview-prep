import QuestionCard from './QuestionCard';
import { formatCategoryName } from '../utils/helpers';
import '../styles/Questions.css';

const CategorySection = ({ category, questions, completedQuestions, onQuestionComplete, searchQuery = '', animationDelay = 0 }) => {
  const completedCount = questions.filter((_, index) => 
    completedQuestions[`${category}-${index}`]
  ).length;
  
  const completionPercentage = questions.length > 0 
    ? Math.round((completedCount / questions.length) * 100) 
    : 0;

  return (
    <section 
      className="category-section animate-fade-in-up" 
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="category-header">
        <div className="category-header-left">
          <h2 className="category-title">{formatCategoryName(category)}</h2>
          <span className="category-badge">{questions.length} questions</span>
        </div>
        <div className="category-stats">
          <div className="category-completion">
            <span className="completion-text">{completedCount}/{questions.length}</span>
            <div className="completion-bar">
              <div 
                className="completion-fill" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <span className="completion-percent">{completionPercentage}%</span>
          </div>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No questions found</div>
          <div className="empty-state-description">
            Try adjusting your search or filter criteria
          </div>
        </div>
      ) : (
        questions.map((question, index) => {
          const questionId = `${category}-${index}`;
          const isCompleted = completedQuestions[questionId];

          return (
            <QuestionCard
              key={questionId}
              questionId={questionId}
              question={question}
              isCompleted={isCompleted}
              onComplete={onQuestionComplete}
              searchQuery={searchQuery}
            />
          );
        })
      )}
    </section>
  );
};

export default CategorySection;

