// src/components/shared/MeasurementVisual.jsx
import React from 'react';

export default function MeasurementVisual({ type, data, compact = false }) {
  if (!data) return null;

  if (type === 'ruler') {
    const len = data.length || 10;
    const max = data.max || 20;
    const start = data.start || 0;
    const end = data.end || (start + len);
    const CM_PX = compact ? 16 : 22;
    const svgW = Math.max(max * CM_PX + 40, 260);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', overflowX: 'auto', padding: '6px 0' }}>
        <svg width={svgW} height={ compact ? 56 : 68 } viewBox={`0 0 ${svgW} ${compact ? 56 : 68}`}>
          <defs>
            <linearGradient id="visRulerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4a2c8a" />
            </linearGradient>
            <linearGradient id="visObjGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>

          {/* Ruler base */}
          <rect x={20} y={compact ? 22 : 26} width={max * CM_PX} height={compact ? 30 : 38} rx={6} fill="url(#visRulerGrad)" stroke="rgba(255,255,255,0.2)" />

          {/* Object on top */}
          {len > 0 && (
            <>
              <rect
                x={20 + start * CM_PX}
                y={compact ? 4 : 6}
                width={len * CM_PX}
                height={compact ? 14 : 16}
                rx={4}
                fill="url(#visObjGrad)"
              />
              <text
                x={20 + start * CM_PX + 4}
                y={compact ? 15 : 18}
                fontSize={compact ? 10 : 12}
                fill="#18181b"
                fontFamily="Fredoka, sans-serif"
                fontWeight="900"
              >
                {data.emoji || '✏️'} {data.name ? `${data.name}` : ''}
              </text>
            </>
          )}

          {/* Ticks and numbers */}
          {Array.from({ length: max + 1 }, (_, i) => {
            const x = 20 + i * CM_PX;
            const isFive = i % 5 === 0;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={compact ? 22 : 26}
                  x2={x}
                  y2={compact ? 22 + (isFive ? 14 : 6) : 26 + (isFive ? 16 : 8)}
                  stroke="white"
                  strokeWidth={isFive ? 2 : 1}
                  opacity={isFive ? 1 : 0.6}
                />
                {isFive && (
                  <text
                    x={x}
                    y={compact ? 48 : 60}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={compact ? 10 : 12}
                    fontFamily="Fredoka, sans-serif"
                    fontWeight="800"
                  >
                    {i}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (type === 'length_bars' && data.items) {
    const maxLen = Math.max(...data.items.map(it => it.len || 1), 20);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', padding: '6px 12px' }}>
        {data.items.map((it, idx) => {
          const pct = Math.max(15, (it.len / maxLen) * 100);
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '130px', fontSize: '0.92rem', fontWeight: 800, color: '#e2e8f0', textAlign: 'right', whiteSpace: 'nowrap' }}>
                {it.label}
              </span>
              <div style={{ flex: 1, height: '26px', background: 'rgba(255,255,255,0.08)', borderRadius: '8px', overflow: 'hidden', padding: '2px' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: it.color || '#3b82f6',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: '8px',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  }}
                >
                  {it.len} cm
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (type === 'bar_model') {
    const total = data.total || (data.partA + data.partB);
    const unit = data.unit || 'cm';
    const pctA = Math.max(20, Math.min(80, (data.partA / total) * 100));
    const pctB = 100 - pctA;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '380px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 800, color: '#fcd34d' }}>
          <span>Total Length</span>
          <span>{total} {unit}</span>
        </div>
        <div style={{ display: 'flex', height: '34px', borderRadius: '10px', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,0.2)' }}>
          <div style={{ width: `${pctA}%`, background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '0.95rem' }}>
            {data.partA} {unit}
          </div>
          <div style={{ width: `${pctB}%`, background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '0.95rem' }}>
            {data.partB} {unit}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'unit_chart') {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.08)', padding: '8px 18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.18)' }}>
        <span style={{ fontSize: '1.4rem' }}>📏</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--gold)' }}>
          {data.m != null ? `${data.m} m = ${data.m * 100} cm` : data.statement ? data.statement : data.item ? `${data.item} (${data.estimate})` : '100 cm = 1 Metre'}
        </span>
      </div>
    );
  }

  return null;
}
