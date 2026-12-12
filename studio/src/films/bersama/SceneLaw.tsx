import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {LAW} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {DocWindow} from './Doc';

// The Act itself: s.19 (the candidate's cap) then s.23 (the candidate's expense return). Real text from the SPR reprint.
const S19 = 1626 / 951;
const S23 = 1626 / 710;
const T_SWAP = 4.4;
const WIN = {top: 372, h: 480};

export const LawScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const out = LEAVE(prog(lt, T_SWAP - 0.4, T_SWAP));
  const inn = ARRIVE(prog(lt, T_SWAP, T_SWAP + 0.6));
  const label = lt < T_SWAP ? LAW.label19 : LAW.label23;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={LAW.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 322, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, color: BRAND.accent}}>{label}</div>
      <DocWindow file="bersama/act_s19.png" ratio={S19} top={WIN.top} h={WIN.h} lt={lt} o={(1 - out) * rise(t, a + 0.2)}
        path={[{s: 0, cx: 0.5, cy: 0.5, z: 1.0}, {s: 0.4, cx: 0.5, cy: 0.5, z: 1.0}, {s: 3.6, cx: 0.45, cy: 0.74, z: 1.1}]}
        bars={[{x0: 0.4, x1: 0.62, y: 0.385, at: 1.2}, {x0: 0.18, x1: 0.9, y: 0.965, band: 0.11, at: 2.2}]} />
      <DocWindow file="bersama/act_s23.png" ratio={S23} top={WIN.top} h={WIN.h} lt={lt} o={inn} dx={(1 - inn) * 120}
        path={[{s: 4.4, cx: 0.46, cy: 0.42, z: 1.06}, {s: 9.5, cx: 0.46, cy: 0.4, z: 1.09}]}
        bars={[{x0: 0.378, x1: 0.9, y: 0.147, at: 5.2}, {x0: 0.02, x1: 0.77, y: 0.227, at: 5.9}]} />
      <div style={{position: 'absolute', left: 64, top: 890, width: 850, opacity: rise(t, a + 0.6, 0.4)}}>
        <Reveal text={LAW.line19} k={wordsK(t, a + 0.7, LAW.line19, 3.4)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '62px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1050, width: 850, opacity: rise(t, a + T_SWAP + 0.3, 0.4)}}>
        <Reveal text={LAW.line23} k={wordsK(t, a + T_SWAP + 0.4, LAW.line23, 3.6)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '62px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <Src text={LAW.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
