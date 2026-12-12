import React from 'react';
import {OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {rise} from './ui';

export const BOX = {left: 64, w: 850, h: 440};

/** Karaoke of the spoken words: heard words lit, the current one amber, the rest grey. */
export const Karaoke: React.FC<{words: {w: string; s: number}[]; end: number; lt: number; top: number; size?: number}> = ({words, end, lt, top, size = 42}) => (
  <div style={{position: 'absolute', left: BOX.left, top, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: `${Math.round(size * 1.28)}px`, letterSpacing: -0.7}}>
    {words.map((x, i) => {
      const on = lt >= x.s;
      const cur = on && lt < (i + 1 < words.length ? words[i + 1].s : end);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
          {x.w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      );
    })}
  </div>
);

/** The real clip in a fixed 850x440 box (1.93:1), name tag bottom left. `t` absolute, `a` = clip start (s). */
export const ClipBox: React.FC<{file: string; t: number; a: number; top: number; who: string; o?: number}> = ({file, t, a, top, who, o = 1}) => {
  const {fps} = useVideoConfig();
  const vIn = rise(t, a, 0.4) * o;
  return (
    <div style={{position: 'absolute', left: BOX.left, top, width: BOX.w, height: BOX.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
      <Sequence from={Math.round(a * fps)} layout="none">
        <OffthreadVideo src={staticFile(file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} />
      </Sequence>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
      <div style={{position: 'absolute', left: 0, bottom: 20, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{who}</div>
    </div>
  );
};
