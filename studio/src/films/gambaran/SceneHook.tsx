import React from 'react';
import {OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {CLIP, HOOK} from './data';
import {Kicker, SRC, Say, Src, env, rise, wordsK} from './ui';

// Flip to true once public/gambaran/clip.mp4 exists. Until then a dark placeholder fills the same box.
export const HAS_CLIP = true;
/** Karaoke timings (s after the line start), from the clip agent; "ringgit" was not detected, placed at about 7.2 s. */
export const WORDS: {w: string; s: number}[] = [
  {w: 'Pertama', s: 0.0}, {w: 'kalinya', s: 0.76}, {w: 'dalam', s: 1.28}, {w: 'sejarah', s: 1.6}, {w: 'negeri,', s: 2.08},
  {w: 'hasil', s: 2.86}, {w: 'negeri', s: 3.26}, {w: 'akan', s: 4.5}, {w: 'mencecah', s: 4.92}, {w: '3', s: 5.94},
  {w: 'bilion', s: 6.62}, {w: 'ringgit', s: 7.2}, {w: 'pada', s: 7.9}, {w: 'penghujung', s: 8.46}, {w: 'tahun', s: 9.1}, {w: 'ini.', s: 9.3},
];
const END_ALL = 9.5;

const BOX = {left: 64, w: 850};
const VID_TOP = 322;
const VID_H = 440;
const CAP_TOP = 842;
const HOT_TOP = 1050;
const wordEnd = (i: number): number => (i + 1 < WORDS.length ? WORDS[i + 1].s : END_ALL);

const Karaoke: React.FC<{lt: number}> = ({lt}) => (
  <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '54px', letterSpacing: -0.7}}>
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
  if (!HAS_CLIP) return null;
  return (
    <Sequence from={Math.round(a * fps)} layout="none">
      <OffthreadVideo src={staticFile(CLIP.file)} startFrom={0} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: VID_H, objectFit: 'cover'}} />
    </Sequence>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b, 0.2);
  const lt = t - a;
  const vIn = rise(t, a, 0.4);
  const drift = prog(lt, 0, 9);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: BOX.left, top: VID_TOP, width: BOX.w, height: VID_H, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
        {!HAS_CLIP ? <div style={{position: 'absolute', inset: -40, background: `radial-gradient(ellipse at ${35 + drift * 30}% 40%, #26241f 0%, #0c0c0b 70%)`}} /> : null}
        <Video a={a} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 22, opacity: rise(t, a + 0.4), transform: `translateX(${(1 - rise(t, a + 0.4)) * -30}px)`, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{CLIP.kicker}</div>
      </div>
      <div style={{position: 'absolute', left: BOX.left, top: VID_TOP + VID_H + 14, width: BOX.w, opacity: rise(t, a + 0.5), fontFamily: MONO, fontSize: 22, lineHeight: '28px', letterSpacing: 1.2, color: SRC}}>{CLIP.slideLabel}</div>
      <Karaoke lt={lt} />
      <Say text={HOOK.a} top={HOT_TOP} k={wordsK(lt, 0.05, HOOK.a, 9)} size={48} weight={800} hot={HOOK.hot} />
      <Src text={CLIP.src} top={1330} o={rise(t, a + 0.6)} />
    </div>
  );
};
