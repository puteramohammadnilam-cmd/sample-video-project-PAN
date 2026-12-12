import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';
import {COVER, HOOK, HOOK_T, SRC} from './data';

// Hook (Fable MUST 1): the claim is a QUESTION from frame 0, tagged DAKWAAN TULAR, the phone is ILUSTRASI and generic
// (no KWSP word or colours, no bank). Withdrawals rain in, a DITOLAK notice drops, the verdict stamp lands at 2.0 s.
const RED = '#E5484D';
const PH = {x: 210, y: 560, w: 660, h: 960};
const N_X = PH.x + 26;
const N_W = PH.w - 52;
const N_TOP = PH.y + 120;
const N_H = 100;
const LOAN_H = 150;
const GAP = 12;

type NotifProps = {top: number; o: number; app: string; title: string; body: string; loan?: boolean};
const Notif: React.FC<NotifProps> = ({top, o, app, title, body, loan}) => (
  <div style={{position: 'absolute', left: N_X, top, width: N_W, height: loan ? LOAN_H : N_H, opacity: o, borderRadius: 26, background: 'rgba(48,48,46,0.92)', borderLeft: loan ? `8px solid ${RED}` : undefined, padding: loan ? '18px 24px' : '12px 22px', boxSizing: 'border-box', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: loan ? 23 : 21, letterSpacing: 1.5, color: loan ? RED : C.mid}}>{app}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: loan ? 38 : 30, lineHeight: 1.2, color: C.ink, whiteSpace: 'nowrap'}}>
      {title} <span style={{fontWeight: loan ? 800 : 500, color: loan ? RED : '#CFCDC5'}}>{body}</span>
    </div>
  </div>
);

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b, 0.01);
  const loanK = ARRIVE(prog(lt, HOOK_T.loan, HOOK_T.loan + 0.22));
  const stampK = ARRIVE(prog(lt, HOOK_T.stamp, HOOK_T.stamp + 0.18));
  const dim = 1 - 0.7 * prog(lt, HOOK_T.stamp + 0.2, HOOK_T.stamp + 0.7);
  const shift = loanK * (LOAN_H + GAP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={COVER.kicker} t={t} s={a - 1} />
      <div style={{position: 'absolute', left: 330, top: 256, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: BRAND.accent, border: `2px solid ${BRAND.accent}`, padding: '4px 12px'}}>{HOOK.tag}</div>
      <div style={{position: 'absolute', left: 64, top: 318, width: 860, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: '80px', letterSpacing: -2, color: C.ink}}>{HOOK.q}</div>
      {/* phone (ILUSTRASI) */}
      <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 70, border: '3px solid #3A3A37', background: 'linear-gradient(180deg, #1B1B1A, #0C0C0B)', opacity: dim, boxShadow: '0 40px 80px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 22, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 150, height: 34, borderRadius: 20, background: '#000'}} />
        </div>
        <div style={{position: 'absolute', left: 34, top: 64, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: '#0C0C0B', background: '#CFCDC5', padding: '2px 10px'}}>ILUSTRASI</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        {Array.from({length: HOOK.rain}, (_, i) => {
          const s = HOOK_T.rain0 + i * HOOK_T.rainGap;
          const k = ARRIVE(prog(lt, s, s + 0.16));
          if (k <= 0) return null;
          const after = Array.from({length: HOOK.rain}, (_, j) => j).filter((j) => j > i).reduce((acc, j) => acc + ARRIVE(prog(lt, HOOK_T.rain0 + j * HOOK_T.rainGap, HOOK_T.rain0 + j * HOOK_T.rainGap + 0.16)), 0);
          const top = N_TOP + after * (N_H + GAP) + shift - (1 - k) * 60;
          return <Notif key={i} top={top} o={k} {...HOOK.notif} />;
        })}
        {loanK > 0 ? <Notif top={N_TOP - (1 - loanK) * 90} o={loanK} {...HOOK.loan} loan /> : null}
      </div>
      {/* verdict stamp: the hero hit */}
      {stampK > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 860, width: 840, display: 'flex', justifyContent: 'center', opacity: stampK, transform: `rotate(-7deg) scale(${1.5 - 0.5 * stampK})`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -1, color: BRAND.accent, border: `8px solid ${BRAND.accent}`, padding: '6px 26px', background: 'rgba(5,5,5,0.82)', whiteSpace: 'nowrap'}}>{HOOK.stamp}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 40, top: 1150, width: 900, height: 420, background: 'rgba(5,5,5,0.86)', opacity: rise(t, a + HOOK_T.sub - 0.1, 0.4)}} />
      <div style={{position: 'absolute', left: 64, top: 1176, width: 850}}>
        <Reveal text={HOOK.sub} k={wordsK(lt, HOOK_T.sub, HOOK.sub, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Cite text={SRC.check} top={1302} o={rise(t, a + HOOK_T.sub + 0.8)} calc />
      <div style={{position: 'absolute', left: 64, top: 1392, width: 850, paddingLeft: 18, borderLeft: `5px solid ${BRAND.accent}`, opacity: rise(t, a + HOOK_T.turn - 0.1, 0.3)}}>
        <Reveal text={HOOK.turn} k={wordsK(lt, HOOK_T.turn, HOOK.turn, 3.2)} hot={['penyata', 'KWSP', 'anda.']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: '64px', letterSpacing: -1.2, color: C.ink}} />
      </div>
    </div>
  );
};
