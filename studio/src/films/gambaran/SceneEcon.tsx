import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {ECON} from './data';
import {Head} from './parts';
import {Src, SRC, env, rise} from './ui';

// Three stat plates, one after another, each with a literal icon.
const TOP0 = 585;
const PITCH = 290;
const T0 = 1.6;
const STEP = 2.2;
const ICON = 120;

const Icon: React.FC<{i: number; k: number}> = ({i, k}) => {
  const A = BRAND.accent;
  const len = 200;
  return (
    <svg width={ICON} height={ICON} viewBox="0 0 120 120">
      {i === 0 ? (
        <>
          <path d="M8 108 L112 108 M8 108 L8 8" stroke={C.mid} strokeWidth={5} fill="none" />
          <path d="M16 96 L44 66 L66 80 L100 28" stroke={A} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
          <path d="M80 26 L102 24 L100 46" stroke={A} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={prog(k, 0.8, 1)} />
        </>
      ) : null}
      {i === 1 ? (
        <>
          <circle cx={60} cy={60} r={50} fill="none" stroke={C.mid} strokeWidth={5} />
          <path d="M60 60 L60 10 A50 50 0 0 1 108.5 47.5 Z" fill={A} opacity={k} transform={`rotate(${(1 - k) * -40} 60 60)`} />
        </>
      ) : null}
      {i === 2 ? (
        <>
          <path d="M10 108 L10 60 L36 44 L36 60 L62 44 L62 60 L88 44 L88 108 Z" fill="none" stroke={A} strokeWidth={6} strokeLinejoin="round" strokeDasharray={420} strokeDashoffset={420 * (1 - k)} />
          <path d="M88 108 L88 20 L108 20 L108 108" fill="none" stroke={A} strokeWidth={6} strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - k)} />
          <path d="M22 84 L32 84 M46 84 L56 84 M70 84 L78 84" stroke={C.mid} strokeWidth={5} opacity={prog(k, 0.7, 1)} />
        </>
      ) : null}
    </svg>
  );
};

const Plate: React.FC<{i: number; lt: number}> = ({i, lt}) => {
  const it = ECON.items[i];
  const s = T0 + i * STEP;
  const k = ARRIVE(prog(lt, s, s + 0.7));
  const ik = ARRIVE(prog(lt, s + 0.2, s + 1.0));
  return (
    <div style={{position: 'absolute', left: 64, top: TOP0 + i * PITCH, width: 850, height: 280, boxSizing: 'border-box', background: 'rgba(18,18,17,0.88)', borderLeft: `8px solid ${BRAND.accent}`, opacity: k, transform: `translateX(${(1 - k) * -120}px)`, padding: '20px 26px', display: 'flex', gap: 26}}>
      <div style={{width: ICON, flexShrink: 0, paddingTop: 20}}>
        <Icon i={i} k={ik} />
      </div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '84px', letterSpacing: -2, color: BRAND.accent, whiteSpace: 'nowrap'}}>{it.big}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '44px', letterSpacing: -0.5, color: C.ink, marginTop: 4}}>{it.what}</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: SRC, marginTop: 8}}>{it.src}</div>
      </div>
    </div>
  );
};

export const EconScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, transform: drift(t)}}>
        <Head t={t} a={a} kicker={ECON.kicker} text={ECON.line} hot={ECON.hot} wps={3.8} />
        {ECON.items.map((_, i) => (
          <Plate key={i} i={i} lt={lt} />
        ))}
      </div>
    </div>
  );
};
