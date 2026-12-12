import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {PODIUM, Step} from './data';
import {Credit, Kicker, Loupe, Say, Src, SRC, env, rise, wordsK} from './ui';

// Podium (line PD): two steps rise from the floor, heights follow the money (RM13.5 and RM4.4 juta).
// Local timeline (s after line start): line 0.3, first step 1.0, second 1.8, loupe 4.4, all text in by 6.4.
const FLOOR = 1010;
const STEP_W = 415;
const GAP = 20;
const PX_PER_JUTA = 22;
const BLOCK_H = 176;
const ORDER: Step[] = [PODIUM.steps[0], PODIUM.steps[1]];
const RISE_AT: Record<number, number> = {1: 1.0, 2: 1.8, 3: 2.0};

const StepBlock: React.FC<{s: Step; i: number; lt: number}> = ({s, i, lt}) => {
  const h = Math.round(s.juta * PX_PER_JUTA);
  const k = ARRIVE(prog(lt, RISE_AT[s.place], RISE_AT[s.place] + 0.8));
  const tk = prog(lt, RISE_AT[s.place] + 0.5, RISE_AT[s.place] + 0.9);
  const first = s.place === 1;
  const left = 64 + i * (STEP_W + GAP);
  return (
    <>
      <div style={{position: 'absolute', left, top: FLOOR - h - 14 - BLOCK_H, width: STEP_W, height: BLOCK_H, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', opacity: tk, transform: `translateY(${(1 - tk) * 24}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: '34px', letterSpacing: -0.3, color: C.ink}}>{s.name}</div>
        <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 800, fontSize: first ? 44 : 46, lineHeight: '52px', letterSpacing: -1.2, color: first ? BRAND.accent : C.ink, whiteSpace: 'nowrap'}}>{s.rm}</div>
      </div>
      <div style={{position: 'absolute', left, top: FLOOR - h, width: STEP_W, height: h, transformOrigin: '50% 100%', transform: `scaleY(${k})`, background: first ? BRAND.accent : '#4a4a47', borderTop: `4px solid ${first ? '#ffd770' : '#8c8c88'}`, boxSizing: 'border-box', boxShadow: '0 20px 40px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflow: 'hidden'}}>
        {h > 60 ? <span style={{marginTop: 14, fontFamily: SANS, fontWeight: 800, fontSize: first ? 150 : 56, lineHeight: 1, color: first ? BRAND.onAccent : C.ink, transform: `scaleY(${1 / Math.max(k, 0.01)})`}}>{s.place}</span> : null}
      </div>
    </>
  );
};

export const PodiumScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={PODIUM.kicker} t={t} s={a} />
      <Say text={PODIUM.line} top={322} k={wordsK(lt, 0.3, PODIUM.line, 4.5)} size={52} weight={800} hot={PODIUM.hot} />
      {ORDER.map((s, i) => <StepBlock key={s.key} s={s} i={i} lt={lt} />)}
      <div style={{position: 'absolute', left: 64, top: FLOOR, width: 850, height: 6, background: C.mid, opacity: rise(t, a + 0.8)}} />
      <div style={{position: 'absolute', left: 64, top: FLOOR + 14, fontFamily: MONO, fontWeight: 400, fontSize: 22, letterSpacing: 1.5, color: SRC, opacity: rise(t, a + 2.4)}}>{PODIUM.scale.toUpperCase()}</div>
      <Credit top={1110} o={rise(t, a + 4.4)} text={PODIUM.slide} />
      <Loupe file="sukan/slide306.png" ratio={1} top={1146} w={850} x0={0.1} x1={0.88} y0={0.7} y1={0.82} o={rise(t, a + 4.4, 0.5)} k={prog(lt, 4.9, 6.0)} mark={{x0: 0.108, x1: 0.86, y1: 0.8}} />
      <Src text={PODIUM.src} top={1310} o={rise(t, a + 5.0)} />
    </div>
  );
};
