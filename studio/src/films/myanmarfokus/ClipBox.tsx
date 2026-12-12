import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {rise} from '../pa/ui';

export type Crop = {x0: number; y0: number; x1: number; y1: number};

/** Karaoke of the spoken words: heard words lit, the current one amber, the rest grey. */
export const Karaoke: React.FC<{words: {w: string; s: number}[]; end: number; lt: number; size?: number}> = ({words, end, lt, size = 38}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, textShadow: '0 2px 8px rgba(5,5,5,0.95)', fontSize: size, lineHeight: `${Math.round(size * 1.26)}px`, letterSpacing: -0.6}}>
    {words.map((x, i) => {
      const on = lt >= x.s;
      const cur = on && lt < (i + 1 < words.length ? words[i + 1].s : end);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#a8a39a'}}>
          {x.w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      );
    })}
  </div>
);

/** The real clip cropped to `crop` (source pixels) in a w-wide window. The clip holds its last frame (`endImg`). Karaoke sits on a gradient inside the window. */
export const ClipBox: React.FC<{file: string; endImg: string; crop: Crop; srcW?: number; srcH?: number; t: number; a: number; len: number; top: number; left?: number; w: number; o?: number; words: {w: string; s: number}[]; lt: number; kSize?: number}> = ({file, endImg, crop, srcW = 1920, srcH = 1080, t, a, len, top, left = 64, w, o = 1, words, lt, kSize = 38}) => {
  const {fps} = useVideoConfig();
  const s = w / (crop.x1 - crop.x0);
  const h = Math.round((crop.y1 - crop.y0) * s);
  const media: React.CSSProperties = {position: 'absolute', left: -crop.x0 * s, top: -crop.y0 * s, width: srcW * s, height: srcH * s};
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: rise(t, a, 0.4) * o}}>
      <Img src={staticFile(endImg)} style={media} />
      <Sequence from={Math.round(a * fps)} durationInFrames={Math.ceil(len * fps)} layout="none">
        <OffthreadVideo src={staticFile(file)} muted={false} style={media} />
      </Sequence>
      {words.length ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 240, background: 'linear-gradient(to top, rgba(5,5,5,0.95), rgba(5,5,5,0))'}} />
          <div style={{position: 'absolute', left: 22, right: 22, bottom: 16}}>
            <Karaoke words={words} end={len} lt={lt} size={kSize} />
          </div>
        </>
      ) : null}
    </div>
  );
};
