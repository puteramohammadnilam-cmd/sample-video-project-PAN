// Ink-line 3D take for RADAR 'Kerajaan ambil semula 59 lot tanah River of Life' (announced 4 Dis 2026). ILUSTRASI DATA.
// A counting board, not a map (Fable MUST): 59 identical plinths on an abstract grid, no river shape, no map underlay, because
// lot locations, sizes and holders are not disclosed. Steps: 59 drop in (2017), 7 lift and turn white (dijual atau dilupuskan,
// LKAN 2/2024 via Malay Mail + FMT), one of them grows a block (1 siap dibangunkan), the 52 flip amber + MILIK KERAJAAN stamp while
// the 7 keep a "?" (their fate is not stated), then ONE tree and ONE house stand OFF the board as the PM's two promised uses
// (no split of the tiles: nobody said which lots are small).
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig} from '../../../components/three/Stage';
import {Body, assertPhysics, fall} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink} from '../../inkline/Ink';
import {box, cyl, gable} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const CANVAS_TOP = 420;
const CANVAS_H = 440;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';

export type LotChip = {text: string; src: string; from: number; to: number; amber?: boolean};

// ---------- the board ----------
const COLS = 10;
const N = 59;
const TILE = 0.86;
const PITCH = 1.12;
const TILE_H = 0.16;
const G = 9.81;
const tilePos = (i: number): [number, number] => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  return [(c - (COLS - 1) / 2) * PITCH, (r - 2.5) * PITCH];
};
/** The 7 sold or disposed: spread over the board (illustrative positions). The first of them is the one built on. */
const SOLD = [13, 4, 27, 31, 38, 46, 52];
const BUILT = SOLD[0];
const BUILD_H = 2.0;

// timing (take seconds)
const DROP_A = 0.25;
const DROP_B = 2.3;
const LIFT = [4.6, 5.6] as const;
const LIFT_H = 0.42;
const GROW = [9.0, 10.3] as const;
const FLIP = [12.6, 14.2] as const;
const STAMP = 14.4;
const ASK_MARK = 16.3;
const TREE = [19.5, 20.5] as const;
const HOUSE = [23.3, 24.3] as const;
export const LOTS_LEN = 27.0;
export const LOT_CUES = {drop: DROP_A, lift: LIFT[0], grow: GROW[0], flip: FLIP[0], stamp: STAMP, tree: TREE[0], house: HOUSE[0]};

const dropT0 = (i: number) => {
  const [x, z] = tilePos(i);
  const order = (z + 3) * 0.6 + (x + 6) * 0.08; // a wave from the back row forward
  return DROP_A + (order / 6.2) * (DROP_B - DROP_A) - Math.sqrt((2 * 1.8) / G);
};
const tileY = (i: number, T: number) => {
  const base = Math.max(fall(T, dropT0(i), 1.8, 0.05), 0);
  return SOLD.includes(i) ? base + LIFT_H * prog(T, LIFT[0], LIFT[1], CAMERA) : base;
};
const flipK = (i: number, T: number) => {
  const [x, z] = tilePos(i);
  const d = Math.hypot(x, z) / 7;
  return prog(T, FLIP[0] + d * (FLIP[1] - FLIP[0] - 0.4), FLIP[0] + d * (FLIP[1] - FLIP[0] - 0.4) + 0.4, ARRIVE);
};
const mix = (a: string, b: string, k: number) => {
  const p = (s: string, o: number) => parseInt(s.slice(o, o + 2), 16);
  const ch = (o: number) => Math.round(p(a, o) + (p(b, o) - p(a, o)) * k).toString(16).padStart(2, '0');
  return `#${ch(1)}${ch(3)}${ch(5)}`;
};

// ---------- bodies for the rules ----------
const [BX, BZ] = tilePos(BUILT);
const bodies: Body[] = [
  {name: 'board', size: [COLS * PITCH, TILE_H + LIFT_H, 6 * PITCH], at: () => ({p: [0, 0, 0]})},
  {name: 'block', size: [TILE, BUILD_H, TILE], at: () => ({p: [BX, TILE_H + LIFT_H, BZ]})},
  {name: 'tree', size: [1.2, 2.4, 1.2], at: () => ({p: [-3.4, 0, 5.0]})},
  {name: 'house', size: [1.8, 1.8, 1.6], at: () => ({p: [3.4, 0, 5.0]})},
];

const KEYS: TakeKey[] = [
  {T: 0, pos: [-2.37, 3.16, 9.18], target: [0, 0.2, 0], fov: 42, name: 'board low front'},
  {T: 4.2, pos: [1.29, 4.52, 8.48], target: [0.4, 0.3, -0.4], fov: 42, name: 'over the 7'},
  {T: 8.6, pos: [0.60, 4.00, 5.00], target: [BX, 1.0, BZ], fov: 44, name: 'the one built'},
  {T: 12.2, pos: [0.30, 9.32, 6.85], target: [0, 0, -0.4], fov: 44, name: 'high, wave'},
  {T: 17.0, pos: [0.15, 9.62, 6.61], target: [0, 0, -0.2], fov: 44, name: 'hold'},
  {T: 19.8, pos: [0.00, 5.09, 11.43], target: [0, 0.8, 2.4], fov: 46, name: 'pull back to the front pair'},
  {T: LOTS_LEN, pos: [0.00, 4.94, 11.18], target: [0, 0.8, 2.6], fov: 46, name: 'hold'},
];

// ---------- scene ----------
const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const ready = useInkFonts();
  const tile = useMemo(() => box(TILE, TILE_H, TILE), []);
  const block = useMemo(() => box(TILE * 0.8, 1, TILE * 0.8), []);
  const floor = useMemo(() => box(80, 0.04, 80, -0.04, 0, -10), []);
  const trunk = useMemo(() => cyl(0.12, 0.9), []);
  const crown = useMemo(() => cyl(0.62, 1.4, 0.8, 0, 0, 18, 0.05), []);
  const walls = useMemo(() => box(1.6, 0.95, 1.4), []);
  const roof = useMemo(() => gable(1.6, 1.5, 0.65, 0.95).rotateY(Math.PI / 2), []);
  const grow = prog(T, GROW[0], GROW[1], CAMERA);
  const stamp = prog(T, STAMP, STAMP + 0.5, ARRIVE);
  const mark = prog(T, ASK_MARK, ASK_MARK + 0.5, ARRIVE);
  const tree = prog(T, TREE[0], TREE[1], CAMERA);
  const house = prog(T, HOUSE[0], HOUSE[1], CAMERA);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={floor} tone={0.13} edges={false} />
      <Pool pos={[0, 0.012, 0]} size={[13, 8.4]} opacity={0.4} />
      <Painted w={11} h={0.8} pos={[0, 0.013, 4.0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: '59 LOT TANAH PROJEK SUNGAI NADI KEHIDUPAN', size: 0.4, y: 0.4, color: LBL, track: 0.03}]} opacity={prog(T, 1.0, 1.8, ARRIVE)} />
      {Array.from({length: N}, (_, i) => {
        if (T < dropT0(i)) return null;
        const [x, z] = tilePos(i);
        const sold = SOLD.includes(i);
        const whiteK = sold ? prog(T, LIFT[0], LIFT[1], CAMERA) : 0;
        const amberK = sold ? 0 : flipK(i, T);
        const col = sold ? mix(STRUCT.color, PAPER, whiteK) : mix(STRUCT.color, AMBER, amberK);
        return <Ink key={i} geo={tile} pos={[x, tileY(i, T), z]} tone={sold ? 0.45 + 0.35 * whiteK : 0.45 + 0.2 * amberK} outline={1.6} width={1.1} color={col} opacity={prog(T, dropT0(i), dropT0(i) + 0.2, ARRIVE)} />;
      })}
      {/* the one lot built on: a block grows from its tile */}
      {grow > 0 ? <Ink geo={block} pos={[BX, TILE_H + LIFT_H, BZ]} scale={[1, Math.max(0.02, grow * BUILD_H), 1]} tone={0.5} outline={1.8} color={PAPER} /> : null}
      {grow > 0 ? <Painted w={2.0} h={0.5} pos={[BX, TILE_H + LIFT_H + BUILD_H + 0.45, BZ]} ready={ready} bg="#141412" rows={[{text: '1 LOT SIAP', size: 0.28, y: 0.26, color: PAPER, track: 0.03}]} opacity={prog(T, GROW[1] - 0.2, GROW[1] + 0.3, ARRIVE)} /> : null}
      {/* "?" over the 7: their fate is not stated */}
      {SOLD.filter((i) => i !== BUILT).map((i) => {
        const [x, z] = tilePos(i);
        return <Painted key={`q${i}`} w={0.7} h={0.7} pos={[x, TILE_H + LIFT_H + 0.02, z]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: '?', size: 0.6, y: 0.37, color: C.bg, track: 0}]} opacity={mark} />;
      })}
      {/* stamp: above the board, tilted to the high camera */}
      <Painted w={7.2} h={1.4} pos={[0, 0.9, 4.1]} rot={[-1.0, 0, 0]} ready={ready} bg="#141412" rows={[{text: 'MILIK KERAJAAN', size: 0.9, y: 0.72, color: AMBER, track: 0.04}]} opacity={stamp * (1 - prog(T, TREE[0] - 1.2, TREE[0] - 0.4, LEAVE))} />
      {/* the PM's two promised uses, off the board (no ratio implied) */}
      {tree > 0 ? (
        <>
          <Ink geo={trunk} pos={[-3.4, 0, 5.0]} scale={[1, tree, 1]} tone={0.4} outline={1.4} color={PAPER} />
          <Ink geo={crown} pos={[-3.4, 0, 5.0]} scale={[tree, tree, tree]} tone={0.5} outline={1.6} color={PAPER} />
          <Painted w={2.8} h={0.5} pos={[-3.4, 0.014, 6.3]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'KAWASAN HIJAU', size: 0.32, y: 0.26, color: PAPER, track: 0.03}]} opacity={tree} />
        </>
      ) : null}
      {house > 0 ? (
        <>
          <Ink geo={walls} pos={[3.4, 0, 5.0]} scale={[1, house, 1]} tone={0.5} outline={1.6} color={PAPER} />
          <Ink geo={roof} pos={[3.4, 0, 5.0]} scale={[1, house, 1]} tone={0.5} outline={1.6} color={PAPER} />
          <Painted w={2.8} h={0.5} pos={[3.4, 0.014, 6.3]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'PERUMAHAN', size: 0.32, y: 0.26, color: PAPER, track: 0.03}]} opacity={house} />
        </>
      ) : null}
    </>
  );
};

const CHIP: Box = {left: 112, top: 858, w: 856, h: 146};
const ILL: Box = {left: 112, top: CANVAS_TOP + 4, w: 700, h: 42};
const ILL_TEXT = 'ILUSTRASI: LOKASI DAN KELUASAN LOT TIDAK DIDEDAHKAN';
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));

const ChipBox: React.FC<{c: LotChip; k: number}> = ({c, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', minHeight: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 18px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.14, color: c.amber ? AMBER : C.ink, textWrap: 'pretty'}}>{c.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6, whiteSpace: 'nowrap'}}>{c.src}</div>
      </div>
    </div>
  );

/** One take. `T` = seconds since the take started; `k` = beat opacity. */
export const LotsStage: React.FC<{T: number; k: number; chips: LotChip[]}> = ({T, k, chips}) => {
  const span: [number, number] = [0, LOTS_LEN];
  assertPhysics('rol59-lots', bodies, span);
  assertCamera('rol59-lots', KEYS, bodies, span);
  const sample = (t: number): LabelSample => ({
    tags: [],
    chips: [...chips.filter((c) => life(t, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'ill', box: ILL}],
    plates: [],
  });
  assertLabels('rol59-lots', `${takeStamp(KEYS)}|${chips.map((c) => `${c.from}-${c.to}`).join()}`, span, sample);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={poseAt(T, KEYS)} T={T} />
      </ThreeCanvas>
      {chips.map((c) => (
        <ChipBox key={c.text} c={c} k={life(T, c.from, c.to)} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, width: ILL.w, height: ILL.h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 0, color: C.ink, whiteSpace: 'nowrap'}}>
        {ILL_TEXT}
      </div>
    </div>
  );
};

/** Full-canvas plate for the cover: high view of the flipped board. */
const COVER: TakeKey[] = [{T: 0, pos: [0, 15.5, 13.5], target: [0, 0, 0.8], fov: 46}];
export const LotsStill: React.FC<{T: number}> = ({T}) => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene pose={poseAt(0, COVER)} T={T} />
    </ThreeCanvas>
  </div>
);
