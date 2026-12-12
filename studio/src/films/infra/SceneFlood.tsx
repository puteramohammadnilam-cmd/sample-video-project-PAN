import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {FLOOD} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Flood (BJ): rain streaks, a drawn concrete monsoon drain with a measuring staff, four bars to scale. Water level stays put (no draining).
const GREY = '#8c877d';
const DRAIN_TOP = 540;
const DRAIN_H = 170;
const BAR_TOP = 760;
const BAR_STEP = 128;
const BAR_MAX = 430; // px for the biggest value
const TOTAL = FLOOD.values.reduce((s, v) => s + v, 0);
const SHARE = Math.round((FLOOD.values[0] / TOTAL) * 100);

const Rain: React.FC<{t: number}> = ({t}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {Array.from({length: 46}, (_, i) => {
      const x = (i * 97.3) % 1080;
      const spd = 900 + ((i * 53) % 400);
      const len = 36 + ((i * 29) % 40);
      const y = (((t * spd + i * 211) % 2100) - 90);
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + len} stroke="rgba(190,205,225,0.22)" strokeWidth={2.5} />;
    })}
  </svg>
);

const Drain: React.FC<{o: number; lt: number}> = ({o, lt}) => {
  const w = 850;
  const ripple = Math.sin(lt * 2.4) * 2;
  return (
    <svg width={w} height={DRAIN_H} viewBox={`0 0 ${w} ${DRAIN_H}`} style={{position: 'absolute', left: 64, top: DRAIN_TOP, opacity: o, overflow: 'visible'}}>
      {/* soil */}
      <rect x={0} y={20} width={w} height={DRAIN_H - 20} fill="rgba(60,52,40,0.55)" />
      {/* concrete channel: trapezoid wall, drawn as ink-line */}
      <path d={`M150 20 L270 ${DRAIN_H - 14} H580 L700 20 L730 20 L600 ${DRAIN_H} H250 L120 20 Z`} fill="#6f6a60" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M150 20 L270 ${DRAIN_H - 14} H580 L700 20 Z`} fill="rgba(5,5,5,0.55)" />
      {/* water at a fixed level */}
      <path d={`M${215 + 0} ${86 + ripple} H${635} L580 ${DRAIN_H - 14} H270 Z`} fill="#8a6a44" opacity={0.9} />
      <path d={`M215 ${86 + ripple} q 30 -6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`} fill="none" stroke="#d8b98a" strokeWidth={3} />
      {/* measuring staff */}
      <g transform="translate(790 0)">
        <rect x={0} y={4} width={34} height={DRAIN_H - 4} fill="#f3f1ea" stroke="#050505" strokeWidth={2} />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={0} x2={i % 2 ? 18 : 34} y1={14 + i * 20} y2={14 + i * 20} stroke="#c0281c" strokeWidth={3} />)}
      </g>
    </svg>
  );
};

export const FloodScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const rows = FLOOD.rows;
  const max = Math.max(...FLOOD.values);
  const noteTop = BAR_TOP + rows.length * BAR_STEP + 6;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Rain t={t} />
      <Kicker text={FLOOD.kicker} t={t} s={a} />
      <Say text={FLOOD.line} top={340} k={wordsK(t, a + 0.3, FLOOD.line, 3.4)} size={52} weight={800} hot={FLOOD.hot} />
      <Drain o={rise(t, a + 0.8, 0.6)} lt={lt} />
      {rows.map((r, i) => {
        const at = 1.8 + i * 1.5;
        const ro = rise(t, a + at, 0.4);
        const k = ARRIVE(prog(lt, at + 0.2, at + 1.2));
        const w = Math.max(10, (FLOOD.values[i] / max) * BAR_MAX) * k;
        const top = BAR_TOP + i * BAR_STEP;
        const biggest = i === 0;
        return (
          <div key={r.name} style={{position: 'absolute', left: 64, top, width: 850, opacity: ro}}>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: '38px', color: C.ink}}>{r.name}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 6}}>
              <div style={{width: w, height: 48, background: biggest ? BRAND.accent : '#cfcac0'}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, letterSpacing: -1.2, color: biggest ? BRAND.accent : C.ink, whiteSpace: 'nowrap', opacity: prog(k, 0.6, 1)}}>{r.big}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: noteTop, width: 850, opacity: rise(t, a + 7.0), fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '42px', color: C.ink}}>
        {'PBT dapat '}<span style={{color: BRAND.accent}}>{SHARE + '%'}</span>{' daripada empat ini, kiraan PAKSI.'}
      </div>
      <Say text={FLOOD.gap} top={noteTop + 64} k={wordsK(t, a + 7.4, FLOOD.gap, 3)} size={40} weight={600} color={GREY} />
      <Src text={FLOOD.src} top={1490} o={rise(t, a + 8.2)} />
    </div>
  );
};
