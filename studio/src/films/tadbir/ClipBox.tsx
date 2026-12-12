import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {LEAVE, prog} from '../../lib/motion';
import type {ClipSpec} from './data';
import {rise} from './ui';

export const BOX_W = 850;
export const BOX_H = 440; // 1.93:1, same as the 1700x880 cut

const Karaoke: React.FC<{clip: ClipSpec; ct: number; top: number}> = ({clip, ct, top}) => {
  const {words, end} = clip;
  return (
    <div style={{position: 'absolute', left: 64, top, width: BOX_W, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '54px', letterSpacing: -0.7}}>
      {words.map((x, i) => {
        const on = ct >= x.s;
        const cur = on && ct < (i + 1 < words.length ? words[i + 1].s : end);
        return (
          <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
            {x.w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Real clip window with a name chip and karaoke words under it. a = line start (s), ct = clip time (s since the clip started at a + v0).
 * The box leaves `exitAt` s after the clip ends (the Sequence is exactly as long as the file), the karaoke stays.
 */
export const ClipBox: React.FC<{clip: ClipSpec; t: number; a: number; top: number; karaokeTop: number; exitGap?: number; fadeText?: boolean}> = ({clip, t, a, top, karaokeTop, exitGap = 0, fadeText = false}) => {
  const {fps} = useVideoConfig();
  const ct = t - a - clip.v0;
  const vIn = rise(t, a + clip.v0 - 0.2, 0.5);
  const out = prog(ct, clip.end + exitGap, clip.end + exitGap + 0.5, LEAVE);
  const o = vIn * (1 - out);
  const frames = Math.ceil(clip.end * fps) + 1;
  return (
    <>
      <div style={{position: 'absolute', left: 64, top, width: BOX_W, height: BOX_H, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: o, transform: `translateY(${(1 - vIn) * 30 - out * 24}px)`}}>
        {ct > 1 ? <Img src={staticFile(clip.file.replace('.mp4', '_end.jpg'))} style={{position: 'absolute', left: 0, top: 0, width: BOX_W, height: BOX_H, objectFit: 'cover'}} /> : null}
        <Sequence from={Math.round((a + clip.v0) * fps)} durationInFrames={frames} layout="none">
          <OffthreadVideo src={staticFile(clip.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX_W, height: BOX_H, objectFit: 'cover'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 20, opacity: rise(t, a + clip.v0 + 0.4), borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{clip.chip}</div>
      </div>
      <div style={{opacity: rise(t, a + clip.v0, 0.3) * (fadeText ? 1 - out : 1)}}>
        <Karaoke clip={clip} ct={ct} top={karaokeTop} />
      </div>
    </>
  );
};
