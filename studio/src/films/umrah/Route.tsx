import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import MAP from './flightmap.json';

// Whole-film backdrop: the KL → Jeddah route on a dim map; the plane sets off in the cold open and stops halfway,
// blinking, for the rest of the film (the trip on hold). Natural Earth country outlines.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TOP = 760;
const [kx, ky] = MAP.points.KUL;
const [jx, jy] = MAP.points.JED;
const cx = (kx + jx) / 2;
const cy = Math.min(ky, jy) - 170; // control point lifts the arc
const bez = (p: number) => ({
  x: (1 - p) ** 2 * kx + 2 * (1 - p) * p * cx + p * p * jx,
  y: (1 - p) ** 2 * ky + 2 * (1 - p) * p * cy + p * p * jy,
});
export const HOLD_P = 0.52;

export const Route: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {at, end} = useBeat();
  const s = f / fps;
  const p = interpolate(s, [1.2, 5.5], [0, HOLD_P], {...clamp, easing: (x) => 1 - (1 - x) ** 2});
  const pos = bez(p);
  const ahead = bez(Math.min(1, p + 0.01));
  const ang = (Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180) / Math.PI;
  const held = s > 5.5;
  const blink = held ? 0.45 + 0.55 * Math.abs(Math.sin(s * 3)) : 1;
  const o = interpolate(f, [0, 0.6 * fps, end('L01') - 0.3 * fps, end('L01') + 0.4 * fps, at('L09', -0.5), at('L09', 0.5)], [0, 0.75, 0.75, 0.28, 0.28, 0.5], clamp);
  const n = 60;
  const trail = Array.from({length: n + 1}, (_, i) => bez((i / n) * p));
  const rest = Array.from({length: n + 1}, (_, i) => bez(p + (i / n) * (1 - p)));
  const d = (pts: {x: number; y: number}[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join('');
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={W} height={MAP.h} style={{position: 'absolute', left: 0, top: TOP, overflow: 'visible'}}>
        {Object.entries(MAP.countries).map(([name, path]) => (
          <path key={name} d={path} fill={name === 'Malaysia' || name === 'Saudi Arabia' ? '#24221d' : '#141310'} stroke="#2e2b25" strokeWidth={1} />
        ))}
        <path d={d(rest)} fill="none" stroke="#5a564c" strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" />
        <path d={d(trail)} fill="none" stroke="#FFB000" strokeWidth={4} strokeLinecap="round" />
        {[MAP.points.KUL, MAP.points.JED].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={9} fill="#FFB000" />
            <text x={x + (i ? 18 : -18)} y={y + 36} textAnchor={i ? 'start' : 'end'} fontFamily={MONO} fontSize={24} fill="#F2F1EC" letterSpacing={2}>{i ? 'JEDDAH' : 'KUALA LUMPUR'}</text>
          </g>
        ))}
        <g transform={`translate(${pos.x},${pos.y}) rotate(${ang})`} opacity={blink}>
          <path d="M22,0 L-14,-14 L-8,0 L-14,14 Z" fill="#FFB000" />
        </g>
        {held ? <text x={pos.x} y={pos.y - 30} textAnchor="middle" fontFamily={MONO} fontSize={22} fill="#FFB000" letterSpacing={3} opacity={blink}>DITANGGUH</text> : null}
      </svg>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.9), rgba(5,5,5,0.55) 34%, rgba(5,5,5,0.2) 50%, rgba(5,5,5,0.4) 72%, rgba(5,5,5,0.9))'}} />
    </AbsoluteFill>
  );
};
