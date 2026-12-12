// RADAR KLIA dadah (26 Nov 2026) on-screen layers. Facts: research/klia_dadah_facts.md + plan research/plan_kliadadah.md
// (verbatim Star 26 Nov 10:08 + 9:57, DagangNews 10:00). Advisor fixes: research/plan_kliadadah_advisor.md (A1 to G).
// Beat AG: operation + five agency chips. Hero A (family GLOBE FLIGHT, fan): ten screened routes out of KLIA in 4 groups, white
// dashed, a plane at each head, through a screening ring; header PENERBANGAN YANG DISARING, BUKAN LALUAN DADAH; no flags (A8).
// Hero B (count board): DIPERIKSA rows roll to the reply's numbers, then HASIL: 16 fixed and biggest.
// Never on screen: drug type, arrests, nationality, which destination had a case, crew numbers (A5), "imbas"/"scan" (A1).
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {Proj} from '../Radar';
import {AMBER, MONO, PLANE_D} from '../ui';

export const X0 = 112;
export const W0 = 818; // clear of TikTok's right rail
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const SOFT = '#D6D4CB';

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL, textShadow: '0 2px 8px #050505'};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance', textShadow: '0 2px 10px #050505, 0 0 22px #050505'};
const cite: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, display: 'inline-block', padding: '2px 8px', background: 'rgba(5,5,5,0.75)'};
export const SRC = 'SUMBER: JAWAPAN BERTULIS KDN, 25 NOV (THE STAR)';

// ---------- beat AG: the operation and its agencies ----------
const AGENCIES = ['AKPS', 'AVSEC', 'POLIS', 'KASTAM', 'PERHILITAN'];
export const AG_WORDS = wordsOf('Penerbangan terpilih dari KLIA ke 10 destinasi.', ...AGENCIES); // kicker + source chip are labels, read in passing
export const AgencyBeat: React.FC<{T: number; len: number}> = ({T, len}) => {
  const k = life(T, 0, len, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0 - 24, top: 392, width: 520, padding: '18px 24px', background: 'rgba(5,5,5,0.8)', opacity: k}}>
      <div style={kick}>OPERASI SARINGAN 100 PERATUS</div>
      <div style={{...said, marginTop: 10, ...rise(prog(T, 0.1, 0.6, ARRIVE))}}>Penerbangan {amber('terpilih')} dari KLIA ke 10 destinasi.</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22, maxWidth: 480}}>
        {AGENCIES.map((a, i) => {
          const c = prog(T, 0.9 + i * 0.25, 1.3 + i * 0.25, ARRIVE);
          return <div key={a} style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: INK, border: `2px solid ${INK}`, padding: '6px 14px', background: 'rgba(5,5,5,0.72)', ...rise(c, 10)}}>{a}</div>;
        })}
      </div>
      <div style={{...cite, marginTop: 18}}>{SRC}</div>
    </div>
  );
};

// ---------- hero A: the fan of screened routes ----------
type LL = [number, number];
export const KLIA: LL = [2.7527, 101.7055];
type Dest = {name: string; at: LL; side?: 'left' | 'right'; edge?: boolean; dx?: number; dy?: number};
// 4 groups (A-B layout): near, east, India, west. Edge ones stop at the frame with a chip (London, Paris, Auckland are off this view).
export const GROUPS: Dest[][] = [
  [{name: 'Singapura', at: [1.35, 103.82], side: 'left', dy: 34}],
  [{name: 'Hong Kong', at: [22.32, 114.17], side: 'right'}, {name: 'Auckland', at: [-36.85, 174.76], edge: true}],
  [{name: 'Kolkata', at: [22.57, 88.36], side: 'right'}, {name: 'Delhi', at: [28.61, 77.21], side: 'right', dy: 40}, {name: 'Tiruchirapalli', at: [10.79, 78.7], side: 'left'}],
  [{name: 'Doha', at: [25.29, 51.53], edge: true}, {name: 'Paris dan London', at: [51.0, 1.0], edge: true, dy: -56}],
];
export const INDO_CHIP: LL = [0.6, 114.2]; // Java Sea: the reply names the country only, no city pin
export const GROUP_GAP = 1.1;
export const FAN_WORDS = wordsOf('PENERBANGAN YANG DISARING, BUKAN LALUAN DADAH', 'Indonesia Singapura Hong Kong Auckland Kolkata Delhi Tiruchirapalli Doha Paris London');
export const DEC_WORDS = wordsOf('TERBANG KE 10 DESTINASI INI?', 'Sepanjang operasi, beg dan badan penumpang diperiksa.');

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
/** Point at fraction f along the great circle a→b. */
const gc = (a: LL, b: LL, f: number): LL => {
  const [p1, l1, p2, l2] = [rad(a[0]), rad(a[1]), rad(b[0]), rad(b[1])];
  const d = 2 * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2));
  if (d < 1e-9) return a;
  const A = Math.sin((1 - f) * d) / Math.sin(d);
  const B = Math.sin(f * d) / Math.sin(d);
  const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
  const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
  const z = A * Math.sin(p1) + B * Math.sin(p2);
  return [deg(Math.atan2(z, Math.hypot(x, y))), deg(Math.atan2(y, x))];
};
const SAFE = {x0: 70, x1: 1010, y0: 345, y1: 960};
const inSafe = (x: number, y: number) => x > SAFE.x0 && x < SAFE.x1 && y > SAFE.y0 && y < SAFE.y1;

/** Edge chip: "ke <place>" with a drawn arrow toward the frame edge (an icon, not a text glyph). */
const Arrow: React.FC<{west: boolean}> = ({west}) => (
  <svg width={30} height={22} viewBox="0 0 30 22" style={{display: 'inline-block', verticalAlign: 'middle', margin: west ? '0 8px 4px 0' : '0 0 4px 8px'}}>
    <path d={west ? 'M28 11H5M12 3L4 11L12 19' : 'M2 11H25M18 3L26 11L18 19'} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const EdgeLabel: React.FC<{name: string; west: boolean}> = ({name, west}) => (
  <>
    {west ? <Arrow west /> : null}
    ke {name}
    {west ? null : <Arrow west={false} />}
  </>
);

const Route: React.FC<{d: Dest; k: number; lab: number; proj: Proj}> = ({d, k, lab, proj}) => {
  const N = 60;
  const pts: {x: number; y: number}[] = [];
  for (let i = 0; i <= N; i++) {
    const p = proj(...gc(KLIA, d.at, (i / N) * k));
    if (!p.visible || (i > 2 && !inSafe(p.x, p.y))) break;
    pts.push({x: p.x, y: p.y});
  }
  if (pts.length < 2) return null;
  const end = pts[pts.length - 1];
  const prev = pts[Math.max(0, pts.length - 3)];
  const head = (Math.atan2(end.x - prev.x, -(end.y - prev.y)) * 180) / Math.PI;
  const done = k >= 0.999 && !d.edge;
  const left = d.side === 'left';
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke={INK} strokeOpacity={0.85} strokeWidth={3} strokeDasharray="9 8" />
        {done ? <circle cx={end.x} cy={end.y} r={8} fill={INK} stroke="#050505" strokeWidth={3} /> : (
          <path d={PLANE_D} transform={`translate(${end.x - 16} ${end.y - 16}) rotate(${head} 16 16) scale(0.5)`} fill={INK} stroke="#050505" strokeWidth={2} />
        )}
      </svg>
      {lab > 0 ? (
        <div style={{position: 'absolute', top: end.y - 20 + (d.dy ?? 0), ...(d.edge ? {left: Math.min(Math.max(end.x - 120, SAFE.x0), SAFE.x1 - 320), top: end.y + (end.y > 700 ? -64 : 18) + (d.dy ?? 0)} : left ? {right: 1080 - end.x + 18 - (d.dx ?? 0)} : {left: end.x + 18 + (d.dx ?? 0)}), opacity: lab, whiteSpace: 'nowrap'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK, background: 'rgba(5,5,5,0.72)', padding: '2px 10px', textShadow: '0 2px 8px #050505'}}>{d.edge ? <EdgeLabel name={d.name} west={end.x < 540} /> : d.name}</div>
        </div>
      ) : null}
    </>
  );
};

export const FanBeat: React.FC<{T: number; len: number; decAt: number; ringAt: number; proj: Proj}> = ({T, len, decAt, ringAt, proj}) => {
  const k = life(T, 0, len, 0.4, 0.4);
  if (k <= 0) return null;
  const c = proj(...KLIA);
  const ring = prog(T, ringAt, ringAt + 0.5, ARRIVE);
  const head = life(T, 0.2, decAt + 0.2, 0.4, 0.3);
  const dec = prog(T, decAt, decAt + 0.45, ARRIVE);
  const indo = proj(...INDO_CHIP);
  const indoK = prog(T, ringAt, ringAt + 0.4, ARRIVE); // after the climb pin leaves
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * dec}}>
      {GROUPS.map((g, gi) =>
        g.map((d, di) => {
          const a = 0.4 + gi * GROUP_GAP + di * 0.25;
          return <Route key={d.name} d={d} k={prog(T, a, a + 1.0, ARRIVE)} lab={prog(T, a + 0.8, a + 1.15, ARRIVE)} proj={proj} />;
        }),
      )}
      </div>
      {c.visible ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <circle cx={c.x} cy={c.y} r={34 * ring} fill="rgba(5,5,5,0.6)" stroke={AMBER} strokeWidth={4} />
          <circle cx={c.x} cy={c.y} r={34 + 26 * ((T * 0.8) % 1)} fill="none" stroke={AMBER} strokeWidth={2} opacity={ring * (1 - ((T * 0.8) % 1))} />
          <circle cx={c.x} cy={c.y} r={7} fill={AMBER} />
        </svg>
      ) : null}
      {c.visible ? (
        <div style={{position: 'absolute', right: 1080 - c.x + 46, top: c.y - 22, opacity: ring * (1 - dec), whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: '#050505', background: AMBER, padding: '4px 10px'}}>KLIA: OPERASI SARINGAN</span>
        </div>
      ) : null}
      {indo.visible ? (
        <div style={{position: 'absolute', left: indo.x - 110, width: 220, top: indo.y - 22, textAlign: 'center', opacity: indoK}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK, background: 'rgba(5,5,5,0.72)', padding: '2px 10px'}}>Indonesia</span>
        </div>
      ) : null}
      {head > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 870, width: 520, opacity: head}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, lineHeight: 1.25, letterSpacing: 1, color: '#050505', background: INK, padding: '8px 14px'}}>PENERBANGAN YANG DISARING, BUKAN LALUAN DADAH</div>
        </div>
      ) : null}
      {dec > 0 ? (
        <div style={{position: 'absolute', left: X0 - 24, top: 700, width: 500, padding: '18px 24px', background: 'rgba(5,5,5,0.96)', ...rise(dec)}}>
          <div style={kick}>TERBANG KE 10 DESTINASI INI?</div>
          <div style={{...said, fontSize: 46, marginTop: 8}}>Sepanjang operasi, {amber('beg dan badan')} penumpang diperiksa.</div>
          <div style={{...cite, marginTop: 14}}>{SRC}</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- hero B: count board ----------
const ROWS = [
  {n: 4569, what: 'penerbangan'},
  {n: 711160, what: 'beg daftar masuk'},
  {n: 483119, what: 'pemeriksaan badan'},
];
export const BOARD_WORDS = wordsOf('DIPERIKSA', ...ROWS.map((r) => `${r.n} ${r.what}`), 'HASIL', '16 kes', '436.66 kg dadah, RM34.89 juta'); // stills review 7: the headline already says seludup dadah ditumpaskan
export const BOARD_HIT = 3.0; // the 16 lands
const fmt = (v: number) => Math.round(v).toLocaleString('en-US');
export const BoardBeat: React.FC<{T: number; len: number}> = ({T, len}) => {
  const k = life(T, 0, len, 0.4, 0.35);
  if (k <= 0) return null;
  const hit = prog(T, BOARD_HIT, BOARD_HIT + 0.35, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)'}} />
      <div style={{position: 'absolute', left: X0, top: 400, width: W0}}>
        <div style={kick}>DIPERIKSA, 10 OGOS HINGGA 13 NOV</div>
        {ROWS.map((r, i) => {
          const a = 0.3 + i * 0.6;
          const v = r.n * prog(T, a, a + 1.1, ARRIVE);
          return (
            <div key={r.what} style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: i ? 6 : 14, borderBottom: '2px solid rgba(242,240,232,0.18)', paddingBottom: 6, ...rise(prog(T, a, a + 0.4, ARRIVE), 10)}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.05, color: INK, fontVariantNumeric: 'tabular-nums', minWidth: 300, textAlign: 'right'}}>{fmt(v)}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: SOFT}}>{r.what}</div>
            </div>
          );
        })}
        <div style={{...kick, color: AMBER, marginTop: 30, opacity: prog(T, BOARD_HIT - 0.3, BOARD_HIT, ARRIVE)}}>HASIL</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 4, opacity: hit, transform: `scale(${1.12 - 0.12 * hit})`, transformOrigin: '0% 50%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 196, lineHeight: 0.9, letterSpacing: -6, color: AMBER}}>16</div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1, color: INK}}>kes</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: SOFT, marginTop: 8}}>436.66 kg dadah,<br />RM34.89 juta</div>
          </div>
        </div>
        <div style={{...cite, marginTop: 18, opacity: prog(T, BOARD_HIT + 0.4, BOARD_HIT + 0.8, ARRIVE)}}>{SRC}</div>
      </div>
    </div>
  );
};
