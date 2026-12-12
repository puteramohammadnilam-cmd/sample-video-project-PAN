// Ink-line 3D take for RADAR 'Cukai pendapatan: T20 bayar 89.53%' (Dewan Rakyat, 30 Nov 2026). ILUSTRASI DATA.
// "Out of every RM100 of individual income tax" = 100 generic coins (plain disc, recessed face, painted RM1; no national coin design).
// Three stacks on a toned floor, coin count to scale with the share (honest height): B40 less than one coin (a dashed slice, the exact
// share is not published), M40 10.2 coins, T20 89.53 coins. Coins fall with real gravity (fall()) and land ON the one below.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CanvasTexture, ExtrudeGeometry, LatheGeometry, Shape, SRGBColorSpace, Vector2} from 'three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {Body, assertPhysics, fall} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink} from '../../inkline/Ink';
import {box} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const CANVAS_TOP = 330;
const CANVAS_H = 640; // ends y 970; chip under it
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';

export type CoinChip = {text: string; src: string; from: number; to: number; amber?: boolean};
export const COINS_LEN = 15.0;

// ---------- the numbers (share of RM100) ----------
const COIN_D = 1.0; // m
const COIN_T = 0.09; // m
const SHARE = {m40: 10.2, t20: 89.53};
const X = {b40: -2.6, m40: 0, t20: 2.6};
const G = 9.81;
const BOUNCE = 0.08; // coins are dead-ish: a few cm of settle, never a hop

/** One coin of a stack: rest height, thickness scale (1 = whole), released at t0, dropped from h above its rest. */
type CoinPlan = {rest: number; sy: number; t0: number; h: number};
const dropTime = (h: number) => Math.sqrt((2 * h) / G);
/** Stack of `whole` coins plus one partial (`part` of a coin thickness), landing from tA to tB (s); the partial lands at tB. */
const plan = (whole: number, part: number, tA: number, tB: number, h: number): CoinPlan[] => {
  const n = whole + 1;
  return Array.from({length: n}, (_, i) => {
    const land = tA + ((tB - tA) * i) / Math.max(1, n - 1);
    return {rest: i * COIN_T, sy: i < whole ? 1 : part, t0: land - dropTime(h), h};
  });
};
const M40_COINS = plan(10, 0.2, 1.7, 3.5, 3.6);
const T20_COINS = plan(89, 0.53, 4.0, 9.2, 4.6);
const T20_TOP = 89 * COIN_T + 0.53 * COIN_T;
const M40_TOP = 10 * COIN_T + 0.2 * COIN_T;
const B40_T0 = 0.85 - dropTime(2.2);
const B40_LAND = 0.85;
export const COIN_CUES = {b40: B40_LAND, m40: 1.7, t20start: 4.0, t20top: 9.2};

/** Centre-base heights of a stack's coins at T, each resting on the one below (a coin never sinks into its neighbour). */
const stackAt = (coins: CoinPlan[], T: number): {y: number; fade: number; sy: number; top: boolean}[] => {
  const out: {y: number; fade: number; sy: number; top: boolean}[] = [];
  let below = 0; // top surface of the coin below
  coins.forEach((c) => {
    if (T < c.t0) return;
    const y = Math.max(c.rest + fall(T, c.t0, c.h, BOUNCE), below);
    out.push({y, fade: prog(T, c.t0, c.t0 + 0.25, ARRIVE), sy: c.sy, top: false});
    below = y + COIN_T * c.sy;
  });
  return out;
};

// ---------- geometry ----------
const coinGeo = () => {
  const r = COIN_D / 2;
  const pts = [[0, 0], [r, 0], [r, COIN_T], [r - 0.07, COIN_T], [r - 0.08, COIN_T * 0.86], [0, COIN_T * 0.86]].map(([x, y]) => new Vector2(x, y));
  return new LatheGeometry(pts, 40);
};
const sliceGeo = () => {
  const r = COIN_D / 2;
  const s = new Shape();
  s.moveTo(0, 0);
  s.absarc(0, 0, r, (-120 * Math.PI) / 180, (-60 * Math.PI) / 180, false);
  s.lineTo(0, 0);
  return new ExtrudeGeometry(s, {depth: COIN_T, bevelEnabled: false, curveSegments: 10}).rotateX(-Math.PI / 2).translate(0, 0, -0.3);
};
let rmTex: CanvasTexture | null = null;
const rmTexture = (): CanvasTexture => {
  if (rmTex) return rmTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  if (!x) throw new Error('rmTexture: no 2D canvas context');
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = PAPER;
  x.font = `800 112px "${SANS}"`;
  x.fillText('RM1', 128, 132);
  rmTex = new CanvasTexture(c);
  rmTex.colorSpace = SRGBColorSpace;
  return rmTex;
};

// ---------- bodies for the rules (final heights; camera must clear the finished stacks) ----------
const bodies: Body[] = [
  {name: 'B40', size: [1, COIN_T, 1], at: () => ({p: [X.b40, 0, 0]})},
  {name: 'M40', size: [1, M40_TOP, 1], at: () => ({p: [X.m40, 0, 0]})},
  {name: 'T20', size: [1, T20_TOP, 1], at: () => ({p: [X.t20, 0, 0]})},
];

const KEYS: TakeKey[] = [
  {T: 0, pos: [-2.0, 2.2, 7.4], target: [-1.6, 0.5, 0], fov: 40, name: 'B40 close'},
  {T: 2.6, pos: [-1.0, 1.8, 7.0], target: [-0.6, 0.6, 0], fov: 40, name: 'M40 close'},
  {T: 5.4, pos: [0.6, 1.6, 8.6], target: [1.2, 2.0, 0], fov: 44, name: 'all three, T20 rising'},
  {T: 8.0, pos: [5.6, 1.0, 5.8], target: [2.6, 4.2, 0], fov: 44, name: 'T20 base'},
  {T: 11.0, pos: [6.6, 8.4, 8.6], target: [2.6, 8.6, 0], fov: 44, name: 'crane up'},
  {T: 13.6, pos: [3.8, 12.6, 10.6], target: [1.2, 6.9, 0], fov: 42, name: 'look down'},
  {T: 15.0, pos: [3.4, 12.9, 10.9], target: [1.2, 6.8, 0], fov: 42, name: 'hold'},
];

// ---------- scene ----------
const Decal: React.FC<{p: V3; map: CanvasTexture; fade: number}> = ({p, map, fade}) => (
  <mesh position={p} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={[0.8, 0.8]} />
    <meshBasicMaterial map={map} transparent opacity={fade * 0.9} toneMapped={false} depthWrite={false} />
  </mesh>
);

const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const ready = useInkFonts();
  const coin = useMemo(coinGeo, []);
  const slice = useMemo(sliceGeo, []);
  const floor = useMemo(() => box(60, 0.04, 60, -0.04, 0, -10), []);
  const map = useMemo(rmTexture, []);
  const m40 = stackAt(M40_COINS, T);
  const t20 = stackAt(T20_COINS, T);
  const b40Y = Math.max(fall(T, B40_T0, 2.2, BOUNCE), 0);
  const b40On = T >= B40_T0;
  const plate = (t: number) => prog(T, t, t + 0.6, ARRIVE);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={floor} tone={0.13} edges={false} />
      <Painted w={12} h={1.7} pos={[0, 0.012, 3.0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[
        {text: 'BAGI SETIAP RM100 CUKAI PENDAPATAN INDIVIDU', size: 0.44, y: 0.48, color: LBL, track: 0.03},
        {text: 'YANG DIKUTIP, PURATA 2021 HINGGA 2025', size: 0.44, y: 1.12, color: LBL, track: 0.03},
      ]} />
      {/* soft contact pools */}
      {[X.b40, X.m40].map((x) => (
        <Pool key={x} pos={[x, 0.014, 0.1]} size={[2.2, 2.2]} opacity={0.45} />
      ))}
      <Pool pos={[X.t20, 0.014, 0.1]} size={[2.6, 2.6]} opacity={0.5} />
      <Pool pos={[X.t20, 0.016, 0.7]} size={[3.6, 3.0]} opacity={0.3} light color={AMBER} />

      {/* B40: a dashed slice of one coin, less than RM1 (exact share not published) */}
      {b40On ? <Ink geo={slice} pos={[X.b40, b40Y, 0]} tone={0.3} outline={1.6} width={1.1} dash={0.07} color={STRUCT.color} opacity={prog(T, B40_T0, B40_T0 + 0.25, ARRIVE)} /> : null}
      {/* M40: whole coins and a thin slice */}
      {m40.map((c, i) => (
        <Ink key={`m${i}`} geo={coin} pos={[X.m40, c.y, 0]} scale={[1, c.sy, 1]} edges={false} tone={0.5} outline={1.5} color={STRUCT.color} opacity={c.fade} />
      ))}
      {/* T20: amber tower */}
      {t20.map((c, i) => (
        <Ink key={`t${i}`} geo={coin} pos={[X.t20, c.y, 0]} scale={[1, c.sy, 1]} edges={false} tone={0.62} outline={2} color={AMBER} opacity={c.fade} />
      ))}
      {/* RM1 face on coins in flight and on each stack's top coin (the rest are covered) */}
      {[...m40, ...t20].map((c, i, all) => {
        const x = i < m40.length ? X.m40 : X.t20;
        const last = i === m40.length - 1 || i === all.length - 1;
        const inAir = c.y > (i < m40.length ? i : i - m40.length) * COIN_T + 0.12;
        return last || inAir ? <Decal key={`d${i}`} p={[x, c.y + COIN_T * c.sy * 0.86 + 0.002, 0]} map={map} fade={c.fade} /> : null;
      })}

      {/* plates */}
      <Painted w={2.6} h={0.7} pos={[X.b40, 0.75, 0.3]} ready={ready} rows={[{text: 'TAK LEBIH RM1', size: 0.4, y: 0.36, color: PAPER, track: 0.02}]} opacity={plate(B40_LAND + 0.3)} />
      <Painted w={2.4} h={0.7} pos={[X.m40, M40_TOP + 0.65, 0]} ready={ready} rows={[{text: 'RM10.20', size: 0.46, y: 0.36, color: PAPER, track: 0.01}]} opacity={plate(3.7)} />
      <Painted w={3.8} h={1.1} pos={[X.t20, T20_TOP + 1.15, 0]} ready={ready} rows={[{text: 'RM89.53', size: 0.8, y: 0.56, color: AMBER, track: 0.01}]} opacity={plate(9.4)} />
      {/* signs at the foot */}
      {([['B40', X.b40, PAPER], ['M40', X.m40, PAPER], ['T20', X.t20, AMBER]] as const).map(([n, x, col]) => (
        <Painted key={n} w={1.6} h={0.62} pos={[x, 0.33, COIN_D / 2 + 0.35]} ready={ready} bg="#141412" rows={[{text: 'KUMPULAN', size: 0.17, y: 0.16, color: col, track: 0.04}, {text: n, size: 0.34, y: 0.42, color: col, track: 0.04}]} />
      ))}
    </>
  );
};

const CHIP: Box = {left: 112, top: 978, w: 856, h: 140};
const ILL: Box = {left: 50, top: CANVAS_TOP + 10, w: 780, h: 52};
const ILL_TEXT = 'ILUSTRASI DATA. HANSARD: KUMPULAN PEMBAYAR CUKAI';
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));

const ChipBox: React.FC<{c: CoinChip; k: number}> = ({c, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: c.amber ? AMBER : C.ink}}>{c.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6}}>{c.src}</div>
      </div>
    </div>
  );

/** One take. `T` = seconds since the take started; `k` = beat opacity. */
export const CoinsStage: React.FC<{T: number; k: number; chips: CoinChip[]}> = ({T, k, chips}) => {
  const span: [number, number] = [0, COINS_LEN];
  assertPhysics('cukait20-coins', bodies, span);
  assertCamera('cukait20-coins', KEYS, bodies, span);
  const sample = (t: number): LabelSample => ({
    tags: [],
    chips: [...chips.filter((c) => life(t, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'ill', box: ILL}],
    plates: [],
  });
  assertLabels('cukait20-coins', `${takeStamp(KEYS)}|${chips.map((c) => `${c.from}-${c.to}`).join()}`, span, sample);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={poseAt(T, KEYS)} T={T} />
      </ThreeCanvas>
      {chips.map((c) => (
        <ChipBox key={c.text} c={c} k={life(T, c.from, c.to)} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, width: ILL.w, height: ILL.h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, fontFamily: MONO, fontWeight: 600, fontSize: 24, letterSpacing: 0, color: C.ink, whiteSpace: 'nowrap'}}>
        {ILL_TEXT}
      </div>
    </div>
  );
};

/** Full-canvas cover plate (1080x1920): strong low angle up the finished amber tower. `T` is the take second drawn (use COINS_LEN). */
const COVER: TakeKey[] = [{T: 0, pos: [5.0, 1.4, 4.4], target: [2.5, 6.4, 0], fov: 58}];
export const CoinsStill: React.FC<{T: number}> = ({T}) => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene pose={poseAt(0, COVER)} T={T} />
    </ThreeCanvas>
  </div>
);
