import React from 'react';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {drift} from '../../lib/motion';
import {FollowCard} from '../../components/silent/Follow';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Say, env, rise, wordsK} from '../pa/ui';
import {CLOSE, CREDITS, Q_AT, SRC} from './data';

// Close (Fable's pick): the help lines, then one held line asking viewers to pass the numbers on. No question.
export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const tops = [340, 714];
  const big = [170, 112];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={CLOSE.kicker} t={t} s={a} />
      {CLOSE.rows.map((r, i) => {
        const k = rise(t, a + Q_AT.rows[i], 0.5);
        const y = tops[i];
        return (
          <div key={r.big} style={{position: 'absolute', left: 64, top: y, width: 850, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: C.ink}}>{r.who}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: big[i], lineHeight: `${big[i] + 6}px`, letterSpacing: -big[i] * 0.03, color: BRAND.accent, marginTop: 6, fontVariantNumeric: 'tabular-nums'}}>{r.big}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', color: C.ink, marginTop: 4}}>{r.sub}</div>
          </div>
        );
      })}
      <Cite text={SRC.kasih} top={640} o={rise(t, a + Q_AT.rows[0] + 0.8)} />
      <Cite text={SRC.wao} top={964} o={rise(t, a + Q_AT.rows[1] + 0.8)} />
      <div style={{position: 'absolute', left: 64, top: 1040, opacity: rise(t, a + Q_AT.sos, 0.5), fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.ink}}>{CLOSE.sos}</div>
      <Cite text={SRC.sos} top={1122} o={rise(t, a + Q_AT.sos + 0.6)} />
      <Say text={CLOSE.last} top={1206} k={wordsK(lt, Q_AT.last, CLOSE.last, 3)} size={54} weight={800} hot={['Kongsi']} />
    </div>
  );
};

// End card, held to the very last frame. Same layout as the engine's credits + follow card.
export const CreditsScene: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', left: 72, top: 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18, opacity: rise(t, a, 0.4)}}>
      <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 30, lineHeight: 1.5, letterSpacing: 0.5, color: C.ink}}>{CREDITS}</div>
      <FollowCard t={lt} />
    </div>
  );
};
