import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {decode} from '../radar/ui';
import {BILL} from './data';
import {rise} from './ui';

// The drawn bill (ILUSTRASI): paper on the dark desk, rows type on one by one, row 1 struck, grey INSTITUSI stamp at the end.
export const BILL_W = 850;
const INK = '#2a2823';
const FADED = '#6d675c';
const ROW_AT = [1.6, 4.4, 6.0, 7.2];
const STRIKE_AT = 3.2;
const STAMP_AT = 9.0;

const Row: React.FC<{label: string; amt: string; t: number; s: number; big?: boolean; struck?: number; tag?: string}> = ({label, amt, t, s, big, struck = 0, tag}) => {
  const r = rise(t, s, 0.6);
  return (
    <div style={{marginBottom: 40, opacity: r > 0 ? 1 : 0}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
        <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: INK, whiteSpace: 'nowrap'}}>{decode(label, prog(t, s, s + 0.8))}</span>
        <span style={{flex: 1, borderBottom: `3px dotted ${FADED}`, transform: 'translateY(-6px)'}} />
        <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: big ? 72 : 42, color: big ? BRAND.accent : INK, background: big ? '#050505' : 'transparent', padding: big ? '4px 16px' : 0, opacity: r, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
          {amt}
          {struck > 0 ? <span style={{position: 'absolute', left: -8, top: '54%', height: 7, width: `${struck * 108}%`, background: BRAND.accent}} /> : null}
        </span>
      </div>
      {tag ? <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: FADED, opacity: rise(t, s + (big ? 0 : 0.9), 0.5)}}>{tag}</div> : null}
    </div>
  );
};

export const Bill: React.FC<{t: number; a: number; top: number; o: number}> = ({t, a, top, o}) => {
  const lt = t - a;
  const k = prog(lt, 0, 11);
  const st = STAMP(prog(lt, STAMP_AT, STAMP_AT + 0.45));
  const R = BILL.rows;
  return (
    <div style={{position: 'absolute', left: 64, top, width: BILL_W, opacity: o, transform: `translateY(${(1 - o) * 40}px) rotate(${-0.6 + k * 0.6}deg) scale(${1 + k * 0.025})`, transformOrigin: '50% 0'}}>
      <div style={{position: 'relative', background: '#ece6d8', padding: '80px 44px 36px', boxShadow: '0 34px 70px rgba(0,0,0,0.7)', boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 44, top: 22, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: FADED}}>{BILL.corner}</div>
        <Row label={R[0].label} amt={R[0].amt} t={lt} s={ROW_AT[0]} struck={prog(lt, STRIKE_AT, STRIKE_AT + 0.5)} tag={R[0].tag} />
        <Row label={R[1].label} amt={R[1].amt} t={lt} s={ROW_AT[1]} big />
        <Row label={R[2].label} amt={R[2].amt} t={lt} s={ROW_AT[2]} />
        <Row label={R[3].label} amt={R[3].amt} t={lt} s={ROW_AT[3]} tag={R[3].tag} />
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 22, marginTop: 14, opacity: Math.min(1, st * 1.6)}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: FADED}}>{BILL.stampLabel}</div>
        <div style={{border: '6px solid #77716a', color: '#77716a', fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: 4, padding: '6px 22px', transform: `rotate(-6deg) scale(${1.6 - 0.6 * st})`, background: 'rgba(236,230,216,0.6)'}}>{BILL.stamp}</div>
        </div>
      </div>
    </div>
  );
};
