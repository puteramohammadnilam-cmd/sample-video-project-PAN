import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {LEASE} from './data';
import {ClipBox} from './ClipBox';
import {Kicker, Loupe, Src, env, rise} from './ui';

// PJ: the real clip (lease extension), a lease paper whose expiry mark slides right as the lease is extended, then the slide bullet verbatim.
const INK = '#2a2722';
const DOC_W = 850;
const DOC_H = 400;
const DOC_TOP = 1030;
const DOC_UP = 650; // the paper rises this far once the clip is gone
const PAD = 38;
const STAMP_AT = 3.6;

const Paper: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const stamp = ARRIVE(prog(lt, STAMP_AT, STAMP_AT + 0.45, STAMP));
  return (
    <div style={{position: 'absolute', left: 64, top: DOC_TOP, width: DOC_W, height: DOC_H, boxSizing: 'border-box', background: '#e8e1cf', opacity: o, transform: `translateY(${(1 - o) * 40 - DOC_UP * ARRIVE(prog(lt, 9.0, 9.8, CAMERA))}px) rotate(${-0.8 + Math.sin(lt * 0.7) * 0.35}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)'}}>
      <div style={{position: 'absolute', left: PAD, top: 30, fontFamily: SANS, fontWeight: 800, fontSize: 42, letterSpacing: 1, color: INK}}>{LEASE.doc.title}</div>
      <div style={{position: 'absolute', left: PAD, right: PAD, top: 92, height: 4, background: INK}} />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{position: 'absolute', left: PAD, top: 128 + i * 30, height: 12, width: `${(94 - (i % 3) * 12) * ARRIVE(prog(lt, 1.2 + i * 0.3, 2.2 + i * 0.3))}%`, background: 'rgba(42,39,34,0.2)'}} />
      ))}
      <div style={{position: 'absolute', left: PAD + 120, top: 290, whiteSpace: 'nowrap', opacity: stamp, transform: `rotate(-7deg) scale(${1.5 - 0.5 * stamp})`, fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: 3, color: INK, background: BRAND.accent, padding: '6px 28px', boxShadow: '0 8px 18px rgba(0,0,0,0.35)'}}>{LEASE.doc.ext}</div>
    </div>
  );
};

export const LeaseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const loupeO = rise(lt, 9.6, 0.6); // after the paper has finished rising (9.0 to 9.8)
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={LEASE.kicker} t={t} s={a} />
      <ClipBox clip={LEASE.clip} t={t} a={a} top={320} karaokeTop={805} fadeText />
      <Paper lt={lt} o={rise(lt, 1.0, 0.7)} />
      <div style={{position: 'absolute', left: 64, top: 818, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, opacity: loupeO}}>{LEASE.slideLabel}</div>
      <Loupe file={LEASE.slideFile} ratio={1} top={860} w={850} x0={0.1} x1={0.83} y0={0.74} y1={0.866} o={loupeO} k={0} />
      <Src text={LEASE.src} top={1290} o={rise(lt, 9.9)} />
    </div>
  );
};
