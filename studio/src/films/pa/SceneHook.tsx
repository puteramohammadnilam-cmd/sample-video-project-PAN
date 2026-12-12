import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {CLIP, HOOK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Hook: opens ON the real MB clip (5.5 s), karaoke under it, then the official slide slides in as a document card, then the hook line.
// Karaoke timings (s after line start) from the clip's spoken words; 'dua setengah' = the '2' and '.5' words.
const WORDS: {w: string; s: number}[] = [
  {w: 'dua', s: 0.0}, {w: 'setengah', s: 0.62}, {w: 'bulan', s: 1.46}, {w: 'gaji', s: 2.0},
  {w: 'pada', s: 3.04}, {w: 'hujung', s: 3.54}, {w: 'Disember', s: 4.46}, {w: 'ini.', s: 5.0},
];
const END_ALL = 5.5;
const BOX = {left: 64, w: 850};
const VID_TOP = 316;
const VID_H = 440;
const CAP_TOP = 780;
const SLIDE = {top: 962, w: 850, crop: {x: 190, y: 260, w: 1540, h: 575}};
const SLIDE_H = Math.round((SLIDE.w * SLIDE.crop.h) / SLIDE.crop.w);
const T_SLIDE = 3.6;
const T_A = 0.4; // hook line reads from the start (first 4 s rule), under the clip
const HOOK_TOP = 962 + SLIDE_H + 30;

const wordEnd = (i: number): number => (i + 1 < WORDS.length ? WORDS[i + 1].s : END_ALL);

const Karaoke: React.FC<{lt: number}> = ({lt}) => (
  <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '62px', letterSpacing: -1}}>
    {WORDS.map((x, i) => {
      const on = lt >= x.s;
      const cur = on && lt < wordEnd(i);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
          {x.w}
          {i < WORDS.length - 1 ? ' ' : ''}
        </span>
      );
    })}
  </div>
);

const Video: React.FC<{a: number}> = ({a}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.round(a * fps)} layout="none">
      <OffthreadVideo src={staticFile(CLIP.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: VID_H, objectFit: 'cover'}} />
    </Sequence>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const vIn = rise(t, a, 0.4);
  const push = prog(lt, 0, 5.5);
  const sk = rise(t, a + T_SLIDE, 0.7);
  const sd = prog(lt, T_SLIDE, 8);
  const scx = BOX.w / SLIDE.crop.w; // slide scale: source px -> card px
  const sz = 1.0 + 0.06 * sd;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: BOX.left, top: VID_TOP, width: BOX.w, height: VID_H, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 40%', transform: `scale(${1 + 0.06 * push})`}}>
          <Video a={a} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 130, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 20, opacity: rise(t, a + 0.4), transform: `translateX(${(1 - rise(t, a + 0.4)) * -30}px)`, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.72)'}}>{CLIP.kicker}</div>
      </div>
      <Karaoke lt={lt} />
      <div style={{position: 'absolute', left: BOX.left, top: 930, opacity: sk, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{CLIP.slideLabel}</div>
      <div style={{position: 'absolute', left: BOX.left, top: SLIDE.top, width: BOX.w, height: SLIDE_H, overflow: 'hidden', background: '#ece6d8', opacity: sk, transform: `translateX(${(1 - sk) * 140}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
        <Img src={staticFile(CLIP.slide)} style={{position: 'absolute', left: -SLIDE.crop.x * scx, top: -SLIDE.crop.y * scx, width: 1920 * scx, height: 1080 * scx, transformOrigin: `${(SLIDE.crop.x + SLIDE.crop.w / 2) * scx}px ${(SLIDE.crop.y + SLIDE.crop.h / 2) * scx}px`, transform: `scale(${sz})`}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: HOOK_TOP, width: 850, opacity: rise(t, a + T_A, 0.3)}}>
        <Reveal text={HOOK.a} k={wordsK(t, a + T_A, HOOK.a, 4.2)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '56px', letterSpacing: -1.1, color: C.ink}} />
      </div>
      <Src text={CLIP.src} top={1500} o={rise(t, a + 0.6)} />
    </div>
  );
};
