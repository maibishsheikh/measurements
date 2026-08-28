// src/components/simulations/BarModelStudioStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const PROBLEMS = [
  {
    id: 1,
    type: 'add',
    a: 14,
    b: 8,
    answer: 22,
    prompt: "Emma joins a 14 cm tape and an 8 cm tape. What is the total length?",
    eq: "14 cm + 8 cm = ___ cm",
  },
  {
    id: 2,
    type: 'sub',
    a: 25,
    b: 9,
    answer: 16,
    prompt: "Oliver has a 25 cm string. He cuts off 9 cm. How much string is left?",
    eq: "25 cm − 9 cm = ___ cm",
  },
  {
    id: 3,
    type: 'add',
    a: 18,
    b: 12,
    answer: 30,
    prompt: "Jack connects two wooden tracks: 18 cm and 12 cm. What is the total length?",
    eq: "18 cm + 12 cm = ___ cm",
  },
  {
    id: 4,
    type: 'sub',
    a: 32,
    b: 14,
    answer: 18,
    prompt: "A 32 cm ribbon has 14 cm trimmed for a gift box. What is the remaining length?",
    eq: "32 cm − 14 cm = ___ cm",
  },
];

export default function BarModelStudioStation({ onComplete, audioEnabled }) {
  const { narrate, stopAll, sounds } = useAudio(audioEnabled);
  const [probIdx, setProbIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const curProb = PROBLEMS[probIdx] || PROBLEMS[0];
  const isCorrect = parseInt(inputVal, 10) === curProb.answer;

  function handleDigit(digit) {
    if (success || inputVal.length >= 3) return;
    sounds.click();
    setInputVal(prev => prev + digit);
  }

  function handleClear() {
    if (success) return;
    sounds.click();
    setInputVal('');
  }

  function handleCheck() {
    if (inputVal === '') {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Enter your answer on the number pad first!", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
      return;
    }

    if (isCorrect) {
      setSuccess(true);
      sounds.correct();
      narrate([{ text: `Correct! ${curProb.answer} cm completes the length problem!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Not quite right! Look at the bar model below to calculate the missing amount.", style: 'encouragement' }]);
      setTimeout(() => {
        setShake(false);
        setInputVal('');
      }, 600);
    }
  }

  function nextProblem() {
    stopAll();
    setProbIdx(idx => (idx + 1) % PROBLEMS.length);
    setInputVal('');
    setSuccess(false);
  }

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-title">📐 Station D: Length Bar Model Studio</h3>
        <div className={`station-target-box ${shake ? 'anim-shake' : ''}`}>
          <span className="station-target-label">Problem Type:</span>
          <span className="station-target-num">{curProb.type === 'add' ? 'Joining Lengths (+)' : 'Cutting Lengths (−)'}</span>
        </div>
      </div>

      <div className="station-grid-2col">
        {/* Left Column: Keypad & Input */}
        <div className="station-col-left">
          <div className="station-supply-box">
            <span className="supply-box-title">Number Pad Input</span>
            <div className="bar-keypad-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                <button
                  key={n}
                  className="pad-btn"
                  onClick={() => handleDigit(String(n))}
                  disabled={success}
                >
                  {n}
                </button>
              ))}
              <button className="pad-btn pad-clear" onClick={handleClear} disabled={success}>
                ✕ Clear
              </button>
              <button className="pad-btn" onClick={() => handleDigit('0')} disabled={success}>
                0
              </button>
              <button className="pad-btn pad-enter" onClick={handleCheck} disabled={success || !inputVal}>
                ✓ Check
              </button>
            </div>
          </div>

          <div className="station-actions">
            <button className="btn-outline btn-sm" onClick={handleClear} disabled={!inputVal}>
              Clear
            </button>
            <button className="btn-primary btn-sm" onClick={handleCheck} disabled={success || !inputVal}>
              Check Answer
            </button>
            <button className="btn-outline btn-sm" onClick={nextProblem}>
              New Problem
            </button>
          </div>
        </div>

        {/* Right Column: Equation, Bar Model & Success Panel */}
        <div className="station-col-right">
          {/* Equation Box */}
          <div className="studio-equation-card">
            <p className="studio-prompt-text">{curProb.prompt}</p>
            <div className="studio-eq-display">
              <span className="studio-eq-term">{curProb.a} cm</span>
              <span className="studio-eq-op">{curProb.type === 'add' ? '+' : '−'}</span>
              <span className="studio-eq-term">{curProb.b} cm</span>
              <span className="studio-eq-op">=</span>
              <div className={`studio-blank-slot ${success ? 'exact' : ''}`}>
                {inputVal || <span style={{ color: '#94a3b8' }}>?</span>}
              </div>
              <span className="studio-eq-term">cm</span>
            </div>
          </div>

          {/* Visual Singapore Bar Model */}
          <div className="studio-barmodel-tray">
            <div className="barmodel-header-row">
              <span>Total (Whole): <strong style={{ color: '#ffd54f' }}>{curProb.type === 'add' ? (success ? curProb.answer : '?') : curProb.a} cm</strong></span>
            </div>
            <div className="barmodel-whole-bar">
              <span>{curProb.type === 'add' ? (success ? `${curProb.answer} cm` : 'Total ?') : `${curProb.a} cm`}</span>
            </div>

            <div className="barmodel-parts-row">
              <div
                className="barmodel-part part-1"
                style={{ flex: curProb.type === 'add' ? curProb.a : curProb.b }}
              >
                <span>{curProb.type === 'add' ? `${curProb.a} cm` : `${curProb.b} cm (Cut)`}</span>
              </div>
              <div
                className="barmodel-part part-2"
                style={{ flex: curProb.type === 'add' ? curProb.b : curProb.answer }}
              >
                <span>{curProb.type === 'add' ? `${curProb.b} cm` : success ? `${curProb.answer} cm` : 'Remainder ?'}</span>
              </div>
            </div>
          </div>

          {/* Success Panel */}
          {success ? (
            <div className="station-success anim-bounce-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="success-icon">🎉</span>
                <p className="station-success-msg">
                  Superb! <strong>{curProb.a} cm {curProb.type === 'add' ? '+' : '−'} {curProb.b} cm = {curProb.answer} cm</strong>!
                </p>
              </div>
              <div className="station-success-actions">
                <button className="btn-primary btn-sm" onClick={nextProblem}>
                  Try Another
                </button>
                <button className="btn-green btn-sm" onClick={onComplete}>
                  Complete Station ✓
                </button>
              </div>
            </div>
          ) : (
            <div className="station-guide-card">
              <span className="station-guide-text">
                💡 Look at the bar model above. Use the keypad on the left to enter the result!
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
