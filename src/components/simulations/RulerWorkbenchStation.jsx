// src/components/simulations/RulerWorkbenchStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const ITEMS = [
  { id: 'pencil',   name: 'Magic Pencil',     target: 15, emoji: '✏️', color: '#f59e0b', desc: 'Sharpened school pencil' },
  { id: 'brush',    name: 'Artist Paintbrush', target: 22, emoji: '🖌️', color: '#ec4899', desc: 'Long watercolour paintbrush' },
  { id: 'scissors', name: 'Craft Scissors',   target: 12, emoji: '✂️', color: '#3b82f6', desc: 'Classroom safety scissors' },
  { id: 'crayon',   name: 'Rainbow Crayon',   target: 8,  emoji: '🖍️', color: '#10b981', desc: 'Wax drawing crayon' },
];

export default function RulerWorkbenchStation({ onComplete, audioEnabled }) {
  const { narrate, stopAll, sounds } = useAudio(audioEnabled);
  const [itemIdx, setItemIdx] = useState(0);
  const [startPos, setStartPos] = useState(0); // 0 = correct, 3 = misaligned
  const [selectedCm, setSelectedCm] = useState(null);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const curItem = ITEMS[itemIdx] || ITEMS[0];
  const maxRulerCm = 25;
  const CM_PX = 22;

  function handleSelectItem(idx) {
    if (success) return;
    sounds.click();
    setItemIdx(idx);
    setSelectedCm(null);
    setStartPos(0);
    setSuccess(false);
  }

  function handleSetStart(pos) {
    if (success) return;
    sounds.click();
    setStartPos(pos);
  }

  function handleSelectCm(cm) {
    if (success) return;
    sounds.click();
    setSelectedCm(cm);
  }

  function handleCheck() {
    if (startPos !== 0) {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Golden rule: Always align the start of the object with 0 cm on the ruler!", style: 'emphasis' }]);
      setTimeout(() => setShake(false), 600);
      return;
    }

    if (selectedCm === curItem.target) {
      setSuccess(true);
      sounds.correct();
      narrate([{ text: `Spot on! The ${curItem.name} measures exactly ${curItem.target} centimetres from zero!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: `Look closely where the tip of the ${curItem.name} ends on the ruler!`, style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  function handleNextItem() {
    stopAll();
    setItemIdx(prev => (prev + 1) % ITEMS.length);
    setSelectedCm(null);
    setStartPos(0);
    setSuccess(false);
  }

  const endPos = startPos + curItem.target;
  const isAligned = startPos === 0;

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-title">📏 Station A: Interactive Ruler Laboratory</h3>
        <div className={`station-target-box ${shake ? 'anim-shake' : ''}`}>
          <span className="station-target-label">Item:</span>
          <span className="station-target-num">{curItem.emoji} {curItem.name}</span>
        </div>
      </div>

      <div className="station-grid-2col">
        {/* Left Column: Workshop Controls */}
        <div className="station-col-left">
          {/* 1. Item Selector */}
          <div className="station-supply-box">
            <span className="supply-box-title">1. Choose Object to Measure</span>
            <div className="item-select-grid">
              {ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  className={`item-select-btn ${idx === itemIdx ? 'selected' : ''}`}
                  onClick={() => handleSelectItem(idx)}
                  disabled={success}
                  aria-label={`Measure ${item.name}`}
                >
                  <span className="item-btn-emoji">{item.emoji}</span>
                  <span className="item-btn-name">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Zero-Alignment Toggle */}
          <div className="station-supply-box">
            <span className="supply-box-title">2. Align Start Position (Golden Rule)</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className={`zero-snap-btn ${isAligned ? 'active' : ''}`}
                onClick={() => handleSetStart(0)}
                disabled={success}
              >
                ✅ Start at 0 cm (Correct)
              </button>
              <button
                className={`zero-snap-btn ${!isAligned ? 'active-warn' : ''}`}
                onClick={() => handleSetStart(3)}
                disabled={success}
              >
                ⚠️ Start at 3 cm (Offset)
              </button>
            </div>
          </div>

          {/* 3. Quick-Select CM Tiles */}
          <div className="station-supply-box">
            <span className="supply-box-title">3. Tap Length Reading</span>
            <div className="cm-tiles-row">
              {[8, 12, 15, 22].map(cmVal => (
                <button
                  key={cmVal}
                  className={`cm-tile-btn ${selectedCm === cmVal ? 'selected' : ''}`}
                  onClick={() => handleSelectCm(cmVal)}
                  disabled={success}
                >
                  {cmVal} cm
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="station-actions">
            <button className="btn-outline btn-sm" onClick={() => { setSelectedCm(null); setStartPos(0); setSuccess(false); }}>
              Reset
            </button>
            <button className="btn-primary btn-sm" onClick={handleCheck} disabled={success || selectedCm === null}>
              Check Measurement ✓
            </button>
            <button className="btn-outline btn-sm" onClick={handleNextItem}>
              Next Item →
            </button>
          </div>
        </div>

        {/* Right Column: Visual Ruler Workbench */}
        <div className="station-col-right">
          {/* Running readout */}
          <div className="running-ratio-bar">
            <div className="running-ratio-text">
              Start: <strong style={{ color: isAligned ? '#4ade80' : '#f87171' }}>{startPos} cm</strong> &nbsp;|&nbsp;
              Your Reading: <strong style={{ color: selectedCm === curItem.target && isAligned ? '#4ade80' : 'var(--gold)' }}>{selectedCm != null ? `${selectedCm} cm` : 'Tap ruler or button'}</strong>
            </div>
            <div style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
              {isAligned
                ? `Object starts at 0 cm. Read the number where the ${curItem.emoji} ends (${endPos} cm)!`
                : `⚠️ Object starts at ${startPos} cm! Tap "Start at 0 cm" on the left for accurate measurement.`}
            </div>
          </div>

          {/* Interactive SVG Ruler Tray */}
          <div className="ruler-workbench-tray">
            <div className="ruler-workbench-scroll">
              <svg
                width={maxRulerCm * CM_PX + 50}
                height={125}
                viewBox={`0 0 ${maxRulerCm * CM_PX + 50} 125`}
                style={{ display: 'block', margin: '0 auto' }}
              >
                <defs>
                  <linearGradient id="woodRulerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                  <linearGradient id="itemGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={curItem.color} />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                  <filter id="laserGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="glow" />
                    <feComposite in="SourceGraphic" in2="glow" operator="over" />
                  </filter>
                </defs>

                {/* Ruler Body */}
                <rect
                  x={20}
                  y={48}
                  width={maxRulerCm * CM_PX}
                  height={64}
                  rx={8}
                  fill="url(#woodRulerGrad)"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth={2}
                />

                {/* Object on Bench */}
                <g style={{ transform: `translateX(${startPos * CM_PX}px)`, transition: 'transform 0.3s ease' }}>
                  {/* Object Body */}
                  <rect
                    x={20}
                    y={12}
                    width={curItem.target * CM_PX}
                    height={26}
                    rx={6}
                    fill={curItem.color}
                    stroke="#ffffff"
                    strokeWidth={2}
                    boxShadow="0 4px 10px rgba(0,0,0,0.5)"
                  />
                  {/* Object Label */}
                  <text
                    x={28}
                    y={30}
                    fontSize={13}
                    fill="#ffffff"
                    fontFamily="Fredoka, sans-serif"
                    fontWeight="900"
                  >
                    {curItem.emoji} {curItem.name} ({curItem.target} cm)
                  </text>

                  {/* Start alignment laser drop-line */}
                  <line
                    x1={20}
                    y1={12}
                    x2={20}
                    y2={110}
                    stroke={isAligned ? '#4ade80' : '#f87171'}
                    strokeWidth={2.5}
                    strokeDasharray="4 2"
                  />

                  {/* End alignment laser drop-line */}
                  <line
                    x1={20 + curItem.target * CM_PX}
                    y1={12}
                    x2={20 + curItem.target * CM_PX}
                    y2={110}
                    stroke="#fbbf24"
                    strokeWidth={2.5}
                    strokeDasharray="4 2"
                    filter="url(#laserGlow)"
                  />
                </g>

                {/* Ruler Marks for EVERY centimetre from 0 to 25 */}
                {Array.from({ length: maxRulerCm + 1 }, (_, i) => {
                  const x = 20 + i * CM_PX;
                  const isFive = i % 5 === 0;
                  const isMarked = selectedCm === i;
                  const isEnd = endPos === i;

                  return (
                    <g key={i}>
                      {/* Clickable Hitbox for each centimetre */}
                      <rect
                        x={x - CM_PX / 2}
                        y={48}
                        width={CM_PX}
                        height={64}
                        fill={isMarked ? 'rgba(255, 255, 255, 0.35)' : 'transparent'}
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleSelectCm(i)}
                      />

                      {/* Tick Line */}
                      <line
                        x1={x}
                        y1={48}
                        x2={x}
                        y2={48 + (isFive ? 24 : 12)}
                        stroke="#ffffff"
                        strokeWidth={isFive ? 2.5 : 1.2}
                      />

                      {/* Centimetre number for every single tick */}
                      <text
                        x={x}
                        y={isFive ? 96 : 92}
                        textAnchor="middle"
                        fill={isMarked ? '#18181b' : '#ffffff'}
                        fontSize={isFive ? 13 : 10.5}
                        fontFamily="Fredoka, sans-serif"
                        fontWeight={isFive ? 900 : 700}
                        style={{ pointerEvents: 'none' }}
                      >
                        {i}
                      </text>

                      {/* Selected pin indicator */}
                      {isMarked && (
                        <circle
                          cx={x}
                          cy={48}
                          r={5}
                          fill="#fbbf24"
                          stroke="#ffffff"
                          strokeWidth={2}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Success / Guide Panel */}
          {success ? (
            <div className="station-success anim-bounce-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="success-icon">🎉</span>
                <p className="station-success-msg">
                  Superb! The <strong>{curItem.name}</strong> is exactly <strong>{curItem.target} cm</strong>!
                </p>
              </div>
              <div className="station-success-actions">
                <button className="btn-primary btn-sm" onClick={handleNextItem}>
                  Measure Another Item
                </button>
                <button className="btn-green btn-sm" onClick={onComplete}>
                  Complete Station ✓
                </button>
              </div>
            </div>
          ) : (
            <div className="station-guide-card">
              <span className="station-guide-text">
                💡 Align at 0 cm, then look where the {curItem.emoji} ends! Tap that number on the ruler or choose a tile on the left.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
