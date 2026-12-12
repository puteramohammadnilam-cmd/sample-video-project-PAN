import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Say, Src, env, rise, wordsK} from '../pa/ui';
import {MY, M_AT, REPORT, SRC, U_AT} from './data';

const commas = (n: number): string => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// U: the UN brief itself (p9 sentence block, real crop) then the two numbers that matter, each with its chip.
export const ReportScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const pk = rise(t, a + U_AT.plate, 0.5);
  const ph = Math.round(850 / REPORT.ratio);
  const bar = prog(lt, U_AT.plate + 0.6, U_AT.plate + 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={REPORT.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 352, width: 850, height: ph, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: pk, transformOrigin: '0% 0%', transform: `translateY(${(1 - pk) * 18}px) scale(${1 + 0.03 * prog(lt, 0.3, b - a, CAMERA)})`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile(REPORT.plate)} style={{width: 850, height: ph}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 352 + ph + 6, width: 850 * bar, height: 6, background: BRAND.accent}} />
      <Src text={REPORT.plateSrc} top={352 + ph + 24} o={pk} />
      <Say text={REPORT.line1} top={640} k={wordsK(lt, U_AT.line1, REPORT.line1, 3)} size={58} weight={800} hot={['47,000']} />
      <Cite text={SRC.brief} top={872} o={rise(t, a + U_AT.line1 + 1.6)} />
      <Say text={REPORT.line2} top={970} k={wordsK(lt, U_AT.line2, REPORT.line2, 3)} size={52} weight={700} hot={['16%']} />
      <Cite text={SRC.unwomen} top={1112} o={rise(t, a + U_AT.line2 + 1.2)} />
    </div>
  );
};

// M: Malaysia. The full-year count rolls 2024 to 2025 (recorded cases, not a claim about violence itself: W10);
// the nine-month 2026 figure sits on its own row, never beside the full-year number (W11).
export const MalaysiaScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k = prog(lt, M_AT.roll[0], M_AT.roll[1], CAMERA);
  const n = MY.from + (MY.to - MY.from) * k;
  const year = k < 0.999 ? '2024' : '2025';
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={MY.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 68, top: 336, fontFamily: MONO, fontWeight: 500, fontSize: 34, letterSpacing: 4, color: C.ink, opacity: rise(t, a + 0.2)}}>
        KES DIREKOD PDRM, <span style={{color: BRAND.accent}}>{year}</span>
      </div>
      <div style={{position: 'absolute', left: 56, top: 380, fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: '216px', letterSpacing: -8, color: BRAND.accent, fontVariantNumeric: 'tabular-nums', opacity: rise(t, a + 0.2)}}>{commas(n)}</div>
      <Say text={MY.line1} top={640} k={wordsK(lt, M_AT.line1, MY.line1, 3)} size={50} weight={800} />
      <Cite text={SRC.pdrm} top={838} o={rise(t, a + M_AT.line1 + 1.4)} />
      <div style={{position: 'absolute', left: 64, top: 912, width: 850, height: 2, background: C.line, opacity: rise(t, a + M_AT.line2 - 0.2)}} />
      <Say text={MY.line2} top={936} k={wordsK(lt, M_AT.line2, MY.line2, 3)} size={50} weight={700} hot={['5,862']} />
      <Cite text={SRC.kpwkm} top={1134} o={rise(t, a + M_AT.line2 + 1.2)} />
      <Cite text={SRC.calc} top={1176} o={rise(t, a + M_AT.line2 + 2.4)} calc />
      <Say text={MY.scope} top={1262} k={wordsK(lt, M_AT.scope, MY.scope, 3)} size={40} weight={600} color={C.ink} />
      <Cite text={SRC.star} top={1376} o={rise(t, a + M_AT.scope + 1.2)} />
    </div>
  );
};
