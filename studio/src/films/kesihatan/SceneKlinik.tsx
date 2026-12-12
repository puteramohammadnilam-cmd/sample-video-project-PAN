import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import shapes from '../radar/emblem_shapes.json';
import {KLINIK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Decanting: Johor outline, three clinic pins drop one at a time (only the three named clinics; no destination is named in the budget).
// Local timeline (s): a 0.3, b 3.0, pins 4.4 / 5.4 / 6.4, c 6.0, end 11.0.
const RING = (shapes as unknown as Record<string, number[][][]>).Johor[0];
const LAT = [Math.min(...RING.map((p) => p[0])), Math.max(...RING.map((p) => p[0]))];
const LON = [Math.min(...RING.map((p) => p[1])), Math.max(...RING.map((p) => p[1]))];
const MAP_W = 700;
const SC = MAP_W / (LON[1] - LON[0]);
const MAP_H = Math.round((LAT[1] - LAT[0]) * SC);
const MAP = {left: 139, top: 520};
const PIN_AT = [4.4, 5.4, 6.4];
const px = (lon: number): number => (lon - LON[0]) * SC;
const py = (lat: number): number => (LAT[1] - lat) * SC;
const POINTS = RING.map((p) => `${px(p[1]).toFixed(1)},${py(p[0]).toFixed(1)}`).join(' ');

const Pin: React.FC<{x: number; y: number; k: number; name: string; side: 'L' | 'R'; lt: number}> = ({x, y, k, name, side, lt}) => {
  if (k <= 0) return null;
  const drop = ARRIVE(k);
  const ring = prog(lt, 0, 1.6);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, k * 3)}}>
      <div style={{position: 'absolute', left: -40 * (0.4 + ring), top: -40 * (0.4 + ring), width: 80 * (0.4 + ring), height: 80 * (0.4 + ring), borderRadius: '50%', border: `4px solid ${BRAND.accent}`, opacity: 1 - ring}} />
      <div style={{position: 'absolute', left: -22, top: -66 - (1 - drop) * 140, width: 44, height: 44, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', background: BRAND.accent, boxShadow: '0 8px 14px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: -8, top: -52 - (1 - drop) * 140, width: 16, height: 16, borderRadius: '50%', background: BRAND.onAccent}} />
      <div style={{position: 'absolute', top: side === 'L' ? -34 : -78, [side === 'L' ? 'right' : 'left']: 28, whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: '46px', letterSpacing: -0.6, color: C.ink, background: 'rgba(5,5,5,0.86)', borderLeft: `6px solid ${BRAND.accent}`, padding: '2px 14px', transform: `translateX(${(1 - drop) * (side === 'L' ? 30 : -30)}px)`}}>{name}</div>
    </div>
  );
};

export const KlinikScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const mapIn = ARRIVE(prog(lt, 1.6, 2.6));
  const zoom = 1 + 0.06 * prog(lt, 1.6, 10, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={KLINIK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 310, width: 850}}>
        <Reveal text={KLINIK.a} k={wordsK(lt, 0.3, KLINIK.a, 3.6)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '57px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: MAP.left, top: MAP.top, width: MAP_W, height: MAP_H, opacity: mapIn, transform: `scale(${zoom})`, transformOrigin: '45% 80%'}}>
        <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <polygon points={POINTS} fill="rgba(242,241,236,0.08)" stroke={C.mid} strokeWidth={3} strokeLinejoin="round" />
        </svg>
        {KLINIK.pins.map((p, i) => <Pin key={p.name} x={px(p.lon)} y={py(p.lat)} k={prog(lt, PIN_AT[i], PIN_AT[i] + 0.5)} name={p.name} side={p.side} lt={lt - PIN_AT[i]} />)}
      </div>
      <div style={{position: 'absolute', left: 64, top: 1150, width: 850}}>
        <Reveal text={KLINIK.b} k={wordsK(lt, 3.0, KLINIK.b, 3.2)} hot={KLINIK.hotB} style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: '59px', letterSpacing: -1, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1290, width: 850}}>
        <Reveal text={KLINIK.c} k={wordsK(lt, 6.0, KLINIK.c, 3.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '55px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <Src text={KLINIK.note} top={1468} o={rise(t, a + 1.0)} />
    </div>
  );
};
void MONO;
