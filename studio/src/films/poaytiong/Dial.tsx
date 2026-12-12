import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';

// Friday dial: a 12-hour face, the closed window 12.30 to 2.30 filled, one hand at `k` (0 = 12.30, 1 = 2.30). Literal, no metaphor.
const ang = (h: number): number => ((h % 12) / 12) * 360; // clock hours to degrees from 12 o'clock
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];

export const Dial: React.FC<{size: number; k: number; numerals?: boolean}> = ({size, k, numerals = true}) => {
  const c = size / 2;
  const r = size / 2 - 6;
  const a0 = ang(0.5);
  const a1 = ang(2.5);
  const [x0, y0] = pt(c, c, r, a0);
  const [x1, y1] = pt(c, c, r, a1);
  const cur = a0 + (a1 - a0) * Math.min(1, Math.max(0, k));
  const [hx, hy] = pt(c, c, r * 0.86, cur);
  const [fx, fy] = pt(c, c, r, cur);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={c} cy={c} r={r} fill="#0c0c0b" stroke={C.mid} strokeWidth={4} />
      <path d={`M ${c} ${c} L ${x0} ${y0} A ${r} ${r} 0 0 1 ${fx} ${fy} Z`} fill={BRAND.accent} opacity={0.9} />
      {Array.from({length: 12}, (_, i) => {
        const [ax, ay] = pt(c, c, r - 4, i * 30);
        const [bx, by] = pt(c, c, r - (i % 3 === 0 ? 26 : 14), i * 30);
        return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.ink} strokeWidth={i % 3 === 0 ? 5 : 3} />;
      })}
      {numerals
        ? [12, 3, 6, 9].map((n) => {
            const [nx, ny] = pt(c, c, r - 52, n === 12 ? 0 : n * 30);
            return (
              <text key={n} x={nx} y={ny + 14} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={size * 0.085} fill={C.ink}>
                {n}
              </text>
            );
          })
        : null}
      <line x1={c} y1={c} x2={hx} y2={hy} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
      <circle cx={c} cy={c} r={9} fill={C.ink} />
    </svg>
  );
};
