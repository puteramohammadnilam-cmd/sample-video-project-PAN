import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, H, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, clamp, ease, smooth} from '../../components/lab/hud';
import licenses from '../../../public/shared/assets/licenses.json';
import map from './seamap.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
type P = [number, number];

/** "Nautical chart" stage: lat/long graticule with edge ticks, depth contours, compass rose. */
export const Chart: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const contours = Array.from({length: 7}, (_, i) => {
    const y0 = 380 + i * 210;
    const pts = Array.from({length: 13}, (_, k) => {
      const x = (k / 12) * (W + 200) - 100;
      return `${x},${y0 + 40 * Math.sin(k * 0.8 + i + t * 0.05) + 20 * random(`c${i}-${k}`)}`;
    });
    return `M${pts.join(' L')}`;
  });
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 45%, #071017, #050505 72%)'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {contours.map((d, i) => <path key={i} d={d} fill="none" stroke="#12303d" strokeWidth={2} opacity={0.6} />)}
        {Array.from({length: 9}, (_, i) => <line key={`v${i}`} x1={i * 135} y1={0} x2={i * 135} y2={H} stroke="#0f2430" strokeWidth={1} />)}
        {Array.from({length: 15}, (_, i) => <line key={`h${i}`} x1={0} y1={i * 135} x2={W} y2={i * 135} stroke="#0f2430" strokeWidth={1} />)}
        {Array.from({length: 54}, (_, i) => <line key={`t${i}`} x1={0} y1={i * 36} x2={i % 5 === 0 ? 18 : 9} y2={i * 36} stroke="#2a4a58" strokeWidth={1} />)}
        <g transform={`translate(${W - 150}, ${H - 470}) rotate(${t * 2})`} opacity={0.35}>
          <circle r={95} fill="none" stroke="#2a4a58" strokeWidth={2} />
          <circle r={70} fill="none" stroke="#1b3540" strokeWidth={1} />
          {Array.from({length: 16}, (_, i) => <line key={i} x1={0} y1={-95} x2={0} y2={i % 4 === 0 ? -70 : -82} stroke="#2a4a58" strokeWidth={2} transform={`rotate(${i * 22.5})`} />)}
          <path d="M0,-88 L10,0 L0,88 L-10,0 Z" fill="#FFB000" opacity={0.6} />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 45%, rgba(5,5,5,0.85) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---------- L03: the first phase at sea ----------
const S = 0.62; // map scale on screen
const OX = 230;
const OY = 442;
const ROUTE = map.route as P[];
const seg = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const LEN = seg.reduce((a, b) => a + b, 0);
const along = (u: number): P => {
  let d = Math.max(0, Math.min(1, u)) * LEN;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const k = d / seg[i];
      return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k];
    }
    d -= seg[i];
  }
  return ROUTE[ROUTE.length - 1];
};
/** Route points already sailed at progress u, ending at the convoy's current position. */
const drawn = (u: number): P[] => {
  const out: P[] = [ROUTE[0]];
  let acc = 0;
  for (let i = 0; i < seg.length && acc + seg[i] <= u * LEN; i++) {
    acc += seg[i];
    out.push(ROUTE[i + 1]);
  }
  return [...out, along(u)];
};
const Ship: React.FC<{p: P; q: P; hospital?: boolean}> = ({p, q, hospital}) => {
  const a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${p[0]},${p[1]}) rotate(${a})`}>
      <path d="M-22,-7 L14,-7 L24,0 L14,7 L-22,7 Z" fill={hospital ? '#F2F1EC' : '#FFB000'} stroke="#050505" strokeWidth={2} />
      {hospital ? <path d="M-6,-4 L-2,-4 L-2,-1 L1,-1 L1,3 L-2,3 L-2,6 L-6,6 L-6,3 L-9,3 L-9,-1 L-6,-1 Z" fill="#c0392b" transform="translate(2,-1) scale(0.8)" /> : null}
    </g>
  );
};
export const SAIL = {from: 1.0, to: 7.6} as const;
export const PHOTO_AT = 5.6;
export const COUNT_AT = 0.5;
export const SeaRoute: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, 0, 0.8);
  const u = smooth(t, SAIL.from, SAIL.to);
  const lumut = map.places.Lumut as P;
  const yangon = map.places.Yangon as P;
  const photo = ease(t, PHOTO_AT, PHOTO_AT + 0.5);
  const n = Math.round(1476 * smooth(t, COUNT_AT, COUNT_AT + 1.4));
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: k, maskImage: 'linear-gradient(to bottom, transparent 560px, black 700px)'}}>
        <g transform={`translate(${OX},${OY}) scale(${S})`}>
          {map.countries.map((c) => (
            <path key={c.name} d={c.d} fill={c.name === 'Malaysia' || c.name === 'Myanmar' ? '#17150f' : '#0e0f10'} stroke={c.name === 'Malaysia' || c.name === 'Myanmar' ? '#FFB000' : '#3a3a37'} strokeWidth={c.name === 'Malaysia' || c.name === 'Myanmar' ? 2.5 : 1.2} strokeOpacity={0.8} />
          ))}
          <polyline points={ROUTE.map((p) => p.join(',')).join(' ')} fill="none" stroke="#FFB000" strokeWidth={4} strokeDasharray="14 10" opacity={0.35} />
          <polyline points={drawn(u).map((p) => p.join(',')).join(' ')} fill="none" stroke="#FFB000" strokeWidth={5} />
          {[0, 0.035, 0.07].map((off, i) => {
            const uu = Math.max(0, u - off);
            return u > off ? <Ship key={i} p={along(uu)} q={along(uu + 0.01)} hospital={i === 2} /> : null;
          })}
          <circle cx={lumut[0]} cy={lumut[1]} r={9} fill="#F2F1EC" />
          <circle cx={yangon[0]} cy={yangon[1]} r={9 + 10 * interpolate(t, [SAIL.to - 0.4, SAIL.to], [0, 1], clamp)} fill="none" stroke="#FFB000" strokeWidth={3} opacity={u > 0.95 ? 1 : 0} />
        </g>
      </svg>
      {(() => {
        const l = [OX + lumut[0] * S, OY + lumut[1] * S];
        const m = [OX + yangon[0] * S, OY + yangon[1] * S];
        return (
          <>
            <div style={{position: 'absolute', left: l[0] + 16, top: l[1] - 14, fontFamily: MONO, fontWeight: 500, fontSize: 20, color: C.ink, opacity: k}}>LUMUT · 29 SEP</div>
            <div style={{position: 'absolute', left: m[0] + 18, top: m[1] - 14, fontFamily: MONO, fontWeight: 500, fontSize: 20, color: ACCENT, opacity: ease(t, SAIL.to - 0.5, SAIL.to)}}>MYANMAR</div>
          </>
        );
      })()}
      <div style={{position: 'absolute', left: 72, top: 1010, ...GLASS, padding: '14px 18px', opacity: ease(t, COUNT_AT, COUNT_AT + 0.4)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, color: ACCENT, letterSpacing: -3}}>{n.toLocaleString('en-US')}</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.ink, marginTop: 6, lineHeight: 1.5}}>1,370 LELAKI · 79 WANITA<br />27 KANAK-KANAK · UMUR 8–60</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10, alignItems: 'center', fontFamily: MONO, fontSize: 16, color: C.mid}}>
          <svg width={40} height={16}><path d="M2,3 L28,3 L36,8 L28,13 L2,13 Z" fill="#FFB000" /></svg>2 kapal perang
          <svg width={40} height={16}><path d="M2,3 L28,3 L36,8 L28,13 L2,13 Z" fill="#F2F1EC" /></svg>kapal hospital
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1365, fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', opacity: k}}>Laluan ilustrasi · pelabuhan tiba tidak dinyatakan secara rasmi · peta: Natural Earth</div>
      {photo > 0 ? (
        <div style={{position: 'absolute', right: 60, top: 640, width: 400, opacity: Math.min(1, photo * 1.5), transform: `translateY(${(1 - photo) * 80}px) rotate(${1.5 * photo}deg)`}}>
          <Img src={staticFile('shared/assets/fmt_3524_kdnphoto_2026-09-30.jpg')} style={{width: 400, display: 'block', border: `2px solid ${C.ink}`, boxShadow: '0 30px 70px rgba(0,0,0,0.7)'}} />
          <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>{lic['fmt_3524_kdnphoto_2026-09-30.jpg'].credit}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L04: everyone in immigration detention (1 dot = 10 people) ----------
export const DOTS = {in: [0.3, 2.2], p1: 3.0, p2: 4.6} as const;
const TOTAL = 11804; // KDN, as of 31 Ogos 2026
const N = Math.round(TOTAL / 10);
const N1 = Math.round(1476 / 10);
const N2 = Math.round(3524 / 10);
const COLS = 42;
export const Depots: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const shown = Math.floor(N * smooth(t, DOTS.in[0], DOTS.in[1]));
  const p1 = ease(t, DOTS.p1, DOTS.p1 + 0.8);
  const p2 = ease(t, DOTS.p2, DOTS.p2 + 0.8);
  const gap = 22;
  const x0 = (W - (COLS - 1) * gap) / 2;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: shown}, (_, i) => {
          const x = x0 + (i % COLS) * gap;
          const y = 700 + Math.floor(i / COLS) * gap;
          const inP1 = i < N1 * p1;
          const inP2 = i >= N1 && i < N1 + N2 * p2;
          return inP1 ? <circle key={i} cx={x} cy={y} r={9} fill="#FFB000" /> : inP2 ? <circle key={i} cx={x} cy={y} r={7.5} fill="none" stroke="#FFB000" strokeWidth={3} /> : <circle key={i} cx={x} cy={y} r={6} fill="#4A4A47" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 72, top: 1395, width: W - 144, display: 'flex', gap: 22, flexWrap: 'wrap', fontFamily: MONO, fontSize: 19, color: C.ink}}>
        <span style={{opacity: ease(t, 0.3, 0.6)}}><span style={{color: C.mid}}>●</span> 11,804 dalam tahanan (31 Ogos)</span>
        <span style={{opacity: p1}}><span style={{color: ACCENT}}>●</span> 1,476 fasa 1</span>
        <span style={{opacity: p2}}><span style={{color: ACCENT}}>○</span> 3,524 fasa 2</span>
      </div>
      <div style={{position: 'absolute', right: 72, top: 650, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 0.3, 0.6)}}>1 titik = 10 orang</div>
    </AbsoluteFill>
  );
};

