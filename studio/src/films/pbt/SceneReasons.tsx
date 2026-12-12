import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {REASONS} from './data';
import {Kicker, Src, env, rise} from '../pa/ui';

// Neutral grey, no colour for either side. Each row: a named mark (who), then a full line with the date.
const Row: React.FC<{w: string; t: string; k: number}> = ({w, t, k}) => (
  <div style={{padding: '18px 24px 18px 0', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, display: 'flex', gap: 22, alignItems: 'flex-start'}}>
    <div style={{flex: 'none', width: 250, boxSizing: 'border-box', padding: '10px 10px', border: `3px solid ${C.mid}`, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, lineHeight: '32px', letterSpacing: 1, color: C.ink}}>{w}</div>
    <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '48px', letterSpacing: -0.6, color: C.ink}}>{t}</div>
  </div>
);
const Head: React.FC<{text: string; k: number}> = ({text, k}) => (
  <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: C.ink, opacity: k, padding: '0 0 8px 0'}}>{text}</div>
);

export const ReasonsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const kY = ARRIVE(prog(lt, 0.1, 0.6));
  const kN = ARRIVE(prog(lt, 4.6, 5.1));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={REASONS.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, boxSizing: 'border-box', background: 'rgba(18,18,17,0.94)', borderLeft: `8px solid ${C.mid}`, padding: '20px 0 10px 16px'}}>
        <Head text={REASONS.yes.h} k={kY} />
        {REASONS.yes.rows.map((r, i) => <Row key={r.w} w={r.w} t={r.t} k={ARRIVE(prog(lt, 0.2 + i * 1.6, 0.7 + i * 1.6))} />)}
      </div>
      <div style={{position: 'absolute', left: 64, top: 850, width: 850, boxSizing: 'border-box', background: 'rgba(18,18,17,0.94)', borderLeft: `8px solid ${C.mid}`, padding: '20px 0 10px 16px', opacity: kN}}>
        <Head text={REASONS.no.h} k={1} />
        {REASONS.no.rows.map((r, i) => <Row key={r.w} w={r.w} t={r.t} k={ARRIVE(prog(lt, 4.8 + i * 1.8, 5.3 + i * 1.8))} />)}
      </div>
      <Src text={REASONS.src} top={1500} o={rise(t, a + 0.6)} />
    </div>
  );
};
