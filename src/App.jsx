import React, { useState, useCallback, useEffect, useRef } from 'react';
import FloatingNumbers   from './components/FloatingNumbers.jsx';
import IntroScreen       from './components/IntroScreen.jsx';
import WonderPhase       from './components/WonderPhase.jsx';
import StoryPhase        from './components/StoryPhase.jsx';
import SimulatePhase     from './components/SimulatePhase.jsx';
import PlayPhase         from './components/PlayPhase.jsx';
import ReflectPhase      from './components/ReflectPhase.jsx';
import { stopAll }       from './utils/audio.js';

const STORAGE_KEY = 'intellia_measurement_length_v1';

const PHASES = [
  { id: 'wonder',   label: 'Wonder',   icon: '🔍', num: '01' },
  { id: 'story',    label: 'Story',    icon: '📖', num: '02' },
  { id: 'simulate', label: 'Simulate', icon: '🧪', num: '03' },
  { id: 'play',     label: 'Play',     icon: '🎮', num: '04' },
  { id: 'reflect',  label: 'Reflect',  icon: '📓', num: '05' },
];

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

function phaseIndex(id) { return PHASE_ORDER.indexOf(id); }

export default function App() {
  const [phase, setPhase]                 = useState('intro');
  const [completedPhases, setCompleted]   = useState(new Set());
  const [audioEnabled, setAudioEnabled]   = useState(true);
  const [playStats, setPlayStats]         = useState(null);
  const containerRef                      = useRef(null);

  // ── Session resume ────────────────────────────────────────────
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved.timestamp) return;
      const age = Date.now() - saved.timestamp;
      if (age > 24 * 60 * 60 * 1000) { localStorage.removeItem(STORAGE_KEY); return; }
      if (saved.phase && PHASE_ORDER.includes(saved.phase)) {
        setPhase(saved.phase);
        // Mark everything before as completed
        const idx = phaseIndex(saved.phase);
        const done = new Set(PHASE_ORDER.slice(1, idx));
        setCompleted(done);
        if (saved.stats) setPlayStats(saved.stats);
      }
    } catch (_) {}
  }, []);

  // ── Scroll to top on phase change ─────────────────────────────
  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [phase]);

  // ── Save progress ─────────────────────────────────────────────
  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...state,
        timestamp: Date.now(),
      }));
    } catch (_) {}
  }

  // ── Advance to phase ─────────────────────────────────────────
  const goTo = useCallback((nextPhase, fromPhase) => {
    stopAll();
    setCompleted(prev => {
      const next = new Set(prev);
      if (fromPhase && fromPhase !== 'intro') next.add(fromPhase);
      return next;
    });
    setPhase(nextPhase);
    saveProgress({ phase: nextPhase });
  }, []);

  // ── Phase handlers ────────────────────────────────────────────
  const handleStart            = useCallback(() => goTo('wonder',   'intro'),    [goTo]);
  const handleWonderComplete   = useCallback(() => goTo('story',    'wonder'),   [goTo]);
  const handleStoryComplete    = useCallback(() => goTo('simulate', 'story'),    [goTo]);
  const handleSimulateComplete = useCallback(() => goTo('play',     'simulate'), [goTo]);
  const handlePlayComplete     = useCallback((stats) => {
    setPlayStats(stats);
    goTo('reflect', 'play');
    saveProgress({ phase: 'reflect', stats });
  }, [goTo]);

  const handleRestart = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    stopAll();
    setPhase('intro');
    setCompleted(new Set());
    setPlayStats(null);
  }, []);

  // ── Journey bar click (allow backward nav to completed phases) ─
  const handleJourneyClick = useCallback((phaseId) => {
    if (completedPhases.has(phaseId) || phase === phaseId) {
      stopAll();
      setPhase(phaseId);
    }
  }, [completedPhases, phase]);

  // ── Audio toggle ──────────────────────────────────────────────
  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => {
      if (prev) stopAll();
      return !prev;
    });
  }, []);

  // ── Render journey bar ────────────────────────────────────────
  function renderJourneyBar() {
    if (phase === 'intro') return null;
    return (
      <nav className="journey-bar" aria-label="Learning journey">
        {PHASES.map((p, i) => {
          const isActive    = phase === p.id;
          const isCompleted = completedPhases.has(p.id);
          const cls = `journey-step${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`;
          return (
            <React.Fragment key={p.id}>
              {i > 0 && (
                <div className={`journey-connector${isCompleted || phaseIndex(phase) > i ? ' done' : ''}`} />
              )}
              <button
                className={cls}
                onClick={() => handleJourneyClick(p.id)}
                aria-label={`${p.label} phase${isCompleted ? ' (completed)' : ''}${isActive ? ' (current)' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                tabIndex={isCompleted || isActive ? 0 : -1}
              >
                <span className="step-icon">{p.icon}</span>
                <span className="step-label">{p.label}</span>
              </button>
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  // ── Render active phase ───────────────────────────────────────
  function renderPhase() {
    switch (phase) {
      case 'intro':
        return <IntroScreen onStart={handleStart} />;
      case 'wonder':
        return <WonderPhase onComplete={handleWonderComplete} audioEnabled={audioEnabled} />;
      case 'story':
        return <StoryPhase onComplete={handleStoryComplete} audioEnabled={audioEnabled} />;
      case 'simulate':
        return <SimulatePhase onComplete={handleSimulateComplete} audioEnabled={audioEnabled} />;
      case 'play':
        return <PlayPhase onComplete={handlePlayComplete} audioEnabled={audioEnabled} />;
      case 'reflect':
        return <ReflectPhase onRestart={handleRestart} playStats={playStats} audioEnabled={audioEnabled} />;
      default:
        return <IntroScreen onStart={handleStart} />;
    }
  }

  return (
    <div className="app-container">
      <FloatingNumbers />

      {renderJourneyBar()}

      {/* Audio toggle (hidden on intro) */}
      {phase !== 'intro' && (
        <button
          className="audio-toggle-btn"
          onClick={toggleAudio}
          aria-label={audioEnabled ? 'Mute audio' : 'Enable audio'}
          title={audioEnabled ? 'Mute audio' : 'Enable audio'}
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>
      )}

      <main className="phase-container" ref={containerRef}>
        {renderPhase()}
      </main>
    </div>
  );
}
