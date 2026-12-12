import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {FELDA} from './data';
import {Kicker, Reveal, Say, Src, env, rise, wordsK} from './ui';

// FD: a long filing drawer of application folders under a plate "1,729 baki permohonan". Folders drop in and stay filed; a gentle highlight passes row by row.
const ROWS = 5;
const PER = 11;
const DX = 64;
const DY = 790;
const DW = 850;
const RH = 92;
const FW = 58;
const FILL_AT = 0.9;
const HILITE_AT = 4.6;
const HILITE_GAP = 0.42;
const NODATE_AT = 5.6;

const Folder: React.FC<{x: number; y: number; k: number; hot: boolean}> = ({x, y, k, hot}) => (
  <div style={{position: 'absolute', left: x, top: y + (1 - k) * -50, width: FW, height: 74, opacity: k}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 24, height: 12, background: hot ? BRAND.accent : '#cfc8b6', borderRadius: '3px 3px 0 0'}} />
    <div style={{position: 'absolute', left: 0, top: 10, width: FW, height: 64, background: '#d9d3c4', boxShadow: '0 5px 10px rgba(0,0,0,0.5)'}}>
      <div style={{margin: '14px 8px 0', height: 6, background: 'rgba(42,39,34,0.25)'}} />
      <div style={{margin: '8px 8px 0', height: 6, width: '60%', background: 'rgba(42,39,34,0.25)'}} />
    </div>
  </div>
);

export const FeldaScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const aDim = 1 - 0.45 * prog(lt, 4.4, 5.0);
  const plate = ARRIVE(prog(lt, 0.4, 0.9, STAMP));
  const noDate = ARRIVE(prog(lt, NODATE_AT, NODATE_AT + 0.4));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={FELDA.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 312, width: 850, opacity: aDim}}>
        <Reveal text={FELDA.a} k={wordsK(lt, 0.3, FELDA.a, 4)} hot={FELDA.hotA} style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 500, width: 850}}>
        <Reveal text={FELDA.b} k={wordsK(lt, 4.0, FELDA.b, 4)} hot={FELDA.hotB} style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: DX, top: 640, width: DW, height: 120, background: '#17171a', borderBottom: `4px solid ${BRAND.accent}`, opacity: plate, transform: `translateY(${(1 - plate) * 20}px)`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, letterSpacing: -2, color: BRAND.accent}}>{FELDA.plate.n}</div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, color: C.ink}}>{FELDA.plate.label}</div>
      </div>
      <div style={{position: 'absolute', left: DX, top: DY - 14, width: DW, height: ROWS * RH + 24, background: '#0e0e10', border: `2px solid ${C.line}`, boxSizing: 'border-box', boxShadow: 'inset 0 10px 30px rgba(0,0,0,0.8)'}} />
      {Array.from({length: ROWS}, (_, r) =>
        Array.from({length: PER}, (_, c) => {
          const i = r * PER + c;
          const k = ARRIVE(prog(lt, FILL_AT + i * 0.035, FILL_AT + i * 0.035 + 0.35));
          const hot = lt >= HILITE_AT + r * HILITE_GAP && lt < HILITE_AT + (r + 1) * HILITE_GAP + 0.3;
          return <Folder key={i} x={DX + 14 + c * 76} y={DY + r * RH} k={k} hot={hot} />;
        })
      )}
      <Say text={FELDA.noDate} top={DY + ROWS * RH + 36} k={noDate} o={noDate} size={46} weight={800} hot={FELDA.noDateHot} />
      <div style={{position: 'absolute', left: 64, top: DY + ROWS * RH + 126, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid, opacity: rise(lt, 1.0)}}>{FELDA.note}</div>
      <Src text={FELDA.src} top={1440} o={rise(lt, 1.4)} />
    </div>
  );
};
