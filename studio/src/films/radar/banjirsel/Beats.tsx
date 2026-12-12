import React from 'react';
import {ARRIVE, prog} from '../../../lib/motion';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';
import {DIM, INK, LBL, kick, life, rise, said} from './style';
import {PPS_PULLED, PPS_ROWS} from './pps';

export type Line = {a: number; b: number; kicker: string; node: React.ReactNode};

const LINE_Y = 654; // kicker; the sentence sits 34 px below. Pins live below y 715.
/** The lines under the poster frame: kicker + one sentence at a time (story seconds). */
export const Lines: React.FC<{t: number; items: Line[]}> = ({t, items}) => (
  <>
    {items.map((l, i) => {
      const v = life(t, l.a, l.b, 0.35, 0.28);
      return v > 0 ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 40, top: LINE_Y, ...kick, opacity: v, textShadow: '0 2px 8px #050505'}}>{l.kicker}</div>
          <div style={{position: 'absolute', left: 40, top: LINE_Y + 36, width: 960, ...said, fontSize: 42, textWrap: 'wrap', ...rise(v), textShadow: '0 2px 10px #050505, 0 0 18px #050505'}}>{l.node}</div>
        </React.Fragment>
      ) : null;
    })}
  </>
);

/** Soft shade behind the poster beats' text so the white-ish map never fights the words. */
export const TextShade: React.FC<{k: number}> = ({k}) =>
  k > 0 ? <div style={{position: 'absolute', left: 0, top: 630, width: 1080, height: 150, background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.55) 22%, rgba(5,5,5,0.55) 78%, rgba(5,5,5,0))', opacity: k}} /> : null;

/** Chip under the last lines: what to open to check the water level (name as printed on the poster). */
export const ActionChip: React.FC<{k: number}> = ({k}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 40, top: 810, ...rise(k, 10), display: 'flex', alignItems: 'center', gap: 14, border: `3px solid ${AMBER}`, background: 'rgba(5,5,5,0.88)', padding: '10px 18px'}}>
      <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: AMBER}}>SEMAK</span>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK}}>Aplikasi MyPublicInfoBanjir</span>
    </div>
  ) : null;

/** JKM table: the three districts in the warning, then one context row. T = seconds since the beat started. */
export const PpsBeat: React.FC<{T: number; len: number}> = ({T, len}) => {
  const k = life(T, 0, len, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)'}} />
      <div style={{position: 'absolute', left: 112, top: 412, ...kick, color: INK, opacity: prog(T, 0.1, 0.4, ARRIVE)}}>PPS BANJIR DIBUKA, JKM</div>
      {PPS_ROWS.map((r, i) => {
        const a = prog(T, 0.4 + i * 0.9, 0.9 + i * 0.9, ARRIVE);
        const y = 470 + i * (r.ctx ? 118 : 112) + (r.ctx ? 24 : 0);
        return (
          <div key={r.label} style={{position: 'absolute', left: 112, top: y, width: 768, ...rise(a, 10), borderTop: `3px solid ${r.ctx ? LBL : DIM}`, paddingTop: 10}}>
            <div style={{...kick, color: r.ctx ? LBL : AMBER}}>{r.label}</div>
            <div style={{...said, fontSize: 42, marginTop: 6, color: r.ctx ? LBL : INK}}>{r.text}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 112, top: 1000, ...kick, fontSize: 22, opacity: prog(T, 4.4, 4.8, ARRIVE)}}>JKM INFOBENCANA, {PPS_PULLED}</div>
    </div>
  );
};
