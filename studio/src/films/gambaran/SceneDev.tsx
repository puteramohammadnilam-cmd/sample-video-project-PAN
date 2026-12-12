import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {DEV} from './data';
import {Head} from './parts';
import {Say, Src, SRC, env, rise, wordsK} from './ui';

// Five columns to scale, a loupe on the official slide, and the share line climbing underneath.
const BASE = 1000;
const MAXH = 380;
const PITCH = 180;
const CW = 130;
const T0 = 2.8;
const STEP = 0.5;
const PCTS = [34.6, 36.1, 36.4, 43.2, 49.8];
const CH = {top: 1130, h: 110, lo: 32, hi: 52};
const colX = (i: number): number => 64 + i * PITCH;

const Loupe: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const w = 470;
  const wh = 190;
  const z = 1.55;
  const p = prog(lt, 0.5, 2.6, CAMERA);
  const cx = 0.3 + (0.72 - 0.3) * p;
  const cy = 0.6 + (0.52 - 0.6) * p;
  const tx = Math.min(0, Math.max(w - w * z, (0.5 - cx * z) * w));
  const ty = Math.min(0, Math.max(wh - w * z, wh / 2 - cy * z * w));
  return (
    <div style={{position: 'absolute', left: 64, top: 575, width: w, height: wh, overflow: 'hidden', background: '#ece6d8', opacity: o, boxShadow: '0 20px 40px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: w, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
        <Img src={staticFile('gambaran/slide013.png')} style={{width: w, height: w}} />
      </div>
    </div>
  );
};

const Column: React.FC<{i: number; lt: number}> = ({i, lt}) => {
  const y = DEV.years[i];
  const last = i === 4;
  const s = T0 + i * STEP;
  const k = ARRIVE(prog(lt, s, s + 0.7));
  const h = (y.v / DEV.years[4].v) * MAXH;
  const x = colX(i);
  const lab = rise(lt, s + 0.5, 0.3);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: BASE - h * k, width: CW, height: h * k, background: last ? BRAND.accent : '#d8d2c3'}} />
      <div style={{position: 'absolute', left: last ? 914 - 260 : x + CW / 2 - 130, width: 260, textAlign: last ? 'right' : 'center', top: BASE - h - 44, opacity: lab, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: last ? BRAND.accent : C.ink, whiteSpace: 'nowrap'}}>{y.label}</div>
      <div style={{position: 'absolute', left: x - 25, width: CW + 50, textAlign: 'center', top: BASE + 10, opacity: rise(lt, s, 0.4), fontFamily: MONO, fontWeight: 600, fontSize: 28, color: C.ink}}>{y.year}</div>
      <div style={{position: 'absolute', left: x - 25, width: CW + 50, textAlign: 'center', top: BASE + 46, opacity: lab, fontFamily: MONO, fontWeight: 500, fontSize: 26, color: last ? BRAND.accent : C.mid}}>{y.pct}</div>
    </>
  );
};

const PctLine: React.FC<{lt: number}> = ({lt}) => {
  const pts = PCTS.map((v, i) => ({x: colX(i) + CW / 2, y: CH.top + CH.h - ((v - CH.lo) / (CH.hi - CH.lo)) * CH.h}));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const len = 900;
  const k = CAMERA(prog(lt, 5.2, 6.6));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={d} fill="none" stroke={C.mid} strokeWidth={4} strokeDasharray={len} strokeDashoffset={len * (1 - k)} strokeLinejoin="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === 4 ? 11 : 8} fill={i === 4 ? BRAND.accent : C.ink} opacity={prog(k, i / 4 - 0.05, i / 4 + 0.02)} />
      ))}
    </svg>
  );
};

export const DevScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, transform: drift(t)}}>
        <Head t={t} a={a} kicker={DEV.kicker} text={DEV.line} hot={DEV.hot} wps={3.8} />
        <Loupe lt={lt} o={rise(lt, 0.3, 0.5)} />
        <div style={{position: 'absolute', left: 64, top: BASE, width: 850, height: 3, background: C.dim}} />
        {DEV.years.map((_, i) => (
          <Column key={i} i={i} lt={lt} />
        ))}
        <div style={{position: 'absolute', left: 64, top: 1094, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: SRC, opacity: rise(lt, 5.0, 0.4)}}>{DEV.pctHead}</div>
        <PctLine lt={lt} />
        <Say text={DEV.note} top={1262} k={wordsK(lt, 6.2, DEV.note, 4)} size={46} weight={700} />
        <Src text={DEV.src} top={1420} o={rise(t, a + 1.0)} />
      </div>
    </div>
  );
};
