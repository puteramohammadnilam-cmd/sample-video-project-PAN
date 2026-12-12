import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog, drift} from '../../lib/motion';
import {ENVELOPE} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Plate is 941x1672 shown at 1080x1920 (x1.148). Envelope bodies measured on the plate (px at 1080 wide).
const ENVS = {dis: {x0: 71, x1: 519}, feb: {x0: 560, x1: 1012}};
const CX = {dis: 295, feb: 786};
const INK_ON_KRAFT = '#24160a';
const ORIGIN = {x: 540, y: 0.55 * 1920}; // zoom origin of the photo
const CHIP_W = 260;
const CHIP_H = 100;
const START = {cx: 200, top: 1355};
const LAND_TOP = 992; // chip top on the envelope face, plate space
const ARC = 150;

const T = {a: 0.3, aOut: 5.8, chip: 3.2, split: 4.0, land: 4.9, b: 6.0, c: 7.4, apply: 8.8};

const Label: React.FC<{text: string; cx: number; o: number}> = ({text, cx, o}) => (
  <div style={{position: 'absolute', left: cx - 224, top: 930, width: 448, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 16}px)`, fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: INK_ON_KRAFT}}>{text}</div>
);

const MoneyChip: React.FC<{label: string; cx: number; top: number; o: number; scale?: number}> = ({label, cx, top, o, scale = 1}) => (
  <div style={{position: 'absolute', left: cx - CHIP_W / 2, top, width: CHIP_W, height: CHIP_H, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: BRAND.accent, color: BRAND.onAccent, fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -1, opacity: o, transform: `scale(${scale})`, boxShadow: '0 14px 28px rgba(0,0,0,0.55)'}}>{label}</div>
);

/** Small settle bounce after landing: decaying hops, 0 before and after. */
const bounce = (d: number): number => (d <= 0 ? 0 : -18 * Math.exp(-d * 7) * Math.abs(Math.sin(d * 13)));

export const EnvelopeScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const k = prog(lt, 0, b - a);
  const zoom = 1 + 0.06 * k;
  const ex = ENVELOPE.example;
  const caption = `Contoh: ${ex.who}, ${ex.total} seorang`;

  const chipIn = ARRIVE(prog(lt, T.chip, T.chip + 0.5));
  const p = prog(lt, T.split, T.land, CAMERA);
  const split = lt >= T.split;
  const totalO = chipIn * (split ? 0 : 1);
  const landScale = zoom;
  const targetTop = ORIGIN.y + (LAND_TOP - ORIGIN.y) * zoom;
  const tcx = (who: 'dis' | 'feb') => ORIGIN.x + (CX[who] - ORIGIN.x) * zoom;
  const flying = (who: 'dis' | 'feb') => {
    const cx = START.cx + (tcx(who) - START.cx) * p;
    const top = START.top + (targetTop - START.top) * p - Math.sin(Math.PI * p) * ARC + bounce(lt - T.land);
    return {cx, top, scale: 1 + (landScale - 1) * p};
  };

  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#120c07'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 55%', transform: `scale(${zoom}) ${drift(t)}`}}>
          <Img src={staticFile('bkj/gen/envelopes.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
          <Label text="DIS 2026" cx={CX.dis} o={rise(lt, 1.0)} />
          <Label text="FEB 2027" cx={CX.feb} o={rise(lt, 1.2)} />
        </div>
      </div>
      {/* dark bands so text reads on the photo */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 700, background: 'linear-gradient(180deg, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.88) 60%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 1200, width: 1080, height: 720, background: 'linear-gradient(0deg, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.88) 62%, rgba(5,5,5,0) 100%)'}} />

      <div style={{position: 'absolute', left: 64, top: 1180, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: C.ink, padding: '4px 12px', background: 'rgba(5,5,5,0.7)', border: `2px solid ${C.mid}`, opacity: rise(lt, 0.6)}}>{ENVELOPE.label}</div>

      <Kicker text={ENVELOPE.kicker} t={t} s={a} />
      {/* fixed text slots: a and b share slot 1 (top 318), c is slot 2, apply is slot 3 */}
      <Say text={ENVELOPE.a} top={318} k={wordsK(lt, T.a, ENVELOPE.a, 3.6)} o={1 - LEAVE(prog(lt, T.aOut, T.b))} />
      <Say text={ENVELOPE.b} top={318} k={wordsK(lt, T.b, ENVELOPE.b, 4)} o={rise(lt, T.b - 0.1)} />
      <Say text={ENVELOPE.c} top={440} k={wordsK(lt, T.c, ENVELOPE.c, 4)} o={rise(lt, T.c - 0.1)} />
      <div style={{position: 'absolute', left: 64, top: 574, width: 850, boxSizing: 'border-box', padding: '14px 28px', border: `4px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.85)', opacity: rise(lt, T.apply), transform: `translateY(${(1 - rise(lt, T.apply)) * 24}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: BRAND.accent}}>{ENVELOPE.apply}</div>
      </div>

      {/* example: caption and source stay to the end; RM500 chip splits and lands on the envelope faces */}
      <div style={{position: 'absolute', left: 64, top: 1236, width: 850, opacity: rise(lt, T.chip), fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '52px', letterSpacing: -0.6, color: C.ink}}>{caption}</div>
      {totalO > 0 ? <MoneyChip label={ex.total} cx={START.cx} top={START.top} o={totalO} scale={0.9 + 0.1 * chipIn} /> : null}
      {split ? (
        <>
          <MoneyChip label={ex.dis} {...flying('dis')} o={1} />
          <MoneyChip label={ex.feb} {...flying('feb')} o={1} />
        </>
      ) : null}
      <Src text={ex.src} top={1466} o={rise(lt, T.chip + 0.3)} />
    </div>
  );
};
