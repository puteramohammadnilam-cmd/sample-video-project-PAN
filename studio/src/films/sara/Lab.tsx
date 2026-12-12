import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';

const HORIZON = 1300;
const DUST = Array.from({length: 44}, (_, i) => ({
  x: random(`dx${i}`) * W,
  y: random(`dy${i}`) * H,
  r: 1.5 + random(`dr${i}`) * 3,
  v: 10 + random(`dv${i}`) * 26, // px per second, upward
  a: 0.1 + random(`da${i}`) * 0.3,
  amber: random(`dc${i}`) > 0.55,
  ph: random(`dp${i}`) * Math.PI * 2,
}));
const fade = (from: string) => ({maskImage: from, WebkitMaskImage: from});

/** "Evidence Lab" stage behind every line: receding amber floor grid, two slow light beams, drifting dust. */
export const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {[-1, 1].map((side) => (
        <div
          key={side}
          style={{
            position: 'absolute', left: W / 2 - 170 + side * 260, top: -260, width: 340, height: 1900, transformOrigin: '50% 0%',
            transform: `rotate(${side * (14 + 3 * Math.sin(t * 0.5 + side))}deg)`,
            background: 'linear-gradient(90deg, transparent, rgba(255,176,0,0.07), transparent)',
            ...fade('linear-gradient(to bottom, black, transparent 80%)'),
          }}
        />
      ))}
      <div style={{position: 'absolute', left: -300, right: -300, top: HORIZON - 260, height: 620, background: 'radial-gradient(ellipse at 50% 42%, rgba(255,176,0,0.17), transparent 62%)'}} />
      <div style={{position: 'absolute', left: 0, top: HORIZON, width: W, height: H - HORIZON, perspective: 1200, perspectiveOrigin: '50% 0%', overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute', left: -1400, top: 0, width: W + 2800, height: 1100, transformOrigin: '50% 0%', transform: 'rotateX(72deg)',
            backgroundImage: 'linear-gradient(rgba(255,176,0,0.17) 2px, transparent 2px), linear-gradient(90deg, rgba(255,176,0,0.17) 2px, transparent 2px)',
            backgroundSize: '110px 110px',
            backgroundPosition: `0 ${(t * 55) % 110}px`,
            ...fade('linear-gradient(to bottom, transparent, black 30%)'),
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 0, top: HORIZON - 1, width: W, height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,176,0,0.55), transparent)'}} />
      {DUST.map((d, i) => {
        const y = (((d.y - t * d.v) % H) + H) % H;
        const x = d.x + 14 * Math.sin(t * 0.7 + d.ph);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: d.r, height: d.r, borderRadius: d.r, background: d.amber ? '#FFB000' : '#F2F1EC', opacity: d.a}} />;
      })}
    </AbsoluteFill>
  );
};
