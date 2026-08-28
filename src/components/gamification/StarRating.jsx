// src/components/gamification/StarRating.jsx
import React from 'react';

export default function StarRating({ stars = 0, maxStars = 3, size = 'md' }) {
  const fontSize = size === 'sm' ? '0.95rem' : size === 'lg' ? '1.8rem' : '1.3rem';

  return (
    <div style={{ display: 'inline-flex', gap: '3px', fontSize, userSelect: 'none' }} aria-label={`${stars} of ${maxStars} stars`}>
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < stars;
        return (
          <span
            key={i}
            style={{
              color: filled ? '#ffd54f' : 'rgba(255, 255, 255, 0.2)',
              textShadow: filled ? '0 0 8px rgba(255, 213, 79, 0.6)' : 'none',
              transition: 'transform 0.2s ease',
            }}
          >
            {filled ? '⭐' : '☆'}
          </span>
        );
      })}
    </div>
  );
}
