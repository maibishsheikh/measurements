// src/components/shared/FeedbackOverlay.jsx
import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className="fb-backdrop" onClick={onContinue}>
      <div
        className={`fb-card ${isCorrect ? 'fb-correct' : 'fb-incorrect'} anim-bounce-in`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fb-icon">{isCorrect ? '🎉' : '🤔'}</div>
        <div className="fb-title">
          {isCorrect ? 'Super Job! Correct!' : 'Not Quite!'}
        </div>
        {explanation && <p className="fb-explanation">{explanation}</p>}
        <button className="btn btn-primary btn-sm fb-continue-btn" onClick={onContinue}>
          Continue →
        </button>
      </div>
    </div>
  );
}
