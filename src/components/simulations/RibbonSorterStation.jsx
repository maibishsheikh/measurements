// src/components/simulations/RibbonSorterStation.jsx
import React, { useState, useEffect } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const SETS = [
  {
    id: 1,
    ribbons: [
      { id: 'r1', name: 'Coral Ribbon',  len: 8,  color: '#f97316', emoji: '🎀' },
      { id: 'r2', name: 'Green Ribbon',  len: 16, color: '#22c55e', emoji: '🎀' },
      { id: 'r3', name: 'Purple Ribbon', len: 24, color: '#a855f7', emoji: '🎀' },
    ],
  },
  {
    id: 2,
    ribbons: [
      { id: 'r1', name: 'Blue Yarn',   len: 6,  color: '#3b82f6', emoji: '🧶' },
      { id: 'r2', name: 'Pink Yarn',   len: 14, color: '#ec4899', emoji: '🧶' },
      { id: 'r3', name: 'Yellow Yarn', len: 20, color: '#eab308', emoji: '🧶' },
    ],
  },
  {
    id: 3,
    ribbons: [
      { id: 'r1', name: 'Red Cord',    len: 10, color: '#ef4444', emoji: '🧵' },
      { id: 'r2', name: 'Teal Cord',   len: 18, color: '#06b6d4', emoji: '🧵' },
      { id: 'r3', name: 'Gold Cord',   len: 26, color: '#f59e0b', emoji: '🧵' },
    ],
  },
];

export default function RibbonSorterStation({ onComplete, audioEnabled }) {
  const { narrate, stopAll, sounds } = useAudio(audioEnabled);
  const [setIdx, setSetIdx] = useState(0);
  const [tapOrder, setTapOrder] = useState([]);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const curSet = SETS[setIdx] || SETS[0];
  const sorted = [...curSet.ribbons].sort((a, b) => a.len - b.len);
  const maxLen = Math.max(...curSet.ribbons.map(r => r.len));

  function handleTapRibbon(id) {
    if (success) return;
    if (tapOrder.includes(id)) {
      sounds.click();
      setTapOrder(prev => prev.filter(item => item !== id));
      return;
    }
    sounds.click();
    setTapOrder(prev => [...prev, id]);
  }

  function handleCheck() {
    if (tapOrder.length < curSet.ribbons.length) {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Tap all 3 ribbons in order from shortest to longest!", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
      return;
    }

    const currentOrderIds = tapOrder;
    const correctIds = sorted.map(r => r.id);
    const isCorrect = JSON.stringify(currentOrderIds) === JSON.stringify(correctIds);

    if (isCorrect) {
      setSuccess(true);
      sounds.correct();
      const diff = sorted[2].len - sorted[0].len;
      narrate([{ text: `Well done! Shortest to longest sorted! The longest is ${diff} cm longer than the shortest!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Not quite in order! Look at the smallest centimetre number first.", style: 'encouragement' }]);
      setTimeout(() => {
        setShake(false);
        setTapOrder([]);
      }, 700);
    }
  }

  function handleReset() {
    sounds.click();
    setTapOrder([]);
    setSuccess(false);
  }

  function nextSet() {
    stopAll();
    setSetIdx(prev => (prev + 1) % SETS.length);
    setTapOrder([]);
    setSuccess(false);
  }

  const diff = sorted[2].len - sorted[0].len;

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-title">🎀 Station B: Length Comparator &amp; Sorter</h3>
        <div className={`station-target-box ${shake ? 'anim-shake' : ''}`}>
          <span className="station-target-label">Rule:</span>
          <span className="station-target-num">Shortest → Longest</span>
        </div>
      </div>

      <div className="station-grid-2col">
        {/* Left Column: Interactive Ribbon Selection */}
        <div className="station-col-left">
          <div className="ribbon-list-container">
            {curSet.ribbons.map((r) => {
              const orderIdx = tapOrder.indexOf(r.id);
              const isSelected = orderIdx !== -1;
              return (
                <div
                  key={r.id}
                  className={`ribbon-item-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleTapRibbon(r.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${r.name}: ${r.len} cm`}
                >
                  <div className="ribbon-info-left">
                    <span className="ribbon-emoji">{r.emoji}</span>
                    <span className="ribbon-name">{r.name}</span>
                  </div>
                  <div className="ribbon-badge-right">
                    <span className="ribbon-len-tag" style={{ background: r.color }}>{r.len} cm</span>
                    <div className={`order-badge ${isSelected ? 'badge-active' : ''}`}>
                      {isSelected ? `#${orderIdx + 1}` : '—'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="station-actions">
            <button className="btn-outline btn-sm" onClick={handleReset} disabled={tapOrder.length === 0}>
              Reset
            </button>
            <button className="btn-primary btn-sm" onClick={handleCheck} disabled={success || tapOrder.length !== 3}>
              Check Order
            </button>
            <button className="btn-outline btn-sm" onClick={nextSet}>
              New Set
            </button>
          </div>
        </div>

        {/* Right Column: Visual Comparison Bars & Difference Delta */}
        <div className="station-col-right">
          <div className="running-ratio-bar">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)', color: '#fff' }}>
              Sorting Progress: <strong>{tapOrder.length}/3 Selected</strong> &nbsp;|&nbsp; Difference: <strong style={{ color: 'var(--gold)' }}>{diff} cm</strong>
            </div>
            <div className="running-ratio-text">
              {tapOrder.length === 0
                ? '👆 Tap the ribbons on the left in order from shortest to longest!'
                : `Current Order: ${tapOrder.map(id => curSet.ribbons.find(r => r.id === id)?.len + ' cm').join(' → ')}`}
            </div>
          </div>

          {/* Visual Comparison Tray */}
          <div className="comparison-visual-tray">
            {curSet.ribbons.map((r) => {
              const pct = (r.len / maxLen) * 100;
              return (
                <div key={r.id} className="comp-bar-row">
                  <span className="comp-bar-label">{r.name}</span>
                  <div className="comp-bar-track">
                    <div
                      className="comp-bar-fill"
                      style={{
                        width: `${pct}%`,
                        background: r.color,
                      }}
                    >
                      <span>{r.len} cm</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Success Panel */}
          {success ? (
            <div className="station-success anim-bounce-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="success-icon">🎉</span>
                <p className="station-success-msg">
                  Perfect! Ordered: <strong>{sorted.map(r => `${r.len} cm`).join(' < ')}</strong>! Difference is <strong>{diff} cm</strong>!
                </p>
              </div>
              <div className="station-success-actions">
                <button className="btn-primary btn-sm" onClick={nextSet}>
                  Try Another Set
                </button>
                <button className="btn-green btn-sm" onClick={onComplete}>
                  Complete Station ✓
                </button>
              </div>
            </div>
          ) : (
            <div className="station-guide-card">
              <span className="station-guide-text">
                💡 Compare lengths visually above. Tap shortest first, then middle, then longest!
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
