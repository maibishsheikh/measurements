import React, { useState, useEffect } from 'react';
import { narrate, stopAll } from '../utils/audio.js';
import { getStoryNarration } from '../utils/narration.js';

const SLIDES = [
  {
    title:     'Emma Discovers the Ruler',
    image:     '/images/1.png',
    text:      "Emma found a ruler on her desk. \"What is this for?\" she asked Roo.",
    speech:    "This ruler helps us measure length! Each small mark is 1 centimetre.",
    highlight: 'Each mark on a ruler equals 1 centimetre!',
    bg:        'linear-gradient(135deg, #4a2c8a, #1a237e)',
  },
  {
    title:     'Measuring with Centimetres',
    image:     '/images/2.png',
    text:      "Oliver placed his pencil on the ruler. It reached all the way to 15!",
    speech:    "That means your pencil is 15 centimetres long — or 15 cm!",
    highlight: 'Always start from zero! Read the number at the end — that is the length!',
    bg:        'linear-gradient(135deg, #1a237e, #283593)',
  },
  {
    title:     'When We Need Metres',
    image:     '/images/3.png',
    text:      "\"Roo, how long is the classroom door?\" asked Emma.",
    speech:    "It is too long for centimetres! We use metres for long things.",
    highlight: '100 centimetres make 1 metre — and we write it as 1 m!',
    bg:        'linear-gradient(135deg, #0d1b3e, #1a237e)',
  },
  {
    title:     'Measuring Champions!',
    image:     '/images/4.png',
    text:      "Now Emma and Oliver can measure anything with centimetres and metres!",
    speech:    "You are now Measuring Champions! Let us practise!",
    highlight: '1 metre = 100 centimetres',
    bg:        'linear-gradient(135deg, #7c3aed, #4a2c8a)',
  },
];

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [slide,    setSlide]    = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => { setImgError(false); }, [slide]);

  useEffect(() => {
    if (!audioEnabled) return;
    const { cancel } = narrate(getStoryNarration(slide), audioEnabled);
    return cancel;
  }, [slide, audioEnabled]);

  useEffect(() => () => stopAll(), []);

  const goNext = () => {
    if (slide < SLIDES.length - 1) setSlide(s => s + 1);
    else onComplete();
  };
  const goPrev = () => { if (slide > 0) setSlide(s => s - 1); };

  const s = SLIDES[slide];

  return (
    /*
     * Full-height container — fills the phase-container without scrolling.
     * Journey bar is ~52px; phase-container has 0 vertical padding in story mode.
     * The card itself is a flex column:
     *   ┌─────────────────────────────┐
     *   │  image  (flex-shrink:0)     │ ← max 42dvh, object-fit:cover
     *   ├─────────────────────────────┤
     *   │  content (flex:1, scroll)   │ ← only scrolls internally if tiny screen
     *   ├─────────────────────────────┤
     *   │  nav bar (flex-shrink:0)    │ ← always visible
     *   └─────────────────────────────┘
     */
    <div className="story-phase-wrapper">
      <div className="story-card story-card--fullheight" key={slide}>

        {/* ── Image ──────────────────────────────────────────────── */}
        <div
          className="story-image-section"
          style={{ background: s.bg }}
        >
          {!imgError ? (
            <img
              src={s.image}
              alt={s.title}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="story-image-placeholder" role="img" aria-label={s.title}>
              📏
            </div>
          )}
        </div>

        {/* ── Text content ────────────────────────────────────────── */}
        <div className="story-content story-content--scroll">
          <h2 className="story-title">{s.title}</h2>

          <p className="story-text">{s.text}</p>

          <div className="story-speech">
            <span className="story-speech-robot" aria-hidden="true">🤖</span>
            <div className="story-speech-text">"{s.speech}"</div>
          </div>

          <div className="story-highlight" role="note">
            ⭐ {s.highlight}
          </div>
        </div>

        {/* ── Navigation ──────────────────────────────────────────── */}
        <div className="story-progress">
          <div className="story-dots" role="tablist" aria-label="Slide navigation">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === slide}
                aria-label={`Slide ${i + 1}`}
                className={`story-dot${i === slide ? ' active' : i < slide ? ' completed' : ''}`}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>

          <div className="story-nav">
            {slide > 0 && (
              <button className="btn btn-secondary btn-sm" onClick={goPrev}>
                ← Back
              </button>
            )}
            <button className="btn btn-primary btn-sm" onClick={goNext}>
              {slide < SLIDES.length - 1 ? 'Next →' : "Let's Simulate! 🧪"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
