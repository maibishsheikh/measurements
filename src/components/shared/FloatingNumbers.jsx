// src/components/shared/FloatingNumbers.jsx
import React, { useMemo } from 'react';
import './FloatingNumbers.css';

const SYMBOLS = ['📏', '📐', 'cm', 'm', '100cm', '1m', '✏️', '🎀', '🔍', '⭐', '✨', '🏆'];

export default function FloatingNumbers() {
  const items = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: `${(i * 7.2) % 94}%`,
      delay: `${(i * 1.8) % 12}s`,
      duration: `${14 + (i % 6) * 3}s`,
      size: `${1 + (i % 3) * 0.4}rem`,
    }));
  }, []);

  return (
    <div className="floating-symbols-container" aria-hidden="true">
      {items.map(item => (
        <span
          key={item.id}
          className="floating-symbol"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            fontSize: item.size,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
