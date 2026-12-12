import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {DOC} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {DocWindow} from './Doc';

// HERO (document zoom): Bersama's own Johor accounts. First the real page on bersama.org, then the PDF pushed in on the total.
const WIN = {top: 372, h: 760};
const T_SWAP = 3.4;
const SITE_RATIO = 960 / 470;
const P5_RATIO = 1819 / 2573;

export const DocScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const siteOut = LEAVE(prog(lt, T_SWAP - 0.4, T_SWAP));
  const pgIn = ARRIVE(prog(lt, T_SWAP, T_SWAP + 0.6));
  const label = lt < T_SWAP ? DOC.label : DOC.label2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={DOC.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 322, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, color: BRAND.accent}}>{label}</div>
      <DocWindow file="bersama/site_card.png" ratio={SITE_RATIO} top={WIN.top + 60} h={440} lt={lt} bg="#0c0c0b" o={(1 - siteOut) * rise(t, a + 0.2)} path={[{s: 0, cx: 0.5, cy: 0.5, z: 1.0}, {s: 3.0, cx: 0.5, cy: 0.5, z: 1.03}]} bars={[]} />
      <DocWindow file="bersama/johor_p5.png" ratio={P5_RATIO} top={WIN.top} h={WIN.h} lt={lt} o={pgIn} dx={(1 - pgIn) * 120}
        path={[{s: 3.2, cx: 0.5, cy: 0.62, z: 1.1}, {s: 6.4, cx: 0.49, cy: 0.745, z: 1.3}, {s: 10.5, cx: 0.49, cy: 0.765, z: 1.36}]}
        bars={[{x0: 0.125, x1: 0.855, y: 0.762, at: 6.6}]} />
      <div style={{position: 'absolute', left: 64, top: 1180, width: 850, opacity: rise(t, a + 4.4, 0.4)}}>
        <Reveal text={DOC.line} k={wordsK(t, a + 4.5, DOC.line, 3.2)} hot={DOC.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <Src text={DOC.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
