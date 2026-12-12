import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BufferGeometry, IcosahedronGeometry} from 'three';
import {C} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {KampungHouse} from '../../inkline/kit/Buildings';
import {box, merge, profile, wheel} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR Pontian (23 Okt 2026). Two sets far apart in one world, one camera per beat:
// A (x 0): a kampung road at night, a convoy of tipper trailers loaded with rubble rolling past stilt houses; a crack
// draws itself down one wall (residents' claim, Kosmo 8 Ogos). B (x 200): the dump site, rubble heaps and an excavator
// levelling them, then amber seizure tape and a notice board (MPPn, 21 Ogos). The same site later: the excavator is only
// a dashed ghost, two boulders block the old entrance and a dashed route bends round them (residents' claim, 23 Okt).
// ILUSTRASI, not the real site. Facts: research/radar_pontian_sisa_facts.md. Metres; vehicles face +x.

export const CANVAS_TOP = 380;
export const CANVAS_H = 720;
export const SITE_X = 200;
// the canvas fades out above the v2 text block (y ~990) so foreground lines never cross the headline
const FADE = 'linear-gradient(to bottom, black 78%, transparent 92%)';

const rnd = (s: number) => {
  const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));

/** Rough rubble heap: a jittered icosahedron with a flat base, plus broken blocks lying on it. */
const heapGeo = (w: number, h: number, d: number, seed: number): BufferGeometry => {
  const g = new IcosahedronGeometry(1, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const r = 0.86 + 0.22 * rnd(seed + x * 3.1 + y * 5.7 + z * 7.3); // same jitter for shared corners
    p.setXYZ(i, (x * r * w) / 2, Math.max(0, y) * r * h, (z * r * d) / 2);
  }
  g.computeVertexNormals();
  return g;
};
const blocksGeo = (w: number, h: number, d: number, seed: number, n: number): BufferGeometry =>
  merge(
    Array.from({length: n}, (_, i) => {
      const a = rnd(seed + i) * Math.PI * 2;
      const u = Math.sqrt(rnd(seed + i * 1.7));
      const [x, z] = [Math.cos(a) * u * w * 0.42, Math.sin(a) * u * d * 0.42];
      const y = h * (1 - u * u) * 0.78;
      const s = 0.25 + rnd(seed + i * 2.3) * 0.45;
      return box(s * 1.8, s * 0.45, s * 1.2).rotateY(rnd(seed + i * 3.1) * 3).rotateX((rnd(seed + i * 4.3) - 0.5) * 1.2).translate(x, y, z);
    }),
  );
/** Rebar ends sticking out of the rubble. */
const rebar = (w: number, h: number, d: number, seed: number, n: number) =>
  new Float32Array(
    Array.from({length: n}, (_, i) => {
      const a = rnd(seed + i * 5.1) * Math.PI * 2;
      const u = 0.3 + rnd(seed + i * 6.7) * 0.5;
      const [x, z] = [Math.cos(a) * u * w * 0.4, Math.sin(a) * u * d * 0.4];
      const y = h * (1 - u * u) * 0.8;
      const L = 1 + rnd(seed + i) * 1.4;
      return [x, y, z, x + Math.cos(a) * L * 0.5, y + L * 0.8, z + Math.sin(a) * L * 0.5];
    }).flat(),
  );

type Heap = {at: V3; w: number; h: number; d: number; seed: number};
const Rubble: React.FC<Heap & {color?: string; dash?: number; opacity?: number}> = ({at, w, h, d, seed, color, dash = 0, opacity = 1}) => {
  const g = useMemo(() => ({heap: heapGeo(w, h, d, seed), blocks: blocksGeo(w, h, d, seed, Math.round(w * d * 0.32)), bars: rebar(w, h, d, seed, Math.round(w * 1.1))}), [w, h, d, seed]);
  return (
    <group position={at}>
      <Ink geo={g.heap} tone={0.3} outline={1.4} width={0.8} angle={50} color={color} dash={dash} opacity={opacity * 0.85} />
      <Ink geo={g.blocks} tone={0.6} width={1} outline={1} color={color} dash={dash} opacity={opacity} />
      <InkLines segs={g.bars} width={1.4} opacity={0.7 * opacity} color={color} />
    </group>
  );
};

type Look = {color?: string; dash?: number; opacity?: number; tone?: number};

/** Prime mover and tipper semi-trailer, about 14 m. `tip` raises the bin (radians), `load` shows rubble in it. */
export const Tipper: React.FC<Look & {tip?: number; load?: boolean; lights?: number}> = ({color, dash = 0, opacity = 1, tone = 1, tip = 0, load = true, lights = 0}) => {
  const g = useMemo(
    () => ({
      cab: profile([[3.6, 0.7], [6.0, 0.7], [6.15, 2.0], [5.85, 3.2], [3.6, 3.2]], 2.45),
      window: box(0.5, 0.85, 2.47, 2.15, 5.6),
      chassis: box(12.6, 0.3, 1.5, 0.75, -0.2),
      bin: profile([[0, 0], [9.2, 0], [9.4, 1.7], [-0.2, 1.7]], 2.5), // hinged at its back end (x 0 = trailer tail)
      heap: heapGeo(8.4, 1.3, 2.2, 7.1),
      beams: seg([[6.2, 1.2, 0.8], [9.6, 0.4, 1.6], [6.2, 1.2, -0.8], [9.6, 0.4, -1.6]]),
    }),
    [],
  );
  const wheels = useMemo(() => wheel(0.52, 0.34), []);
  const line = {dash, opacity, color};
  return (
    <>
      <Ink geo={g.chassis} tone={0.2 * tone} {...line} />
      <Ink geo={g.cab} tone={0.55 * tone} outline={2.5} {...line} />
      <Ink geo={g.window} tone={0} width={1.6} {...line} />
      <group position={[-6.4, 1.05, 0]} rotation={[0, 0, tip]}>
        <Ink geo={g.bin} tone={0.5 * tone} outline={2.2} {...line} />
        {load ? (
          <group position={[4.6, 1.5, 0]}>
            <Ink geo={g.heap} tone={0.65 * tone} width={1} angle={30} {...line} />
          </group>
        ) : null}
      </group>
      {[-5.6, -4.5, -3.4, 2.6, 3.7, 5.3].flatMap((x) => [-1.05, 1.05].map((z) => <Ink key={`${x}${z}`} geo={wheels} pos={[x, 0.52, z]} tone={0.15 * tone} edges={false} outline={2} {...line} />))}
      {lights > 0 ? <InkLines segs={g.beams} color={AMBER} width={2} opacity={lights * 0.7} /> : null}
    </>
  );
};

/** Tracked excavator, about 9 m with the boom out. `swing` turns the upper body, `dig` 0..1 moves boom and bucket. */
export const Excavator: React.FC<Look & {swing?: number; dig?: number}> = ({color, dash = 0, opacity = 1, tone = 1, swing = 0, dig = 0}) => {
  const g = useMemo(
    () => ({
      track: profile([[-2.2, 0], [2.2, 0], [2.6, 0.45], [2.2, 0.95], [-2.2, 0.95], [-2.6, 0.45]], 0.65),
      under: box(3.2, 0.45, 1.5, 0.55),
      house: box(3.3, 1.35, 2.6, 1.05, -0.45),
      weight: profile([[-2.6, 1.05], [-1.6, 1.05], [-1.6, 2.4], [-2.4, 2.4], [-2.7, 1.8]], 2.5),
      cab: box(1.1, 1.75, 1.05, 2.4, 0.75, -0.75),
      glass: box(0.04, 1.1, 0.9, 2.85, 1.31, -0.75),
      boom: box(5.4, 0.55, 0.5, -0.275, 2.7),
      arm: box(3.2, 0.42, 0.4, -0.21, 1.6),
      bucket: profile([[0, 0.2], [0.75, -0.05], [1.0, -0.85], [0.25, -1.05], [-0.15, -0.45]], 1.1),
    }),
    [],
  );
  const line = {dash, opacity, color};
  const boomA = 0.62 - 0.22 * dig;
  const armA = -1.95 + 0.55 * dig;
  const bucketA = -0.6 + 0.9 * dig;
  return (
    <>
      {[-1.1, 1.1].map((z) => (
        <Ink key={z} geo={g.track} pos={[0, 0, z]} tone={0.35 * tone} outline={2} width={1.4} {...line} />
      ))}
      <Ink geo={g.under} tone={0.2 * tone} {...line} />
      <group rotation={[0, swing, 0]}>
        <Ink geo={g.house} tone={0.55 * tone} outline={2.4} {...line} />
        <Ink geo={g.weight} tone={0.6 * tone} outline={2} {...line} />
        <Ink geo={g.cab} tone={0.45 * tone} outline={2} {...line} />
        <Ink geo={g.glass} tone={0} width={1.4} {...line} />
        <group position={[1.1, 1.9, 0.45]} rotation={[0, 0, boomA]}>
          <Ink geo={g.boom} tone={0.6 * tone} outline={2.2} {...line} />
          <group position={[5.3, 0, 0]} rotation={[0, 0, armA]}>
            <Ink geo={g.arm} tone={0.6 * tone} outline={2} {...line} />
            <group position={[3.1, 0, 0]} rotation={[0, 0, bucketA]}>
              <Ink geo={g.bucket} tone={0.5 * tone} outline={2} {...line} />
            </group>
          </group>
        </group>
      </group>
    </>
  );
};

// ---------- set A: the night road ----------
const HOUSES_Z = -15;
export const CRACK_HOUSE: V3 = [6, 0, HOUSES_Z]; // its front wall faces the road at z HOUSES_Z + 3.3
const CRACK: V3[] = [[3.4, 4.85, 0], [4.6, 4.2, 0], [4.2, 3.7, 0], [5.6, 3.2, 0], [5.2, 2.7, 0], [6.6, 2.3, 0], [6.4, 1.95, 0]].map(([x, y]) => [x, y, HOUSES_Z + 3.33] as V3);
const CRACK2: V3[] = [[5.6, 3.2, 0], [6.6, 3.5, 0], [7.4, 3.1, 0]].map(([x, y]) => [x, y, HOUSES_Z + 3.33] as V3);
export const CRACK_MID: V3 = [5.2, 3.2, HOUSES_Z + 3.33];
const LANE_Z = 1.5;
const GAP = 24;
const SPEED = 7; // m/s, a slow heavy convoy
/** x of truck i at time t (wraps far outside the frame). */
export const truckX = (t: number, i: number) => ((((t * SPEED + i * GAP) % 120) + 120) % 120) - 70;

const NightRoad: React.FC<{t: number; crack: number}> = ({t, crack}) => {
  const g = useMemo(
    () => ({
      edges: seg([[-90, 0, -5.5], [90, 0, -5.5]]),
      edges2: seg([[-90, 0, 3.5], [90, 0, 3.5]]),
      centre: seg([[-90, 0, -1], [90, 0, -1]]),
      ground: edgesOf(box(180, 0.05, 80, -0.05, 0, -20), 30),
      crack: seg(CRACK),
      crack2: seg(CRACK2),
    }),
    [],
  );
  return (
    <>
      <InkLines segs={g.ground} width={1} opacity={0.2} />
      <InkLines segs={g.edges} width={1.4} opacity={0.5} />
      <InkLines segs={g.edges2} width={1.4} opacity={0.5} />
      <InkLines segs={g.centre} width={1.2} opacity={0.4} dash={1.6} />
      {[-30, -12, CRACK_HOUSE[0], 24].map((x, i) => (
        <group key={x} position={[x, 0, HOUSES_Z - (i % 2) * 1.5]}>
          <KampungHouse />
        </group>
      ))}
      <InkLines segs={g.crack} color={AMBER} width={6} draw={crack} />
      <InkLines segs={g.crack2} color={AMBER} width={4} draw={Math.max(0, crack * 2 - 1)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[truckX(t, i), 0, LANE_Z]}>
          <Tipper lights={1} />
        </group>
      ))}
    </>
  );
};

// ---------- set B: the dump site ----------
export const HEAPS: Heap[] = [
  {at: [SITE_X - 8, 0, -9], w: 14, h: 3.0, d: 11, seed: 1},
  {at: [SITE_X - 1, 0, -12], w: 13, h: 2.6, d: 9, seed: 2},
  {at: [SITE_X + 12, 0, -9], w: 14, h: 2.8, d: 10, seed: 3},
  {at: [SITE_X - 9, 0, 6], w: 10, h: 2.0, d: 8, seed: 4},
  {at: [SITE_X + 15, 0, 4], w: 10, h: 1.8, d: 7, seed: 5},
];
export const DIGGER: V3 = [SITE_X + 1, 0.6, 1]; // on the levelled patch
const DIGGER_SCALE = 1.5; // drawn larger than life so it reads at this distance (ILUSTRASI)
export const ENTRANCE: V3 = [SITE_X + 2, 0, 15];
const BOULDERS: V3[] = [[SITE_X + 0.4, 0, 16.2], [SITE_X + 3.8, 0, 16.6]];
const TAPE: V3[] = [[SITE_X - 17, 1, -18], [SITE_X + 23, 1, -18], [SITE_X + 23, 1, 15], [SITE_X + 6, 1, 15], [SITE_X - 2, 1, 15], [SITE_X - 17, 1, 15], [SITE_X - 17, 1, -18]];
export const BOARD: V3 = [SITE_X - 7, 0, 16.5];
// the route residents describe: off the levelled patch, round the east side of the boulders, through the side hedge
const ROUTE: V3[] = [[SITE_X + 1, 0.2, 3], [SITE_X + 6, 0.2, 8], [SITE_X + 9, 0.2, 13], [SITE_X + 8.6, 0.2, 18], [SITE_X + 6.5, 0.2, 22], [SITE_X + 2, 0.2, 26]];
export const ROUTE_MID: V3 = ROUTE[3];

const cumLen = (pts: V3[]) => pts.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[2] - pts[i - 1][2]) : 0], []);
/** Polyline drawn up to fraction u of its length (draw-on that follows the path, not the sort order). */
const pathTo = (pts: V3[], u: number) => {
  const L = cumLen(pts);
  const d = Math.min(1, Math.max(0, u)) * L[L.length - 1];
  const i = Math.max(1, L.findIndex((l) => l >= d));
  const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1);
  const [a, b] = [pts[i - 1], pts[i]];
  const tip: V3 = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const out = [...pts.filter((_, j) => L[j] <= d), tip];
  return out.length > 1 ? seg(out) : new Float32Array(6);
};

const boulderGeo = (s: number, seed: number) => {
  const g = new IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const r = 0.9 + 0.15 * rnd(seed + x * 2.3 + y * 4.1 + z * 6.7);
    p.setXYZ(i, x * r * s * 1.2, (y * r + 0.75) * s * 0.85, z * r * s);
  }
  g.computeVertexNormals();
  return g;
};

export type SiteState = {gone: number; rocks: number; tape: number; board: number; ghost: number; route: number; dig: number};

const Site: React.FC<SiteState> = ({gone, rocks, tape, board, ghost, route, dig}) => {
  const g = useMemo(
    () => ({
      ground: edgesOf(box(90, 0.05, 70, -0.05, SITE_X, 0), 30),
      track: seg([[SITE_X + 2, 0, 15], [SITE_X + 2, 0, 34]]),
      road: seg([[SITE_X - 60, 0, 34], [SITE_X + 60, 0, 34]]),
      flat: box(12, 0.6, 9, 0, SITE_X + 1, 1),
      posts: merge(TAPE.slice(0, -1).map(([x, , z]) => box(0.14, 1.25, 0.14, 0, x, z))),
      board: merge([box(2.6, 1.6, 0.1, 1.5, 0, 0), box(0.14, 3.1, 0.14, 0, -1.1, -0.1), box(0.14, 3.1, 0.14, 0, 1.1, -0.1)]),
      lines: seg([[-0.9, 2.75, 0.06], [0.9, 2.75, 0.06]]),
      rows: new Float32Array([-0.9, 2.35, 0.06, 0.7, 2.35, 0.06, -0.9, 2.05, 0.06, 0.9, 2.05, 0.06, -0.9, 1.75, 0.06, 0.5, 1.75, 0.06]),
      boulders: BOULDERS.map((b, i) => boulderGeo(1.5 + i * 0.2, 9 + i)),
      hedge: merge(Array.from({length: 14}, (_, i) => box(1.6, 1.4 + rnd(i) * 0.8, 1.2, 0, SITE_X + 25 + (i % 2) * 0.6, -16 + i * 2.4))),
    }),
    [],
  );
  const digger = 1 - gone;
  return (
    <>
      <InkLines segs={g.ground} width={1} opacity={0.22} />
      <InkLines segs={g.road} width={1.4} opacity={0.45} />
      <InkLines segs={g.track} width={1.4} opacity={0.45} dash={1} />
      <Ink geo={g.flat} tone={0.3} width={1} opacity={0.8} />
      <Ink geo={g.hedge} tone={0.35} width={0.8} opacity={0.6} angle={40} />
      {HEAPS.map((h) => (
        <Rubble key={h.seed} {...h} />
      ))}
      {digger > 0 ? (
        <group position={DIGGER} rotation={[0, -0.7, 0]} scale={DIGGER_SCALE}>
          <Excavator dig={dig} swing={0.15 * Math.sin(dig * Math.PI)} opacity={digger} />
        </group>
      ) : null}
      {ghost > 0 ? (
        <group position={DIGGER} rotation={[0, -0.7, 0]} scale={DIGGER_SCALE}>
          <Excavator dig={0.4} color={AMBER} dash={0.35} tone={0} opacity={ghost} />
        </group>
      ) : null}
      {tape > 0 ? <Ink geo={g.posts} tone={0.5} outline={1.4} width={1} color={AMBER} opacity={Math.min(1, tape * 3)} /> : null}
      <InkLines segs={pathTo(TAPE, tape)} color={AMBER} width={6} />
      {board > 0 ? (
        <group position={BOARD}>
          <Ink geo={g.board} tone={0.6} outline={2} width={1.2} color={AMBER} opacity={board} />
          <InkLines segs={g.lines} color={C.bg} width={4} opacity={board} />
          <InkLines segs={g.rows} color={C.bg} width={2} opacity={board * 0.8} />
        </group>
      ) : null}
      {rocks > 0
        ? g.boulders.map((b, i) => (
            <group key={i} position={[BOULDERS[i][0], (1 - rocks * rocks) * 9, BOULDERS[i][2]]}>
              <Ink geo={b} tone={0.55} outline={2.2} width={1.2} angle={25} />
            </group>
          ))
        : null}
      <InkLines segs={pathTo(ROUTE, route)} color={AMBER} width={5} dash={0.9} />
    </>
  );
};

export type PontianState = {t: number; pose: CamPose; set: 'A' | 'B'; crack: number} & SiteState;

const Scene: React.FC<PontianState> = ({t, pose, set, crack, ...site}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    {set === 'A' ? <NightRoad t={t} crack={crack} /> : <Site {...site} />}
  </>
);

export const PontianCanvas: React.FC<PontianState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 500}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const mixPose = (a: CamPose, b: CamPose, k: number): CamPose => ({pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k});
export const pontianProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// A: high over the near kerb, trucks below the houses; B: from the west side of the site (entrance on the right);
// C: closer, the old entrance, boulders and the new route
export const A0: CamPose = {pos: [-4, 13, 30], target: [6, 2, -6], fov: 40};
export const A1: CamPose = {pos: [2, 11, 25], target: [7, 2.4, -7], fov: 40};
export const B0: CamPose = {pos: [SITE_X - 32, 16, 30], target: [SITE_X, 0, 6], fov: 40};
export const B1: CamPose = {pos: [SITE_X - 26, 12, 26], target: [SITE_X, 0, 7], fov: 40};
export const C0: CamPose = {pos: [SITE_X - 24, 10, 30], target: [SITE_X + 1, 0.5, 11], fov: 42};
export const C1: CamPose = {pos: [SITE_X - 19, 8, 28], target: [SITE_X + 1, 0.5, 12], fov: 42};
