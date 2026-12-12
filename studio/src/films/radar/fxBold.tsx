import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import type {Proj} from './Radar';
import {AMBER, MONO, PAPER, PLANE_D, clamp01, decode, ramp} from './ui';

// Bold kit (13 Okt 2026, MAS + Imigresen Perak shorts): 3D route arcs lifted off the globe, an airport split-flap board,
// a crossed-off day strip, rubber stamps, a verdict "polygraph" printout, a gavel, prison bars and a month grid.

type P = {x: number; y: number};
export type LL = [number, number];
const DEG = Math.PI / 180;
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GREY = '#77766F';

/** Point at fraction s along the great circle from a to b. */
export const gcPoint = (a: LL, b: LL, s: number): LL => {
  const v = ([la, lo]: LL) => [Math.cos(la * DEG) * Math.cos(lo * DEG), Math.cos(la * DEG) * Math.sin(lo * DEG), Math.sin(la * DEG)];
  const A = v(a);
  const B = v(b);
  const d = Math.acos(Math.min(1, Math.max(-1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
  if (d < 1e-6) return a;
  const k1 = Math.sin((1 - s) * d) / Math.sin(d);
  const k2 = Math.sin(s * d) / Math.sin(d);
  const [x, y, z] = [0, 1, 2].map((i) => k1 * A[i] + k2 * B[i]);
  return [Math.atan2(z, Math.hypot(x, y)) / DEG, Math.atan2(y, x) / DEG];
};

/** Rubber stamp: slams in from 2x, slight rotation, ink border. */
export const Stamp: React.FC<{text: string; k: number; color?: string; bg?: string; size?: number; rot?: number; style?: React.CSSProperties}> = ({text, k, color = AMBER, bg = 'rgba(5,5,5,0.88)', size = 40, rot = -9, style}) => {
  if (k <= 0) return null;
  const s = 1 + 1.1 * (1 - easeOut(clamp01(k * 1.6)));
  return (
    <div style={{position: 'absolute', transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`, opacity: clamp01(k * 4), border: `${Math.round(size / 8)}px solid ${color}`, color, background: bg, fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 3, padding: `0 ${Math.round(size / 3)}px`, whiteSpace: 'nowrap', lineHeight: 1.25, boxShadow: '0 8px 22px rgba(0,0,0,0.45)', ...style}}>
      {text}
    </div>
  );
};

/** A flight route lifted off the globe as a 3D arc. draw = reveal 0..1, ride = plane position 0..1 (undefined = no plane),
 * cut = cancelled (arc greys out, dashes, BATAL stamp at the apex), live = a pulse keeps travelling along it. */
export const Arc3D: React.FC<{proj: Proj; a: LL; b: LL; hKm: number; draw: number; ride?: number; rideK?: number; cut?: number; live?: boolean; t: number; stamp?: string; stampAt?: number; tag?: string; tagK?: number; frame: number; thin?: boolean}> = ({proj, a, b, hKm, draw, ride, rideK = 1, cut = 0, live, t, stamp = 'BATAL', stampAt = 0.5, tag, tagK = 0, frame, thin}) => {
  if (draw <= 0) return null;
  const N = 72;
  const pt = (s: number) => {
    const [la, lo] = gcPoint(a, b, s);
    return proj(la, lo, hKm * Math.sin(Math.PI * s));
  };
  const n = Math.max(2, Math.round(N * draw));
  const pts = Array.from({length: n + 1}, (_, i) => pt((i / n) * draw));
  const ground = Array.from({length: 25}, (_, i) => {
    const [la, lo] = gcPoint(a, b, (i / 24) * draw);
    return proj(la, lo, 0);
  });
  const d = (ps: P[]) => ps.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const col = cut > 0 ? `rgb(${Math.round(255 + (119 - 255) * cut)},${Math.round(176 + (118 - 176) * cut)},${Math.round(0 + 111 * cut)})` : AMBER;
  const w = thin ? 4 : 6;
  const apex = pt(stampAt);
  const pulse = live ? (t * 0.45) % 1 : -1;
  const plane = ride !== undefined && ride > 0 && ride < 1 ? (() => {
    const p0 = pt(Math.max(0, ride - 0.01));
    const p1 = pt(Math.min(1, ride + 0.01));
    return {at: pt(ride), head: (Math.atan2(p1.x - p0.x, -(p1.y - p0.y)) * 180) / Math.PI};
  })() : null;
  const end = pts[pts.length - 1];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <filter id="arcglow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <path d={d(ground)} stroke="#F2F1EC" strokeWidth={2} strokeDasharray="4 10" fill="none" opacity={0.28} />
        {cut < 1 ? <path d={d(pts)} stroke={AMBER} strokeWidth={w * 3} fill="none" opacity={0.35 * (1 - cut)} filter="url(#arcglow)" /> : null}
        <path d={d(pts)} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={cut > 0 ? `${18 - 8 * cut} ${4 + 12 * cut}` : undefined} />
        {pulse >= 0 && pulse <= draw ? <circle cx={pt(pulse).x} cy={pt(pulse).y} r={11} fill="#FFF6DA" filter="url(#arcglow)" /> : null}
        {pulse >= 0 && pulse <= draw ? <circle cx={pt(pulse).x} cy={pt(pulse).y} r={6} fill="#FFF6DA" /> : null}
        {draw < 1 ? <circle cx={end.x} cy={end.y} r={8} fill="#FFF6DA" /> : null}
      </svg>
      {plane ? (
        <div style={{position: 'absolute', left: plane.at.x - 34, top: plane.at.y - 34, width: 68, height: 68, transform: `rotate(${plane.head}deg)`, opacity: rideK, filter: 'drop-shadow(0 10px 12px rgba(0,0,0,0.8))'}}>
          <svg width={68} height={68} viewBox="0 0 64 64">
            <path d={PLANE_D} fill={C.ink} stroke={C.bg} strokeWidth={2} />
            <path d="M28 24L36 24L36 34L28 34Z" fill={AMBER} />
          </svg>
        </div>
      ) : null}
      {cut > 0 && stamp ? (
        <div style={{position: 'absolute', left: apex.x, top: apex.y}}>
          <Stamp text={stamp} k={cut} size={34} />
        </div>
      ) : null}
      {tag && tagK > 0 ? (
        <div style={{position: 'absolute', left: end.x + 22, top: end.y - 62, opacity: tagK, fontFamily: MONO, whiteSpace: 'nowrap'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 26, padding: '3px 10px'}}>{decode(tag, tagK, frame, 71)}</div>
        </div>
      ) : null}
    </>
  );
};

/** Airport split-flap departures board. Each cell flips through letters, then locks left to right, row by row. */
export type FlapRow = {from: string; to: string; status: string; ok?: boolean};
const FLAP_GLYPHS = 'ABCDEFGHJKLMNOPRSTUVWXYZ/';
export const FlapBoard: React.FC<{rows: FlapRow[]; t: number; frame: number; cols?: [number, number, number]; heads?: [string, string, string]}> = ({rows, t, frame, cols = [7, 7, 10], heads = ['DARI', 'KE', 'STATUS']}) => {
  const cw = 27;
  const ch = 44;
  const cell = (ch0: string, lockAt: number, key: string, accent: boolean) => {
    const flipping = t < lockAt;
    const shown = t < lockAt - 0.55 ? ' ' : flipping ? FLAP_GLYPHS[Math.floor(rnd(key.length + lockAt * 97, Math.floor(frame / 2)) * FLAP_GLYPHS.length)] : ch0;
    const phase = (frame % 2) / 2;
    return (
      <div key={key} style={{position: 'relative', width: cw, height: ch, background: '#161615', borderRadius: 3, overflow: 'hidden', boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: accent ? AMBER : '#F2F1EC'}}>{shown}</div>
        {flipping && t > lockAt - 0.55 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: ch / 2, background: '#232321', transformOrigin: 'bottom', transform: `scaleY(${1 - phase})`}} /> : null}
        <div style={{position: 'absolute', left: 0, right: 0, top: ch / 2 - 1, height: 2, background: '#050505'}} />
      </div>
    );
  };
  const field = (s: string, n: number, start: number, key: string, accent: boolean) => (
    <div style={{display: 'flex', gap: 2}}>{s.padEnd(n).slice(0, n).split('').map((c, i) => cell(c, start + i * 0.04 + rnd(i, start) * 0.12, `${key}${i}`, accent))}</div>
  );
  return (
    <div style={{background: '#0B0B0A', padding: '16px 18px', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.35)'}}>
      <div style={{display: 'flex', gap: 14, fontFamily: MONO, fontSize: 15, letterSpacing: 2, color: '#8C8C88', marginBottom: 8}}>
        <div style={{width: cols[0] * (cw + 2)}}>{heads[0]}</div>
        <div style={{width: cols[1] * (cw + 2)}}>{heads[1]}</div>
        <div>{heads[2]}</div>
      </div>
      {rows.map((r, i) => {
        const at = 0.5 + i * 0.32;
        const lamp = ramp(t, at + 0.9, at + 1.0);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: i ? 8 : 0}}>
            {field(r.from, cols[0], at, `f${i}`, false)}
            {field(r.to, cols[1], at + 0.1, `t${i}`, false)}
            {field(r.status, cols[2], at + 0.3, `s${i}`, !r.ok)}
            <div style={{width: 16, height: 16, borderRadius: '50%', background: r.ok ? '#F2F1EC' : AMBER, opacity: lamp * (r.ok || Math.floor(frame / 8) % 2 ? 1 : 0.25), boxShadow: `0 0 12px ${r.ok ? '#F2F1EC' : AMBER}`}} />
          </div>
        );
      })}
    </div>
  );
};

/** Row of day cells crossed out one by one (printed on the paper card). */
export const DayStrip: React.FC<{days: {d: string; w: string}[]; t: number; at: number; step?: number}> = ({days, t, at, step = 0.18}) => (
  <div style={{display: 'flex', gap: 10}}>
    {days.map((day, i) => {
      const k = ramp(t, at + i * step, at + i * step + 0.2);
      return (
        <div key={day.d} style={{position: 'relative', width: 112, height: 112, border: `3px solid ${PAPER.ink}`, background: '#F6F4EE', fontFamily: MONO, textAlign: 'center', color: PAPER.ink}}>
          <div style={{background: PAPER.ink, color: AMBER, fontSize: 16, fontWeight: 800, letterSpacing: 2, padding: '3px 0'}}>{day.w}</div>
          <div style={{fontSize: 52, fontWeight: 800, lineHeight: '74px'}}>{day.d}</div>
          <svg width={112} height={112} style={{position: 'absolute', left: -3, top: -3, overflow: 'visible'}}>
            <line x1={14} y1={14} x2={14 + 84 * clamp01(k * 2)} y2={14 + 84 * clamp01(k * 2)} stroke={AMBER} strokeWidth={11} strokeLinecap="round" />
            <line x1={98} y1={14} x2={98 - 84 * clamp01(k * 2 - 1)} y2={14 + 84 * clamp01(k * 2 - 1)} stroke={AMBER} strokeWidth={11} strokeLinecap="round" />
          </svg>
        </div>
      );
    })}
  </div>
);

/** Verdict polygraph: a needle line printed on the card that jumps between BERSALAH (up) and BEBAS (down) at each court. */
export type Verdict = {year: string; court: string; v: 'up' | 'down' | 'mid'; stamp?: string; at: number};
export const VerdictTrace: React.FC<{nodes: Verdict[]; t: number; frame: number; w: number; h: number}> = ({nodes, t, frame, w, h}) => {
  const pad = 70;
  const yOf = (v: Verdict['v']) => (v === 'up' ? h * 0.2 : v === 'down' ? h * 0.8 : h * 0.5);
  const xs = nodes.map((_, i) => pad + 70 + (i * (w - pad - 150)) / (nodes.length - 1));
  // the needle holds level between courts and jumps at each one (like a polygraph pen), with a little jitter
  const pts: P[] = [];
  nodes.forEach((n, i) => {
    if (i === 0) pts.push({x: pad, y: yOf(n.v)}, {x: xs[0], y: yOf(n.v)});
    else {
      const x0 = xs[i] - 26;
      pts.push({x: x0, y: yOf(nodes[i - 1].v)}, {x: xs[i] - 8, y: yOf(n.v) + (n.v === 'up' ? -26 : 26)}, {x: xs[i], y: yOf(n.v)});
    }
  });
  pts.push({x: w - 20, y: yOf(nodes[nodes.length - 1].v)});
  // progress: reach node i at nodes[i].at
  const reach = (x: number) => {
    const i = xs.findIndex((nx) => nx >= x);
    if (i <= 0) return nodes[0].at;
    const a = nodes[i - 1].at;
    const b = nodes[i].at;
    return a + ((x - xs[i - 1]) / (xs[i] - xs[i - 1])) * (b - a);
  };
  const shown = pts.filter((p) => p.x <= w - 20 && t >= reach(Math.min(p.x, xs[xs.length - 1])) - 0.001);
  const headX = (() => {
    for (let i = 1; i < nodes.length; i++) if (t < nodes[i].at) return xs[i - 1] + ((t - nodes[i - 1].at) / (nodes[i].at - nodes[i - 1].at)) * (xs[i] - xs[i - 1]);
    return xs[xs.length - 1] + Math.min(w - 20 - xs[xs.length - 1], (t - nodes[nodes.length - 1].at) * 200);
  })();
  const lastIdx = nodes.reduce((acc, n, i) => (t >= n.at ? i : acc), 0);
  const headY = yOf(nodes[lastIdx].v) + Math.sin(frame * 1.7) * 2;
  const line = [...shown, {x: headX, y: headY}];
  const d = line.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <div style={{position: 'relative', width: w, height: h, fontFamily: MONO}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {Array.from({length: 13}, (_, i) => <line key={`g${i}`} x1={pad + (i * (w - pad)) / 12} y1={0} x2={pad + (i * (w - pad)) / 12} y2={h} stroke={PAPER.line} strokeWidth={1} />)}
        {[0.2, 0.5, 0.8].map((f) => <line key={f} x1={pad} y1={h * f} x2={w} y2={h * f} stroke={PAPER.line} strokeWidth={f === 0.5 ? 1 : 2} strokeDasharray={f === 0.5 ? '4 6' : undefined} />)}
        <path d={d} stroke={PAPER.ink} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={headX} cy={headY} r={10} fill={AMBER} stroke={PAPER.ink} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: h * 0.2 - 12, fontSize: 15, fontWeight: 800, color: PAPER.ink, writingMode: 'vertical-rl', transform: 'rotate(180deg) translateX(50%)', display: 'none'}} />
      <div style={{position: 'absolute', left: -8, top: h * 0.2 - 22, fontSize: 17, fontWeight: 800, color: PAPER.ink, width: 70, lineHeight: 1}}>SALAH</div>
      <div style={{position: 'absolute', left: -8, top: h * 0.8 - 6, fontSize: 17, fontWeight: 800, color: PAPER.mid, width: 70, lineHeight: 1}}>BEBAS</div>
      {nodes.map((n, i) => {
        const k = ramp(t, n.at, n.at + 0.3);
        const below = n.v !== 'down';
        return (
          <React.Fragment key={n.year}>
            <div style={{position: 'absolute', left: xs[i], top: below ? h + 6 : -58, transform: 'translateX(-50%)', textAlign: 'center', opacity: ramp(t, n.at - 0.2, n.at + 0.1), whiteSpace: 'nowrap'}}>
              <div style={{fontSize: 26, fontWeight: 800, color: PAPER.ink, lineHeight: 1}}>{n.year}</div>
              <div style={{fontSize: 16, color: PAPER.mid, marginTop: 2}}>{n.court}</div>
            </div>
            {n.stamp ? (
              <div style={{position: 'absolute', left: xs[i], top: yOf(n.v) + (n.v === 'up' ? 46 : -46)}}>
                <Stamp text={n.stamp} k={k} size={24} color={n.v === 'down' ? PAPER.mid : PAPER.ink} bg={n.v === 'down' ? '#ECEAE3' : AMBER} rot={i % 2 ? 7 : -7} />
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Judge's gavel: amber head, light handle, dark outlines so it reads on any map. strike 0..1 lifts it, then swings it onto its block. */
export const Gavel: React.FC<{x: number; y: number; k: number; strike: number; size?: number}> = ({x, y, k, strike, size = 160}) => {
  if (k <= 0) return null;
  const swing = strike < 0.5 ? -38 - 22 * easeOut(strike * 2) : -60 + 60 * clamp01((strike - 0.5) * 3);
  const rest = strike <= 0 ? -38 : swing;
  const ring = strike > 0.83 && strike < 1 ? (strike - 0.83) / 0.17 : 0;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: k, filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.8))'}}>
      <svg width={size} height={size} viewBox="0 0 140 140" style={{overflow: 'visible'}}>
        {ring > 0 ? <ellipse cx={38} cy={104} rx={30 + 60 * ring} ry={(30 + 60 * ring) * 0.3} fill="none" stroke={AMBER} strokeWidth={4} opacity={1 - ring} /> : null}
        <rect x={6} y={98} width={64} height={16} rx={5} fill={C.ink} stroke="#050505" strokeWidth={4} />
        <g transform={`rotate(${rest} 128 52)`}>
          <rect x={52} y={45} width={80} height={14} rx={6} fill={C.ink} stroke="#050505" strokeWidth={4} />
          <rect x={20} y={20} width={36} height={78} rx={9} fill={AMBER} stroke="#050505" strokeWidth={5} />
          <rect x={20} y={32} width={36} height={7} fill="#050505" />
          <rect x={20} y={79} width={36} height={7} fill="#050505" />
        </g>
      </svg>
    </div>
  );
};

/** Prison bars that slam down over the upper frame; k 0..1 (1 = down), they bounce on landing. */
export const PrisonBars: React.FC<{k: number; bottom?: number; frame: number}> = ({k, bottom = 900}) => {
  if (k <= 0) return null;
  const e = k < 0.7 ? easeOut(k / 0.7) : 1 + Math.sin(((k - 0.7) / 0.3) * Math.PI) * 0.025 * (1 - (k - 0.7) / 0.3);
  const y = -bottom * (1 - e);
  const bars = Array.from({length: 11}, (_, i) => 50 + i * 98);
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: bottom, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.15), rgba(5,5,5,0.35))'}} />
      {bars.map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 13, top: 0, width: 26, height: bottom, background: 'linear-gradient(90deg, #2A2A28 0%, #8C8B85 35%, #D9D8D2 50%, #6A6A66 70%, #1E1E1C 100%)', boxShadow: '8px 0 18px rgba(0,0,0,0.6)'}} />
      ))}
      {[120, bottom - 70].map((yy) => (
        <div key={yy} style={{position: 'absolute', left: 0, top: yy, width: 1080, height: 30, background: 'linear-gradient(180deg, #2A2A28 0%, #9A9993 45%, #3A3A37 100%)', boxShadow: '0 10px 20px rgba(0,0,0,0.6)'}} />
      ))}
    </div>
  );
};

/** n cells (months) filling one by one, with a caption. */
export const MonthGrid: React.FC<{n: number; cols: number; k: number; fill: number; x: number; y: number; label: string; sub: string; frame: number}> = ({n, cols, k, fill, x, y, label, sub, frame}) => {
  if (k <= 0) return null;
  const s = 30;
  const g = 6;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: clamp01(k * 2), background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '14px 16px', fontFamily: MONO, textAlign: 'center'}}>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${s}px)`, gap: g}}>
        {Array.from({length: n}, (_, i) => (
          <div key={i} style={{width: s, height: s, border: `2px solid ${AMBER}`, background: i < Math.round(fill * n) ? AMBER : 'transparent', boxSizing: 'border-box'}} />
        ))}
      </div>
      <div style={{marginTop: 10, fontSize: 30, fontWeight: 800, color: AMBER}}>{decode(label, ramp(k, 0.3, 1), frame, 93)}</div>
      <div style={{fontSize: 17, color: C.ink, letterSpacing: 2}}>{sub}</div>
    </div>
  );
};

/** Round chip: a crossed-out police/raid siren ("no raid" promise). */
export const NoRaidChip: React.FC<{k: number; size?: number}> = ({k, size = 96}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{opacity: clamp01(k * 2), transform: `scale(${0.6 + 0.4 * easeOut(clamp01(k))})`, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.7))'}}>
    <circle cx={50} cy={50} r={46} fill="rgba(8,8,8,0.9)" stroke={AMBER} strokeWidth={5} />
    <path d="M30 70 L30 52 C30 38 40 30 50 30 C60 30 70 38 70 52 L70 70 Z" fill={C.ink} />
    <rect x={24} y={70} width={52} height={9} rx={2} fill={C.ink} />
    <path d="M50 16 L50 23 M28 24 L33 29 M72 24 L67 29" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    <line x1={20} y1={80} x2={80} y2={20} stroke={AMBER} strokeWidth={9} strokeLinecap="round" />
  </svg>
);

/** Logo on a white rounded tile with a label: one treatment for company/agency logos on the map. */
export const LogoChip: React.FC<{src: string; size: number; k: number; pad?: number}> = ({src, size, k, pad = 0.14}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.2, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp01(k * 2), boxShadow: '0 8px 18px rgba(0,0,0,0.55)', border: `3px solid ${AMBER}`, boxSizing: 'border-box'}}>
    <Img src={staticFile(`shared/assets/${src}`)} style={{width: size * (1 - 2 * pad), height: size * (1 - 2 * pad), objectFit: 'contain'}} />
  </div>
);
