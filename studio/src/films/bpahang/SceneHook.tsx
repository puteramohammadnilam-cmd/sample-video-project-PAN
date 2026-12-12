import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {CLIP_END, CLIP_WORDS, HOOK} from './data';
import {Kicker, Src, env, rise} from './ui';

// Hook (numbers first): the real MB clip (split screen: MB left, official slide right) with karaoke of the spoken words,
// and the three-line hook under it from the first second.
const BOX = {left: 64, w: 850, h: 478, top: 316};
const CAP_TOP = 858;
const HOOK_TOP = 1070;
const wordEnd = (i: number): number => (i + 1 < CLIP_WORDS.length ? CLIP_WORDS[i + 1].s : CLIP_END);

const Video: React.FC<{a: number}> = ({a}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.round(a * fps)} layout="none">
      <OffthreadVideo src={staticFile(HOOK.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} />
    </Sequence>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const push = prog(lt, 0, CLIP_END);
  const zoom = ARRIVE(prog(lt, 7.2, 9.2)); // after the clip: push in on the slide half
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: rise(t, a, 0.4)}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${50 + 50 * zoom}% ${50 - 5 * zoom}%`, transform: `scale(${1 + 0.035 * push + 0.85 * zoom})`}}>
          {lt < 7.3 ? <Video a={a} /> : <Img src={staticFile('bpahang/freeze.png')} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} />}
        </div>
      </div>
      <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP - 46, opacity: rise(t, a + 0.4), fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, color: C.mid}}>{HOOK.clipLabel}</div>
      <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '56px', letterSpacing: -0.9, opacity: rise(t, a + 0.2)}}>
        {CLIP_WORDS.map((x, i) => {
          const on = lt >= x.s;
          const cur = on && lt < wordEnd(i);
          return (
            <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
              {x.w}
              {i < CLIP_WORDS.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: HOOK_TOP, width: 850}}>
        {HOOK.rows.map((r, i) => {
          const k = rise(t, a + 0.5 + i * 0.6, 0.4);
          return (
            <div key={i} style={{opacity: k, transform: `translateY(${(1 - k) * 22}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: '114px', letterSpacing: -3.2, color: i < 2 ? BRAND.accent : C.ink}}>{r}</div>
          );
        })}
      </div>
      <Src text={HOOK.src} top={1500} o={rise(t, a + 0.6)} />
    </div>
  );
};
