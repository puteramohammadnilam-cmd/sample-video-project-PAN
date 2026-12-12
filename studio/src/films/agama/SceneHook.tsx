import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {drift} from '../../lib/motion';
import {HOOK} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// H: the real clip (MB on screen, cropped from the 50/50 split), the hook line from 0.5 s, karaoke of the spoken words under it.
const BOX = {left: 64, w: 850, h: 440, top: 330};
const SAY_TOP = BOX.top + BOX.h + 40;
const KARA_TOP = SAY_TOP + 232;
const END_ALL = HOOK.clipEnd;
const wordEnd = (i: number): number => (i + 1 < HOOK.words.length ? HOOK.words[i + 1].s : END_ALL);

const Karaoke: React.FC<{ct: number}> = ({ct}) => (
  <div style={{position: 'absolute', left: BOX.left, top: KARA_TOP, width: BOX.w, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '52px', letterSpacing: -0.6}}>
    {HOOK.words.map((x, i) => {
      const on = ct >= x.s;
      const cur = on && ct < wordEnd(i);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
          {x.w}
          {i < HOOK.words.length - 1 ? ' ' : ''}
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
  const ct = lt - HOOK.lead;
  const vIn = rise(t, a + 0.1, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
        {ct > 1 ? <Img src={staticFile('agama/clipend.jpg')} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} /> : null}
        <Sequence from={Math.round((a + HOOK.lead) * fps)} layout="none">
          <OffthreadVideo src={staticFile(HOOK.file)} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: BOX.h, objectFit: 'cover'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 20, opacity: rise(t, a + 0.6), borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{HOOK.who}</div>
      </div>
      <Say text={HOOK.line} top={SAY_TOP} k={wordsK(lt, 0.5, HOOK.line, 3.4)} size={46} weight={800} hot={HOOK.hot} />
      <Karaoke ct={ct} />
      <Src text={HOOK.src} top={KARA_TOP + 120} o={rise(t, a + 1.0)} />
    </div>
  );
};
