import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {BUS} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Bus (BS): ink-line bus drives across, 62 stop poles pop in behind it (one per route), then the feeder line on a real z16 satellite crop.
const ROUTES = 62;
const INK = '#f3f1ea';
const BUS_TOP = 520;
const POLE_Y = 760;
const SAT = {file: 'infra/sat_jbrts16.jpg', jbs: {x: 754, y: 776}, rts: {x: 646, y: 624}};
const MAP = {top: 1080, h: 250};
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

const BusDraw: React.FC<{wheel: number}> = ({wheel}) => (
  <svg width={420} height={170} viewBox="0 0 420 170" style={{overflow: 'visible'}}>
    <rect x={4} y={18} width={400} height={108} rx={14} fill="rgba(5,5,5,0.85)" stroke={INK} strokeWidth={4} />
    <rect x={4} y={92} width={400} height={16} fill={BRAND.accent} />
    {[24, 98, 172, 246].map((x) => <rect key={x} x={x} y={34} width={58} height={40} rx={5} fill="none" stroke={INK} strokeWidth={3} />)}
    <rect x={320} y={30} width={70} height={64} rx={5} fill="none" stroke={INK} strokeWidth={3} />
    <rect x={330} y={0} width={82} height={26} rx={4} fill="#050505" stroke={BRAND.accent} strokeWidth={3} />
    <text x={371} y={20} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={17} letterSpacing={1} fill={BRAND.accent}>PERCUMA</text>
    {[90, 320].map((x) => (
      <g key={x} transform={`translate(${x} 134)`}>
        <circle r={26} fill="#050505" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${wheel})`}>
          <line x1={-20} y1={0} x2={20} y2={0} stroke={INK} strokeWidth={3} />
          <line x1={0} y1={-20} x2={0} y2={20} stroke={INK} strokeWidth={3} />
        </g>
      </g>
    ))}
  </svg>
);

const Pole: React.FC<{i: number; o: number}> = ({i, o}) => (
  <div style={{position: 'absolute', left: 64 + (i / (ROUTES - 1)) * 836, top: POLE_Y - 44 * o, width: 4, height: 44, background: i % 2 ? '#cfcac0' : '#8d8a82', transformOrigin: '50% 100%', transform: `scaleY(${o})`, opacity: o}}>
    <div style={{position: 'absolute', left: -4, top: -6, width: 12, height: 12, background: BRAND.accent}} />
  </div>
);

const Card: React.FC<{big: string; name: string; sub?: string; top: number; o: number}> = ({big, name, sub, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, display: 'flex', alignItems: 'center', gap: 26, background: 'rgba(18,18,17,0.92)', borderLeft: `8px solid ${BRAND.accent}`, padding: '14px 26px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -2, color: BRAND.accent, whiteSpace: 'nowrap'}}>{big}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '42px', color: C.ink}}>
      {name}
      {sub ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1.5, color: C.mid, marginTop: 4}}>{sub}</div> : null}
    </div>
  </div>
);

const Feeder: React.FC<{o: number; lt: number; at: number}> = ({o, lt, at}) => {
  const w = 850;
  const S = 1400 * (w / 850); // 850 source px across the window
  const k = prog(lt, at, at + 5, CAMERA);
  const z = 1 + 0.12 * k;
  const mx = (SAT.jbs.x + SAT.rts.x) / 2;
  const my = (SAT.jbs.y + SAT.rts.y) / 2;
  const f = S / 1400;
  const P = (p: {x: number; y: number}) => ({x: w / 2 + (p.x - mx) * f, y: MAP.h / 2 + (p.y - my) * f});
  const a = P(SAT.jbs);
  const b = P(SAT.rts);
  const line = prog(lt, at + 0.6, at + 2.4, CAMERA);
  return (
    <div style={{position: 'absolute', left: 64, top: MAP.top, width: w, height: MAP.h, overflow: 'hidden', opacity: o, border: `2px solid ${C.line}`, boxSizing: 'content-box', background: '#111'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${w / 2}px ${MAP.h / 2}px`, transform: `scale(${z})`}}>
        <Img src={staticFile(SAT.file)} style={{position: 'absolute', left: w / 2 - mx * f, top: MAP.h / 2 - my * f, width: S, height: S}} />
        <svg width={w} height={MAP.h} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * line} y2={a.y + (b.y - a.y) * line} stroke={BRAND.accent} strokeWidth={6} strokeDasharray="18 12" />
          <circle cx={a.x} cy={a.y} r={11} fill="#fff" stroke="#050505" strokeWidth={4} />
          <circle cx={b.x} cy={b.y} r={11} fill="#fff" stroke="#050505" strokeWidth={4} opacity={line > 0.95 ? 1 : 0.3} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: a.x + 22, top: a.y - 16, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '4px 10px', whiteSpace: 'nowrap'}}>JB SENTRAL</div>
      <div style={{position: 'absolute', left: Math.max(8, b.x - 14), top: Math.max(8, b.y - 52), fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '4px 10px', whiteSpace: 'nowrap'}}>RTS BUKIT CHAGAR</div>
    </div>
  );
};

export const BusScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const drive = prog(lt, 0.8, 4.2, CAMERA);
  const busX = -460 + drive * (460 + 380); // stops with its right end left of the TikTok rail
  const labelO = rise(t, a + 4.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={BUS.kicker} t={t} s={a} />
      <Say text={BUS.line} top={340} k={wordsK(t, a + 0.3, BUS.line, 3.4)} size={46} weight={700} hot={BUS.hot} />
      <div style={{position: 'absolute', left: 0, top: BUS_TOP, transform: `translateX(${busX}px)`}}>
        <BusDraw wheel={busX * 0.9} />
      </div>
      <div style={{position: 'absolute', left: 64, top: POLE_Y, width: 850, height: 3, background: C.dim, opacity: rise(t, a + 1.4)}} />
      {Array.from({length: ROUTES}, (_, i) => {
        const trail = 1.0 + (i / ROUTES) * 3.2;
        return <Pole key={i} i={i} o={ARRIVE(prog(lt, trail, trail + 0.35))} />;
      })}
      <div style={{position: 'absolute', left: 64, top: POLE_Y + 16, opacity: labelO, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, color: C.ink}}>{BUS.rows[0].sub}</div>
      <Card big={BUS.rows[0].big} name={BUS.rows[0].name} top={870} o={rise(t, a + 4.2, 0.5)} />
      <Feeder o={rise(t, a + 5.0, 0.6)} lt={lt} at={5.0} />
      <div style={{position: 'absolute', left: 64, top: MAP.top + MAP.h + 14, opacity: rise(t, a + 5.4), fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: C.mid}}>{CREDIT}</div>
      <Card big={BUS.rows[1].big} name={BUS.rows[1].name} top={1370} o={rise(t, a + 6.2, 0.5)} />
      <Src text={BUS.src} top={1500} o={rise(t, a + 6.6)} />
    </div>
  );
};
