import { useState } from 'react';
import '../styles/Questions.css';

const QuestionCard = ({ questionId, question, isCompleted, onComplete, searchQuery = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const formatTitle = (title) => {
    return title
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const highlightText = (text, query) => {
    if (!query) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="highlight">{part}</mark>
      ) : (
        part
      )
    );
  };

  const formatDescription = (desc) => {
    // Split by code blocks and examples
    const lines = desc.split('\n');
    const formatted = [];
    let inCodeBlock = false;
    let codeBuffer = [];

    lines.forEach((line, index) => {
      // Detect code blocks (lines starting with specific patterns)
      if (line.trim().startsWith('const ') || 
          line.trim().startsWith('function ') ||
          line.trim().startsWith('var ') ||
          line.trim().startsWith('let ') ||
          line.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=:]/) ||
          line.includes('() =>') ||
          line.includes('=>') ||
          line.trim().startsWith('//') ||
          line.trim().startsWith('/*')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeBuffer = [];
        }
        codeBuffer.push(line);
      } else {
        if (inCodeBlock && codeBuffer.length > 0) {
          formatted.push(
            <pre key={`code-${index}`} className="code-block">
              <code>{codeBuffer.join('\n')}</code>
            </pre>
          );
          codeBuffer = [];
          inCodeBlock = false;
        }
        formatted.push(
          <p key={`line-${index}`} className="description-line">
            {highlightText(line, searchQuery)}
          </p>
        );
      }
    });

    if (inCodeBlock && codeBuffer.length > 0) {
      formatted.push(
        <pre key={`code-end`} className="code-block">
          <code>{codeBuffer.join('\n')}</code>
        </pre>
      );
    }

    return formatted.length > 0 ? formatted : <p>{highlightText(desc, searchQuery)}</p>;
  };

  return (
    <div 
      className={`question-card ${isCompleted ? 'completed' : ''} ${isExpanded ? 'expanded' : ''}`}
      id={questionId}
    >
      <div className="question-header">
        <div className="question-header-left">
          <div 
            className="question-title" 
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {searchQuery ? highlightText(formatTitle(question.title), searchQuery) : formatTitle(question.title)}
          </div>
          {isCompleted && (
            <span className="completed-badge">✓ Completed</span>
          )}
        </div>
        <div className="question-actions">
          <button
            className={`complete-btn ${isCompleted ? 'completed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onComplete(questionId);
            }}
          >
            {isCompleted ? '✓' : 'Mark Complete'}
          </button>
          <span 
            className="toggle-icon" 
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? '▲' : '▼'}
          </span>
        </div>
      </div>
      {isExpanded && (
        <div className="question-content">
          <div className="question-description">
            {formatDescription(question.desc)}
          </div>
          <div className="question-footer">
            <button
              className="hint-btn"
              onClick={() => setShowHint(!showHint)}
            >
              {showHint ? 'Hide' : 'Show'} Tips
            </button>
            {showHint && (
              <div className="hint-content">
                <p><strong>💡 Tips:</strong></p>
                <ul>
                  <li>Read the problem statement carefully</li>
                  <li>Identify edge cases before coding</li>
                  <li>Think about time and space complexity</li>
                  <li>Test your solution with examples</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
