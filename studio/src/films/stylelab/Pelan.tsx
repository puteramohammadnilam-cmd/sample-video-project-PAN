// Demo 3: blueprint on the PAKSI map. Story: RTS fares, 24 Dis 2026. Facts: research/rtstambang_facts.md (rts-link.com; start date RTSO 22 Dis).
// Route: OpenStreetMap ways 178591205 and 932909311. The train and viaduct are an illustration, not to scale.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {C} from '../../lib/theme';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, life, useT} from './Frame';
import {LINE} from './rtsLine';
import {Box, Cam, V3, boxFaces, project} from './wire';

const DIR = 'stylelab';
const MAP: [number, number] = [936, 512];
const SCAN = 2.7;
const SCAN_S = 1.3;
const DIM = 4.8;
const TRAIN = 9.4;
const DATE = 14.8;
const OUT = 17.8;
export const PELAN_DUR = OUT + OUTRO_S;

type Pt = [number, number];
const seg = LINE.slice(1).map(([x, y], i) => Math.hypot(x - LINE[i][0], y - LINE[i][1]));
const TOTAL = seg.reduce((a, b) => a + b, 0);
/** Point at a share 0..1 of the route. */
const along = (f: number): Pt => {
  let d = f * TOTAL;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] && seg[i] > 0) return [LINE[i][0] + ((LINE[i + 1][0] - LINE[i][0]) * d) / seg[i], LINE[i][1] + ((LINE[i + 1][1] - LINE[i][1]) * d) / seg[i]];
    d -= seg[i];
  }
  return LINE[LINE.length - 1];
};
const part = (a: number, b: number): Pt[] => Array.from({length: 81}, (_, i) => along(a + ((b - a) * i) / 80));
const BORDER = 2.7 / 4; // rts-link.com: 2.7 km in Malaysia, 1.3 km in Singapore

const view = (t: number) => {
  const k = prog(t, 0.2, SCAN + 1.2, CAMERA);
  const z = Math.exp(Math.log(3.5) + (Math.log(1.92) - Math.log(3.5)) * k) * (1 + 0.05 * prog(t, SCAN + 1.2, TRAIN));
  return {z, x: 300 + (440 - 300) * k, y: 190 + (246 - 190) * k};
};

const Grid: React.FC<{k: number}> = ({k}) => (
  <AbsoluteFill style={{opacity: k, backgroundImage: ['rgba(255,176,0,0.16) 0 2px', 'rgba(255,176,0,0.16) 0 2px', 'rgba(255,176,0,0.06) 0 1px', 'rgba(255,176,0,0.06) 0 1px'].map((s, i) => `linear-gradient(${i % 2 ? 90 : 180}deg, ${s}, transparent ${i < 2 ? 2 : 1}px)`).join(','), backgroundSize: '180px 180px, 180px 180px, 36px 36px, 36px 36px'}} />
);

const Label: React.FC<{x: number; y: number; k: number; big: string; sub?: string; align?: 'left' | 'right'; size?: number}> = ({x, y, k, big, sub, align = 'left', size = 54}) =>
  k > 0 ? (
    <div style={{position: 'absolute', top: y, ...(align === 'left' ? {left: x} : {right: 1080 - x}), textAlign: align, opacity: k, background: 'rgba(5,5,5,0.88)', padding: '6px 14px 10px', border: '2px solid rgba(255,176,0,0.55)'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: -1, color: AMBER, whiteSpace: 'nowrap'}}>{big}</div>
      {sub ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: 1.2, color: C.ink, marginTop: 4, whiteSpace: 'nowrap'}}>{sub}</div> : null}
    </div>
  ) : null;

/** Dimension line between two screen points, pushed `off` px to its left side. */
const Dim: React.FC<{a: Pt; b: Pt; off: number; k: number}> = ({a, b, off, k}) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  const [nx, ny] = [uy * off, -ux * off];
  const m: Pt = [(a[0] + b[0]) / 2 + nx, (a[1] + b[1]) / 2 + ny];
  const h = (L / 2) * k;
  const e1: Pt = [m[0] - ux * h, m[1] - uy * h];
  const e2: Pt = [m[0] + ux * h, m[1] + uy * h];
  const head = (p: Pt, s: number) => `M${p[0] + s * ux * 22 + uy * 10} ${p[1] + s * uy * 22 - ux * 10} L${p[0]} ${p[1]} L${p[0] + s * ux * 22 - uy * 10} ${p[1] + s * uy * 22 + ux * 10}`;
  return k > 0 ? (
    <g fill="none" stroke={C.ink} strokeWidth={3}>
      {[a, b].map((p, i) => (
        <line key={i} x1={p[0] + nx * 0.12} y1={p[1] + ny * 0.12} x2={p[0] + nx * 1.12} y2={p[1] + ny * 1.12} strokeWidth={2} strokeDasharray="8 7" opacity={k} />
      ))}
      <line x1={e1[0]} y1={e1[1]} x2={e2[0]} y2={e2[1]} />
      <path d={head(e1, 1)} />
      <path d={head(e2, -1)} />
    </g>
  ) : null;
};

const MapPlan: React.FC<{t: number}> = ({t}) => {
  const v = view(t);
  const P = ([x, y]: Pt): Pt => [540 + (x - v.x) * v.z, 975 + (y - v.y) * v.z];
  const d = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${P(p).map((n) => n.toFixed(1)).join(' ')}`).join(' ');
  const [l, tp] = P([0, 0]);
  const box: React.CSSProperties = {position: 'absolute', left: l, top: tp, width: MAP[0] * v.z, height: MAP[1] * v.z};
  const scan = prog(t, SCAN, SCAN + SCAN_S, CAMERA);
  const sx = scan * 1080;
  const fade = 'linear-gradient(180deg, transparent 0%, #000 9%, #000 91%, transparent 100%)';
  const kA = prog(t, DIM + 0.3, DIM + 1.0, ARRIVE);
  const kB = prog(t, DIM + 1.7, DIM + 2.4, ARRIVE);
  const [s0, s1, s2] = [P(along(0)), P(along(BORDER)), P(along(1))];
  const drawn = prog(t, 0.5, SCAN + 0.2, CAMERA);
  const stations = prog(t, SCAN + 0.9, SCAN + 1.3, ARRIVE);
  const date = prog(t, DATE, DATE + 0.4, ARRIVE);
  const dims = 1 - prog(t, DATE - 0.1, DATE);
  const run = along(((t * 0.22) % 1.0));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${sx}px)`}}>
        <Img src={staticFile(`${DIR}/peta.jpg`)} style={{...box, filter: 'brightness(1.1)', maskImage: fade, WebkitMaskImage: fade}} />
      </div>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${1080 - sx}px 0 0)`, background: '#0A0805'}}>
        <Grid k={1} />
        <Img src={staticFile(`${DIR}/peta_garis.png`)} style={{...box, maskImage: fade, WebkitMaskImage: fade, opacity: 0.8 - 0.3 * kA}} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={d(part(0, 1))} pathLength={1} fill="none" stroke="rgba(5,5,5,0.8)" strokeWidth={24} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - drawn} />
        <path d={d(part(0, 1))} pathLength={1} fill="none" stroke={AMBER} strokeWidth={11} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - drawn} />
        {kB > 0 ? <path d={d(part(BORDER, 1))} fill="none" stroke={C.ink} strokeWidth={11} strokeLinecap="round" opacity={kB * dims} /> : null}
        <g opacity={dims}>
          <Dim a={s0} b={s1} off={196} k={kA} />
          <Dim a={s1} b={s2} off={-84} k={kB} />
          {kA > 0 ? <circle cx={s1[0]} cy={s1[1]} r={15 * kA} fill={C.bg} stroke={C.ink} strokeWidth={6} /> : null}
        </g>
        {[s0, s2].map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={(i ? stations : prog(t, 0.4, 0.7, ARRIVE)) * 19} fill={C.bg} stroke={AMBER} strokeWidth={8} />
        ))}
        {date > 0 ? <circle cx={P(run)[0]} cy={P(run)[1]} r={13} fill={C.ink} /> : null}
        {scan > 0 && scan < 1 ? <rect x={sx - 5} y={440} width={10} height={1040} fill={AMBER} /> : null}
      </svg>
      <Label x={s0[0] + 44} y={s0[1] - 48} k={stations} big="Bukit Chagar" sub="Johor Bahru" size={40} />
      <Label x={s2[0] + 60} y={s2[1] + 62} k={stations} big="Woodlands North" sub="Singapura" size={40} align="right" />
      <Label x={560} y={512} k={kA * dims} big="2.7 km" sub="di Malaysia" />
      <Label x={690} y={1090} k={kB * dims} big="1.3 km" sub="di Singapura" align="right" />
    </>
  );
};

// ---------- the train ----------
const CAR = 19;
const GAP = 0.9;
const DECK_Y = 9;
const FLOOR = DECK_Y + 1.5;
const trainBoxes = (x: number): Box[] =>
  Array.from({length: 4}, (_, i) => {
    const a = x + i * (CAR + GAP);
    return [
      {min: [a + 1, DECK_Y + 0.2, -1.1], max: [a + CAR - 1, FLOOR, 1.1], w: 2},
      {min: [a, FLOOR, -1.5], max: [a + CAR, FLOOR + 3.7, 1.5], w: 4, fill: '#1A1408'},
      {min: [a + 5, FLOOR + 3.7, -0.9], max: [a + CAR - 5, FLOOR + 4.3, 0.9], w: 2},
    ] as Box[];
  }).flat();

const TrainPlan: React.FC<{T: number}> = ({T}) => {
  const len = 4 * CAR + 3 * GAP;
  const x = -len / 2 - 190 * (1 - prog(T, 0.1, 1.9, ARRIVE)) + 1.2 * T;
  const cam: Cam = {yaw: -0.98 + 0.34 * prog(T, 0, DATE - TRAIN, CAMERA), pitch: 0.34, dist: 120, scale: 18, cx: 540, cy: 985, at: [0, 10, 0]};
  const P = (p: V3): Pt => project(p, cam).slice(0, 2) as Pt;
  const poly = (pts: V3[]) => pts.map((p) => P(p).map((n) => n.toFixed(1)).join(',')).join(' ');
  const deck: Box[] = [
    {min: [-170, DECK_Y - 1.8, -3.4], max: [170, DECK_Y, 3.4], w: 3},
    {min: [-170, DECK_Y, -3.4], max: [170, DECK_Y + 0.9, -3.1], w: 2, op: 0.7},
  ];
  const piers: Box[] = [-144, -108, -72, -36, 0, 36, 72, 108, 144].flatMap((p): Box[] => [
    {min: [p - 1.3, -5, -1.3], max: [p + 1.3, DECK_Y - 3.4, 1.3], w: 2.5, op: 0.85},
    {min: [p - 1.6, DECK_Y - 3.4, -2.9], max: [p + 1.6, DECK_Y - 1.8, 2.9], w: 2.5, op: 0.85},
  ]);
  const paint = (boxes: Box[], base: number) =>
    boxes
      .map((b) => boxFaces(b, cam))
      .sort((a, b) => Math.max(...b.map((f) => f.depth)) - Math.max(...a.map((f) => f.depth)))
      .flat()
      .map((f, i) => <polygon key={`${base}-${i}`} points={f.pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')} fill={f.fill} stroke={AMBER} strokeWidth={f.w} strokeOpacity={f.op} strokeLinejoin="round" />);
  const cars = [0, 1, 2, 3].map((i) => x + i * (CAR + GAP));
  const z = -1.52;
  const rect = (a: number, b: number, y0: number, y1: number): V3[] => [[a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]];
  const c1 = prog(T, 1.7, 2.1, ARRIVE);
  const c2 = prog(T, 2.6, 3.0, ARRIVE);
  const c3 = prog(T, 3.5, 3.9, ARRIVE);
  const roof = P([x + 1.5 * CAR, FLOOR + 4.3, 0]);
  const door = P([x + 2.5 * CAR, FLOOR + 1.6, z]);
  const roof2 = P([x + 2.6 * CAR, FLOOR + 4.3, 0]);
  return (
    <>
      <AbsoluteFill style={{background: '#0A0805'}} />
      <Grid k={1} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 23}, (_, i) => -44 + i * 4).map((w) => (
          <polyline key={w} points={poly([[-170, -5, w], [170, -5, w]])} fill="none" stroke={AMBER} strokeWidth={1.5} strokeOpacity={0.16} strokeDasharray="34 18" strokeDashoffset={-T * 14 + w * 9} />
        ))}
        {paint(piers, 1)}
        {paint(deck, 2)}
        {[-0.8, 0.8].map((r) => (
          <polyline key={r} points={poly([[-170, DECK_Y + 0.05, r], [170, DECK_Y + 0.05, r]])} stroke={AMBER} strokeWidth={2.5} fill="none" />
        ))}
        {paint(trainBoxes(x), 3)}
        {cars.map((a, i) => (
          <g key={i} stroke={AMBER} strokeWidth={2} fill="rgba(255,176,0,0.2)">
            {[3.2, 8.7, 14.2].map((o) => (
              <polygon key={o} points={poly(rect(a + o - 0.9, a + o + 0.9, FLOOR + 0.3, FLOOR + 3))} fill="none" />
            ))}
            {[[0.7, 1.9], [4.6, 7.3], [10.1, 12.8], [15.6, 18.3]].map(([p, q]) => (
              <polygon key={p} points={poly(rect(a + p, a + q, FLOOR + 1.5, FLOOR + 2.9))} />
            ))}
            <polyline points={poly([[a, FLOOR + 0.9, z], [a + CAR, FLOOR + 0.9, z]])} strokeOpacity={0.6} />
          </g>
        ))}
        {paint([{min: [-170, DECK_Y, -3.4], max: [170, DECK_Y + 0.7, -3.1], w: 2, op: 0.8}], 4)}
        <g stroke={C.ink} strokeWidth={3} fill={C.ink}>
          {([[roof, [330, 690], c1], [door, [650, 1290], c2], [roof2, [800, 690], c3]] as [Pt, Pt, number][]).map(([a, b, k], i) =>
            k > 0 ? (
              <g key={i} opacity={k}>
                <line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} />
                <circle cx={a[0]} cy={a[1]} r={9} />
              </g>
            ) : null,
          )}
        </g>
      </svg>
      <Label x={72} y={560} k={c1} big="5 minit" sub="kira-kira, sehala" />
      <Label x={1008} y={560} k={c3} big="Setiap 4 minit" sub="waktu puncak" align="right" />
      <Label x={400} y={1290} k={c2} big="RM9 pergi, S$9 balik" sub="tambang standard sehala" size={48} />
      <div style={{position: 'absolute', left: 86, top: 1462, fontFamily: MONO, fontWeight: 500, fontSize: 26, color: '#D8D6CE'}}>ILUSTRASI, TIDAK MENGIKUT SKALA</div>
    </>
  );
};

const HEADS: Head[] = [
  {at: 0, end: DIM, lines: ['Laluan RTS dari Johor Bahru', <>ke Singapura: {hot('4 kilometer.')}</>]},
  {at: DIM, end: TRAIN, lines: ['Sebahagian besar laluan', hot('berada di Malaysia.')]},
  {at: TRAIN, end: DATE, lines: ['Perjalanan mengambil masa', hot('kira-kira lima minit.')]},
  {at: DATE, end: OUT, lines: ['RTS dijangka bermula', hot('pada Februari 2027.')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: DIM, text: 'RTS-LINK.COM. LALUAN: OPENSTREETMAP. IMEJ: ESRI'},
  {at: DIM, end: TRAIN, text: 'RTS-LINK.COM. LALUAN: OPENSTREETMAP'},
  {at: TRAIN, end: DATE, text: 'RTS-LINK.COM, 24 DIS 2026'},
  {at: DATE, end: OUT, text: 'RTSO, 22 DIS 2026. TERTAKLUK KEPADA KELULUSAN KESELAMATAN'},
];
const CUES: Cue[] = [
  {at: 0.4, sfx: 'g_pin_lock', vol: 0.3},
  {at: SCAN, sfx: 'g_cut_static', vol: 0.35},
  {at: SCAN + 0.9, sfx: 'g_pin_lock', vol: 0.3},
  {at: DIM + 0.3, sfx: 'g_tick_relay', vol: 0.35},
  {at: DIM + 1.7, sfx: 'g_tick_relay', vol: 0.35},
  {at: TRAIN, sfx: 'g_dive_jet', vol: 0.35},
  ...[1.7, 2.6, 3.5].map((a) => ({at: TRAIN + a, sfx: 'g_tick_toggle', vol: 0.35})),
  {at: DATE, sfx: 'g_cut_static', vol: 0.3},
];

export const Pelan: React.FC = () => {
  const t = useT();
  const train = life(t, TRAIN, DATE + 0.1, 0.3, 0.3);
  return (
    <LabFrame dur={PELAN_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <MapPlan t={t} />
      {train > 0 ? (
        <AbsoluteFill style={{opacity: train}}>
          <TrainPlan T={t - TRAIN} />
        </AbsoluteFill>
      ) : null}
    </LabFrame>
  );
};
