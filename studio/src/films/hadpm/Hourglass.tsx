import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';

/** Backdrop: a large faint hourglass that drains over the whole film, with a ruler of years down the left edge. */
export const Hourglass: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = f / fps;
  const u = f / durationInFrames; // 0 → 1 across the film
  const cx = W / 2;
  const top = 360;
  const mid = 1010;
  const bot = 1660;
  const half = 330;
  // sand: top cone shrinks, bottom mound grows
  const topLevel = top + 60 + (mid - top - 80) * u;
  const topW = half * (1 - (topLevel - top) / (mid - top)) * 0.92;
  const pile = (bot - mid - 40) * (0.15 + 0.7 * u);
  const grains = Array.from({length: 26}, (_, i) => {
    const p = (t * 1.6 + random(`g${i}`)) % 1;
    return {x: cx + (random(`x${i}`) - 0.5) * 6, y: mid + p * (bot - pile - mid), o: 0.5 + 0.5 * random(`o${i}`)};
  });
  const glass = `M${cx - half},${top} L${cx + half},${top} C${cx + half},${top + 260} ${cx + 30},${mid - 120} ${cx + 14},${mid} C${cx + 30},${mid + 120} ${cx + half},${bot - 260} ${cx + half},${bot} L${cx - half},${bot} C${cx - half},${bot - 260} ${cx - 30},${mid + 120} ${cx - 14},${mid} C${cx - 30},${mid - 120} ${cx - half},${top + 260} ${cx - half},${top} Z`;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #100e09, #050505 70%)', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}} opacity={0.5}>
        <defs>
          <clipPath id="glass"><path d={glass} /></clipPath>
        </defs>
        <g clipPath="url(#glass)">
          <path d={`M${cx - topW},${topLevel} L${cx + topW},${topLevel} L${cx},${mid} Z`} fill="#3a2c0c" />
          <path d={`M${cx - half},${bot} Q${cx},${bot - pile * 1.6} ${cx + half},${bot} Z`} fill="#3a2c0c" />
          {grains.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={2.2} fill="#FFB000" opacity={g.o * 0.7} />)}
        </g>
        <path d={glass} fill="none" stroke="#3b3424" strokeWidth={3} />
        <rect x={cx - half - 40} y={top - 26} width={2 * half + 80} height={26} fill="#1c1912" />
        <rect x={cx - half - 40} y={bot} width={2 * half + 80} height={26} fill="#1c1912" />
        {Array.from({length: 11}, (_, i) => {
          const y = top + (i / 10) * (bot - top);
          return (
            <g key={i}>
              <line x1={36} y1={y} x2={i % 5 === 0 ? 70 : 56} y2={y} stroke="#3b3424" strokeWidth={2} />
              <text x={78} y={y + 6} fill="#3b3424" style={{fontFamily: 'monospace', fontSize: 18}}>{10 - i}</text>
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.35) 30%, rgba(5,5,5,0.45) 75%, rgba(5,5,5,0.8) 100%)'}} />
    </AbsoluteFill>
  );
};
