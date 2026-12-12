import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {CLIP, HOOK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Hook (line H): the Menteri Besar says the line himself (real clip, 6.3 s), headline readable from 0.5 s, spoken words lit as he says them.
// Local timeline (s after line start): headline 0.1 to 1.9, clip 0 to 6.3, still of the last frame held to the end with a slow push.
const BOX = {left: 64, w: 850, h: 440, top: 720};
const HEAD_TOP = 330;
const CAP_TOP = 1190;
const END_ALL = CLIP.len + 0.1;

const wordEnd = (i: number): number => (i + 1 < CLIP.words.length ? CLIP.words[i + 1].s : END_ALL);

const Karaoke: React.FC<{lt: number; o: number}> = ({lt, o}) => (
  <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP, width: BOX.w, opacity: o, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '58px', letterSpacing: -0.8}}>
    {CLIP.words.map((x, i) => {
      const on = lt >= x.s;
      const cur = on && lt < wordEnd(i);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
          {x.w}
          {i < CLIP.words.length - 1 ? ' ' : ''}
        </span>
      );
    })}
  </div>
);

const Clip: React.FC<{a: number}> = ({a}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.round(a * fps)} durationInFrames={Math.round(CLIP.len * fps)} layout="none">
      <OffthreadVideo src={staticFile(CLIP.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} />
    </Sequence>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const push = prog(lt, 0, b - a);
  const still = prog(lt, CLIP.len - 0.05, CLIP.len + 0.15);
  const dim = 1 - 0.3 * prog(lt, CLIP.len + 0.2, CLIP.len + 1.0);
  const vIn = rise(t, a + 0.1, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: HEAD_TOP, width: 850}}>
        <Reveal text={HOOK.line} k={wordsK(lt, 0.1, HOOK.line, 8)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: '72px', letterSpacing: -1.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn, transform: `translateY(${(1 - vIn) * 30}px)`}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '60% 40%', transform: `scale(${1.0 + 0.06 * push})`, filter: `brightness(${dim})`}}>
          <Clip a={a} />
          <Img src={staticFile(CLIP.still)} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover', opacity: still}} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'linear-gradient(to top, rgba(5,5,5,0.9), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 20, opacity: rise(t, a + 0.5), transform: `translateX(${(1 - rise(t, a + 0.5)) * -30}px)`, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{CLIP.kicker}</div>
      </div>
      <Karaoke lt={lt} o={rise(t, a + 0.3, 0.4)} />
      <Src text={CLIP.src} top={CAP_TOP + 190} o={rise(t, a + 0.8)} />
      <div style={{position: 'absolute', left: 64, top: 1484, opacity: rise(t, a + 0.8) * 0.9, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.78)', padding: '6px 12px'}}>{HOOK.label}</div>
    </div>
  );
};
