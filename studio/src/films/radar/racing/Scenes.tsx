// RADAR Calon SPM ditahan sebab wheelie (15 Nov 2026), the story layers.
// 1. RoadGlow (map overlay): Jalan Sultan Ismail as drawn by OSM (48-point centre line of both carriageways, research/racing_geo),
//    where JPJ gathered everyone it held for checks. Not a claim that the racing happened on it: JPJ said the operation ran at
//    "beberapa lokasi di sekitar Kuala Lumpur".
// 2. OpPhoto: Bernama's photo from this operation (via FMT, 15 Nov), riders pushing their motorcycles past a JPJ officer. Riders'
//    faces and number plates blurred by PAKSI (some may be minors); the officer on duty stays sharp.
// 3. Pour: 1,387 dots, one per motorcycle JPJ stopped "bagi tujuan pemeriksaan", rise from all over the city (the operation ran at
//    "beberapa lokasi di sekitar Kuala Lumpur"; no source says where the motorcycles were checked) and settle in a grid. Then the 17
//    people held, one helmet each, as JPJ split them: 8 under s.42A(1) and (2), 9 for extreme modification. The 17 sit in their
//    own rows, not inside the grid: no source says the 17 came from the 1,387.
// 4. Wheelie: an ink-line underbone motorcycle rolls in and lifts its front wheel ("mengangkat tayar hadapan", Bernama), pivoting
//    on the rear wheel's contact point so the back wheel never leaves the ground.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {Proj} from '../Radar';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';
import ROAD from './jsi.json';

type LL = [number, number];
type P = {x: number; y: number};
export const JSI = ROAD as LL[];
export const JSI_MID: LL = JSI[Math.floor(JSI.length * 0.55)];

const DARK = '#050505';
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const mix = (a: number, b: number, k: number): number => a + (b - a) * k;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

/** Seeded random (mulberry32): the same dots every frame and every render. */
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
  return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
};

/** Screen polyline with its cumulative length, and the point at a fraction u of it. */
const polyline = (pts: P[]) => {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const len = cum[cum.length - 1];
  const at = (u: number): P => {
    const d = Math.max(0, Math.min(1, u)) * len;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    const k = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return {x: mix(pts[i - 1].x, pts[i].x, k), y: mix(pts[i - 1].y, pts[i].y, k)};
  };
  return {len, at, d: pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')};
};

// ---------- 1. the road ----------
const PULSES = 14; // headlight pulses running along the road, both ways
export const RoadGlow: React.FC<{t: number; proj: Proj; cover: number; from: number; to: number}> = ({t, proj, cover, from, to}) => {
  const k = life(t, from, to, 0.3, 0.4) * (1 - cover);
  const draw = prog(t, from, from + 1.3, CAMERA);
  if (k <= 0 || draw <= 0) return null; // never a path at progress 0 (round caps leave dots)
  const line = polyline(JSI.map(([la, lo]) => proj(la, lo)));
  const r = rng(7);
  const pulses = Array.from({length: PULSES}, (_, i) => {
    const dir = i % 2 ? 1 : -1;
    const u = (((r() + dir * (t - from) * 0.11) % 1) + 1) % 1;
    return u <= draw ? line.at(u) : null;
  });
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, overflow: 'visible'}}>
      <path d={line.d} fill="none" stroke="rgba(5,5,5,0.75)" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={line.d} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      {pulses.map((p, i) => (p ? <circle key={i} cx={p.x} cy={p.y} r={5} fill="#FFF3D6" opacity={0.9} /> : null))}
    </svg>
  );
};

// ---------- 2. the photo ----------
const IMG = {w: 1600, h: 1000}; // public/radar/racing/op_blur.jpg (Bernama via FMT, blurred by PAKSI)
export const PHOTO_W = 760; // clear of TikTok's right rail
export const PHOTO_H = 475;
type Focus = {x: number; y: number; s: number};
const place = (f: Focus) => ({
  tx: Math.min(0, Math.max(PHOTO_W - f.s * IMG.w, PHOTO_W / 2 - f.s * f.x)),
  ty: Math.min(0, Math.max(PHOTO_H - f.s * IMG.h, PHOTO_H / 2 - f.s * f.y)),
});
const WIDE: Focus = {x: IMG.w / 2, y: IMG.h / 2, s: PHOTO_W / IMG.w};
const RIDERS: Focus = {x: 860, y: 640, s: 0.62}; // the line of riders and their motorcycles, the officer at the left edge
export const OpPhoto: React.FC<{top: number; s: number}> = ({top, s}) => {
  const open = prog(s, 0.05, 0.55, CAMERA);
  const push = prog(s, 0.5, 2.9, CAMERA);
  const a = place(WIDE);
  const b = place(RIDERS);
  const inset = (1 - open) * 46;
  return (
    <div style={{position: 'absolute', left: X0, top, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', background: DARK, clipPath: `inset(${inset}% 0 ${inset}% 0)`}}>
      <Img
        src={staticFile('radar/racing/op_blur.jpg')}
        style={{position: 'absolute', left: 0, top: 0, width: IMG.w, height: IMG.h, transformOrigin: '0 0', transform: `translate(${mix(a.tx, b.tx, push)}px, ${mix(a.ty, b.ty, push)}px) scale(${mix(WIDE.s, RIDERS.s, push)})`}}
      />
      <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 3px ${INK}`}} />
      <div style={{position: 'absolute', left: 18, bottom: 16, ...mono(22, INK), background: 'rgba(5,5,5,0.82)', padding: '4px 12px', opacity: prog(s, 1.0, 1.3, ARRIVE)}}>MUKA DAN PLAT DIKABURKAN PAKSI</div>
    </div>
  );
};

// ---------- 3. the pour: 1,387 motorcycles, then the 17 held ----------
export const STOPPED = 1387;
export const HELD = {race: 8, mod: 9};
const COLS = 70;
const PITCH = 11;
const GRID_X = X0 + (790 - COLS * PITCH) / 2 + PITCH / 2;
const GRID_Y = 600;
const DOT_R = 3.9;
export const POUR_AT = {start: 0.1, spread: 1.15, fly: 0.55, held: 1.95, race: 2.25, mod: 2.8};
const POUR = (() => {
  const r = rng(1387);
  // start: a random ground point within ~2.5 km of the landing view, never on the road on purpose
  return Array.from({length: STOPPED}, (_, i) => ({lat: 3.1539 + (r() - 0.5) * 0.045, lon: 101.703 + (r() - 0.5) * 0.03, delay: POUR_AT.start + (i / STOPPED) * POUR_AT.spread + r() * 0.12, bow: 30 + r() * 50}));
})();
const cellOf = (i: number): P => ({x: GRID_X + (i % COLS) * PITCH, y: GRID_Y + Math.floor(i / COLS) * PITCH});
const GRID_BOTTOM = GRID_Y + Math.ceil(STOPPED / COLS) * PITCH; // 20 rows: y 820

/** A rider's helmet, side view, facing right. */
const Helmet: React.FC<{size: number; fill: string; stroke: string; k: number}> = ({size, fill, stroke, k}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{flex: 'none', opacity: k, transform: `translateY(${(1 - k) * 10}px) scale(${0.7 + 0.3 * k})`}}>
    <path d="M6 32 C6 16 16 6 28 6 C38 6 44 14 44 24 L44 32 Q44 38 38 38 L12 38 Q6 38 6 32 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
    <path d="M30 18 L44 18 L44 28 L30 28 Q26 23 30 18 Z" fill={DARK} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);

const HELMET = 50;
const HELMET_GAP = 8;
const ROW_Y = [934, 996];
const HeldRow: React.FC<{y: number; n: number; s: number; at: number; amber: boolean; label: [string, string]}> = ({y, n, s, at, amber, label}) => {
  const lk = prog(s, at + n * 0.06, at + n * 0.06 + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', left: X0, top: y, display: 'flex', alignItems: 'center', gap: HELMET_GAP}}>
      {Array.from({length: n}, (_, i) => (
        <Helmet key={i} size={HELMET} fill={amber ? AMBER : DARK} stroke={amber ? AMBER : INK} k={prog(s, at + i * 0.06, at + i * 0.06 + 0.25, ARRIVE)} />
      ))}
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginLeft: 10, ...rise(lk, 8)}}>
        <div style={{...mono(46, amber ? AMBER : INK, 800), letterSpacing: 0}}>{n}</div>
        <div style={{...mono(22, amber ? AMBER : INK, 800), lineHeight: 1.15}}>
          {label[0]}
          <br />
          {label[1]}
        </div>
      </div>
    </div>
  );
};

export const Pour: React.FC<{s: number; proj: Proj}> = ({s, proj}) => {
  const road = polyline(JSI.map(([la, lo]) => proj(la, lo)));
  const roadK = 1 - prog(s, POUR_AT.start + POUR_AT.spread, POUR_AT.start + POUR_AT.spread + 0.5, LEAVE);
  const dots = POUR.map((d, i) => {
    const k = prog(s, d.delay, d.delay + POUR_AT.fly, ARRIVE);
    if (k <= 0) return null;
    const a = proj(d.lat, d.lon);
    const b = cellOf(i);
    return {x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) - Math.sin(Math.PI * k) * d.bow, k};
  });
  const heldK = prog(s, POUR_AT.held, POUR_AT.held + 0.35, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {roadK > 0 ? <path d={road.d} fill="none" stroke={AMBER} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.85 * roadK} /> : null}
        {dots.map((p, i) => (p ? <circle key={i} cx={p.x} cy={p.y} r={DOT_R} fill={p.k < 1 ? '#FFF3D6' : INK} opacity={0.5 + 0.45 * p.k} /> : null))}
      </svg>
      <div style={{position: 'absolute', left: X0, top: GRID_BOTTOM + 8, ...mono(22, LBL), opacity: prog(s, POUR_AT.start + 0.6, POUR_AT.start + 0.9, ARRIVE)}}>1 TITIK = 1 MOTOSIKAL</div>
      <div style={{position: 'absolute', left: X0, top: 866, width: 790, ...said(46), ...rise(heldK)}}>
        <span style={{color: AMBER}}>17 orang</span> ditahan.
      </div>
      <HeldRow y={ROW_Y[0]} n={HELD.race} s={s} at={POUR_AT.race} amber label={['LUMBA ATAU', 'UJI LAJU']} />
      <HeldRow y={ROW_Y[1]} n={HELD.mod} s={s} at={POUR_AT.mod} amber={false} label={['UBAH SUAI', 'EKSTREM']} />
    </div>
  );
};

// ---------- 4. the wheelie ----------
// Bike drawn in a 560 x 300 box facing right; ground at y 300; rear contact (110, 300) is the pivot.
const BIKE_SCALE = 1.2;
const PIVOT = {x: 110, y: 300};
export const BIKE_AT = {roll: 0.15, rollS: 1.0, lift: 1.25, liftS: 0.6, tag: 1.9, chip: 3.4};
const LIFT_DEG = 22;
const WHEEL_R = 70;
const Wheel: React.FC<{cx: number; cy: number; spin: number; color: string}> = ({cx, cy, spin, color}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${spin})`}>
    <circle r={WHEEL_R} fill={DARK} stroke={color} strokeWidth={9} />
    <circle r={WHEEL_R - 16} fill="none" stroke={color} strokeWidth={2.5} opacity={0.6} />
    {[0, 60, 120].map((a) => (
      <line key={a} x1={-(WHEEL_R - 16)} y1={0} x2={WHEEL_R - 16} y2={0} stroke={color} strokeWidth={4} transform={`rotate(${a})`} />
    ))}
    <circle r={12} fill={color} />
  </g>
);

export const Wheelie: React.FC<{s: number; left: number; top: number}> = ({s, left, top}) => {
  const roll = prog(s, BIKE_AT.roll, BIKE_AT.roll + BIKE_AT.rollS, ARRIVE);
  const lift = prog(s, BIKE_AT.lift, BIKE_AT.lift + BIKE_AT.liftS, ARRIVE);
  const wobble = lift >= 1 ? Math.sin((s - BIKE_AT.lift - BIKE_AT.liftS) * 5) * 1.5 : 0;
  const deg = -(LIFT_DEG * lift + wobble);
  const dx = (1 - roll) * -760;
  const travel = s * 520; // px of ground covered, so the wheels keep turning while the bike holds its place
  const spin = (travel / (2 * Math.PI * WHEEL_R)) * 360;
  const tagK = prog(s, BIKE_AT.tag, BIKE_AT.tag + 0.35, ARRIVE);
  const front = lift > 0.05 ? AMBER : INK; // the lifted wheel in amber
  const ink = {stroke: INK, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <div style={{position: 'absolute', left, top, width: 760, height: 380}}>
      {/* ground line and speed streaks: the road moves, the bike holds its place */}
      <svg width={760} height={380} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={-40} y1={PIVOT.y * BIKE_SCALE} x2={720} y2={PIVOT.y * BIKE_SCALE} stroke={LBL} strokeWidth={3} />
        {Array.from({length: 7}, (_, i) => {
          const x = 720 - ((((s * 900 + i * 120) % 840) + 840) % 840);
          return <line key={i} x1={x} y1={PIVOT.y * BIKE_SCALE + 18} x2={x + 60} y2={PIVOT.y * BIKE_SCALE + 18} stroke={LBL} strokeWidth={3} opacity={roll * 0.7} />;
        })}
        <g transform={`translate(${dx} 0) scale(${BIKE_SCALE}) rotate(${deg} ${PIVOT.x} ${PIVOT.y})`}>
          {/* motorcycle (underbone, outlined) first, the rider (a solid silhouette, no face) on top */}
          <path d="M150 152 L300 140 L318 196 L232 210 L168 186 Z" fill={DARK} {...ink} />
          <path d="M146 148 L176 132 L300 128 L304 142 Z" fill={DARK} {...ink} />
          <path d="M232 208 L110 230" {...ink} strokeWidth={9} />
          <path d="M300 170 L392 100" {...ink} strokeWidth={9} />
          <path d="M386 88 L470 104 L462 150 L404 146 Z" fill={DARK} {...ink} />
          <path d="M400 100 L450 230" {...ink} strokeWidth={9} />
          <path d="M404 200 Q450 146 500 196" {...ink} fill="none" />
          <path d="M190 240 L300 226" {...ink} strokeWidth={11} />
          <rect x={250} y={184} width={54} height={36} rx={6} fill={DARK} {...ink} />
          <path d="M232 140 L268 126 L334 66 L304 48 Z" fill={INK} />
          <path d="M240 130 L300 144 L338 164 L324 182 L290 164 L236 150 Z" fill={INK} />
          <path d="M324 168 L340 176 L316 226 L298 222 Z" fill={INK} />
          <path d="M312 60 L398 78 L394 92 L306 76 Z" fill={INK} />
          <path d="M378 72 L426 64" {...ink} strokeWidth={9} />
          <circle cx={336} cy={34} r={30} fill={INK} />
          <path d="M342 22 L368 22 L368 42 L342 42 Q334 32 342 22 Z" fill={DARK} />
          <Wheel cx={110} cy={230} spin={spin} color={INK} />
          <Wheel cx={450} cy={230} spin={spin} color={front} />
        </g>
      </svg>
      {/* the plain-words tag on the lifted wheel */}
      <div style={{position: 'absolute', left: 560, top: 70, ...rise(tagK, 8)}}>
        <div style={{...mono(24, DARK, 800), background: AMBER, padding: '5px 12px', lineHeight: 1.15}}>
          TAYAR DEPAN
          <br />
          DIANGKAT
        </div>
      </div>
    </div>
  );
};

/** One plain fact chip (date). */
export const Chip: React.FC<{text: string; src: string; k: number}> = ({text, src, k}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, ...rise(k, 8)}}>
    <div style={{...mono(28, DARK, 800), background: INK, padding: '6px 14px'}}>{text}</div>
    <div style={{...mono(20, LBL)}}>{src}</div>
  </div>
);
