import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {HOOK} from './data';
import {Kicker, Reveal, env, rise, wordsK} from './ui';

// Hook: Codex key plate, slow push toward the key, paper price tag swings in from the key ring.
// Local timeline (s after line start): a 0.3, tag drops 1.0 and settles ~3.5, b 4.6, label 0.8.
const IMG = {file: 'pkj/gen/key.png', w: 941, h: 1672};
const SC = 1080 / IMG.w; // plate scaled to the 1080 frame (1.148), height 1919
const PIVOT = {x: 212, y: 1190}; // ring, canvas px
const KEY_ORIGIN = '330px 1300px';
const T_TAG = 1.0;
const T_A = 0.3;
const T_B = 4.6;

/** Paper luggage tag, hung by a short string from (0,0); the tag body hangs below. Size scales with `s`. */
export const PriceTag: React.FC<{s?: number; swing?: number}> = ({s = 1, swing = 0}) => {
  const W = 270 * s, H = 190 * s, STR = 70 * s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: '0 0', transform: `rotate(${swing}deg)`}}>
      <div style={{position: 'absolute', left: -2, top: 0, width: 4 * s, height: STR + 8 * s, background: '#cbb88a', transform: 'translateX(-1px)'}} />
      <div
        style={{
          position: 'absolute', left: -W / 2, top: STR, width: W, height: H, boxSizing: 'border-box', background: '#e7dcc2',
          clipPath: `polygon(${30 * s}px 0, ${W - 30 * s}px 0, ${W}px ${30 * s}px, ${W}px ${H}px, 0 ${H}px, 0 ${30 * s}px)`,
          boxShadow: '0 18px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div style={{position: 'absolute', top: 14 * s, left: W / 2 - 9 * s, width: 18 * s, height: 18 * s, borderRadius: '50%', background: '#2a2118', boxShadow: 'inset 0 0 0 3px #9a8559'}} />
        <div style={{marginTop: 22 * s, fontFamily: SANS, fontWeight: 800, fontSize: 58 * s, letterSpacing: -2, lineHeight: 1, color: '#1b1710'}}>RM5,000</div>
        <div style={{marginTop: 10 * s, fontFamily: MONO, fontWeight: 500, fontSize: 22 * s, letterSpacing: 3, color: '#6b3f00'}}>SEKALI BAYAR</div>
      </div>
    </div>
  );
};

/** Damped pendulum: starts at +34 deg, settles in about 2.5 s, keeps a faint sway. */
const swingAt = (lt: number): number => {
  const s = Math.max(0, lt - T_TAG);
  return 34 * Math.exp(-1.7 * s) * Math.cos(2 * Math.PI * 0.85 * s) + 0.8 * Math.sin(lt * 1.3);
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const push = prog(lt, 0, 8.5);
  const scale = 1.02 + 0.2 * push;
  const drop = rise(t, a + T_TAG, 0.45);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, overflow: 'hidden', background: C.bg}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: KEY_ORIGIN, transform: `scale(${scale}) translate(${-push * 14}px, ${-push * 10}px)`}}>
        <Img src={staticFile(IMG.file)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: Math.round(IMG.h * SC)}} />
        <div style={{position: 'absolute', left: PIVOT.x, top: PIVOT.y, opacity: drop, transform: `translateY(${(1 - drop) * -140}px)`}}>
          <PriceTag s={0.85} swing={swingAt(lt)} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 900, background: 'linear-gradient(to bottom, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.82) 62%, rgba(5,5,5,0) 100%)'}} />
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <TextBlock text={HOOK.a} hot={HOOK.hotA} top={340} k={wordsK(t, a + T_A, HOOK.a)} size={60} />
      <TextBlock text={HOOK.b} hot={HOOK.hotB} top={700} k={wordsK(t, a + T_B, HOOK.b)} size={52} o={rise(t, a + T_B, 0.3)} />
      <div style={{position: 'absolute', left: 64, top: 1484, opacity: rise(t, a + 0.8) * 0.9, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.78)', padding: '6px 12px'}}>{HOOK.label}</div>
    </div>
  );
};

const TextBlock: React.FC<{text: string; hot: string[]; top: number; k: number; size: number; o?: number}> = ({text, hot, top, k, size, o = 1}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, opacity: o}}>
    <Reveal text={text} k={k} hot={hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: `${Math.round(size * 1.18)}px`, letterSpacing: -size * 0.025, color: C.ink}} />
  </div>
);
void BRAND;
