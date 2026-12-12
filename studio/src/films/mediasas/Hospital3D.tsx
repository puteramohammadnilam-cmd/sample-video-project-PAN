import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Fog} from 'three';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {Body, assertPhysics} from '../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../components/three/takeRules';
import {Ink, InkLines} from '../inkline/Ink';
import {Figure, Pose, STAND, fitStride, mixPose, walkBy} from '../inkline/Figure';
import {box, merge} from '../inkline/kit/geo';
import {HERO, Halo, PAPER, Painted, Pool, STRUCT, useInkFonts} from '../inkline/kit/SetKit';
import {Chip, Px, Tag, tagBox, tagHeight} from '../cipfokusv2/GateLabels';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {EXAMPLE} from './data';

// FOKUS MediAsas, Hero B (16 Nov 2026): one ink-line take under lines P1 and P2. Two hospital entrances side by side,
// HOSPITAL PANEL (white word) on the left and BUKAN PANEL (amber word) on the right. P1: a person walks to the panel
// entrance, BNM's example bill (RM6,000) splits RM500 / RM5,500. P2: a second person walks to the other entrance,
// RM1,700 = RM500 + 20%. Both entrances stay open and lit: the only difference the set shows is what the person pays.
// ILUSTRASI, our drawing. World in metres, buildings face +z (the camera side). Set kit v2 rules: assertPhysics,
// assertCamera (2 m, moves >= 2.4 s), assertLabels (no tag over a painted sign or a fixed chip).

const AMBER = BRAND.accent;
const CANVAS_TOP = 520; // v2: the top fade starts higher so the roof cross is never cut
const CANVAS_H = 980;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 5%, black 93%, transparent 100%)';
const PATH_FLOOR = 1240; // the dashed walk path never runs below this screen y (the bottom strip lives there)

const HX = 6.5; // hospital centres at x = -HX (panel) and +HX (bukan panel)
const BLD = {w: 10.5, h: 9, d: 8, front: -2}; // main block, front face at z = -2
const CAN = {w: 6.2, d: 4.1, y0: 3.4, y1: 4.5}; // canopy slab over the entrance, front edge at z = 2.05
const CAN_FRONT = BLD.front + CAN.d;
const POST_DX = 2.7;
const POST_Z = CAN_FRONT - 0.3;
const SIGN = {w: 5.6, h: 0.9, y: (CAN.y0 + CAN.y1) / 2};

type Walk = {from: V3; to: V3};
const WALK_A: Walk = {from: [-4.2, 0, 7.6], to: [-HX, 0, 0.6]};
const WALK_B: Walk = {from: [4.2, 0, 7.6], to: [HX, 0, 0.6]};
const WALK_S = 5.2; // seconds of walking

// ---------- people: walk (legs driven by distance), stop facing the doors ----------
const lenOf = (w: Walk): number => Math.hypot(w.to[0] - w.from[0], w.to[2] - w.from[2]);
const headingOf = (w: Walk): number => Math.atan2(w.to[0] - w.from[0], w.to[2] - w.from[2]);
const distAt = (w: Walk, T: number, start: number): number => lenOf(w) * prog(T, start, start + WALK_S, CAMERA);
const posAt = (w: Walk, T: number, start: number): V3 => {
  const u = distAt(w, T, start) / lenOf(w);
  return [w.from[0] + (w.to[0] - w.from[0]) * u, 0, w.from[2] + (w.to[2] - w.from[2]) * u];
};
type Person = {at: V3; yaw: number; pose: Pose; idle: number};
const personOf = (w: Walk, T: number, start: number): Person => {
  const m = lenOf(w);
  const d = distAt(w, T, start);
  const walking = Math.min(prog(d, 0, 0.12, CAMERA), 1 - prog(d, m - 0.15, m, CAMERA));
  const head = headingOf(w);
  const yaw = head + (Math.PI - head) * prog(d, m - 0.5, m); // ends facing the doors (-z)
  return {at: posAt(w, T, start), yaw, pose: mixPose(walkBy(d, fitStride(m)), STAND, 1 - walking), idle: (1 - walking) ** 2};
};

// ---------- geometry ----------
const line = (pts: V3[]): Float32Array => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
/** Dashes along a to b, only those between s0 and s1 metres from a (fixed phase, so they never crawl when clipped). */
const dashRange = (a: V3, b: V3, dash: number, gap: number, s0: number, s1: number): Float32Array => {
  const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const out: number[] = [];
  const p = (u: number): V3 => [a[0] + ((b[0] - a[0]) * u) / len, 0.03, a[2] + ((b[2] - a[2]) * u) / len];
  for (let s = 0; s < len; s += dash + gap) {
    const lo = Math.max(s, s0);
    const hi = Math.min(s + dash, len, s1);
    if (hi > lo) out.push(...p(lo), ...p(hi));
  }
  return new Float32Array(out);
};
/** Metres along the walk where its screen y first rises to PATH_FLOOR (the near end is clipped there). */
const pathStart = (w: Walk, pose: CamPose): number => {
  const pt = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const m = lenOf(w);
  for (let i = 0; i <= 50; i++) {
    const u = i / 50;
    const q = pt([w.from[0] + (w.to[0] - w.from[0]) * u, 0.03, w.from[2] + (w.to[2] - w.from[2]) * u]);
    if (!q.behind && q.y <= PATH_FLOOR) return u * m;
  }
  return m;
};
const dashes = (a: V3, b: V3, dash: number, gap: number): Float32Array => {
  const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const out: number[] = [];
  for (let s = 0; s < len; s += dash + gap) {
    const e = Math.min(len, s + dash);
    const p = (u: number): V3 => [a[0] + ((b[0] - a[0]) * u) / len, 0.03, a[2] + ((b[2] - a[2]) * u) / len];
    out.push(...p(s), ...p(e));
  }
  return new Float32Array(out);
};

const hospitalGeo = () => {
  const {w, h, d, front} = BLD;
  const win: number[] = [];
  for (let row = 0; row < 2; row++) {
    const y = 4.9 + row * 1.25;
    for (let i = 0; i < 6; i++) {
      const x = -w / 2 + 0.9 + (i * (w - 2.8)) / 5;
      const z = front + 0.02;
      win.push(...line([[x, y, z], [x + 1.0, y, z], [x + 1.0, y + 0.7, z], [x, y + 0.7, z], [x, y, z]]));
    }
  }
  const lz = front + 0.03;
  return {
    block: box(w, h, d, 0, 0, front - d / 2),
    windows: new Float32Array(win),
    doors: merge([box(1.4, 2.6, 0.08, 0, -0.75, lz), box(1.4, 2.6, 0.08, 0, 0.75, lz)]),
    doorFrame: line([[-1.6, 0, lz + 0.05], [-1.6, 2.8, lz + 0.05], [1.6, 2.8, lz + 0.05], [1.6, 0, lz + 0.05]]),
    plus: merge([box(1.4, 0.42, 0.1, 7.9, 0, front + 0.06), box(0.42, 1.4, 0.1, 7.4, 0, front + 0.06)]),
    slab: box(CAN.w, CAN.y1 - CAN.y0, CAN.d, CAN.y0, 0, front + CAN.d / 2),
    posts: merge([-POST_DX, POST_DX].map((x) => box(0.3, CAN.y0, 0.3, 0, x, POST_Z))),
    plate: box(SIGN.w + 0.2, SIGN.h + 0.16, 0.06, SIGN.y - SIGN.h / 2 - 0.08, 0, CAN_FRONT + 0.03),
    kerb: line([[-4.5, 0.02, CAN_FRONT + 0.6], [4.5, 0.02, CAN_FRONT + 0.6]]),
  };
};
type HospGeo = ReturnType<typeof hospitalGeo>;

const setGeo = () => {
  const grid: number[] = [];
  for (let x = -40; x <= 40; x += 4) grid.push(x, -0.012, -30, x, -0.012, 30);
  for (let z = -30; z <= 30; z += 4) grid.push(-40, -0.012, z, 40, -0.012, z);
  return {
    hosp: hospitalGeo(),
    apron: box(120, 0.04, 80, -0.06, 0, 0),
    walk: box(30, 0.03, 9, -0.03, 0, 4.6),
    grid: new Float32Array(grid),
  };
};
type SetGeo = ReturnType<typeof setGeo>;
const FLAT: V3 = [-Math.PI / 2, 0, 0];

const Hospital: React.FC<{x: number; g: HospGeo; word: string; color: string; ready: boolean}> = ({x, g, word, color, ready}) => (
  <group position={[x, 0, 0]}>
    <Pool pos={[0, 0.03, BLD.front + 0.6]} size={[14, 3]} opacity={0.7} />
    <Ink geo={g.block} {...STRUCT} tone={0.42} outline={2.2} />
    <InkLines segs={g.windows} width={1} opacity={0.55} color={STRUCT.color} />
    <Ink geo={g.plus} tone={0.95} outline={1.2} width={1} color={PAPER} />
    <Ink geo={g.doors} tone={0.05} outline={1.4} width={1} color={STRUCT.color} />
    <InkLines segs={g.doorFrame} width={1.6} opacity={0.8} color={PAPER} />
    <Pool pos={[0, 0.035, BLD.front + 1.8]} size={[6.5, 4.2]} color={PAPER} opacity={0.12} light />
    <Halo pos={[0, CAN.y0 - 0.15, BLD.front + 1.4]} size={1.1} color={PAPER} opacity={0.32} />
    <Ink geo={g.posts} {...STRUCT} />
    <Ink geo={g.slab} {...HERO} tone={0.5} />
    <Ink geo={g.plate} tone={0.06} outline={2.4} width={1.4} color={color} />
    <Painted w={SIGN.w} h={SIGN.h} rows={[{text: word, size: 0.66, y: SIGN.h / 2 + 0.03, color, track: 0.02}]} pos={[0, SIGN.y, CAN_FRONT + 0.07]} ready={ready} />
    <InkLines segs={g.kerb} width={1.2} opacity={0.45} color={STRUCT.color} />
  </group>
);

const FOG = new Fog(C.bg, 10, 100);
const FogRig: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 1.0;
  FOG.far = Math.max(d * 2.6, 40);
  scene.fog = FOG;
  return null;
};

type Lines = {L2: number; E: number};
const startA = 0.6;
const startB = (L: Lines): number => L.L2 + 0.6;

const Scene: React.FC<{pose: CamPose; T: number; L: Lines}> = ({pose, T, L}) => {
  const ready = useInkFonts();
  const g = useMemo(setGeo, []);
  const a = personOf(WALK_A, T, startA);
  const b = personOf(WALK_B, T, startB(L));
  const showB = T >= startB(L) - 0.8; // B steps in at the edge of the walkway as the camera turns to it
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.apron} tone={0.13} edges={false} />
      <Ink geo={g.walk} tone={0.27} edges={false} />
      <InkLines segs={g.grid} width={1} opacity={0.08} />
      <Hospital x={-HX} g={g.hosp} word={EXAMPLE.panel.sign} color={PAPER} ready={ready} />
      <Hospital x={HX} g={g.hosp} word={EXAMPLE.other.sign} color={AMBER} ready={ready} />
      <InkLines segs={dashRange(WALK_A.from, WALK_A.to, 0.5, 0.35, pathStart(WALK_A, pose), lenOf(WALK_A) * prog(T, startA - 0.4, startA + 0.6))} width={2.4} opacity={0.75} color={PAPER} fog={false} />
      {showB ? <InkLines segs={dashRange(WALK_B.from, WALK_B.to, 0.5, 0.35, pathStart(WALK_B, pose), lenOf(WALK_B) * prog(T, startB(L) - 0.4, startB(L) + 0.6))} width={2.4} opacity={0.75} color={AMBER} fog={false} /> : null}
      <Figure pose={a.pose} pos={a.at} yaw={a.yaw} idle={a.idle} />
      {showB ? <Figure pose={b.pose} pos={b.at} yaw={b.yaw} idle={b.idle} /> : null}
    </>
  );
};

// ---------- physics: people stay on the ground, clear of posts and walls; nothing moves faster than a walk ----------
const STATIC: Body[] = [-HX, HX].flatMap((x): Body[] => [
  {name: `block ${x}`, size: [BLD.w, BLD.h, BLD.d], at: () => ({p: [x, 0, BLD.front - BLD.d / 2]})},
  {name: `canopy ${x}`, size: [CAN.w, CAN.y1 - CAN.y0, CAN.d], centre: [0, (CAN.y0 + CAN.y1) / 2, 0], at: () => ({p: [x, 0, BLD.front + CAN.d / 2]})},
  ...[-POST_DX, POST_DX].map((dx): Body => ({name: `post ${x + dx}`, size: [0.3, CAN.y0, 0.3], at: () => ({p: [x + dx, 0, POST_Z]})})),
]);
const staticPairs = STATIC.flatMap((p, i) => STATIC.slice(i + 1).map((q): [string, string] => [p.name, q.name]));
const personBody = (name: string, w: Walk, start: (L: Lines) => number, L: Lines): Body => ({name, size: [0.6, 1.8, 0.6], ground: () => 0, at: (T) => ({p: posAt(w, T, start(L))})});

// ---------- camera: one take, keyed to the line starts ----------
type Key = {line: 'P1' | 'P2'; t: number; via?: V3} & CamPose;
const KEYS: Key[] = [
  {line: 'P1', t: -0.4, pos: [-5.0, 6.0, 21], target: [-7.5, 2.6, 0], fov: 40}, // the panel hospital alone, its sign whole
  {line: 'P1', t: 3.6, pos: [-1.9, 4.4, 14.5], target: [-5.7, 3.0, 0], fov: 48}, // in on the panel entrance as person A arrives
  {line: 'P2', t: 0.3, pos: [-1.7, 4.5, 14.8], target: [-5.3, 3.0, 0], fov: 48},
  {line: 'P2', t: 3.4, via: [0, 5.2, 17], pos: [1.9, 4.4, 14.5], target: [5.7, 3.0, 0], fov: 48}, // across to the other entrance
  {line: 'P2', t: 6.4, pos: [1.7, 4.5, 14.8], target: [5.3, 3.0, 0], fov: 48},
  {line: 'P2', t: 9.4, pos: [0, 7.2, 24.0], target: [0, 3.3, -1.5], fov: 46}, // back out: both side by side, both signs whole
  {line: 'P2', t: 15.8, pos: [-0.5, 7.4, 24.8], target: [0, 3.3, -1.5], fov: 46}, // slow drift while the last lines read
];
type TKey = Key & TakeKey;

// ---------- labels: the two bills, above each sign (never on it), and the fixed chips below the set ----------
type Label = {id: string; at: Px; dx?: number; dy: number; w: number; k: number; big: string; small?: string; amber?: boolean};
const lifeOf = (T: number) => (a: number, b: number): number => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const signTop = (x: number): V3 => [x, SIGN.y + SIGN.h / 2 + 0.25, CAN_FRONT + 0.1];

const TAG_W = 420;
const WIDE_BOTTOM = 712; // wide shot: both callouts sit above the roofs (y ~614 to 712), a leader line down to each sign
const WIDE_CX = [265, 815]; // box centres in the wide shot: 55..475 and 605..1025, a 130 px gap
const lift = (at: Px, cx: number, w: number): {dx: number; dy: number} => ({dx: (cx - at.x) * w, dy: -20 + (WIDE_BOTTOM - at.y + 20) * w});
const labelsAt = (T: number, L: Lines, pt: (p: V3) => Px): Label[] => {
  const life = lifeOf(T);
  const wide = prog(T, L.L2 + 6.4, L.L2 + 9.4, CAMERA);
  const a = pt(signTop(-HX));
  const b = pt(signTop(HX));
  return [
    {id: 'panel', at: a, ...lift(a, WIDE_CX[0], wide), w: TAG_W, k: life(startA + WALK_S - 0.2, L.E + 0.5), big: EXAMPLE.panel.pay, small: EXAMPLE.panel.rest},
    {id: 'bukan panel', at: b, ...lift(b, WIDE_CX[1], wide), w: TAG_W, k: life(startB(L) + WALK_S - 0.2, L.E + 0.5), big: EXAMPLE.other.pay, small: EXAMPLE.other.rest, amber: true},
  ];
};
const NOTE: Box = {left: 64, top: 452, w: 856, h: 90}; // under the headline: at the bottom the people walking in from the camera side ran through it
const CAP: Box = {left: 64, top: 1310, w: 856, h: 92};
/** One bottom strip at a time: panel note, non-panel note (gone before the wide shot, it is about one hospital only), the 20% cap, the panel list. */
const chipsAt = (T: number, L: Lines): {id: string; box: Box; k: number}[] => {
  const life = lifeOf(T);
  return [
    {id: 'tak perlu bayar dulu', box: NOTE, k: life(1.4, L.L2)},
    {id: 'claim', box: NOTE, k: life(L.L2 + 1.2, L.L2 + 6.4)},
    {id: 'had 20%', box: CAP, k: life(L.L2 + 6.6, L.L2 + 11.2)},
    {id: 'senarai panel', box: CAP, k: life(L.L2 + 11.4, L.E + 0.5)},
  ];
};
const SHOWN = 0.5;
const edgeOf = (at: Px): number => Math.max(0, Math.min(1, Math.min(at.x, 1080 - at.x) / 80));
const boxOf = (l: Label): Box => tagBox(l.at, l.dx ?? 0, l.dy, l.w, tagHeight('main', Boolean(l.small)));
const plateQuad = (x: number, pt: (p: V3) => Px): Px[] | null => {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => pt([x + (s * SIGN.w) / 2, SIGN.y + (u * SIGN.h) / 2, CAN_FRONT + 0.07]));
  return c.some((p) => p.behind) ? null : c;
};
const labelSample =
  (L: Lines, keys: TKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    return {
      tags: labelsAt(T, L, pt)
        .filter((l) => !l.at.behind && l.k * edgeOf(l.at) > SHOWN)
        .map((l) => ({id: l.id, box: boxOf(l)})),
      chips: chipsAt(T, L).filter((c) => c.k > SHOWN),
      plates: [-HX, HX].map((x) => ({id: x < 0 ? 'sign PANEL' : 'sign BUKAN PANEL', quad: plateQuad(x, pt)})),
    };
  };

const Mono: React.FC<{top: number; k: number; children: React.ReactNode}> = ({top, k, children}) => (
  <div style={{position: 'absolute', left: 64, top, width: 856, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: '#A9A8A2'}}>{children}</div>
);

export const HospitalStage: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const base = at('P1');
  const T = (frame - base) / fps;
  const L: Lines = useMemo(() => ({L2: (at('P2') - base) / fps, E: (end('P2') - base) / fps}), [base]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys = useMemo(() => KEYS.map((q): TKey => ({...q, T: (q.line === 'P1' ? 0 : L.L2) + q.t, name: `${q.line} ${q.t}`})), [L]);
  const people = [personBody('person A', WALK_A, () => startA, L), personBody('person B', WALK_B, startB, L)];
  assertPhysics('mediasas hospital', [...STATIC, ...people], [-0.5, L.E + 0.5], {contacts: staticPairs});
  assertCamera('mediasas hospital', keys, [...STATIC, ...people], [-0.5, L.E]);
  assertLabels('mediasas hospital', takeStamp(keys), [0, L.E], labelSample(L, keys));
  const k = prog(T, 0, 0.35) * (1 - prog(T, L.E - 0.4, L.E));
  if (k <= 0) return null;

  const pose = poseAt(T, keys);
  const P = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const [cash, claim, cap, list] = chipsAt(T, L);
  const strip = (k: number, text: string) =>
    k > 0 ? (
      <div style={{position: 'absolute', left: CAP.left, top: CAP.top, width: CAP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.ink, textShadow: '0 0 12px #050505'}}>
        {text}
      </div>
    ) : null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} L={L} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: 0, top: 1250, width: 1080, height: 260, background: 'linear-gradient(to bottom, rgba(5,5,5,0) 0%, rgba(5,5,5,0.86) 30%, rgba(5,5,5,0.92) 100%)'}} />
      {labelsAt(T, L, (p) => P(p)).map(({id, ...l}) => (
        <Tag key={id} {...l} />
      ))}
      <Chip left={NOTE.left} top={NOTE.top} w={NOTE.w} k={cash.k} mono={EXAMPLE.panel.note} />
      <Chip left={NOTE.left} top={NOTE.top} w={NOTE.w} k={claim.k} mono={EXAMPLE.other.note} />
      {strip(cap.k, EXAMPLE.other.cap)}
      {strip(list.k, EXAMPLE.other.panelList)}
      <Mono top={1428} k={prog(T, 1.0, 1.5)}>{EXAMPLE.src}</Mono>
      <Mono top={1460} k={1}>{EXAMPLE.honesty}</Mono>
    </div>
  );
};
