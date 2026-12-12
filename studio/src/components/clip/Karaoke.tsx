import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';

/** [word, seconds from line start, highlight?] — timings from Whisper word timestamps on the clip. */
export type Sub = [string, number, boolean?];

/** Subtitles for official speech clips: the current chunk shows, words light up as spoken, highlights get an amber box. */
export const Karaoke: React.FC<{t: number; chunks: Sub[][]; x: number; y: number; w: number; size?: number}> = ({t, chunks, x, y, w, size = 52}) => {
  const current = chunks.filter((c) => t >= c[0][1] - 0.1).pop();
  if (!current) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.2, letterSpacing: -1, color: C.ink, textWrap: 'balance'}}>
      {current.map(([word, wt, hl], i) => {
        const shown = t >= wt - 0.05;
        const speaking = shown && t < (current[i + 1]?.[1] ?? wt + 0.6);
        return (
          <React.Fragment key={i}>
            <span style={{position: 'relative', display: 'inline-block', opacity: shown ? 1 : 0.18, color: hl && shown ? C.bg : C.ink, zIndex: 0, transform: `translateY(${shown ? 0 : 6}px)`}}>
              {hl && shown ? <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.05em', bottom: 0, background: BRAND.accent, zIndex: -1}} /> : null}
              {speaking && !hl ? <span style={{position: 'absolute', left: 0, right: 0, bottom: -6, height: 5, background: BRAND.accent}} /> : null}
              {word}
            </span>{' '}
          </React.Fragment>
        );
      })}
    </div>
  );
};
