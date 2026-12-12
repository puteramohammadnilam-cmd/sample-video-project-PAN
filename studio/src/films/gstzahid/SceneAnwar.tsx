import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {ANWAR} from './data';
import {ANWAR as ANWAR_PIC, GradedPortrait, PORTRAIT_W, Chip} from './Parts';
import {Kicker, Loupe, Reveal, env, rise, wordsK} from '../pa/ui';

// Anwar in the Dewan Rakyat, ten days before Zahid's speech. Hansard line pushed in with the phrase underlined.
const RATIO = 1455 / 75;
export const AnwarScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const p = prog(lt, 2.2, 8.0, CAMERA);
  const x0 = 0.12 + (0.39 - 0.12) * p;
  const x1 = 0.93 + (0.865 - 0.93) * p;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={ANWAR.kicker} t={t} s={a} />
      <GradedPortrait who={ANWAR_PIC} left={64} top={370} o={rise(t, a + 0.2, 0.5)} drift={prog(lt, 0, 9)} />
      <div style={{position: 'absolute', left: 64 + PORTRAIT_W + 40, top: 370 + 100, width: 850 - PORTRAIT_W - 40}}>
        <Reveal text={ANWAR.lead} k={wordsK(lt, 0.6, ANWAR.lead, 3.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: '48px', letterSpacing: -0.6, color: C.mid}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 770, width: 850}}>
        <Reveal text={ANWAR.q1} k={wordsK(lt, 2.2, ANWAR.q1, 3.4)} hot={ANWAR.hot1} style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: '80px', letterSpacing: -1.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 965, width: 850}}>
        <Reveal text={ANWAR.q2} k={wordsK(lt, 3.6, ANWAR.q2, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '55px', letterSpacing: -0.9, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1150, width: 850, opacity: rise(t, a + 6.6, 0.5), fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: '42px', color: C.mid}}>{ANWAR.under}</div>
      <Loupe file="gstfokus/hansard_berkeras.png" ratio={RATIO} top={1240} w={850} x0={x0} x1={x1} y0={0.3} y1={0.95} o={rise(t, a + 1.6, 0.5)} k={prog(lt, 4.6, 5.6)} mark={{x0: 0.472, x1: 0.783, y1: 0.9}} />
      <Chip text={ANWAR.chip} top={1380} o={rise(t, a + 2.0)} />
    </div>
  );
};
