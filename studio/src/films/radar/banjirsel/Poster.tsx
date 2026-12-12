// The real PRABN poster (JPS, 18 Nov 2026, 12.30 tengah hari) in a fixed paper frame; the camera inside it pushes in on the marked words.
// Poster pixel coordinates below are for public/radar/banjirsel/prabn.jpg (1600 x 1679, the 3827 x 4016 original scaled).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {AMBER, MONO} from '../ui';
import {DIM, INK} from './style';

export const POSTER_W = 1600;
export const POSTER_H = 1679;
export type View = {t: number; cx: number; cy: number; s: number}; // poster point (cx, cy) at the frame centre, scale s, from second t
export type Mark = {x: number; y: number; w: number; h: number; from: number; line?: boolean}; // highlight (line: thin underline)

const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, k)));
/** Interpolates the view keys with sine easing (scale in log space, so a push-in feels even). */
export const viewAt = (keys: View[], t: number) => {
  if (t <= keys[0].t) return keys[0];
  const i = keys.findIndex((k, j) => j > 0 && k.t > t);
  if (i < 0) return keys[keys.length - 1];
  const [a, b] = [keys[i - 1], keys[i]];
  const k = sine((t - a.t) / (b.t - a.t));
  return {t, cx: a.cx + (b.cx - a.cx) * k, cy: a.cy + (b.cy - a.cy) * k, s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * k)};
};

export const FRAME = {x: 40, y: 455, w: 1000, h: 185};

export const PosterFrame: React.FC<{T: number; keys: View[]; marks: Mark[]; k: number; frame?: typeof FRAME}> = ({T, keys, marks, k, frame = FRAME}) => {
  if (k <= 0) return null;
  const v = viewAt(keys, T);
  return (
    <div style={{position: 'absolute', left: frame.x, top: frame.y, width: frame.w, height: frame.h, overflow: 'hidden', background: '#F4F3EF', opacity: k, transform: `translateY(${(1 - k) * 14}px)`, boxShadow: '0 14px 32px rgba(0,0,0,0.55)', outline: `2px solid ${DIM}`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: POSTER_W, height: POSTER_H, transformOrigin: '0 0', transform: `translate(${frame.w / 2 - v.cx * v.s}px, ${frame.h / 2 - v.cy * v.s}px) scale(${v.s})`}}>
        <Img src={staticFile('radar/banjirsel/prabn.jpg')} style={{width: POSTER_W, height: POSTER_H, display: 'block'}} />
        {marks.map((m, i) => {
          const g = Math.min(1, Math.max(0, (T - m.from) / 0.4));
          if (g <= 0) return null;
          return m.line ? (
            <div key={i} style={{position: 'absolute', left: m.x, top: m.y, width: m.w * g, height: m.h, background: AMBER}} />
          ) : (
            <div key={i} style={{position: 'absolute', left: m.x, top: m.y, width: m.w * g, height: m.h, background: 'rgba(255,176,0,0.16)', outline: `3px solid ${AMBER}`}} />
          );
        })}
      </div>
    </div>
  );
};

/** Source tab over the frame's top edge. */
export const SourceTab: React.FC<{k: number; text: string; frame?: typeof FRAME}> = ({k, text, frame = FRAME}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: frame.x, top: frame.y - 34, opacity: k, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: INK, background: 'rgba(5,5,5,0.85)', padding: '3px 12px'}}>{text}</div>
  ) : null;
