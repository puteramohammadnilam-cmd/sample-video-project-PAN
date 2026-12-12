import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ACCENT, clamp, ease, smooth} from './hud';

export type Rect = {x: number; y: number; w: number; h: number};
export type Mark = Rect & {t: number; amber?: boolean; label?: string};
const PAGE_W = 1786; // official PDFs are rendered at 3x (A4 = 1786 px wide)

/**
 * A strip of an official page floating in 3D, settling flat. Zoomed for phone legibility (s), it pans from the
 * row label (left) to the figures (right) before the marks sweep in: amber = highlighter, otherwise an ink outline.
 */
export const DocStrip: React.FC<{t: number; src: string; crop: Rect; marks: Mark[]; y: number; credit: string; s?: number; pageW?: number}> = ({t, src, crop, marks, y, credit, s = 1.2, pageW = PAGE_W}) => {
  const k = ease(t, 0, 0.6);
  const w = W - 144;
  const panEnd = Math.min(...marks.map((m) => m.t)) - 0.05;
  const left = crop.x + (crop.x + crop.w - w / s - crop.x) * smooth(t, 0.35, panEnd);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: y, width: w, height: crop.h * s, perspective: 1600}}>
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', opacity: k, transform: `rotateX(${18 * (1 - k)}deg) rotateY(${-10 * (1 - k)}deg) translateY(${(1 - k) * 60}px)`}}>
          <Img src={staticFile(src)} style={{position: 'absolute', left: -left * s, top: -crop.y * s, width: pageW * s}} />
          {marks.map((m, i) => {
            const sw = interpolate(t, [m.t, m.t + 0.35], [0, 1], clamp);
            if (sw <= 0) return null;
            const box = {left: (m.x - left - 8) * s, top: (m.y - crop.y - 6) * s, height: (m.h + 12) * s};
            return m.amber ? (
              <div key={i} style={{position: 'absolute', ...box, width: (m.w + 16) * s * sw, background: ACCENT, mixBlendMode: 'multiply'}} />
            ) : (
              <div key={i} style={{position: 'absolute', ...box, width: (m.w + 16) * s, border: `3px solid ${C.bg}`, opacity: sw}} />
            );
          })}
        </div>
        {marks.map((m, i) =>
          m.label && t >= m.t ? (
            <div key={i} style={{position: 'absolute', left: (m.x - left - 8) * s, top: -34, background: m.amber ? ACCENT : C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 18, padding: '2px 8px', opacity: interpolate(t, [m.t, m.t + 0.2], [0, 1], clamp)}}>{m.label}</div>
          ) : null,
        )}
      </div>
      <div style={{position: 'absolute', left: 72, top: y + crop.h * s + 10, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: k}}>{credit}</div>
    </>
  );
};
