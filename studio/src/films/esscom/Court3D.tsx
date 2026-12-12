import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {Body, assertPhysics} from '../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../inkline/Ink';
import {box, merge} from '../inkline/kit/geo';
import {FAINT, HERO, Halo, PAPER, Painted, Pool, STRUCT, useInkFonts} from '../inkline/kit/SetKit';
import {Px} from '../cipfokusv2/GateLabels';
import {BRAND} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {COUNSEL, CROSS, HANDOFF, PLATES, RECORD, SAID, STAND, UNPROVEN} from './data';
import {BeatText, CalloutBox, ROWS_BOX, Stamp} from './CourtText';

// FOKUS esscom hero (18 Nov 2026, v2 design pass): one ink-line take of an EMPTY courtroom, ILUSTRASI. No people are drawn.
// The set is compact and framed on the diagonal so the stand and both tables read big. Canvas y 260 to 1260; headline over its
// top, rows over its bottom on a scrim. W: corner wide, plates PLAINTIF / DEFENDAN. A: in on the witness stand (lit amber), her
// evidence, stamp BELUM DIBUKTIKAN. B: the defence table takes the light (stand goes down), the government counsel's
// suggestions and her answer. C: back out wide from the other corner, what she conceded and the husband's lock-up record evidence.
// Things that move besides the camera: the ceiling fan turns, the wall clock's second hand sweeps, the stand light fades.
// Set kit v2 rules run in render: assertPhysics, assertCamera (2 m, moves >= 2.4 s), assertLabels.

const AMBER = BRAND.accent;
export const CANVAS_TOP = 260;
export const CANVAS_H = 1000;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 92%, transparent 100%)';

const WALL_Z = -6.4;
const STAND_AT: V3 = [-3.4, 0, -1.6];
const STAND_SIZE: V3 = [2.2, 1.5, 1.8];
const TABLE_X = 2.4;
const TABLE_Z = 2.4;
const TABLE = {w: 3.0, h: 0.82, d: 1.2};
const PANEL = {w: 2.6, h: 0.5, y: 0.42, z: TABLE.d / 2 + 0.07};
const BENCH_AT: V3 = [0, 0, -4.6];
const BENCH_SIZE: V3 = [7, 1.7, 2.6];
const FAN_Y = 5.4;
const CLOCK: V3 = [4.0, 3.7, WALL_Z + 0.17];

// ---------- geometry ----------
const seg = (pts: V3[]): number[] => pts.slice(1).flatMap((p, i) => [...pts[i], ...p]);
const ring = (c: V3, r: number, n = 28): number[] => seg(Array.from({length: n + 1}, (_, i): V3 => [c[0] + r * Math.cos((i / n) * Math.PI * 2), c[1] + r * Math.sin((i / n) * Math.PI * 2), c[2]]));

const tableGeo = () => {
  const {w, h, d} = TABLE;
  const legs = [-1, 1].flatMap((sx) => [-1, 1].map((sz) => box(0.08, h - 0.08, 0.08, 0, sx * (w / 2 - 0.12), sz * (d / 2 - 0.12))));
  return {
    top: box(w, 0.08, d, h - 0.08),
    legs: merge(legs),
    panel: box(w - 0.2, 0.62, 0.05, 0.12, 0, d / 2 - 0.05),
    files: merge([box(0.42, 0.06, 0.32, h, -0.7, -0.1), box(0.4, 0.05, 0.3, h + 0.06, -0.68, -0.08), box(0.5, 0.03, 0.36, h, 0.6, 0.05)]),
    mic: new Float32Array(seg([[0.2, h, -0.3], [0.2, h + 0.32, -0.3], [0.2, h + 0.42, -0.18]])),
  };
};

const setGeo = () => {
  const grid: number[] = [];
  for (let x = -20; x <= 20; x += 2) grid.push(x, -0.012, -12, x, -0.012, 14);
  for (let z = -12; z <= 14; z += 2) grid.push(-20, -0.012, z, 20, -0.012, z);
  const battens: number[] = [];
  for (let x = -6.5; x <= 6.5; x += 1.3) battens.push(x, 0.2, WALL_Z + 0.16, x, 4.8, WALL_Z + 0.16);
  const [sx, , sz] = STAND_AT;
  const bar: number[] = [];
  bar.push(...seg([[-6, 0.9, 4.6], [-1.1, 0.9, 4.6]]), ...seg([[1.1, 0.9, 4.6], [6, 0.9, 4.6]]));
  for (let x = -6; x <= -1.1; x += 0.6) bar.push(x, 0, 4.6, x, 0.9, 4.6);
  for (let x = 1.1; x <= 6.01; x += 0.6) bar.push(x, 0, 4.6, x, 0.9, 4.6);
  const ticks: number[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ticks.push(CLOCK[0] + 0.36 * Math.cos(a), CLOCK[1] + 0.36 * Math.sin(a), CLOCK[2] + 0.01, CLOCK[0] + 0.44 * Math.cos(a), CLOCK[1] + 0.44 * Math.sin(a), CLOCK[2] + 0.01);
  }
  return {
    apron: box(60, 0.04, 40, -0.06),
    well: box(14, 0.03, 11, -0.03, 0, -1),
    grid: new Float32Array(grid),
    wall: box(14, 5, 0.3, 0, 0, WALL_Z),
    battens: new Float32Array(battens),
    dais: box(BENCH_SIZE[0], 0.5, BENCH_SIZE[2], 0, 0, BENCH_AT[2]),
    bench: box(6.4, 1.2, 1.0, 0.5, 0, BENCH_AT[2] + 0.75),
    chair: merge([box(1.0, 1.9, 0.18, 0.5, 0, BENCH_AT[2] - 0.6), box(0.9, 0.12, 0.8, 1.0, 0, BENCH_AT[2] - 0.2)]),
    standBase: box(STAND_SIZE[0], 0.25, STAND_SIZE[2], 0, sx, sz),
    standWalls: merge([
      box(STAND_SIZE[0], 1.1, 0.1, 0.25, sx, sz + STAND_SIZE[2] / 2 - 0.05),
      box(0.1, 1.1, STAND_SIZE[2], 0.25, sx - STAND_SIZE[0] / 2 + 0.05, sz),
      box(0.1, 1.1, STAND_SIZE[2], 0.25, sx + STAND_SIZE[0] / 2 - 0.05, sz),
    ]),
    standRail: box(STAND_SIZE[0] + 0.1, 0.08, 0.14, 1.35, sx, sz + STAND_SIZE[2] / 2 - 0.05),
    bar: new Float32Array(bar),
    table: tableGeo(),
    clockRing: new Float32Array([...ring(CLOCK, 0.46), ...ticks]),
    fanRod: new Float32Array(seg([[0, FAN_Y, 0], [0, FAN_Y + 1.6, 0]])),
    fanHub: box(0.3, 0.14, 0.3, FAN_Y - 0.07),
    fanBlades: merge([0, 1, 2, 3].map((i) => box(1.3, 0.03, 0.24, FAN_Y - 0.02, 0.8, 0).rotateY((i * Math.PI) / 2))),
  };
};
type SetGeo = ReturnType<typeof setGeo>;

const Table: React.FC<{x: number; g: SetGeo; word: string; lit: number; ready: boolean; amber?: number}> = ({x, g, word, lit, ready, amber = 0}) => (
  <group position={[x, 0, TABLE_Z]}>
    <Pool pos={[0, 0.03, 0]} size={[4.2, 2.2]} opacity={0.75} />
    <Pool pos={[0, 0.035, 0.3]} size={[5.2, 3.6]} color={amber > 0.5 ? AMBER : PAPER} opacity={0.05 + 0.2 * lit} light />
    <Ink geo={g.table.top} {...HERO} tone={0.5} />
    <Ink geo={g.table.legs} {...STRUCT} />
    <Ink geo={g.table.panel} tone={0.08} outline={2.2} width={1.3} color={amber > 0.5 ? AMBER : PAPER} />
    <Ink geo={g.table.files} {...STRUCT} tone={0.6} outline={1} />
    <InkLines segs={g.table.mic} width={1.6} opacity={0.8} color={STRUCT.color} />
    <Painted w={PANEL.w} h={PANEL.h} rows={[{text: word, size: 0.34, y: PANEL.h / 2 + 0.02, color: amber > 0.5 ? AMBER : PAPER, track: 0.04}]} pos={[0, PANEL.y, PANEL.z]} ready={ready} />
  </group>
);

const Scene: React.FC<{pose: CamPose; T: number; L: Lines}> = ({pose, T, L}) => {
  const ready = useInkFonts();
  const g = useMemo(setGeo, []);
  const standLit = 1 - prog(T, L.B - 0.6, L.B + 1.2);
  const defLit = prog(T, L.B + 0.4, L.B + 2.2) * (1 - prog(T, L.C - 0.6, L.C + 1.2));
  const standColor = standLit > 0.5 ? AMBER : PAPER;
  const fan = T * 1.6;
  const sec = -(T / 60) * Math.PI * 2 + Math.PI / 2;
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.apron} tone={0.13} edges={false} />
      <Ink geo={g.well} tone={0.22} edges={false} />
      <InkLines segs={g.grid} width={1} opacity={0.07} />
      <Ink geo={g.wall} {...STRUCT} tone={0.3} outline={0} />
      <InkLines segs={g.battens} width={1} opacity={0.35} color={FAINT.color} />
      <Pool pos={[0, 0.03, BENCH_AT[2] + 1.6]} size={[10, 2.4]} opacity={0.7} />
      <Ink geo={g.dais} {...STRUCT} tone={0.35} />
      <Ink geo={g.bench} {...STRUCT} tone={0.45} />
      <Ink geo={g.chair} {...STRUCT} tone={0.3} />
      <Pool pos={[STAND_AT[0], 0.03, STAND_AT[2] + 0.3]} size={[3, 2.6]} opacity={0.7} />
      <Pool pos={[STAND_AT[0], 0.04, STAND_AT[2] + 0.9]} size={[4.6, 3.8]} color={AMBER} opacity={0.3 * standLit} light />
      <Halo pos={[STAND_AT[0], 2.3, STAND_AT[2]]} size={1.6} color={AMBER} opacity={0.38 * standLit} />
      <Ink geo={g.standBase} {...STRUCT} />
      <Ink geo={g.standWalls} {...HERO} tone={0.55} color={standColor} opacity={0.6 + 0.4 * standLit} />
      <Ink geo={g.standRail} {...HERO} color={standColor} />
      <Table x={-TABLE_X} g={g} word={PLATES.plaintiff} lit={0.5} ready={ready} />
      <Table x={TABLE_X} g={g} word={PLATES.defendant} lit={defLit} amber={defLit} ready={ready} />
      <InkLines segs={g.bar} width={1.2} opacity={0.5} color={STRUCT.color} />
      <InkLines segs={g.clockRing} width={1.4} opacity={0.8} color={PAPER} />
      <InkLines segs={new Float32Array([CLOCK[0], CLOCK[1], CLOCK[2] + 0.02, CLOCK[0] + 0.38 * Math.cos(sec), CLOCK[1] + 0.38 * Math.sin(sec), CLOCK[2] + 0.02])} width={1.6} color={AMBER} />
      <InkLines segs={g.fanRod} width={1.2} opacity={0.6} color={STRUCT.color} />
      <Ink geo={g.fanHub} {...STRUCT} />
      <group rotation={[0, fan, 0]}>
        <Ink geo={g.fanBlades} {...STRUCT} tone={0.4} />
      </group>
    </>
  );
};

// ---------- physics: everything is still (the fan turns in place); bodies feed the camera rule ----------
const fixed = (name: string, at: V3, size: V3): Body => ({name, size, at: () => ({p: at})});
const STATIC: Body[] = [
  fixed('back wall', [0, 0, WALL_Z], [14, 5, 0.3]),
  fixed('bench', BENCH_AT, BENCH_SIZE),
  fixed('witness stand', STAND_AT, STAND_SIZE),
  fixed('plaintiff table', [-TABLE_X, 0, TABLE_Z], [TABLE.w, TABLE.h, TABLE.d + 0.2]),
  fixed('defence table', [TABLE_X, 0, TABLE_Z], [TABLE.w, TABLE.h, TABLE.d + 0.2]),
  fixed('ceiling fan', [0, FAN_Y - 0.1, 0], [2.9, 0.4, 2.9]),
];
const staticPairs = STATIC.flatMap((p, i) => STATIC.slice(i + 1).map((q): [string, string] => [p.name, q.name]));

// ---------- camera: one take, one position per beat; holds end HANDOFF s before the next beat, when its text has left ----------
type LineId = 'A' | 'B' | 'C';
type Lines = Record<LineId, number> & {E: number};
type Key = {line: LineId; t: number; end?: true; via?: V3} & CamPose;
const KEYS: Key[] = [
  {line: 'A', t: -0.4, pos: [6.6, 5.6, 9.6], target: [-0.6, 0.1, 0.4], fov: 46}, // opens on the corner wide (stand and both plates), then in
  {line: 'A', t: 2.6, pos: [0.8, 3.2, 4.4], target: [-3.4, 0.8, -1.6], fov: 44}, // in on the witness stand
  {line: 'B', t: 0, end: true, pos: [0.4, 3.1, 4.2], target: [-3.4, 0.8, -1.7], fov: 44},
  {line: 'B', t: 2.6, pos: [5.4, 2.6, 7.4], target: [2.6, 0.3, 1.6], fov: 40}, // the defence table
  {line: 'C', t: 0, end: true, pos: [5.7, 2.7, 7.9], target: [2.6, 0.3, 1.6], fov: 40},
  {line: 'C', t: 2.6, pos: [-5.0, 6.0, 10.4], target: [0.5, 0.1, 0.2], fov: 46}, // back out wide from the other corner
  {line: 'C', t: 13.4, pos: [-4.6, 5.8, 10.0], target: [0.5, 0.1, 0.1], fov: 46},
];
type TKey = Key & TakeKey;
/** Story second of a key: `end` keys sit HANDOFF s before their line starts (the hold ends, the move begins). */
const keyT = (q: Key, L: Lines): number => L[q.line] + (q.end ? -HANDOFF : q.t);

// ---------- labels: fixed callout boxes with a leader to the thing they name (never over a plate) ----------
type Callout = {id: string; anchor: V3; box: Box; life: [number, number]; big: string; small: string; amber?: boolean};
const lifeOf = (T: number) => (a: number, b: number): number => prog(T, a, a + 0.45, ARRIVE) * (1 - prog(T, b - 0.35, b, LEAVE));
const calloutsOf = (L: Lines): Callout[] => [
  {id: 'stand', anchor: [STAND_AT[0], 1.55, STAND_AT[2] + 0.9], box: {left: 64, top: 470, w: 470, h: 98}, life: [L.A + 2.8, L.B - HANDOFF], big: STAND.big, small: STAND.small, amber: true},
  {id: 'counsel', anchor: [TABLE_X, 0.9, TABLE_Z - 0.2], box: {left: 470, top: 514, w: 560, h: 98}, life: [L.B + 2.8, L.C - HANDOFF], big: COUNSEL.big, small: COUNSEL.small},
];
export const STAMP_A: Box = {left: 576, top: 452, w: 448, h: 80};
const chipsAt = (T: number, L: Lines): {id: string; box: Box; k: number}[] => {
  const life = lifeOf(T);
  return [
    {id: 'rows', box: ROWS_BOX, k: life(0.2, L.E)},
    {id: 'belum dibuktikan', box: STAMP_A, k: life(L.A + 4.0, L.B - HANDOFF)},
  ];
};
const SHOWN = 0.5;
const plateQuad = (x: number, pt: (p: V3) => Px): Px[] | null => {
  const z = TABLE_Z + PANEL.z;
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => pt([x + (s * PANEL.w) / 2, PANEL.y + (u * PANEL.h) / 2, z]));
  return c.some((p) => p.behind) ? null : c;
};
const labelSample =
  (L: Lines, keys: TKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    const life = lifeOf(T);
    return {
      tags: calloutsOf(L)
        .filter((c) => life(...c.life) > SHOWN)
        .map((c) => ({id: c.id, box: c.box})),
      chips: chipsAt(T, L).filter((c) => c.k > SHOWN && c.id !== 'rows'),
      plates: [-TABLE_X, TABLE_X].map((x) => ({id: x < 0 ? 'plate PLAINTIF' : 'plate DEFENDAN', quad: plateQuad(x, pt)})),
    };
  };

export const CourtStage: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const base = at('A');
  const T = (frame - base) / fps;
  const L: Lines = useMemo(() => ({A: 0, B: (at('B') - base) / fps, C: (at('C') - base) / fps, E: (end('C') - base) / fps}), [base]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys = useMemo(() => KEYS.map((q): TKey => ({...q, T: keyT(q, L), name: `${q.line} ${q.end ? 'hold end' : q.t}`})), [L]);
  assertPhysics('esscom court', STATIC, [-0.5, L.E + 0.5], {contacts: staticPairs});
  assertCamera('esscom court', keys, STATIC, [-0.5, L.E]);
  assertLabels('esscom court', takeStamp(keys), [0, L.E], labelSample(L, keys));
  const k = prog(T, -0.05, 0.3) * (1 - prog(T, L.E - 0.2, L.E + 0.15)); // short hand-offs: no blank frame either side
  if (k <= 0) return null;

  const pose = poseAt(T, keys);
  const P = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const life = lifeOf(T);
  const [, stampA] = chipsAt(T, L);
  const win = (a: number, b: number) => ({t: T, a, b});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} L={L} />
      </ThreeCanvas>
      {calloutsOf(L).map((c) => (
        <CalloutBox key={c.id} at={P(c.anchor)} box={c.box} k={life(...c.life)} big={c.big} small={c.small} amber={c.amber} />
      ))}
      <Stamp box={STAMP_A} k={stampA.k} text={UNPROVEN} size={34} />
      <BeatText beat={SAID} {...win(L.A, L.B - HANDOFF)} rowsAt={2.4} />
      <BeatText beat={CROSS} {...win(L.B, L.C - HANDOFF)} rowsAt={2.0} />
      <BeatText beat={RECORD} {...win(L.C, L.E - 0.1)} rowsAt={2.4} size={40} />
    </div>
  );
};
