// Hero of RADAR 'Panjat rangka cermin KLIA' (29 Nov 2026): ILUSTRASI of the police account only (ACP M. Ravi, IPD KLIA, via Kosmo/FMT/The Star):
// a man climbed the steel frame of the glass wall at the KLIA satellite building; terminal security came, calmed him and took him to the
// Terminal 1 police station. Not stated, so not drawn: how he climbed, how high (the ledge height here is illustrative and the note says so),
// how he came down. The videos were shot from an upper floor across a void, so the guards walk in on that floor, backs to the camera,
// and the take ends with him still on the member: the escort to the police station is told on the next card, not drawn.
// The wall follows the viral video (FMT/Kosmo stills): deep steel trusses between tall panes, a horizontal member he crouched on, a slatted
// ceiling and one of the terminal's white columns with four struts. World in metres: the wall is the plane z = 0, the terminal is +z,
// the apron outside is -z and lower, the camera looks from +z.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {BufferGeometry, CylinderGeometry, Fog, Quaternion, Vector3} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {Ink, InkLines} from '../../inkline/Ink';
import {Figure, Pose, fitStride, mixPose, walkBy} from '../../inkline/Figure';
import {box, cyl, merge} from '../../inkline/kit/geo';
import {FAINT, PAPER, Pool, STRUCT} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const GUARD = '#B4B2AB';
export const CANVAS_TOP = 330;
export const CANVAS_H = 670; // ends at y 1000: the chip sits under it, clear of the head block (y 1140)
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 92%, transparent 100%)';

// ---------- the set ----------
const X0 = -13;
const X1 = 13;
const BAY = 3; // mullion spacing
const ROWS = [0, 3.0, 6.0, 7.8]; // transoms; at 6.0 a double member (feet on the lower, hands on the upper, as in the stills)
export const LEDGE = 6.0;
const UPPER = 6.45;
const CEIL = 7.8;
const MEZ = 4.0; // the upper floor the videos were shot from, across a void
const MEZ_Z = 9.6; // its front edge (glass balustrade)
const OUT_Y = -5; // apron level outside
const COL: [number, number] = [-3.6, 5.0]; // the white column in the void (x, z)
const COL_H = 4.8;

// ---------- people ----------
const MAN: V3 = [1.3, LEDGE, 0.3];
const MAN_YAW = -Math.PI / 2 + 0.5; // along the members towards -x, turned a little to the camera
/** Feet on the lower member, bent forward, hands on the upper member (FMT still, right panel). */
const CLIMB: Pose = {sh: [-1.05, -1.25], el: [-0.25, -0.15], hip: [-0.95, -0.75], kn: [1.25, 1.0], head: [0.25, 0], spine: [0.95, 0], drop: 0.28, ank: [0.2, 0.15]};
/** Guard at the balustrade: head a little up to him, hands slightly out and open (calming, not pointing). */
const CALM: Pose = {sh: [-0.45, -0.5], el: [-0.55, -0.5], hip: [0, 0], kn: [0.04, 0.04], out: [-0.12, -0.12], head: [-0.25, 0], spine: [-0.04, 0]};

export const T_WALK = 3.6; // guards walk in on the upper floor, backs to the camera
const WALK_S = 4.0;
const GUARDS: {from: [number, number]; to: [number, number]}[] = [
  {from: [-3.6, 15.0], to: [1.0, 10.5]},
  {from: [-1.6, 16.4], to: [2.5, 10.9]},
];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, k)));
const guardAt = (g: (typeof GUARDS)[number], T: number) => {
  const k = sine((T - T_WALK) / WALK_S);
  const x = g.from[0] + (g.to[0] - g.from[0]) * k;
  const z = g.from[1] + (g.to[1] - g.from[1]) * k;
  const len = Math.hypot(g.to[0] - g.from[0], g.to[1] - g.from[1]);
  const walkYaw = Math.atan2(g.to[0] - g.from[0], g.to[1] - g.from[1]);
  const turn = prog(T, T_WALK + WALK_S - 0.5, T_WALK + WALK_S + 0.6); // then face the wall (-z)
  const yaw = walkYaw + (Math.PI - walkYaw) * sine(turn);
  const settle = prog(T, T_WALK + WALK_S - 0.2, T_WALK + WALK_S + 0.8);
  const pose = mixPose(walkBy(len * k, fitStride(len)), CALM, sine(settle));
  return {p: [x, MEZ, z] as V3, yaw, pose, walking: k > 0 && k < 1};
};

// ---------- camera: low in the void, crane up to him, then back over the balustrade behind the guards ----------
export const T_UP = 4.0;
export const T_BACK = T_WALK + WALK_S + 0.2;
type Key = {t: number} & CamPose;
const KEYS: Key[] = [
  {t: 0, pos: [4.2, 1.6, 6.9], target: [1.3, 1.5, 0], fov: 40},
  {t: T_UP, pos: [3.6, 6.4, 9.2], target: [1.2, 6.3, 0], fov: 34},
  {t: T_BACK, pos: [4.2, 6.5, 14.0], target: [1.2, 5.3, 0], fov: 36},
  {t: T_BACK + 5.6, pos: [4.4, 6.5, 14.6], target: [1.2, 5.3, 0], fov: 36},
];
const keysOf = (): TakeKey[] => KEYS.map((k) => ({...k, T: k.t, name: `${k.t}`}));

// ---------- words (one list: drawn and checked) ----------
export const LINES = {
  A: 'Dia panjat rangka cermin bangunan satelit KLIA, kata polis.',
  B: 'Pengawal keselamatan terminal datang dan tenangkan dia, kata polis.',
};
const NOTE = ['ILUSTRASI, BUKAN RAKAMAN SEBENAR.', 'POLIS TIDAK NYATAKAN BERAPA TINGGI,', 'DI MANA PENGAWAL BERDIRI', 'DAN BAGAIMANA DIA TURUN.'];
const CHIP: Box = {left: 112, top: 1006, w: 856, h: 124}; // under the canvas, above the head block
const ILL: Box = {left: 112, top: 330, w: 620, h: 124};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
export const WIN_A: [number, number] = [T_UP - 1.4, T_WALK + WALK_S - 0.2];
export const WIN_B: [number, number] = [T_WALK + WALK_S + 0.3, T_WALK + WALK_S + 5.4]; // chip + guard tag together: 3 w/s + fades
export const HERO_LEN = WIN_B[1] + 0.3;
const TAG_MAN = {text: 'LELAKI WARGA NEPAL, 50', sub: 'KATA POLIS', w: 400, h: 64};
const TAG_GUARD = {text: 'PENGAWAL KESELAMATAN', sub: 'BILANGAN TIDAK DINYATAKAN', w: 360, h: 64};
const manTagK = (T: number) => life(T, T_UP - 0.6, HERO_LEN);
const guardTagK = (T: number) => life(T, T_WALK + WALK_S - 0.2, HERO_LEN);
type Proj = (p: V3) => {x: number; y: number; behind?: boolean};
const manTagBox = (pt: Proj): Box => {
  const a = pt([MAN[0], MAN[1] + 1.2, MAN[2]]);
  return {left: a.x + 70, top: a.y - 70, w: TAG_MAN.w, h: TAG_MAN.h};
};
const guardTagBox = (pt: Proj, T: number): Box => {
  const g = guardAt(GUARDS[1], T);
  const a = pt([g.p[0], MEZ + 1.9, g.p[2]]);
  return {left: a.x + 60, top: a.y + 40, w: TAG_GUARD.w, h: TAG_GUARD.h}; // beside the guards' shoulders, well below him (advisor)
};
const chipsAt = (T: number) => [
  {id: 'panjat', box: CHIP, k: life(T, ...WIN_A)},
  {id: 'tenangkan', box: CHIP, k: life(T, ...WIN_B)},
  {id: 'ilustrasi', box: ILL, k: 1},
];
const sample =
  (keys: TakeKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    const tags = [manTagK(T) > 0.5 ? {id: 'lelaki', box: manTagBox(pt)} : null, guardTagK(T) > 0.5 ? {id: 'pengawal', box: guardTagBox(pt, T)} : null].filter((x): x is {id: string; box: Box} => !!x);
    return {tags, chips: chipsAt(T).filter((c) => c.k > 0.5), plates: []};
  };

// ---------- geometry ----------
const tube = (a: V3, b: V3, r: number): BufferGeometry => {
  const d = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const g = new CylinderGeometry(r, r, d.length(), 14);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()));
  return g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
};
const xs = (() => {
  const out: number[] = [];
  for (let x = X0 + 1; x <= X1 - 1; x += BAY) out.push(x);
  return out;
})();
const geo = () => {
  // truss mullions: an inner and an outer chord with zig-zag lacing between them
  const chords = merge(xs.flatMap((x) => [box(0.12, CEIL, 0.12, 0, x, 0.5), box(0.1, CEIL, 0.1, 0, x, 0.06)]));
  const lace: number[] = [];
  xs.forEach((x) => {
    for (let y = 0.3, i = 0; y < CEIL - 0.6; y += 0.6, i++) {
      const [za, zb] = i % 2 ? [0.06, 0.5] : [0.5, 0.06];
      lace.push(x, y, za, x, y + 0.6, zb);
    }
  });
  const transoms = merge([box(X1 - X0, 0.36, 0.32, 0, 0, 0.16), box(X1 - X0, 0.12, 0.14, ROWS[1] - 0.06, 0, 0.07), box(X1 - X0, 0.5, 0.7, CEIL, 0, 0.3)]);
  const members = merge([box(X1 - X0, 0.16, 0.46, LEDGE - 0.16, 0, 0.3), box(X1 - X0, 0.12, 0.3, UPPER - 0.06, 0, 0.36)]);
  // glass: one faint sheet, with two reflection streaks per pane so it reads as glass
  const streak: number[] = [];
  const rows = [0, ROWS[1], UPPER, CEIL];
  xs.slice(0, -1).forEach((x, i) =>
    rows.slice(0, -1).forEach((y, j) => {
      if ((i + j) % 2) return;
      const h = rows[j + 1] - y;
      streak.push(x + 0.5, y + 0.3, -0.02, x + 1.4, y + h - 0.3, -0.02, x + 1.0, y + 0.3, -0.02, x + 1.7, y + h - 0.6, -0.02);
    }),
  );
  // ceiling slats run into the terminal, square to the wall
  const slats: number[] = [];
  for (let x = X0; x <= X1; x += 0.42) slats.push(x, CEIL - 0.02, 0.6, x, CEIL - 0.02, 24);
  // the white column and its four struts up to the roof
  const colTop: V3 = [COL[0], COL_H, COL[1]];
  const struts = merge([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => tube(colTop, [COL[0] + 2.6 * a, CEIL - 0.1, COL[1] + 2.2 * b], 0.15)));
  // upper floor edge: slab and a glass balustrade with its top rail
  const rail = new Float32Array([X0, MEZ + 0.02, MEZ_Z, X1, MEZ + 0.02, MEZ_Z]);
  const posts: BufferGeometry[] = [box(X1 - X0, 0.08, 0.1, MEZ + 1.0, 0, MEZ_Z)];
  for (let x = X0 + 0.75; x < X1; x += 1.5) posts.push(box(0.06, 1.0, 0.06, MEZ, x, MEZ_Z));
  const handrail = merge(posts);
  const slabEdge = box(X1 - X0, 0.4, 0.08, MEZ - 0.4, 0, MEZ_Z + 0.04);
  // the apron outside, far and lower: stand lines parallel to the wall
  const apron: number[] = [];
  [-14, -34, -64].forEach((z) => apron.push(X0 * 6, OUT_Y + 0.02, z, X1 * 6, OUT_Y + 0.02, z));
  for (let x = -60; x <= 60; x += 24) apron.push(x, OUT_Y + 0.02, -6, x * 1.6, OUT_Y + 0.02, -90);
  return {
    floor: box(X1 - X0, 0.04, MEZ_Z, -0.04, 0, MEZ_Z / 2),
    mez: box(X1 - X0, 0.4, 24 - MEZ_Z, MEZ - 0.4, 0, (24 + MEZ_Z) / 2),
    outside: box(X1 * 14, 0.04, 260, OUT_Y - 0.04, 0, -130),
    chords,
    lace: new Float32Array(lace),
    transoms,
    members,
    streak: new Float32Array(streak),
    slats: new Float32Array(slats),
    column: cyl(0.45, COL_H, 0, COL[0], COL[1], 24),
    struts,
    rail,
    handrail,
    slabEdge,
    apron: new Float32Array(apron),
  };
};

// ---------- physics ----------
const BODIES: Body[] = [
  {name: 'lelaki', size: [0.9, 1.3, 0.45], at: () => ({p: MAN}), ground: () => LEDGE},
  ...GUARDS.map((g, i): Body => ({name: `pengawal ${i + 1}`, size: [0.55, 1.8, 0.45], at: (T) => {
    const s = guardAt(g, T);
    return {p: s.p, yaw: s.yaw};
  }, ground: () => MEZ})),
  {name: 'dinding', size: [X1 - X0, CEIL, 0.62], at: () => ({p: [0, 0, 0.28]})},
  {name: 'tiang', size: [0.9, COL_H, 0.9], at: () => ({p: [COL[0], 0, COL[1]]})},
  {name: 'pagar', size: [X1 - X0, 1.05, 0.1], at: () => ({p: [0, MEZ, MEZ_Z]})},
];
const CONTACTS: [string, string][] = [['lelaki', 'dinding']];
const CAM_BODIES = BODIES.filter((b) => b.name !== 'pagar'); // ponytail: the camera crosses 1.5 m over the balustrade rail while looking up at him; the rail is out of frame then

const FOG = new Fog(C.bg, 10, 100);
const FogRig: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 1.2;
  FOG.far = Math.max(d * 4, 60);
  scene.fog = FOG;
  return null;
};

const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const g = useMemo(geo, []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.outside} tone={0.1} edges={false} />
      <InkLines segs={g.apron} width={1.6} opacity={0.28} color={PAPER} />
      <mesh position={[0, CEIL / 2, -0.03]}>
        <planeGeometry args={[X1 - X0, CEIL]} />
        <meshBasicMaterial color="#9DB2BA" transparent opacity={0.05} depthWrite={false} toneMapped={false} />
      </mesh>
      <InkLines segs={g.streak} width={1.4} opacity={0.22} color={PAPER} />
      <Ink geo={g.floor} tone={0.13} edges={false} />
      <Pool pos={[0, 0.01, 1.6]} size={[X1 - X0, 3.2]} color={PAPER} light opacity={0.06} />
      <Ink geo={g.chords} {...STRUCT} />
      <InkLines segs={g.lace} width={1.1} opacity={0.7} color={STRUCT.color} />
      <Ink geo={g.transoms} {...STRUCT} />
      <Ink geo={g.members} {...STRUCT} tone={0.5} outline={2.2} />
      <InkLines segs={g.slats} width={1} opacity={0.3} color={FAINT.color} />
      <Ink geo={g.column} tone={0.7} outline={2} width={1.2} color={PAPER} edges={false} />
      <Ink geo={g.struts} tone={0.6} outline={1.6} width={1} color={PAPER} edges={false} />
      <Ink geo={g.mez} tone={0.16} outline={1.4} width={1} color={STRUCT.color} />
      <mesh position={[0, MEZ + 0.52, MEZ_Z]}>
        <planeGeometry args={[X1 - X0, 1.04]} />
        <meshBasicMaterial color="#9DB2BA" transparent opacity={0.1} depthWrite={false} toneMapped={false} />
      </mesh>
      <Ink geo={g.slabEdge} tone={0.4} outline={2} width={1.2} color={STRUCT.color} />
      <Ink geo={g.handrail} tone={0.55} outline={2.2} width={1.2} color={PAPER} />
      <InkLines segs={g.rail} width={1.8} opacity={0.6} color={STRUCT.color} />
      <Figure pose={CLIMB} pos={MAN} yaw={MAN_YAW} color={PAPER} idle={0.6} />
      {GUARDS.map((gd, i) => {
        const s = guardAt(gd, T);
        return <Figure key={i} pose={s.pose} pos={s.p} yaw={s.yaw} color={GUARD} idle={s.walking ? 0 : 0.8} />;
      })}
    </>
  );
};

const Tag: React.FC<{b: Box; k: number; text: string; sub: string; at: {x: number; y: number}; side: 'left' | 'right'}> = ({b, k, text, sub, at, side}) =>
  k <= 0 ? null : (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={at.x} y1={at.y} x2={side === 'right' ? b.left : b.left + b.w} y2={b.top + 20} stroke={LBL} strokeWidth={2} />
        <circle cx={at.x} cy={at.y} r={5} fill={PAPER} />
      </svg>
      <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, opacity: k, textAlign: side === 'right' ? 'left' : 'right'}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: PAPER, background: 'rgba(5,5,5,0.82)', display: 'inline-block', padding: '3px 10px', whiteSpace: 'nowrap'}}>{text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 4, whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.82)', display: 'inline-block', padding: '2px 10px'}}>{sub}</div>
      </div>
    </>
  );

const ChipBox: React.FC<{b: Box; k: number; text: string}> = ({b, k, text}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, minHeight: b.h, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, boxSizing: 'border-box', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, padding: '10px 20px', fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.14, color: C.ink}}>
      {text}
    </div>
  );

/** The whole take. `T` = seconds since the hero beat started; `k` = beat opacity. */
export const GlassStage: React.FC<{T: number; k: number}> = ({T, k}) => {
  const keys = useMemo(keysOf, []);
  assertPhysics('kliapanjat', BODIES, [0, HERO_LEN], {contacts: CONTACTS});
  assertCamera('kliapanjat', keys, CAM_BODIES, [0, HERO_LEN]);
  assertLabels('kliapanjat', takeStamp(keys), [0, HERO_LEN], sample(keys));
  if (k <= 0) return null;
  const pose = poseAt(T, keys);
  const pt = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const [a, b] = chipsAt(T);
  const mk = manTagK(T);
  const gk = guardTagK(T);
  const g1 = guardAt(GUARDS[1], T);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} />
      </ThreeCanvas>
      <Tag b={manTagBox(pt)} k={mk} text={TAG_MAN.text} sub={TAG_MAN.sub} at={pt([MAN[0], MAN[1] + 1.25, MAN[2]])} side="right" />
      <Tag b={guardTagBox(pt, T)} k={gk} text={TAG_GUARD.text} sub={TAG_GUARD.sub} at={pt([g1.p[0] + 0.25, MEZ + 1.5, g1.p[2]])} side="right" />
      <ChipBox b={CHIP} k={a.k} text={LINES.A} />
      <ChipBox b={CHIP} k={b.k} text={LINES.B} />
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, lineHeight: 1.3, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'}}>
        {NOTE.map((l) => (
          <div key={l}>
            <span style={{background: 'rgba(5,5,5,0.82)', padding: '0 8px'}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Cover hero (layout C): the set alone, full frame, from low under the wall so he sits high in the upper third. ILUSTRASI is burned in. */
const COVER_POSE: CamPose = {pos: [3.4, 3.2, 10.0], target: [1.3, 4.7, 0], fov: 50};
export const GlassCover: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene pose={COVER_POSE} T={0} />
    </ThreeCanvas>
  </div>
);
