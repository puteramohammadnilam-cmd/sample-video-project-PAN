import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog, speedOf} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {DENGGI} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Denggi: the case counter rolls from last week's total to 13,641 (one rolling counter in the film); 18 kematian sit in a calm row of their own.
// Local timeline (s): counter rolls 1.0 to 3.6, label 3.4, deaths row 5.0, programme 5.6, how 9.0 (full at 10.8), end 13.0.
const FPS_LOCAL = 60;
const valueAt = (lt: number): number => DENGGI.from + (DENGGI.to - DENGGI.from) * prog(lt, 1.0, 3.6, CAMERA);

export const DenggiScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const blur = Math.min(12, speedOf(valueAt, lt, FPS_LOCAL) * 0.08);
  const deaths = ARRIVE(prog(lt, 5.0, 5.7));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={DENGGI.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, opacity: rise(t, a + 0.6)}}>
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 1, letterSpacing: -4.8, color: BRAND.accent}}>{Math.floor(DENGGI.to / 1000)},</span>
          <RollingNumber value={valueAt(lt) - Math.floor(DENGGI.to / 1000) * 1000} digits={3} size={200} color={BRAND.accent} blur={blur} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 560, width: 850}}>
        <Reveal text={DENGGI.caseLabel} k={wordsK(lt, 3.4, DENGGI.caseLabel, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '57px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 720, display: 'flex', alignItems: 'baseline', gap: 22, opacity: deaths, transform: `translateY(${(1 - deaths) * 20}px)`}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: -3, color: C.ink}}>{DENGGI.deaths}</span>
        <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 52, color: C.ink}}>{DENGGI.deathsLabel}</span>
      </div>
      <Src text={DENGGI.attrib} top={870} o={rise(t, a + 5.0)} />
      <div style={{position: 'absolute', left: 64, right: 0, top: 985, height: 3, background: C.dim, transformOrigin: '0 50%', transform: `scaleX(${ARRIVE(prog(lt, 5.2, 5.8)) * 0.85})`}} />
      <div style={{position: 'absolute', left: 64, top: 1020, width: 850}}>
        <Reveal text={DENGGI.prog} k={wordsK(lt, 5.6, DENGGI.prog, 2.8)} hot={DENGGI.hotProg} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '62px', letterSpacing: -1.1, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1300, width: 850}}>
        <Reveal text={DENGGI.how} k={wordsK(lt, 9.0, DENGGI.how, 1.8)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '57px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Src text={DENGGI.src} top={1468} o={rise(t, a + 1.0)} />
      <div style={{display: 'none', fontFamily: MONO}} />
    </div>
  );
};
