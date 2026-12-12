import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';

// Manual perspective: camera 1.4 units above the road, focal length F px, vanishing point (CX, HORIZON).
const HORIZON = 1240;
const F = 520;
const CX = W / 2;
const CAM_H = 3.0;
const FAR = 90;
const NEAR = 2.4;
const sx = (x: number, z: number) => CX + (F * x) / z;
const sy = (yAbove: number, z: number) => HORIZON + (F * (CAM_H - yAbove)) / z;
const DASH = {len: 3, gap: 7};
const LAMPS = Array.from({length: 16}, (_, i) => ({side: i % 2 ? 1 : -1, z0: (i / 16) * FAR, warm: random(`lamp${i}`) > 0.4}));

/** "Night drive" stage: road in true perspective, lane dashes rushing at the viewer, roadside lamps streaking past. */
export const Highway: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const speed = 16; // road units per second
  const phase = (t * speed) % (DASH.len + DASH.gap);
  const dashes = Array.from({length: Math.ceil(FAR / (DASH.len + DASH.gap)) + 1}, (_, i) => {
    const z1 = Math.max(NEAR, i * (DASH.len + DASH.gap) - phase);
    const z2 = z1 + DASH.len;
    return {z1, z2};
  }).filter((d) => d.z2 > NEAR && d.z1 < FAR);
  const quad = (x: number, w: number, z1: number, z2: number) => `${sx(x - w, z1)},${sy(0, z1)} ${sx(x + w, z1)},${sy(0, z1)} ${sx(x + w, z2)},${sy(0, z2)} ${sx(x - w, z2)},${sy(0, z2)}`;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -300, right: -300, top: HORIZON - 320, height: 640, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,140,0,0.16), transparent 60%)'}} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a0908" stopOpacity="0" />
            <stop offset="0.25" stopColor="#0f0e0c" />
            <stop offset="1" stopColor="#16140f" />
          </linearGradient>
          <linearGradient id="fadeUp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="roadFade">
            <rect x="0" y={HORIZON} width={W} height={H - HORIZON} fill="url(#fadeUp)" />
          </mask>
        </defs>
        <g mask="url(#roadFade)">
          <polygon points={`${sx(-3.8, FAR)},${sy(0, FAR)} ${sx(3.8, FAR)},${sy(0, FAR)} ${sx(3.8, NEAR)},${sy(0, NEAR)} ${sx(-3.8, NEAR)},${sy(0, NEAR)}`} fill="url(#road)" />
          {[-3.5, 3.5].map((x) => (
            <polygon key={x} points={quad(x, 0.05, NEAR, FAR)} fill="rgba(242,241,236,0.45)" />
          ))}
          {dashes.map((d, i) => (
            <React.Fragment key={i}>
              <polygon points={quad(0, 0.05, d.z1, d.z2)} fill="rgba(255,176,0,0.7)" />
              {[-1.75, 1.75].map((x) => <polygon key={x} points={quad(x, 0.035, d.z1, d.z2)} fill="rgba(242,241,236,0.25)" />)}
            </React.Fragment>
          ))}
        </g>
      </svg>
      {LAMPS.map((l, i) => {
        const z = ((((l.z0 - t * speed) % FAR) + FAR) % FAR) + 2;
        const x = sx(l.side * 5, z);
        const y = sy(6, z);
        const s = Math.min(46, 320 / z);
        if (x < -100 || x > W + 100 || y < -100) return null;
        return <div key={i} style={{position: 'absolute', left: x - s, top: y - s * 0.3, width: s * 2, height: s * 0.6, borderRadius: s, background: l.warm ? 'rgba(255,176,0,0.6)' : 'rgba(242,241,236,0.4)', filter: `blur(${Math.min(10, s / 5)}px)`, opacity: Math.min(1, (FAR - z) / 25)}} />;
      })}
      <div style={{position: 'absolute', left: 0, top: HORIZON - 1, width: W, height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,176,0,0.45), transparent)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 55%, transparent 45%, rgba(5,5,5,0.75) 100%)'}} />
    </AbsoluteFill>
  );
};
