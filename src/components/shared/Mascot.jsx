// src/components/shared/Mascot.jsx
import React from 'react';
import './Mascot.css';

export default function Mascot({ mood = 'happy', message, size = 'md' }) {
  const emoji = mood === 'curious' ? '🤖' : mood === 'excited' ? '🚀' : mood === 'thinking' ? '🤔' : '🤖';

  return (
    <div className={`mascot-row mascot-${size}`}>
      <div className="mascot-circle" role="img" aria-label="Roo the Robot">
        {emoji}
      </div>
      {message && (
        <div className="mascot-speech-bubble">
          {message}
        </div>
      )}
    </div>
  );
}
