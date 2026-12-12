import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {RECORD} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// What Bersama has done and not yet done (tick only on done rows; grey, no tick for pending ones), then the honest status: no reply yet.
const ROW_TOP = 380;
const ROW_H = [132, 132, 132, 176];
const GAP = 16;
const T0 = [0.3, 1.8, 3.3, 4.8];
const T_REPLY = 7.4;
const tops = ROW_H.map((_, i) => ROW_TOP + ROW_H.slice(0, i).reduce((a, h) => a + h + GAP, 0));

const Check: React.FC<{k: number}> = ({k}) => (
  <svg width={56} height={56} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <path d="M10 34 L26 50 L54 16" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - k)} />
  </svg>
);

export const RecordScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const rk = rise(t, a + T_REPLY, 0.6);
  const replyTop = tops[3] + ROW_H[3] + 50;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-prog(lt, 0, 13.5) * 8}px)`}}>
      <Kicker text={RECORD.kicker} t={t} s={a} />
      {RECORD.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T0[i], T0[i] + 0.5));
        return (
          <div key={r.k} style={{position: 'absolute', left: 64, top: tops[i], width: 850, height: ROW_H[i], boxSizing: 'border-box', padding: '0 28px', display: 'flex', alignItems: 'center', gap: 26, background: 'rgba(18,18,17,0.92)', borderLeft: `8px solid ${C.mid}`, opacity: k, transform: `translateX(${(1 - k) * -50}px)`}}>
            {r.tick ? <Check k={ARRIVE(prog(lt, T0[i] + 0.3, T0[i] + 0.8))} /> : <div style={{width: 56, flex: 'none'}} />}
            <div style={{flex: 1}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>{r.k}</div>
              <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '48px', letterSpacing: -0.7, color: C.ink}}>{r.v}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: replyTop, width: 850, boxSizing: 'border-box', padding: '26px 30px', border: `4px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.9)', opacity: rk, transform: `translateY(${(1 - rk) * 30}px)`}}>
        <Reveal text={RECORD.reply} k={wordsK(t, a + T_REPLY + 0.2, RECORD.reply, 3.4)} hot={RECORD.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <Src text={RECORD.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
