// src/components/simulations/MetreBuilderStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const TARGET_TRACKS = [
  { target: 100, label: '1 Metre (100 cm)', desc: 'Build 100 cm (1 m) using 50 cm, 20 cm, and 10 cm rods!' },
  { target: 200, label: '2 Metres (200 cm)', desc: 'Build 200 cm (2 m) using rods!' },
  { target: 150, label: '1 m 50 cm (150 cm)', desc: 'Build 1 m 50 cm (150 cm) using rods!' },
];

const ROD_TYPES = [
  { key: 'rod50', label: '50 cm Rod', value: 50, color: '#f59e0b', icon: '📏' },
  { key: 'rod20', label: '20 cm Rod', value: 20, color: '#3b82f6', icon: '📏' },
  { key: 'rod10', label: '10 cm Rod', value: 10, color: '#10b981', icon: '📏' },
];

export default function MetreBuilderStation({ onComplete, audioEnabled }) {
  const { narrate, stopAll, sounds } = useAudio(audioEnabled);
  const [challIdx, setChallIdx] = useState(0);
  const [counts, setCounts] = useState({ rod50: 0, rod20: 0, rod10: 0 });
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const challenge = TARGET_TRACKS[challIdx] || TARGET_TRACKS[0];
  const currentTotal = ROD_TYPES.reduce((sum, r) => sum + (counts[r.key] || 0) * r.value, 0);
  const isExact = currentTotal === challenge.target;
  const isOver = currentTotal > challenge.target;

  function addRod(key) {
    if (success) return;
    sounds.click();
    setCounts(prev => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
  }

  function removeRod(key) {
    if (success) return;
    if ((counts[key] || 0) <= 0) return;
    sounds.click();
    setCounts(prev => ({ ...prev, [key]: prev[key] - 1 }));
  }

  function handleReset() {
    sounds.click();
    setCounts({ rod50: 0, rod20: 0, rod10: 0 });
    setSuccess(false);
  }

  function newChallenge() {
    stopAll();
    setChallIdx(idx => (idx + 1) % TARGET_TRACKS.length);
    setCounts({ rod50: 0, rod20: 0, rod10: 0 });
    setSuccess(false);
  }

  function handleCheck() {
    if (isExact) {
      setSuccess(true);
      sounds.correct();
      narrate([{ text: `Spot on! You constructed exactly ${challenge.target} cm (${challenge.target / 100} m) perfectly!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: isOver ? "You went past the target length! Remove a rod and try again." : "Not quite full yet! Add more rods to reach the target track length.", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  // Active rods placed in track
  const activeRods = [];
  ROD_TYPES.forEach(r => {
    for (let i = 0; i < (counts[r.key] || 0); i++) {
      activeRods.push({ id: `${r.key}-${i}`, label: r.label, val: r.value, color: r.color });
    }
  });

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-title">🏗️ Station C: Metre Track Builder</h3>
        <div className={`station-target-box ${shake ? 'anim-shake' : ''}`}>
          <span className="station-target-label">Target Track:</span>
          <span className="station-target-num">{challenge.label}</span>
        </div>
      </div>

      <div className="station-grid-2col">
        {/* Left Column: Rod Supply */}
        <div className="station-col-left">
          <div className="station-supply-box">
            <span className="supply-box-title">Measuring Rod Supply</span>
            <div className="rod-supply-list">
              {ROD_TYPES.map(r => (
                <div key={r.key} className="rod-supply-item">
                  <button
                    className="rod-btn"
                    style={{ background: r.color }}
                    onClick={() => addRod(r.key)}
                    disabled={success}
                    aria-label={`Add ${r.label}`}
                  >
                    <span className="rod-btn-icon">{r.icon}</span>
                    <span className="rod-btn-label">{r.label}</span>
                    <span className="rod-count-pill">{counts[r.key] || 0}</span>
                  </button>
                  <button
                    className="rod-minus"
                    onClick={() => removeRod(r.key)}
                    disabled={(counts[r.key] || 0) === 0 || success}
                    aria-label={`Remove ${r.label}`}
                  >
                    −
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="station-actions">
            <button className="btn-outline btn-sm" onClick={handleReset} disabled={activeRods.length === 0}>
              Reset
            </button>
            <button className="btn-primary btn-sm" onClick={handleCheck} disabled={success || activeRods.length === 0}>
              Check Track
            </button>
            <button className="btn-outline btn-sm" onClick={newChallenge}>
              New Track
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 1-Metre Target Track & Formula */}
        <div className="station-col-right">
          <div className="running-ratio-bar">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)', color: '#fff' }}>
              Track Length: <strong style={{ color: isOver ? '#f87171' : isExact ? '#4ade80' : 'var(--gold)' }}>{currentTotal} cm</strong> &nbsp;|&nbsp; Target: <strong>{challenge.target} cm</strong>
            </div>
            <div className={`running-ratio-text ${isOver ? 'over' : isExact ? 'exact' : ''}`}>
              {activeRods.length === 0
                ? '📏 Tap rod buttons on the left to snap rods into the 1m track!'
                : activeRods.map(r => `${r.val} cm`).join(' + ') + ` = ${currentTotal} cm (${(currentTotal / 100).toFixed(2)} m)`}
            </div>
          </div>

          {/* Visual Track Slot */}
          <div className="metre-track-container">
            <div className="metre-track-slot">
              {activeRods.map(r => (
                <div
                  key={r.id}
                  className="track-rod-segment"
                  style={{
                    width: `${(r.val / challenge.target) * 100}%`,
                    background: r.color,
                  }}
                >
                  <span>{r.val} cm</span>
                </div>
              ))}
            </div>
            {/* 100 cm marker */}
            <div className="track-scale-marks">
              <span>0 cm</span>
              <span>50 cm</span>
              <span>{challenge.target} cm ({challenge.target >= 100 ? `${challenge.target / 100} m` : ''})</span>
            </div>
          </div>

          {/* Success Panel */}
          {success ? (
            <div className="station-success anim-bounce-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="success-icon">🎉</span>
                <p className="station-success-msg">
                  Track Complete! Exactly <strong>{challenge.target} cm = {challenge.target / 100} Metre</strong> built with {activeRods.length} rods!
                </p>
              </div>
              <div className="station-success-actions">
                <button className="btn-primary btn-sm" onClick={newChallenge}>
                  Build Another
                </button>
                <button className="btn-green btn-sm" onClick={onComplete}>
                  Complete Station ✓
                </button>
              </div>
            </div>
          ) : (
            <div className="station-guide-card">
              <span className="station-guide-text">
                {challenge.desc}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
