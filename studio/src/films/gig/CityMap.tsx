import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';

// "Night city" stage: a ride-hailing style street map (procedural, not a real city), riders moving along the
// streets, one amber route being drawn, pickup pings.
type P = [number, number];
const MW = 1600;
const MH = 2600;
const STEP = 150;
const jit = (k: string) => (random(k) - 0.5) * 50;
const COLS = Array.from({length: Math.ceil(MW / STEP) + 1}, (_, i) => i * STEP + jit(`c${i}`));
const ROWS = Array.from({length: Math.ceil(MH / STEP) + 1}, (_, j) => j * STEP + jit(`r${j}`));
const AVENUES: P[][] = [
  [[0, 300], [MW, 1500]],
  [[MW, 200], [200, MH]],
  [[0, 1900], [MW, 1400]],
];
const RIVER = `M -50 900 C 400 760, 700 1200, 1000 1080 S 1500 820, ${MW + 50} 980`;
// Riders: each runs along one street (horizontal or vertical), looping.
const RIDERS = Array.from({length: 22}, (_, i) => {
  const horiz = random(`h${i}`) > 0.5;
  const line = horiz ? ROWS[Math.floor(random(`l${i}`) * ROWS.length)] : COLS[Math.floor(random(`l${i}`) * COLS.length)];
  return {horiz, line, speed: 40 + random(`s${i}`) * 70, phase: random(`p${i}`) * 3000, dir: random(`d${i}`) > 0.5 ? 1 : -1, amber: i % 4 === 0};
});
const ROUTE: P[] = [[COLS[2], ROWS[13]], [COLS[2], ROWS[9]], [COLS[5], ROWS[9]], [COLS[5], ROWS[6]], [COLS[8], ROWS[6]], [COLS[8], ROWS[3]]];
const routeLen = ROUTE.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]), 0);

export const CityMap: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const panX = -260 + 60 * Math.sin(t * 0.05);
  const panY = -340 - ((t * 9) % 300);
  const draw = (t % 14) / 10; // route draws over 10 s, holds, repeats
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #0c0d0f, #050505 75%)'}}>
      <svg width={MW} height={MH} style={{position: 'absolute', left: panX, top: panY, opacity: 0.4}}>
        <path d={RIVER} fill="none" stroke="#0f1a22" strokeWidth={90} />
        {COLS.map((x, i) => <line key={`c${i}`} x1={x} y1={0} x2={x + jit(`cx${i}`)} y2={MH} stroke="#1c1c1a" strokeWidth={i % 3 === 0 ? 7 : 3} />)}
        {ROWS.map((y, j) => <line key={`r${j}`} x1={0} y1={y} x2={MW} y2={y + jit(`ry${j}`)} stroke="#1c1c1a" strokeWidth={j % 3 === 0 ? 7 : 3} />)}
        {AVENUES.map((a, i) => <line key={`a${i}`} x1={a[0][0]} y1={a[0][1]} x2={a[1][0]} y2={a[1][1]} stroke="#262522" strokeWidth={10} />)}
        <polyline points={ROUTE.map((p) => p.join(',')).join(' ')} fill="none" stroke="#FFB000" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={routeLen} strokeDashoffset={routeLen * (1 - Math.min(1, draw))} style={{filter: 'drop-shadow(0 0 10px rgba(255,176,0,0.8))'}} />
        {[ROUTE[0], ROUTE[ROUTE.length - 1]].map((p, i) => {
          const ring = ((t * 0.8 + i * 0.5) % 1);
          return (
            <g key={i}>
              <circle cx={p[0]} cy={p[1]} r={10 + 50 * ring} fill="none" stroke="#FFB000" strokeWidth={3} opacity={1 - ring} />
              <circle cx={p[0]} cy={p[1]} r={12} fill={i ? '#FFB000' : '#F2F1EC'} />
            </g>
          );
        })}
        {RIDERS.map((r, i) => {
          const span = r.horiz ? MW : MH;
          const pos = (((r.phase + r.dir * t * r.speed) % span) + span) % span;
          const [x, y] = r.horiz ? [pos, r.line] : [r.line, pos];
          return <circle key={i} cx={x} cy={y} r={r.amber ? 8 : 6} fill={r.amber ? '#FFB000' : '#8C8C88'} opacity={r.amber ? 0.9 : 0.6} />;
        })}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 65% at 50% 45%, transparent 35%, rgba(5,5,5,0.88) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 320, background: 'linear-gradient(#050505, transparent)'}} />
      <div style={{position: 'absolute', left: 0, top: H - 360, width: W, height: 360, background: 'linear-gradient(transparent, #050505)'}} />
    </AbsoluteFill>
  );
};
