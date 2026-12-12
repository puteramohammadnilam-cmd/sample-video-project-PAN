import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {ESTIMATE} from './data';
import {Head} from './parts';
import {Say, Src, SRC, env, rise, wordsK} from './ui';

// Short zoom on the official slide, then literal bars: dashed outline = estimate, filled bar = what came in, amber = the overshoot.
const WIN = {left: 64, top: 570, w: 850, h: 380};
const PX = 0.24; // px per RM juta
const X0 = 64;
const ROW_TOP = [585, 850];
const ROW_T = [2.9, 4.5];
const BAR_H = 100;
// highlight boxes on the slide (fractions)
const BOXES = [{x0: 0.59, x1: 0.74, y0: 0.37, y1: 0.69, at: 1.5}, {x0: 0.765, x1: 0.89, y0: 0.325, y1: 0.69, at: 1.8}];

const SlideWin: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const w = WIN.w;
  const h = w;
  const p = prog(lt, 0.6, 1.9, CAMERA);
  const cx = 0.55 + (0.76 - 0.55) * p;
  const cy = 0.55 + (0.43 - 0.55) * p;
  const z = 1.05 + (2.3 - 1.05) * p;
  const tx = Math.min(0, Math.max(w - w * z, (0.5 - cx * z) * w));
  const ty = Math.min(0, Math.max(WIN.h - h * z, WIN.h / 2 - cy * z * h));
  return (
    <div style={{position: 'absolute', left: WIN.left, top: WIN.top, width: w, height: WIN.h, overflow: 'hidden', background: '#ece6d8', opacity: o, transform: `translateY(${(o - 1) * 20}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
        <Img src={staticFile(ESTIMATE.slide)} style={{width: w, height: h}} />
        {BOXES.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: m.x0 * w, top: m.y0 * h, width: (m.x1 - m.x0) * w, height: (m.y1 - m.y0) * h, border: `${5 / z}px solid ${BRAND.accent}`, boxSizing: 'border-box', opacity: prog(lt, m.at, m.at + 0.4)}} />
        ))}
      </div>
    </div>
  );
};

const Row: React.FC<{i: number; lt: number}> = ({i, lt}) => {
  const r = ESTIMATE.rows[i];
  const s = ROW_T[i];
  const top = ROW_TOP[i];
  const open = i === 1;
  const xe = X0 + r.est * PX;
  const xa = X0 + r.act * PX;
  const kOut = ARRIVE(prog(lt, s + 0.3, s + 0.8));
  const kAct = CAMERA(prog(lt, s + 0.9, s + 1.9));
  const wAct = (xa - X0) * kAct;
  const xCur = X0 + wAct;
  const sOver = s + 1.8;
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, opacity: rise(lt, s, 0.3)}}>
      <div style={{position: 'absolute', left: 64, top: 0, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap'}}>
        <span style={{color: C.ink, fontSize: 30, fontWeight: 700}}>{r.year}</span>
        <span style={{color: SRC}}>{'  ' + r.note.toUpperCase()}</span>
      </div>
      <div style={{position: 'absolute', left: xe - 400 - 8, width: 400, textAlign: 'right', top: 0, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid, opacity: kOut}}>ANGGARAN</div>
      {/* dashed estimate outline */}
      <div style={{position: 'absolute', left: X0, top: 44, width: (xe - X0) * kOut, height: BAR_H, border: `3px dashed ${C.mid}`, boxSizing: 'border-box'}} />
      {/* filled actual: grey up to the estimate, amber beyond */}
      <div style={{position: 'absolute', left: X0, top: 44, width: Math.min(wAct, xe - X0), height: BAR_H, background: '#d8d2c3'}} />
      <div style={{position: 'absolute', left: xe, top: 44, width: Math.max(0, xCur - xe), height: BAR_H, background: open ? `repeating-linear-gradient(135deg, ${BRAND.accent} 0 8px, rgba(255,176,0,0.25) 8px 16px)` : BRAND.accent, borderTop: open ? `4px dashed ${BRAND.accent}` : undefined, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: xe - 2, top: 30, height: BAR_H + 28, borderLeft: `4px dashed ${C.ink}`, opacity: kOut}} />
      <div style={{position: 'absolute', left: xe + 14, top: -4, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: BRAND.accent, whiteSpace: 'nowrap', opacity: rise(lt, sOver, 0.4)}}>{r.overLabel}</div>
      <div style={{position: 'absolute', left: 64, top: 156, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 0.5, color: C.mid, opacity: kOut}}>{r.estLabel}</div>
      <div style={{position: 'absolute', left: 64, top: 192, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 0.5, color: C.ink, opacity: prog(lt, s + 1.6, s + 2.0)}}>{r.actLabel}</div>
      {open ? <div style={{position: 'absolute', left: 914 - 400, width: 400, textAlign: 'right', top: 192, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, color: BRAND.accent, opacity: rise(lt, sOver + 0.3, 0.4)}}>TAHUN BELUM TUTUP</div> : null}
    </div>
  );
};

export const EstimateScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const slideO = rise(lt, 0.3, 0.5) * (1 - prog(lt, 2.5, 2.9));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, transform: drift(t)}}>
        <Head t={t} a={a} kicker={ESTIMATE.kicker} text={ESTIMATE.line} hot={ESTIMATE.hot} wps={3.6} />
        {slideO > 0 ? <SlideWin lt={lt} o={slideO} /> : null}
        {lt > ROW_T[0] - 0.1 ? <Row i={0} lt={lt} /> : null}
        {lt > ROW_T[1] - 0.1 ? <Row i={1} lt={lt} /> : null}
        <Say text={ESTIMATE.context} top={1135} k={wordsK(lt, 6.2, ESTIMATE.context, 4.5)} size={44} weight={600} color={C.mid} />
        <Src text={ESTIMATE.src} top={1420} o={rise(t, a + 1.0)} />
      </div>
    </div>
  );
};
