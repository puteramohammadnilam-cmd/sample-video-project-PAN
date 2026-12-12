import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, LAYOUT, W} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';
import {Slot, useBeat} from '../lib/timeline';

const FADE_F = 9;

/** Caption = narration, word for word. Fades between lines, no karaoke. */
export const Caption: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  return (
    <AbsoluteFill>
      {slots.map((s, i) => {
        const next = slots[i + 1];
        // fully gone before the next caption starts fading in, so two lines never overlap
        const hideAt = next ? Math.min(next.start - FADE_F, s.end + 0.9 * fps) : s.end + fps;
        if (frame < s.start - FADE_F || frame > hideAt + FADE_F) return null;
        const o = Math.min(
          interpolate(frame, [s.start - FADE_F, s.start], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          interpolate(frame, [hideAt - FADE_F, hideAt], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        );
        return (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              top: LAYOUT.captionY,
              left: 110,
              width: W - 220,
              textAlign: 'center',
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 44,
              lineHeight: 1.22,
              letterSpacing: -0.4,
              color: C.ink,
              opacity: o,
              textWrap: 'balance',
            }}
          >
            {s.line.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Chapter label + mono source line, top left. Crossfades only when the text changes. */
export const Masthead: React.FC = () => {
  const {frame, slots} = useBeat();
  const runs = (key: 'label' | 'source') => {
    const out: {text: string; start: number; end: number}[] = [];
    slots.forEach((s: Slot) => {
      const text = s.line[key] ?? '';
      const last = out[out.length - 1];
      if (last && last.text === text) last.end = s.end;
      else out.push({text, start: s.start, end: s.end});
    });
    out.forEach((r, i) => (r.end = out[i + 1]?.start ?? r.end + 120));
    return out;
  };
  const show = (r: {start: number; end: number}) =>
    Math.min(
      interpolate(frame, [r.start - 12, r.start + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      interpolate(frame, [r.end - 10, r.end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    );
  return (
    <AbsoluteFill>
      {runs('label').map((r) =>
        r.text ? (
          <div key={`l${r.start}`} style={{position: 'absolute', top: LAYOUT.labelY, left: LAYOUT.gutter, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink, opacity: show(r)}}>
            {r.text.toUpperCase()}
          </div>
        ) : null,
      )}
      {runs('source').map((r) =>
        r.text ? (
          <div key={`s${r.start}`} style={{position: 'absolute', top: LAYOUT.labelY + 40, left: LAYOUT.gutter, width: W - 2 * LAYOUT.gutter, fontFamily: MONO, fontSize: 17, lineHeight: 1.45, letterSpacing: 0.6, color: C.mid, opacity: show(r), textTransform: 'uppercase'}}>
            {r.text}
          </div>
        ) : null,
      )}
    </AbsoluteFill>
  );
};

/** AI-assistance disclosure, first seconds only. */
export const Disclosure: React.FC<{text: string}> = ({text}) => {
  const {frame, fps} = useBeat();
  const o = interpolate(frame, [0.2 * fps, 0.8 * fps, 4.6 * fps, 5.6 * fps], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', top: LAYOUT.disclosureY, left: 110, width: W - 220, textAlign: 'center', fontFamily: SANS, fontSize: 21, lineHeight: 1.4, color: C.mid, opacity: o * 0.85}}>
      {text}
    </div>
  );
};
