import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {LEDGER} from './data';
import {Chip} from './Parts';
import {Kicker, Loupe, Reveal, env, rise, wordsK} from '../pa/ui';

// Two ledgers side by side: GST as it was (not BN's new proposal) and SST as it is. Same four 0% items on both sides.
const L = 64;
const R = 504;
const CW = 410;
const Cell: React.FC<{left: number; top: number; o: number; children: React.ReactNode}> = ({left, top, o, children}) => (
  <div style={{position: 'absolute', left, top, width: CW, opacity: o}}>{children}</div>
);
const Label: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <>
    <div style={{position: 'absolute', left: 64, top: top - 16, width: 850 * o, height: 3, background: C.line}} />
    <div style={{position: 'absolute', left: 64, top, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid, opacity: o}}>{text}</div>
  </>
);

export const LedgerScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const body: React.CSSProperties = {fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '47px', letterSpacing: -0.7, color: C.ink};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={LEDGER.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64 + CW + 14, top: 350, width: 2, height: 410, background: C.line, opacity: rise(t, a + 0.4)}} />
      <Cell left={L} top={350} o={rise(t, a + 0.4)}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 36, letterSpacing: 4, color: C.ink}}>{LEDGER.gstHead}</div>
        <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '34px', color: C.mid}}>{LEDGER.gstSub}</div>
      </Cell>
      <Cell left={L} top={445} o={1}>
        <Reveal text={LEDGER.note} k={wordsK(lt, 1.0, LEDGER.note, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: '34px', color: BRAND.accent}} />
      </Cell>
      <Cell left={R} top={350} o={rise(t, a + 0.4)}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 36, letterSpacing: 4, color: C.ink}}>{LEDGER.sstHead}</div>
      </Cell>
      <Label text={LEDGER.rateLabel} top={556} o={rise(t, a + 2.6)} />
      <Cell left={L} top={606} o={rise(t, a + 3.0, 0.4)}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: '160px', letterSpacing: -6, color: C.ink}}>{LEDGER.gstRate}</div>
      </Cell>
      <Cell left={R} top={612} o={1}>
        <Reveal text={LEDGER.sstRate} k={wordsK(lt, 3.2, LEDGER.sstRate, 3.2)} style={{...body, fontSize: 34, lineHeight: '43px'}} />
      </Cell>
      <Label text={LEDGER.basicLabel} top={806} o={rise(t, a + 5.6)} />
      <div style={{position: 'absolute', left: 64, top: 852, width: 850}}>
        <Reveal text={LEDGER.basic} k={wordsK(lt, 6.0, LEDGER.basic, 3.0)} style={body} />
      </div>
      <Loupe file="gstfokus/gazette_rice.png" ratio={1455 / 120} top={940} w={850} x0={0.08} x1={0.7} y0={0.2} y1={0.95} o={rise(t, a + 7.0, 0.4)} k={0} />
      <Chip text={LEDGER.gazChip} top={1044} o={rise(t, a + 7.2)} />
      <Loupe file="gstfokus/mof_0pct.png" ratio={1560 / 360} top={1100} w={850} x0={0.097} x1={0.903} y0={0} y1={0.67} o={rise(t, a + 7.6, 0.4)} k={0} />
      <Chip text={LEDGER.mofChip} top={1272} o={rise(t, a + 7.8)} />
    </div>
  );
};
