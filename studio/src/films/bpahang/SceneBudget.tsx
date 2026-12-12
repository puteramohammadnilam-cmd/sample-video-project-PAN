import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {BUDGET} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Two bars drawn to true proportion (1.507 and 1.502): they end 3 px apart. The gap is the surplus, marked amber.
const X0 = 64;
const W0 = 850;
const BELANJA_W = (W0 * 1.502) / 1.507;
const BAR_H = 76;

const Bar: React.FC<{top: number; w: number; label: string; val: string; k: number; color: string}> = ({top, w, label, val, k, color}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: top - 46, opacity: rise(k, 0, 0.01), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: C.mid}}>{label.toUpperCase()}</div>
    <div style={{position: 'absolute', left: X0, top, width: w, height: BAR_H, background: color, transformOrigin: '0 50%', transform: `scaleX(${k})`}} />
    <div style={{position: 'absolute', left: X0 + 22, top, height: BAR_H, display: 'flex', alignItems: 'center', opacity: ARRIVE(prog(k, 0.6, 1)), fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -1, color: C.ink}}>{val}</div>
  </>
);

export const BudgetScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k1 = ARRIVE(prog(lt, 0.4, 1.6));
  const k2 = ARRIVE(prog(lt, 1.6, 2.8));
  const band = ARRIVE(prog(lt, 3.3, 3.9));
  const lab = ARRIVE(prog(lt, 3.9, 4.5));
  const pulse = 0.65 + 0.35 * Math.sin(lt * 5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={BUDGET.kicker} t={t} s={a} />
      <Bar top={440} w={W0} label={BUDGET.hasil.label} val={BUDGET.hasil.val} k={k1} color="#3a3833" />
      <Bar top={620} w={BELANJA_W} label={BUDGET.belanja.label} val={BUDGET.belanja.val} k={k2} color="#3a3833" />
      <div style={{position: 'absolute', left: X0 + BELANJA_W - 1, top: 420, width: W0 - BELANJA_W + 3, height: 290, background: BRAND.accent, opacity: band * pulse, boxShadow: `0 0 28px rgba(255,176,0,${0.5 * band})`, transformOrigin: '50% 0', transform: `scaleY(${band})`}} />
      <div style={{position: 'absolute', left: X0 + BELANJA_W + 1, top: 716, width: 3, height: 70 * lab, background: BRAND.accent}} />
      <div style={{position: 'absolute', left: X0, top: 790, width: W0, opacity: lab, transform: `translateY(${(1 - lab) * 18}px)`, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '104px', letterSpacing: -3, color: BRAND.accent}}>
        {BUDGET.lebihan.label}
        <br />
        {BUDGET.lebihan.val}
      </div>
      <Say text={BUDGET.line} top={1040} k={wordsK(lt, 3.4, BUDGET.line, 3.2)} size={46} weight={600} />
      <Src text={BUDGET.src} top={1500} o={rise(t, a + 0.8)} />
    </div>
  );
};
