import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile} from 'remotion';
import {C, H, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {RED} from './Graphics';

export const TEXT_RED = '#FF4A3D'; // RED lifted for text contrast on near-black
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const CHAPTERS = [
  {from: 'L02', label: 'Kenapa Sepang'},
  {from: 'L03', label: 'Siapa bayar'},
  {from: 'L07', label: 'Penonton dan bas'},
  {from: 'L13', label: 'Masa depan'},
] as const;
const CHAPTERS_END = 'L15';

/** "02 / 04 · SIAPA BAYAR" + four progress segments, top-left. Tells viewers how much is left. */
export const Chapters: React.FC = () => {
  const {frame, at, window} = useBeat();
  return (
    <>
      {CHAPTERS.map((c, i) => {
        const from = at(c.from);
        const to = at(CHAPTERS[i + 1]?.from ?? CHAPTERS_END);
        const o = window(from + 6, to, 0.3);
        if (o <= 0) return null;
        const within = interpolate(frame, [from, to], [0, 1], clamp);
        return (
          <div key={c.from} style={{position: 'absolute', left: 72, top: 244, opacity: o}}>
            <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>
              <span style={{color: TEXT_RED}}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{color: C.mid}}> / {String(CHAPTERS.length).padStart(2, '0')} · </span>
              {c.label}
            </div>
            <div style={{display: 'flex', gap: 6, marginTop: 10}}>
              {CHAPTERS.map((_, j) => (
                <div key={j} style={{width: 44, height: 3, background: C.dim, overflow: 'hidden'}}>
                  <div style={{width: '100%', height: '100%', background: j < i ? C.ink : TEXT_RED, transform: `scaleX(${j < i ? 1 : j === i ? within : 0})`, transformOrigin: '0 0'}} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

/** Opening red tail-light streak, synced with the engine pass-by. */
export const Streak: React.FC = () => {
  const {frame, fps} = useBeat();
  const streak = (delayS: number, y: number, h: number, alpha: number) => {
    const t = interpolate(frame, [(0.35 + delayS) * fps, (1.15 + delayS) * fps], [0, 1], clamp);
    if (t <= 0 || t >= 1) return null;
    const x = interpolate(t, [0, 1], [-1300, W + 200]);
    return (
      <div key={delayS} style={{position: 'absolute', left: 0, top: y, width: 1100, height: h, opacity: alpha, transform: `translateX(${x}px)`, background: `linear-gradient(90deg, rgba(225,6,0,0) 0%, rgba(225,6,0,0.55) 65%, ${RED} 92%, #FFE9E6 100%)`}} />
    );
  };
  return (
    <AbsoluteFill>
      {streak(0, 1196, 26, 0.18)}
      {streak(0, 1204, 8, 1)}
      {streak(0.08, 1236, 4, 0.7)}
    </AbsoluteFill>
  );
};

/** Coded rain over the opening wet-track shot (and its loop return). */
export const Rain: React.FC<{total: number}> = ({total}) => {
  const {frame, fps, at, end, window} = useBeat();
  const o = Math.max(window(-10, at('L02', 0.3), 0.4), interpolate(frame, [total - 1.4 * fps, total], [0, 1], clamp));
  if (o <= 0) return null;
  const sec = frame / fps;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
      {Array.from({length: 150}, (_, i) => {
        const speed = 2000 + 900 * random(`s${i}`);
        const len = 40 + 60 * random(`l${i}`);
        const x = W * random(`x${i}`);
        const y = ((random(`p${i}`) * (H + 300) + sec * speed) % (H + 300)) - 150;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.12} y2={y + len} stroke="#F2F1EC" strokeWidth={1.4} opacity={0.12 + 0.22 * random(`a${i}`)} />;
      })}
    </svg>
  );
};

/** Film grain: four pre-made noise tiles cycled, overlay-blended. */
export const Grain: React.FC = () => {
  const {frame} = useBeat();
  const i = Math.floor(frame / 2) % 4;
  return (
    <AbsoluteFill style={{mixBlendMode: 'overlay', opacity: 0.09, pointerEvents: 'none'}}>
      <Img src={staticFile(`f1sepang/grain/g${i}.png`)} style={{width: W, height: H}} />
    </AbsoluteFill>
  );
};

const WIPE_BARS = 10;
const WIPE_IN_S = 0.32;

/** Chapter transition: bars slide in from alternating sides (like the logo's offset arms), then out. */
export const StripeWipes: React.FC = () => {
  const {frame, fps, at} = useBeat();
  const barH = H / WIPE_BARS;
  return (
    <>
      {CHAPTERS.map((c) => {
        const mid = at(c.from);
        if (frame < mid - (WIPE_IN_S + 0.2) * fps || frame > mid + (WIPE_IN_S + 0.2) * fps) return null;
        return (
          <AbsoluteFill key={c.from}>
            {Array.from({length: WIPE_BARS}, (_, i) => {
              const d = i * 0.018 * fps;
              const cover = Math.min(
                interpolate(frame, [mid - WIPE_IN_S * fps + d, mid + d * 0.3], [0, 1], clamp),
                1 - interpolate(frame, [mid + 0.06 * fps + d, mid + WIPE_IN_S * fps + d], [0, 1], clamp),
              );
              const fromLeft = i % 2 === 0;
              const leaving = frame > mid + 0.06 * fps + d;
              const origin = fromLeft !== leaving ? '0 0' : '100% 0';
              return (
                <div key={i} style={{position: 'absolute', left: 0, top: i * barH - 1, width: W, height: barH + 2, background: i === 6 ? RED : C.bg, transform: `scaleX(${cover})`, transformOrigin: origin}} />
              );
            })}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

type Hit = {line: string; atS: number; amp: number};
const HITS: Hit[] = [
  {line: 'L01', atS: 0.55, amp: 9},
  {line: 'L03', atS: 0, amp: 14},
  {line: 'L04', atS: 4.5, amp: 10},
  {line: 'L13', atS: 0, amp: 10},
];

/** Decaying camera shake on impacts. Returns a CSS transform. */
export const useShake = (): string => {
  const {frame, fps, at} = useBeat();
  let x = 0;
  let y = 0;
  let env = 0;
  HITS.forEach((h) => {
    const t = (frame - at(h.line, h.atS)) / fps;
    if (t < 0 || t > 0.6) return;
    const e = Math.exp(-t * 7);
    env = Math.max(env, e);
    x += h.amp * e * Math.sin(t * 70);
    y += h.amp * 0.7 * e * Math.sin(t * 53 + 1.3);
  });
  return `translate(${x}px, ${y}px) scale(${1 + 0.02 * env})`;
};
