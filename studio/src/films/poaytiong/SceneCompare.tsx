import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {PENALTY, VERSIONS} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Two grey cards (both sides, equal weight) and one amber line that says what is missing. Used for scope (V) and penalty (P).
const Card: React.FC<{k: number; top: number; label: string; text: string; fs: number}> = ({k, top, label, text, fs}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, boxSizing: 'border-box', padding: '28px 30px 32px', background: 'rgba(18,18,17,0.95)', borderLeft: `10px solid ${C.mid}`, opacity: k, transform: `translateY(${(1 - k) * 36}px)`}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>{label}</div>
    <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 700, fontSize: fs, lineHeight: `${Math.round(fs * 1.2)}px`, letterSpacing: -1, color: C.ink}}>{text}</div>
  </div>
);

export const CompareScene: React.FC<{t: number; a: number; b: number; kind: 'V' | 'P'}> = ({t, a, b, kind}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const D = kind === 'V' ? VERSIONS : PENALTY;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-prog(lt, 0, 8) * 8}px)`}}>
      <Kicker text={D.kicker} t={t} s={a} />
      <Card k={ARRIVE(prog(lt, 0.3, 0.8))} top={400} label={D.a.k} text={D.a.v} fs={kind === 'V' ? 54 : 60} />
      <Card k={ARRIVE(prog(lt, 1.9, 2.4))} top={kind === 'V' ? 840 : 800} label={D.b.k} text={D.b.v} fs={kind === 'V' ? 54 : 60} />
      <div style={{position: 'absolute', left: 64, top: 1260, width: 850, opacity: rise(t, a + 4.2, 0.4), borderLeft: `10px solid ${BRAND.accent}`, boxSizing: 'border-box', padding: '4px 0 4px 28px'}}>
        <Reveal text={D.open} k={wordsK(t, a + 4.4, D.open, 2.6)} hot={D.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '76px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <Src text={D.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
