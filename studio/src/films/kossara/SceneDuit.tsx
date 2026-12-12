import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {DUIT} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Duit untuk peniaga kecil (line LD). Local timeline: panel 1 0.3, DIKECUALIKAN stamp 2.6; panel 2 5.3, faedah struck 7.3.
const Paper: React.FC<{top: number; h: number; o: number; head: string; children: React.ReactNode}> = ({top, h, o, head, children}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, height: h, background: '#ece6d8', opacity: o, transform: `translateY(${(1 - o) * 30}px)`, boxShadow: '0 24px 44px rgba(0,0,0,0.6)', boxSizing: 'border-box', padding: '22px 30px'}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: '#1b1710'}}>{head}</div>
    {children}
  </div>
);
const Row: React.FC<{label: string; w: number; top: number; struck?: number}> = ({label, w, top, struck = 0}) => (
  <div style={{position: 'absolute', left: 30, top, width: 790, height: 44}}>
    <div style={{position: 'absolute', left: 0, top: 4, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: '#1b1710'}}>{label}</div>
    <div style={{position: 'absolute', right: 0, top: 14, height: 18, width: w, background: '#b9b2a2'}} />
    {struck > 0 ? <div style={{position: 'absolute', left: 0, top: 22, height: 7, width: 790 * struck, background: BRAND.accent}} /> : null}
  </div>
);

export const DuitScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k1 = prog(lt, 2.6, 3.1);
  const k2 = prog(lt, 7.3, 7.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={DUIT.kicker} t={t} s={a} />
      <Say text={DUIT.a} top={320} k={wordsK(lt, 0.2, DUIT.a, 4.6)} size={46} weight={800} hot={DUIT.hotA} />
      <Paper top={560} h={250} o={rise(t, a + 0.3, 0.5)} head={DUIT.cardHead}>
        <Row label="Nama peniaga" w={300} top={84} />
        <Row label="Bayaran lesen" w={190} top={150} />
        <div style={{position: 'absolute', right: 40, top: 70, opacity: Math.min(1, k1 * 3), transform: `rotate(-7deg) scale(${1.8 - 0.8 * STAMP(k1)})`, border: `7px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.88)', padding: '6px 18px', fontFamily: SANS, fontWeight: 800, fontSize: 52, color: BRAND.accent, letterSpacing: -1}}>{DUIT.stamp}</div>
      </Paper>
      <Say text={DUIT.b} top={900} k={wordsK(lt, 5.2, DUIT.b, 3.0)} size={46} weight={800} hot={DUIT.hotB} o={rise(t, a + 5.2, 0.3)} />
      <Paper top={1090} h={230} o={rise(t, a + 5.3, 0.5)} head={DUIT.loanHead}>
        <Row label="Jumlah" w={380} top={84} />
        <Row label={DUIT.interest.charAt(0) + DUIT.interest.slice(1).toLowerCase()} w={150} top={148} struck={k2} />
      </Paper>
      <div style={{position: 'absolute', left: 64, top: 1350, opacity: rise(t, a + 6.2), fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 16px', background: 'rgba(5,5,5,0.7)'}}>{DUIT.via}</div>
      <Src text={DUIT.src} top={1430} o={rise(t, a + 6.8)} />
    </div>
  );
};
