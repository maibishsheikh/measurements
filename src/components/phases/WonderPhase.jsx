// src/components/phases/WonderPhase.jsx
import React, { useEffect } from 'react';
import './WonderPhase.css';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

const PARTICLES = ['📏', '📐', 'cm', 'm', '100cm', '1m', '🔍', '⭐', '🤖', '✨'];

export default function WonderPhase({ state, dispatch }) {
  const { narrate, stopAll } = useAudio(state?.audioEnabled ?? true);

  useEffect(() => {
    const segs = wonderNarration();
    narrate(segs);
    return () => stopAll();
  }, [narrate, stopAll]);

  function handleInvestigate() {
    stopAll();
    dispatch({ type: 'COMPLETE_PHASE', payload: 'wonder' });
    dispatch({ type: 'SET_PHASE', payload: 'story' });
  }

  return (
    <div className="wonder-wrap">
      {/* Floating particles */}
      <div className="wonder-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="wonder-particle"
            style={{
              left: `${5 + (i * 9.5) % 90}%`,
              top: `${5 + (i * 7.5) % 80}%`,
              animationDelay: `${i * 0.6}s`,
              fontSize: `${1.1 + (i % 3) * 0.4}rem`,
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div className="wonder-content anim-slide-up">
        {/* Main hook card */}
        <div className="wonder-card glass-card">
          <div className="wonder-stadium-icon" aria-hidden="true">📏</div>
          <h1 className="wonder-title headline">The Big Length Mystery!</h1>

          <div className="wonder-number-display">
            <span className="number-display wonder-num">0 cm ➔ 15 cm Pencil ➔ 100 cm = 1 m!</span>
          </div>

          <div className="wonder-question-card">
            <p className="body-text wonder-q">
              If Oliver has a pencil that starts at <strong className="wonder-em">0 cm</strong> and reaches the number <strong className="wonder-em">15</strong> on the ruler…
            </p>
            <p className="body-text wonder-q">
              How many <strong className="wonder-em">centimetres</strong> is his pencil, and how many centimetres joined together make a whole <span className="wonder-highlight">1-metre (1 m)</span> doorway?
            </p>
          </div>

          {/* Mascot */}
          <div className="wonder-mascot-row">
            <Mascot mood="curious" message="Let's investigate how rulers, centimetres, and metres work!" size="sm" />
          </div>

          <button className="btn btn-primary btn-lg wonder-cta" onClick={handleInvestigate}>
            Start Investigation 🔍
          </button>
        </div>
      </div>
    </div>
  );
}
