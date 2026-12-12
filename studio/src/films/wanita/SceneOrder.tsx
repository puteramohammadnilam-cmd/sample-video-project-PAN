import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Say, Src, env, rise, wordsK} from '../pa/ui';
import {ORDER, O_AT} from './data';

// O: the Emergency Protection Order from the Act itself (AGC Malay reprint 2023). One plain row at a time with its chip;
// above it, the clause that row comes from (s3A(1), (5)+(6), (7), (8)). Recap words light up at the bottom as rows pass.
const RECAP = ['JKM', '2 JAM', 'TANPA LAPORAN POLIS', 'LARANGAN', '7 HARI'];
const ROW_TOP = 770;

/** consecutive rows that share a plate form one run: the plate fades in at the run's first row, out before the next run */
const runs = (sceneLen: number): {plate: number; from: number; to: number}[] => {
  const out: {plate: number; from: number; to: number}[] = [];
  ORDER.rows.forEach((r, i) => {
    const prev = out[out.length - 1];
    if (prev && prev.plate === r.plate) return;
    if (prev) prev.to = O_AT[i] - 0.3;
    out.push({plate: r.plate, from: i === 0 ? 0.3 : O_AT[i] - 0.3, to: sceneLen + 1});
  });
  return out;
};

export const OrderScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const ends = [...O_AT.slice(1), b - a + 1];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={ORDER.kicker} t={t} s={a} />
      {runs(b - a).map((run) => {
        const vis = ARRIVE(prog(lt, run.from, run.from + 0.4)) * (1 - LEAVE(prog(lt, run.to - 0.3, run.to)));
        if (vis <= 0.001) return null;
        const pl = ORDER.plates[run.plate];
        const ph = Math.round(850 / pl.ratio);
        return (
          <React.Fragment key={pl.file}>
            <div style={{position: 'absolute', left: 64, top: 340, width: 850, height: ph, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: vis, transformOrigin: '0% 0%', transform: `translateY(${(1 - vis) * 14}px) scale(${1 + 0.03 * prog(lt, run.from, run.to, CAMERA)})`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
              <Img src={staticFile(pl.file)} style={{width: 850, height: ph}} />
            </div>
            <Src text={pl.label} top={340 + ph + 14} o={vis} />
          </React.Fragment>
        );
      })}
      {ORDER.rows.map((r, i) => {
        const from = O_AT[i];
        const to = ends[i];
        if (lt < from - 0.3 || lt > to + 0.1) return null;
        const last = i === ORDER.rows.length - 1;
        const ok = ARRIVE(prog(lt, from, from + 0.4)) * (last ? 1 : 1 - LEAVE(prog(lt, to - 0.35, to - 0.05)));
        return (
          <React.Fragment key={r.t}>
            <div style={{position: 'absolute', left: 64, top: ROW_TOP, width: 10, height: 190, background: BRAND.accent, opacity: ok}} />
            <div style={{position: 'absolute', left: 40, top: ROW_TOP, width: 810, opacity: ok, transform: `translateY(${(1 - ok) * 14}px)`}}>
              <Say text={r.t} top={0} k={wordsK(lt, from + 0.1, r.t, 3)} size={58} weight={800} width={800} hot={r.hot} />
            </div>
            <Cite text={r.src} top={ROW_TOP + 280} o={ok * rise(t, a + from + 0.8)} />
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: ROW_TOP + 380, width: 850, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {RECAP.map((w, i) => {
          const on = rise(t, a + O_AT[i] + 0.5, 0.4);
          return (
            <div key={w} style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, padding: '10px 18px', border: `2px solid ${on > 0.5 ? BRAND.accent : '#3a3a36'}`, color: on > 0.5 ? BRAND.accent : '#6a6a66', opacity: 0.35 + 0.65 * on}}>{w}</div>
          );
        })}
      </div>
    </div>
  );
};
