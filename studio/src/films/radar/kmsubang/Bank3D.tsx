// Hero of RADAR 'Jalan di Kampung Melayu Subang dinaiki air lagi' (1 Dis 2026): ILUSTRASI of the November PROMISES only, never of today's
// flood. Advisor (Fable, research/plan_kmsubang.md) MUST 2: no water rising over the bund, because no source says the river overflowed on
// 1 Dis. So the river stays at its bed, the bund is drawn as it stands with the promised 0.5 to 1 m raise as dashed amber ghost lines,
// and three site signboards along the landward toe carry the status of each promised work, each with its date or "TIADA TARIKH".
// World in metres: the river runs along x at z < -2, the bund is centred on z = 0, the kampung is +z, the camera looks from +z.
// The houses are generic single-storey forms, not real addresses.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, gable, merge, profile} from '../../inkline/kit/geo';
import {Road} from '../../inkline/kit/Ground';
import {FAINT, PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';
import {BOARDS, BoardText, HERO_SRC, LINES} from './text';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
export const CANVAS_TOP = 330;
export const CANVAS_H = 640; // ends at y 970: the chip sits under it, clear of the head block (y 1140)
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 92%, transparent 100%)';

// ---------- the set ----------
const X0 = -40;
const X1 = 40;
const BUND_H = 1.0; // illustrative: no source gives the present height
const RAISE = [0.5, 1.0]; // promised, Izham Hashim via The Star 4 Nov
const BED = -2.2;
const WATER = -1.5; // the river at its bed level: nothing about today's level is drawn here
const BOARD_X = [-7.5, 0, 7.5];
const BOARD_Z = 3.4;
const PLATE = {w: 3.2, h: 2.1, y: 2.5};
const HOUSE_X = [-27, -18, -9, 0, 9, 18, 27];
const HOUSE_Z = 26;
const GX: [number, number] = [-26, 14]; // the stretch drawn with the promised raise (illustrative: 'several identified spots')

// ---------- camera: wide on the bund and the promised raise, then along the three boards, then back ----------
const T_WIDE = 5.8; // promise chip (14 w) + amber tag (6 w): about 3 w/s
const MOVE = 2.4;
const HOLD = 2.8;
const boardKey = (x: number, t: number): TakeKey => ({T: t, pos: [x + 0.6, 2.9, 10.6], target: [x, 2.4, BOARD_Z], fov: 36, name: `board ${x}`});
const boardHold = (x: number, t: number): TakeKey => ({T: t, pos: [x - 0.2, 2.9, 10.3], target: [x - 0.3, 2.4, BOARD_Z], fov: 36, name: `hold ${x}`});
const B_AT = BOARD_X.map((_, i) => T_WIDE + MOVE + i * (HOLD + MOVE)); // each board arrives
const T_BACK = B_AT[2] + HOLD;
export const T_END_LINE = T_BACK + MOVE;
export const HERO_LEN = Math.round((T_END_LINE + 3.6) * 20) / 20; // closing line, 10 words at 3 w/s + fades
const keysOf = (): TakeKey[] => ([
  {T: 0, pos: [-17, 11, 13.5], target: [-4, -0.6, -2], fov: 46, name: 'wide'},
  {T: T_WIDE, pos: [-15.2, 10, 13], target: [-4.5, -0.3, -2], fov: 46, name: 'wide drift'},
  ...BOARD_X.flatMap((x, i) => [boardKey(x, B_AT[i]), boardHold(x, B_AT[i] + HOLD)]),
  {T: T_END_LINE, pos: [0, 6.0, 18.6], target: [0, 2.0, BOARD_Z], fov: 52, name: 'back'},
  {T: HERO_LEN, pos: [0.3, 6.1, 19.0], target: [0, 2.0, BOARD_Z], fov: 52, name: 'back drift'},
] as TakeKey[]).map((k, i, a) => (i > 0 && k.T === a[i - 1].T ? {...k, T: k.T + 0.01} : k));

// ---------- words under the canvas (one list: drawn and checked) ----------
const CHIP: Box = {left: 112, top: 978, w: 856, h: 150};
const ILL: Box = {left: 112, top: CANVAS_TOP, w: 640, h: 60};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const chipsAt = (T: number) => [
  {id: 'janji', text: LINES.promise, src: HERO_SRC.promise, k: life(T, 0.5, T_WIDE + 0.9)},
  ...BOARDS.map((b, i) => ({id: b.id, text: b.chip, src: b.src, k: life(T, B_AT[i] - 0.5, B_AT[i] + HOLD + 0.7)})),
  {id: 'tiga', text: LINES.close, src: HERO_SRC.close, k: life(T, T_END_LINE - 0.6, HERO_LEN + 0.3)},
];
const RAISE_TAG = {text: 'DIJANJI: NAIK HINGGA 1 M', sub: 'LUKISAN, BUKAN UKURAN', w: 380, h: 64};
const raiseK = (T: number) => life(T, 1.0, T_WIDE + 0.6);
const siapK = (T: number) => life(T, T_END_LINE - 0.2, HERO_LEN + 0.3);
const SIAP_TAG = {text: 'SIAP: TIADA TARIKH', w: 262, h: 38};
const siapBox = (pt: Proj, x: number): Box => {
  const a = pt([x, PLATE.y + PLATE.h / 2 + 0.35, BOARD_Z]);
  return {left: a.x - SIAP_TAG.w / 2, top: a.y - SIAP_TAG.h, w: SIAP_TAG.w, h: SIAP_TAG.h};
};
type Proj = (p: V3) => {x: number; y: number};
const raiseTagBox = (pt: Proj): Box => {
  const a = pt([-6, BUND_H + RAISE[1] + 0.2, 0]);
  return {left: Math.max(112, a.x - 80), top: a.y - 130, w: RAISE_TAG.w, h: RAISE_TAG.h};
};
const plateQuad = (pt: Proj, x: number) =>
  [
    [x - PLATE.w / 2, PLATE.y + PLATE.h / 2],
    [x + PLATE.w / 2, PLATE.y + PLATE.h / 2],
    [x + PLATE.w / 2, PLATE.y - PLATE.h / 2],
    [x - PLATE.w / 2, PLATE.y - PLATE.h / 2],
  ].map(([px, py]) => pt([px, py, BOARD_Z + 0.08]));
const sample =
  (keys: TakeKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    return {
      tags: [...(raiseK(T) > 0.5 ? [{id: 'naik', box: raiseTagBox(pt)}] : []), ...(siapK(T) > 0.5 ? BOARD_X.map((x, i) => ({id: `siap ${i + 1}`, box: siapBox(pt, x)})) : [])],
      chips: [...chipsAt(T).filter((c) => c.k > 0.5).map((c) => ({id: c.id, box: CHIP})), {id: 'ilustrasi', box: ILL}],
      plates: BOARD_X.map((x, i) => ({id: BOARDS[i].id, quad: plateQuad(pt, x)})),
    };
  };

// ---------- geometry ----------
const geo = () => {
  // bund cross-section (z, y), extruded along x
  const bund = profile([[-2.2, 0], [-0.5, BUND_H], [0.5, BUND_H], [2.2, 0]], X1 - X0).rotateY(-Math.PI / 2);
  // river channel: banks down to the bed on the river side
  const channel = profile([[-2.2, 0], [-4.4, BED], [-16, BED], [-18.2, 0], [-19, 0], [-19, BED - 0.6], [-1.4, BED - 0.6], [-1.4, 0]], X1 - X0).rotateY(-Math.PI / 2);
  // promised raise: dashed lines at +0.5 m and +1.0 m over the crest, both crest edges, and three short risers
  // the promised bund drawn as a see-through amber volume 1 m higher, its crest edges and end profiles dashed; the 0.5 m line faint
  const top = BUND_H + RAISE[1];
  const ghostVol = profile([[-2.6, 0], [-0.5, top], [0.5, top], [2.6, 0]], GX[1] - GX[0]).rotateY(-Math.PI / 2).translate((GX[0] + GX[1]) / 2, 0, 0);
  const ghost: number[] = [];
  [-0.5, 0.5].forEach((z) => ghost.push(GX[0], top, z, GX[1], top, z));
  GX.forEach((x) => ghost.push(x, BUND_H, -1.2, x, top, -0.5, x, top, -0.5, x, top, 0.5, x, top, 0.5, x, BUND_H, 1.2));
  const half = new Float32Array([GX[0], BUND_H + RAISE[0], 0.5, GX[1], BUND_H + RAISE[0], 0.5]);
  // ruler at x = -6: a post with ticks at 0.5 and 1.0 m over the crest
  const ruler = merge([box(0.08, RAISE[1] + 0.1, 0.08, BUND_H, -6, 0.6), ...RAISE.map((r) => box(0.5, 0.05, 0.05, BUND_H + r - 0.025, -6, 0.6))]);
  const posts = merge(BOARD_X.flatMap((x) => [-1, 1].map((s) => box(0.14, PLATE.y + PLATE.h / 2, 0.14, 0, x + s * (PLATE.w / 2 - 0.3), BOARD_Z - 0.1))));
  const plates = merge(BOARD_X.map((x) => box(PLATE.w, PLATE.h, 0.08, PLATE.y - PLATE.h / 2, x, BOARD_Z)));
  const houses = merge(HOUSE_X.flatMap((x) => [box(7, 3.2, 8, 0, x, HOUSE_Z), gable(7.6, 8.8, 2.4, 3.2).translate(x, 0, HOUSE_Z)]));
  const doors = merge(HOUSE_X.flatMap((x) => [box(1.0, 2.1, 0.08, 0, x - 1.6, HOUSE_Z - 4.02), box(1.8, 1.2, 0.08, 1.0, x + 1.5, HOUSE_Z - 4.02)]));
  return {
    ground: box(X1 - X0, 0.04, 40, -0.04, 0, 22),
    bund,
    channel,
    water: new Float32Array([X0, WATER, -4.8, X1, WATER, -4.8, X0, WATER, -15.6, X1, WATER, -15.6]),
    ghost: new Float32Array(ghost),
    ghostVol,
    half,
    ruler,
    posts,
    plates,
    houses,
    doors,
  };
};

// ---------- physics: everything is static; the bodies keep the camera clear ----------
const BODIES: Body[] = [
  {name: 'ban', size: [X1 - X0, BUND_H, 4.4], at: () => ({p: [0, 0, 0]})},
  ...BOARD_X.map((x, i): Body => ({name: `papan ${i + 1}`, size: [PLATE.w, PLATE.y + PLATE.h / 2, 0.3], at: () => ({p: [x, 0, BOARD_Z]})})),
  ...HOUSE_X.map((x, i): Body => ({name: `rumah ${i + 1}`, size: [7, 5.6, 8], at: () => ({p: [x, 0, HOUSE_Z]})})),
];

const Board: React.FC<{x: number; b: BoardText; ready: boolean}> = ({x, b, ready}) => (
  <Painted
    w={PLATE.w - 0.12}
    h={PLATE.h - 0.12}
    pos={[x, PLATE.y, BOARD_Z + 0.05]}
    ready={ready}
    bg="#141412"
    rows={[
      {text: b.title, size: 0.36, y: 0.36, track: 0.01},
      {text: b.where, size: 0.17, y: 0.7, color: LBL, track: 0.02},
      {text: b.status, size: 0.22, y: 1.1, track: 0.01},
      {text: b.done, size: 0.3, y: 1.6, color: AMBER, track: 0.01},
    ]}
  />
);

const Scene: React.FC<{pose: CamPose}> = ({pose}) => {
  const g = useMemo(geo, []);
  const ready = useInkFonts();
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.ground} tone={0.13} edges={false} />
      <Ink geo={g.channel} {...FAINT} tone={0.1} />
      <mesh position={[0, WATER, -10.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[X1 - X0, 10.8]} />
        <meshBasicMaterial color="#3E5258" transparent opacity={0.55} depthWrite={false} toneMapped={false} />
      </mesh>
      <InkLines segs={g.water} width={1.4} opacity={0.35} color="#9DB2BA" />
      <Painted w={9} h={1.2} pos={[-8, WATER + 0.03, -10.2]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'SUNGAI PELEMPAS', size: 0.8, y: 0.6, color: '#9DB2BA', track: 0.06}]} opacity={0.8} />
      <Ink geo={g.bund} tone={0.45} outline={2.4} width={1.3} color={PAPER} />
      <mesh geometry={g.ghostVol}>
        <meshBasicMaterial color={AMBER} transparent opacity={0.1} depthWrite={false} toneMapped={false} />
      </mesh>
      <InkLines segs={g.ghost} width={2.4} opacity={0.95} dash={2} color={AMBER} />
      <InkLines segs={g.half} width={1.4} opacity={0.5} dash={2} color={AMBER} />
      <Ink geo={g.ruler} tone={0.6} outline={1.4} width={1} color={AMBER} />
      <group position={[0, 0, 10]}>
        <Road length={X1 - X0} lanes={2} laneWidth={3} posts={0} color={STRUCT.color} />
      </group>
      <Ink geo={g.houses} {...STRUCT} />
      <Ink geo={g.doors} tone={0} width={1} opacity={0.6} color={STRUCT.color} />
      <Ink geo={g.posts} tone={0.5} outline={1.6} width={1} color={PAPER} />
      <Ink geo={g.plates} tone={0.3} outline={2} width={1} color={PAPER} />
      {BOARD_X.map((x, i) => (
        <React.Fragment key={x}>
          <Board x={x} b={BOARDS[i]} ready={ready} />
          <Pool pos={[x, 0.01, BOARD_Z + 0.6]} size={[PLATE.w + 1.2, 2.2]} opacity={0.35} />
        </React.Fragment>
      ))}
    </>
  );
};

const ChipBox: React.FC<{b: Box; k: number; text: string; src: string}> = ({b, k, text, src}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: b.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: C.ink}}>{text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 19, letterSpacing: 1, lineHeight: 1.25, color: LBL, marginTop: 8}}>{src}</div>
      </div>
    </div>
  );

const Tag: React.FC<{b: Box; k: number; at: {x: number; y: number}}> = ({b, k, at}) =>
  k <= 0 ? null : (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={at.x} y1={at.y} x2={b.left + 30} y2={b.top + b.h} stroke={AMBER} strokeWidth={2} />
        <circle cx={at.x} cy={at.y} r={5} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#050505', background: AMBER, display: 'inline-block', padding: '3px 10px', whiteSpace: 'nowrap'}}>{RAISE_TAG.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 20, letterSpacing: 1, color: LBL, marginTop: 4, whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.82)', display: 'inline-block', padding: '2px 10px'}}>{RAISE_TAG.sub}</div>
      </div>
    </>
  );

/** The whole take. `T` = seconds since the hero beat started; `k` = beat opacity. */
export const BankStage: React.FC<{T: number; k: number}> = ({T, k}) => {
  const keys = useMemo(keysOf, []);
  assertPhysics('kmsubang', BODIES, [0, HERO_LEN]);
  assertCamera('kmsubang', keys, BODIES, [0, HERO_LEN]);
  assertLabels('kmsubang', takeStamp(keys), [0, HERO_LEN], sample(keys));
  if (k <= 0) return null;
  const pose = poseAt(T, keys);
  const pt = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} />
      </ThreeCanvas>
      <Tag b={raiseTagBox(pt)} k={raiseK(T)} at={pt([-6, BUND_H + RAISE[1] + 0.05, 0.6])} />
      {siapK(T) > 0
        ? BOARD_X.map((x) => {
            const b = siapBox(pt, x);
            return <div key={x} style={{position: 'absolute', left: b.left, top: b.top, width: b.w, height: b.h, opacity: siapK(T), boxSizing: 'border-box', background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap'}}>{SIAP_TAG.text}</div>;
          })
        : null}
      {chipsAt(T).map((c) => (
        <ChipBox key={c.id} b={CHIP} k={c.k} text={c.text} src={c.src} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>
        <span style={{background: 'rgba(5,5,5,0.82)', padding: '0 8px'}}>ILUSTRASI. SUNGAI PELEMPAS, KAMPUNG MELAYU SUBANG</span>
      </div>
    </div>
  );
};

/** Cover hero (layout C): the three boards from low on the road, the SIAP rows readable. ILUSTRASI goes in the cover kicker. */
const COVER_POSE: CamPose = {pos: [0, 1.0, 13.0], target: [1.0, 0.2, BOARD_Z], fov: 60}; // board 2 high in the upper third, clear of the cover words
export const BankCover: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene pose={COVER_POSE} />
    </ThreeCanvas>
  </div>
);
