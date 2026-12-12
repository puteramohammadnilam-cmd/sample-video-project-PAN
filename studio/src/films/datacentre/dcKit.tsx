import React from 'react';
import {Img, staticFile, useVideoConfig} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, blurFor, prog, speedOf} from '../../lib/motion';
import {AMBER} from '../waze/VizA';

// Shared bits for FOKUS Pusat Data: palette, the satellite camera and the small map furniture (pins, seal, chips).

export const PAPER = '#EDEBE4';
export const INK = '#151515';
export const RED = '#C24A1C';
export const WATER = '#5BB8E6';
export const X = 72;
export const WW = W - 144;

// ---------- satellite camera: the mosaic is placed by a centre point (mosaic px) and a scale; the screen centre is (540, 960) ----------
export type Cam = {cx: number; cy: number; s: number};
export const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({cx: a.cx + (b.cx - a.cx) * k, cy: a.cy + (b.cy - a.cy) * k, s: a.s + (b.s - a.s) * k});
export const camTransform = (c: Cam, sx = 540, sy = 960): string => `translate(${sx - c.cx * c.s}px, ${sy - c.cy * c.s}px) scale(${c.s})`;
export const toScreen = (c: Cam, x: number, y: number, sx = 540, sy = 960): [number, number] => [sx + (x - c.cx) * c.s, sy + (y - c.cy) * c.s];

/** Johor state seal in a round amber-ringed chip (silver emblem on dark). */
export const SealChip: React.FC<{size: number; k: number; style?: React.CSSProperties}> = ({size, k, style}) => (
  <div style={{position: 'absolute', width: size, height: size, borderRadius: size / 2, background: 'rgba(5,5,5,0.92)', border: `4px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${0.8 + 0.2 * k})`, ...style}}>
    <Img src={staticFile('datacentre/seal_johor.png')} style={{width: size * 0.68, height: size * 0.68, objectFit: 'contain'}} />
  </div>
);

/** Mono label on a dark chip. */
export const LabelChip: React.FC<{text: string; color?: string; border?: string; size?: number; dashed?: boolean; style?: React.CSSProperties}> = ({text, color = AMBER, border, size = 26, dashed, style}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: 1.5, lineHeight: 1, color, background: 'rgba(5,5,5,0.94)', border: `3px ${dashed ? 'dashed' : 'solid'} ${border ?? color}`, padding: '8px 14px', whiteSpace: 'nowrap', textTransform: 'uppercase', ...style}}>{text}</div>
);

/** Map pin: amber marker that drops in, a ring that pulses once, a label chip above. (x, y) = the point on the ground. */
export const Pin: React.FC<{x: number; y: number; t: number; at: number; label: string; color?: string; size?: number}> = ({x, y, t, at, label, color = AMBER, size = 26}) => {
  const k = prog(t, at, at + 0.5, ARRIVE);
  if (k <= 0) return null;
  const ring = prog(t, at + 0.35, at + 1.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, k * 3)}}>
      <div style={{position: 'absolute', left: -50, top: -50, width: 100, height: 100, borderRadius: 50, border: `4px solid ${color}`, opacity: ring > 0 && ring < 1 ? 0.8 * (1 - ring) : 0, transform: `scale(${0.3 + 0.9 * ring})`}} />
      <div style={{transform: `translateY(${-70 * (1 - k)}px)`}}>
        <div style={{position: 'absolute', left: -15, top: -15, width: 30, height: 30, borderRadius: 15, background: color, border: `5px solid ${C.bg}`, boxSizing: 'border-box', boxShadow: `0 0 0 3px ${color}`}} />
        <div style={{position: 'absolute', left: 0, top: -60, transform: 'translateX(-50%)'}}>
          <LabelChip text={label} color={C.ink} border={color} size={size} />
        </div>
      </div>
    </div>
  );
};

/** Slow float on a held element so a still frame never looks frozen (a few px). */
export const useFloat = (t: number): string => `translate(${(Math.sin(t * 0.8) * 3).toFixed(2)}px, ${(Math.cos(t * 0.6) * 3).toFixed(2)}px)`;

/** Source line at the 22 px label floor, full ink on a dark backing so it reads over the moving plate. */
export const SourceLine: React.FC<{text: string; y: number; k: number; x?: number}> = ({text, y, k, x = X}) => (
  <div style={{position: 'absolute', left: x, top: y, maxWidth: WW, opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.2, lineHeight: 1.35, color: C.ink, textTransform: 'uppercase', background: 'rgba(5,5,5,0.85)', padding: '6px 12px', boxSizing: 'border-box'}}>{text}</div>
);

/** Vertical blur (px) for a RollingNumber of `size` px whose value follows `value(t)`. */
export const useRollBlur = (value: (u: number) => number, t: number, size: number): number => {
  const {fps} = useVideoConfig();
  return blurFor(speedOf(value, t, fps) * size, fps);
};
