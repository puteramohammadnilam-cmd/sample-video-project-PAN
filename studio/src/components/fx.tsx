import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, H, W} from '../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Film grain: four noise tiles from public/shared/grain, cycled every 2 frames, overlay-blended. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}}>
      <Img src={staticFile(`shared/grain/g${Math.floor(frame / 2) % 4}.png`)} style={{width: W, height: H}} />
    </AbsoluteFill>
  );
};

/** Slow-drifting hairline grid + vignette: gives a pure-graphics film some depth without images. */
/** panX: horizontal camera offset in px (motion grammar timeline slides); 0 = the original static columns. */
export const BgGrid: React.FC<{step?: number; color?: string; panX?: number}> = ({step = 120, color = '#141413', panX = 0}) => {
  const frame = useCurrentFrame();
  const off = (frame * 0.25) % step;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: Math.ceil(W / step) + 2}, (_, i) => (
          <line key={`v${i}`} x1={i * step - (panX % step)} y1={0} x2={i * step - (panX % step)} y2={H} stroke={color} strokeWidth={1} />
        ))}
        {Array.from({length: Math.ceil(H / step) + 2}, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * step - off} x2={W} y2={i * step - off} stroke={color} strokeWidth={1} />
        ))}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(5,5,5,0) 40%, rgba(5,5,5,0.85) 100%)'}} />
    </AbsoluteFill>
  );
};

const WIPE_BARS = 10;
const WIPE_IN_S = 0.32;

/** Bars slide in from alternating sides (like the logo's offset arms), cover at `at`, then slide out. */
export const StripeWipe: React.FC<{at: number; accent: string}> = ({at, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at - (WIPE_IN_S + 0.2) * fps || frame > at + (WIPE_IN_S + 0.2) * fps) return null;
  const barH = H / WIPE_BARS;
  return (
    <AbsoluteFill>
      {Array.from({length: WIPE_BARS}, (_, i) => {
        const d = i * 0.018 * fps;
        const cover = Math.min(
          interpolate(frame, [at - WIPE_IN_S * fps + d, at + d * 0.3], [0, 1], clamp),
          1 - interpolate(frame, [at + 0.06 * fps + d, at + WIPE_IN_S * fps + d], [0, 1], clamp),
        );
        const fromLeft = i % 2 === 0;
        const leaving = frame > at + 0.06 * fps + d;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: i * barH - 1, width: W, height: barH + 2, background: i === 6 ? accent : C.bg, transform: `scaleX(${cover})`, transformOrigin: fromLeft !== leaving ? '0 0' : '100% 0'}} />
        );
      })}
    </AbsoluteFill>
  );
};

export type Hit = {at: number; amp: number}; // frame, pixels

/** Decaying camera shake on impacts. Returns a CSS transform. */
export const useShake = (hits: Hit[]): string => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  let x = 0;
  let y = 0;
  let env = 0;
  hits.forEach((h) => {
    const t = (frame - h.at) / fps;
    if (t < 0 || t > 0.6) return;
    const e = Math.exp(-t * 7);
    env = Math.max(env, e);
    x += h.amp * e * Math.sin(t * 70);
    y += h.amp * 0.7 * e * Math.sin(t * 53 + 1.3);
  });
  return `translate(${x}px, ${y}px) scale(${1 + 0.02 * env})`;
};

/** Short white flash on big hits (3–4 frames). */
export const Flash: React.FC<{at: number[]; strength?: number}> = ({at, strength = 0.35}) => {
  const frame = useCurrentFrame();
  const o = Math.max(0, ...at.map((a) => interpolate(frame, [a - 1, a, a + 4], [0, strength, 0], clamp)));
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: '#FFFFFF', opacity: o, pointerEvents: 'none'}} />;
};
