import React from 'react';
import {OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {CLIP, HOOK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Hook: the Menteri Besar's own words (clip, MB's face in the box), headline first, karaoke under the video, amount chip when he says it.
// Karaoke timings (s after line start): Whisper medium on public/kesihatan/clip.mp4 (tools/words.py, 19 Nov 2026), "kesemua" as heard, amount spoken "tiga perpuluhan lapan juta".
const WORDS: {w: string; s: number}[] = [
  {w: 'Ubat', s: 0.0}, {w: 'melalui', s: 0.9}, {w: 'pos', s: 1.57}, {w: 'di', s: 3.19}, {w: 'kesemua', s: 3.38}, {w: 'fasiliti', s: 4.0},
  {w: 'hospital', s: 4.54}, {w: 'dan', s: 5.08}, {w: 'klinik', s: 5.48}, {w: 'kesihatan,', s: 6.38}, {w: 'tiga', s: 7.02}, {w: 'perpuluhan', s: 7.3},
  {w: 'lapan', s: 8.0}, {w: 'juta.', s: 8.9},
];
const END_ALL = 9.37;
const BOX = {left: 64, w: 850, h: 440, top: 650};
const T_AMT = 7.0;

const wordEnd = (i: number): number => (i + 1 < WORDS.length ? WORDS[i + 1].s : END_ALL);

const Karaoke: React.FC<{lt: number}> = ({lt}) => (
  <div style={{position: 'absolute', left: BOX.left, top: 1130, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '54px', letterSpacing: -0.7}}>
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

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const {fps} = useVideoConfig();
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const vIn = rise(t, a, 0.5);
  const zoom = 1 + 0.03 * prog(lt, 0, 9.4);
  const amt = ARRIVE(prog(lt, T_AMT, T_AMT + 0.4));
  const pop = STAMP(prog(lt, T_AMT, T_AMT + 0.5));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850}}>
        <Reveal text={HOOK.a} k={wordsK(lt, 0.3, HOOK.a, 4)} hot={HOOK.hotA} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
        <Sequence from={Math.round(a * fps)} layout="none">
          <OffthreadVideo src={staticFile(CLIP.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: '50% 40%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 22, opacity: rise(t, a + 0.5), transform: `translateX(${(1 - rise(t, a + 0.5)) * -30}px)`, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{CLIP.kicker}</div>
      </div>
      <Karaoke lt={lt} />
      <div style={{position: 'absolute', left: 64, top: 1335, display: 'flex', alignItems: 'center', gap: 22, opacity: amt, transform: `translateY(${(1 - amt) * 24}px) scale(${0.9 + 0.1 * pop})`, transformOrigin: '0 50%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, letterSpacing: -2, color: BRAND.onAccent, background: BRAND.accent, padding: '12px 22px'}}>{CLIP.amount}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '46px', color: C.ink, width: 400}}>{CLIP.amountNote}</div>
      </div>
      <Src text={CLIP.src} top={1450} o={rise(t, a + 0.8)} />
    </div>
  );
};
