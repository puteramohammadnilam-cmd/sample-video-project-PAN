import React, {useContext, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Fog} from 'three';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {Body, assertPhysics} from '../../components/three/physics';
import {Smooth3D} from '../../components/three/Smooth3D';
import {Shutter} from '../../components/three/Shutter';
import {Ink, InkLines} from '../inkline/Ink';
import {Figure, POINT, Pose, SIT, STAND, fitStride, mixPose, walkBy} from '../inkline/Figure';
import {ROUND_SEG, box, merge, wheel} from '../inkline/kit/geo';
import {Crate, SERVERS} from '../radar/cip/Cip3D';
import {BRAND, C} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Box, LabelSample, PathMode, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../components/three/takeRules';
import {Ask, Chip, GroundWord, IllustrationTag, Kind, Px, Tag, Tally, tagBox, tagHeight} from './GateLabels';
import {BOOM_LEN, FAINT, FORKLIFT, FORK_WHEELS, GANTRY, HALL_WALL, HERO, HERO_CARD, CARD_X, Halo, PAPER, PLATE_Y, Painted, Pool, RACK, RackRowGeo, SERVER, STRUCT, WHEELS, WHEEL_R, boomGeo, boothGeo, forkliftGeo, gantryGeo, hallGeo, lorryGeo, rackRowGeo, serverGeo, useInkFonts} from '../inkline/kit/SetKit';

// FOKUS cip v2 (14 Nov 2026, after the visual review of the posted film): the same one-take "dua pintu" set under C06 to C11, same
// world, same lorry paths, same script. What changed: the two gates no longer look alike (raised boom, flowing lane arrows and a
// white word against a lowered amber boom, a flashing beacon, a stop line and an amber word); three line ranks so the load, the
// crate and the racks read before the scenery; racks, hall, lorry and booth carry real detail; wheels turn, the cab dips on the
// brake, lamps and status lights give light; the ground is a toned surface with contact shadows; the camera frames tighter and
// never comes within 2 m of a vehicle; gate words are painted on the plates so no label covers what it names.
// v2.1 (same day, the parts v2 left unbuilt): a forklift carries the last rack of the front row into the hall and its lights come
// on; an officer walks from the fence to the crate and points at it (the boom rests down, as at a real checkpoint, so it does not
// drop); the camera goes right in to the server that slid out, where one card with the chip on it lifts; LUAR NEGARA is back in
// the opening. The notice board with the MITI page is gone: too small to read, and C07 shows that page in full.
// ILUSTRASI, our drawing of the rule, not a real site. World in metres: x < 0 LUAR NEGARA, x > 0 MALAYSIA, border at x = 0.

const AMBER = BRAND.accent;
const CANVAS_TOP = 620;
const CANVAS_H = 880;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 92%, transparent 100%)';

const LANE_IN = 3.5;
const LANE_OUT = -3.5;
const LANE_HALF = 1.8;
const HALL = {x0: 21, x1: 30, z0: -2, z1: 9}; // open front faces +z (the camera side); lane MASUK ends at its -x wall
const ROW_Z = [6.8, 4.7, 2.6, 0.5]; // rack rows, front row (nearest the camera) first
const RACK_X = Array.from({length: 6}, (_, i) => 23.9 + i * 0.66);
const CRATE_AT: V3 = [3.3, 0.4, LANE_OUT]; // on a cargo dolly, stopped 1 m short of the boom
const CRATE_TOP = 2.5;
const BOOM_OUT: V3 = [0.6, 0, -1.4]; // lowered across lane KELUAR
const BOOM_IN: V3 = [-1.1, 0, LANE_IN + GANTRY.postOff]; // raised, on the outer side of lane MASUK, behind the gantry so it never crosses the plate
const BOOTH: V3 = [2.4, 0, -7.0];
const OFFICER_A: V3 = [1.55, 0, 1.1]; // waits between the gates, by the border fence
const OFFICER_B: V3 = [1.9, 0, -1.95]; // then stands at the crate's corner, by the boom
const FORK_X = RACK_X[0]; // the forklift drives straight at the empty slot of the front row
const FORK_START = 14.6;
const FORK_STOP = ROW_Z[0] + FORKLIFT.reach;
const FORK_PARK = 20; // out of every later frame
const LORRY_STOP = [15, 5]; // origins where lorry 1 (at the hall) and lorry 2 (behind it) stop
const LORRY_SIZE: V3 = [9.4, 3.1, 3.0]; // bumper to rear plate, mirror to mirror
const LORRY_MID = 0.665; // box centre ahead of the origin
const HERO_N = 17; // the server that slides out: column 5 (nearest the camera), row 2
const HERO_AT = SERVERS[HERO_N];
const SLIDE = 0.8;

// ---------- motion (story seconds from the start of C06; T9 = start of C09). Paths unchanged from v1. ----------
const V1 = LORRY_STOP[0] / 2.25;
/** Lorry 1: passes the gantry at 3 s, brakes from 3.5 s, stops 1.3 m short of the hall at 7 s. */
const lorry1X = (T: number): number => {
  if (T < 3.5) return V1 * (T - 3);
  if (T < 7) return V1 * 0.5 + V1 * (T - 3.5) - (0.5 * V1 * (T - 3.5) ** 2) / 3.5;
  return LORRY_STOP[0];
};
const V2 = LORRY_STOP[1] / 1.8;
/** Lorry 2 (C09): passes the open gantry at 2.2 s, brakes from 2.5 s, stops behind lorry 1 at 5.5 s. */
const lorry2X = (T: number, T9: number): number => {
  const t = T - T9;
  if (t < 2.5) return V2 * (t - 2.2);
  if (t < 5.5) return V2 * 0.3 + V2 * (t - 2.5) - (0.5 * V2 * (t - 2.5) ** 2) / 3;
  return LORRY_STOP[1];
};
/** Nose-down pitch (rad) while braking at `a` m/s², then one damped rock back once stopped. */
const dip = (t: number, brake: number, stop: number, a: number): number => {
  if (t <= brake) return 0;
  const amp = -0.012 * a;
  if (t < stop) return amp * Math.min(1, (t - brake) / 0.5);
  return amp * Math.exp(-3.2 * (t - stop)) * Math.cos(7 * (t - stop));
};

const ease = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
/** Forklift origin z: drives in from 3.8 s, sets the rack down by 7.8 s, backs out from 7.9 s and parks clear of every later frame. */
const forkZ = (T: number): number => (T < 7.65 ? FORK_START - (FORK_START - FORK_STOP) * ease(prog(T, 3.8, 7.4)) : FORK_STOP + (FORK_PARK - FORK_STOP) * ease(prog(T, 7.9, 14.5)));
const forkLift = (T: number): number => 0.25 * (1 - prog(T, 7.4, 7.8, CAMERA));
/** The rack it brings: on the forks until it is set down in the slot. */
const slotAt = (T: number): V3 => (T < 7.9 ? [FORK_X, forkLift(T) * 1.28, forkZ(T) - FORKLIFT.reach] : [FORK_X, 0, ROW_Z[0]]);

const OFFICER_M = Math.hypot(OFFICER_B[0] - OFFICER_A[0], OFFICER_B[2] - OFFICER_A[2]);
const OFFICER_STRIDE = fitStride(OFFICER_M);
const OFFICER_HEADING = Math.atan2(OFFICER_B[0] - OFFICER_A[0], OFFICER_B[2] - OFFICER_A[2]);
/** Metres walked: from the fence to the crate while the camera comes over (C08, 0.6 to 3.2 s). */
const officerD = (T: number, L8: number): number => OFFICER_M * prog(T, L8 + 0.6, L8 + 3.2, CAMERA);
const officerAt = (T: number, L8: number): V3 => {
  const u = officerD(T, L8) / OFFICER_M;
  return [OFFICER_A[0] + (OFFICER_B[0] - OFFICER_A[0]) * u, 0, OFFICER_A[2] + (OFFICER_B[2] - OFFICER_A[2]) * u];
};
type Officer = {at: V3; yaw: number; pose: Pose; idle: number};
/** Stands, walks (legs driven by the distance, so no foot slides), stops facing the crate and points at it. */
const officerOf = (T: number, L8: number): Officer => {
  const d = officerD(T, L8);
  const walking = Math.min(prog(d, 0, 0.12, CAMERA), 1 - prog(d, OFFICER_M - 0.15, OFFICER_M, CAMERA));
  const yaw = d < OFFICER_M / 2 ? 2.76 + (OFFICER_HEADING - 2.76) * prog(d, 0, 0.4) : OFFICER_HEADING + (2.36 - OFFICER_HEADING) * prog(d, OFFICER_M - 0.4, OFFICER_M);
  const pose = mixPose(mixPose(walkBy(d, OFFICER_STRIDE), STAND, 1 - walking), POINT, prog(T, L8 + 3.3, L8 + 3.9, ARRIVE));
  return {at: officerAt(T, L8), yaw, pose, idle: (1 - walking) ** 2};
};

// ---------- ground ----------
const dashes = (pts: V3[], dash: number, gap: number): Float32Array => {
  const out: number[] = [];
  pts.slice(1).forEach((b, i) => {
    const a = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    for (let s = 0; s < len; s += dash + gap) {
      const e = Math.min(len, s + dash);
      const p = (u: number) => a.map((v, j) => v + ((b[j] - v) * u) / len);
      out.push(...p(s), ...p(e));
    }
  });
  return new Float32Array(out);
};
const line = (pts: V3[]): Float32Array => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const chevron = (x: number, z: number, dir: 1 | -1): Float32Array => line([[x - 0.7 * dir, 0.014, z - 0.9], [x + 0.4 * dir, 0.014, z], [x - 0.7 * dir, 0.014, z + 0.9]]);
const CHEV_IN = Array.from({length: 10}, (_, i) => -18 + i * 4);
const CHEV_OUT = [8, 11.5];

const groundGeo = () => {
  const edges: number[] = [];
  [LANE_IN - LANE_HALF, LANE_IN + LANE_HALF].forEach((z) => edges.push(-60, 0.012, z, HALL.x0, 0.012, z));
  [LANE_OUT - LANE_HALF, LANE_OUT + LANE_HALF].forEach((z) => edges.push(-60, 0.012, z, 14, 0.012, z));
  const grid: number[] = [];
  for (let x = -60; x <= 44; x += 4) grid.push(x, -0.012, -16, x, -0.012, 18);
  for (let z = -16; z <= 18; z += 4) grid.push(-60, -0.012, z, 44, -0.012, z);
  const runs: [number, number][] = [[-0.8, 0.8], [6.2, 16], [-16, -6.2]];
  return {
    apron: box(150, 0.04, 100, -0.06, -8, 4),
    laneIn: box(HALL.x0 + 60, 0.03, 2 * LANE_HALF, -0.03, (HALL.x0 - 60) / 2, LANE_IN),
    laneOut: box(74, 0.03, 2 * LANE_HALF, -0.03, -23, LANE_OUT),
    edges: new Float32Array(edges),
    grid: new Float32Array(grid),
    fence: merge(
      runs.flatMap(([a, b]) => [
        box(0.06, 0.06, b - a, 0.95, 0, (a + b) / 2),
        box(0.06, 0.06, b - a, 0.5, 0, (a + b) / 2),
        ...Array.from({length: Math.round((b - a) / 1.6) + 1}, (_, i) => box(0.08, 1.0, 0.08, 0, 0, a + ((b - a) * i) / Math.round((b - a) / 1.6))),
      ]),
    ),
    chevIn: CHEV_IN.map((x) => chevron(x, LANE_IN, 1)),
    chevOut: CHEV_OUT.map((x) => chevron(x, LANE_OUT, -1)),
    arrow: dashes([[HALL.x0 - 0.5, 0.05, -0.6], [16, 0.05, LANE_OUT], [6.6, 0.05, LANE_OUT]], 0.7, 0.4),
    head: line([[7.8, 0.05, LANE_OUT - 1.0], [6.4, 0.05, LANE_OUT], [7.8, 0.05, LANE_OUT + 1.0]]),
  };
};

// ---------- parts ----------
type LorryGeo = ReturnType<typeof lorryGeo>;
const Lorry: React.FC<{x: number; pitch: number; g: LorryGeo}> = ({x, pitch, g}) => (
  <group position={[x, 0, LANE_IN]}>
    <Pool pos={[0.65, 0.03, 0]} size={[11.5, 4.8]} opacity={0.85} />
    <Pool pos={[9.6, 0.035, 0]} size={[9, 3.8]} color={PAPER} opacity={0.1} light />
    {/* body rocks about the middle of the chassis; the wheels stay on the road */}
    <group position={[0.65, 0.6, 0]} rotation={[0, 0, pitch]}>
      <group position={[-0.65, -0.6, 0]}>
        <Ink geo={g.chassis} tone={0.2} outline={0} width={0.9} color={STRUCT.color} />
        <Ink geo={g.deck} {...STRUCT} />
        <Ink geo={g.cab} {...STRUCT} tone={0.5} outline={2.2} />
        <Ink geo={g.window} tone={0} width={1.4} />
        <Ink geo={g.mirrors} {...STRUCT} outline={1.2} />
        <Ink geo={g.racks} {...HERO} />
        <InkLines segs={g.trim} width={1} opacity={0.75} color={STRUCT.color} />
        <Ink geo={g.straps} tone={0} width={1} opacity={0.55} />
        <mesh geometry={g.lamps}>
          <meshBasicMaterial color={PAPER} toneMapped={false} />
        </mesh>
        {[-0.82, 0.82].map((z) => (
          <Halo key={z} pos={[5.44, 1.0, z]} size={1.3} color={PAPER} opacity={0.5} />
        ))}
      </group>
    </group>
    {WHEELS.map((p, i) => (
      <group key={i} position={p} rotation={[0, 0, -x / WHEEL_R]}>
        <Ink geo={g.tyre} tone={0.15} edges={false} outline={2} />
        <Ink geo={g.hub} tone={0.5} edges={false} outline={1.2} color={STRUCT.color} />
        <InkLines segs={g.spokes} width={1.2} opacity={0.85} />
      </group>
    ))}
  </group>
);

type RowSet = {geo: RackRowGeo; at: V3; w: number};
/** Racks side by side along x, built round their own centre so the set can be put anywhere (a row in the hall, one rack on the forks). */
const rowOf = (xs: number[], z: number): RowSet => {
  const cx = (xs[0] + xs[xs.length - 1]) / 2;
  return {geo: rackRowGeo(xs.map((x) => x - cx), 0), at: [cx, 0, z], w: xs[xs.length - 1] - xs[0] + RACK.w};
};
/** Lit hero racks crossfading to a see-through dashed outline with every light off (k = 0..1). lit = 0 while not yet plugged in. */
const RackRow: React.FC<{row: RowSet; at?: V3; k: number; lit?: number}> = ({row, at = row.at, k, lit = 1}) => {
  const on = 1 - k;
  const tone = HERO.tone * on + 0.3 * k; // towards the floor's own tone, then the fill goes. Ink multiplies tone by opacity, hence tone / on below
  return (
    <group position={at}>
      <Pool pos={[0, 0.06 - at[1], 0]} size={[row.w + 1.7, 2.3]} opacity={0.75 * on} />
      <Pool pos={[0, 0.065 - at[1], 1.05]} size={[row.w + 1.3, 1.5]} color={AMBER} opacity={0.3 * on * lit} light />
      {k < 0.97 ? <Ink geo={row.geo.body} tone={tone / on} edges={false} outline={HERO.outline} opacity={on} /> : null}
      {k < 1 ? <InkLines segs={row.geo.segs} width={HERO.width} opacity={on} /> : null}
      {k < 1 ? <InkLines segs={row.geo.detail} width={0.9} opacity={0.7 * on} color={STRUCT.color} spacing={0.3} /> : null}
      {k > 0 ? <InkLines segs={row.geo.segs} width={1.8} opacity={0.9 * k} dash={0.14} /> : null}
      {on * lit > 0 ? (
        <mesh geometry={row.geo.leds}>
          <meshBasicMaterial color={AMBER} transparent opacity={on * lit} toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
};

type ForkGeo = ReturnType<typeof forkliftGeo>;
/** Forklift with a seated driver. The kit model faces +x; here it drives towards -z, into the hall. */
const Forklift: React.FC<{z: number; lift: number; g: ForkGeo}> = ({z, lift, g}) => (
  <group position={[FORK_X, 0, z]} rotation={[0, Math.PI / 2, 0]}>
    <Pool pos={[0.3, 0.03, 0]} size={[3.8, 2.3]} opacity={0.8} />
    <Ink geo={g.body} {...STRUCT} tone={0.5} outline={2.2} />
    <InkLines segs={g.guard} width={1.6} opacity={0.9} color={STRUCT.color} />
    <Ink geo={g.mast} {...STRUCT} />
    <Ink geo={g.forks} pos={[0, lift, 0]} {...STRUCT} tone={0.55} />
    {FORK_WHEELS.map(({p, r}, i) => (
      <group key={i} position={p} rotation={[0, 0, (z - FORK_START) / r]}>
        <Ink geo={r > 0.27 ? g.front : g.rear} tone={0.15} edges={false} outline={2} />
      </group>
    ))}
    <Figure pose={SIT} pos={[-0.15, 0.21, 0]} yaw={Math.PI / 2} color={STRUCT.color} shadow={false} idle={0.4} />
  </group>
);

type GateGeo = ReturnType<typeof gantryGeo>;
const Gate: React.FC<{z: number; word: string; color: string; g: GateGeo; ready: boolean}> = ({z, word, color, g, ready}) => (
  <group position={[0, 0, z]}>
    <Ink geo={g.frame} {...STRUCT} tone={0.5} outline={2.2} />
    <InkLines segs={g.braces} width={1} opacity={0.6} color={STRUCT.color} />
    <Ink geo={g.plate} tone={0.1} outline={2.6} width={1.5} color={color} />
    <Painted w={GANTRY.plateW} h={GANTRY.plateH} rows={[{text: word, size: 1.02, y: GANTRY.plateH / 2 + 0.03, color, track: 0.02}]} pos={[0.078, PLATE_Y, 0]} rot={[0, Math.PI / 2, 0]} ready={ready} />
    <Pool pos={[0.6, 0.03, 0]} size={[7, 5.4]} color={PAPER} opacity={0.085} light />
    <Halo pos={[0, GANTRY.beamY - 0.16, 0]} size={1.0} color={PAPER} opacity={0.3} />
  </group>
);

type Srv = {slide: number; lid: number; card: number};
/** The 30 servers of the KLIA crate. One slides out, its lid goes back and one card lifts: the chip the story is about. */
const Servers: React.FC<{srv: Srv}> = ({srv}) => {
  const g = useMemo(() => {
    const rest = SERVERS.filter((_, n) => n !== HERO_N);
    const {w, h, d} = SERVER;
    const vents: number[] = [];
    rest.forEach(([x, y]) => {
      for (let v = 0; v < 5; v++) vents.push(x - 0.02, y + 0.07 + v * 0.045, d / 2 + 0.005, x + w / 2 - 0.05, y + 0.07 + v * 0.045, d / 2 + 0.005);
    });
    return {
      shells: merge(rest.map(([x, y, z]) => box(w, h, d, y, x, z))),
      leds: merge(rest.map(([x, y]) => box(0.12, 0.035, 0.012, y + h / 2 - 0.02, x - w / 2 + 0.1, d / 2 + 0.006))),
      vents: new Float32Array(vents),
      one: serverGeo(),
    };
  }, []);
  return (
    <>
      <Ink geo={g.shells} tone={0.5} outline={1.4} width={1} color={PAPER} />
      <InkLines segs={g.vents} width={0.9} opacity={0.7} color={PAPER} />
      <mesh geometry={g.leds}>
        <meshBasicMaterial color={AMBER} toneMapped={false} />
      </mesh>
      <group position={[HERO_AT[0], HERO_AT[1], srv.slide * SLIDE]}>
        <Ink geo={g.one.tray} {...HERO} outline={2.2} />
        <InkLines segs={g.one.face} width={1} opacity={0.8} />
        <mesh geometry={g.one.led}>
          <meshBasicMaterial color={AMBER} toneMapped={false} />
        </mesh>
        <Ink geo={g.one.cards} tone={0.45} outline={1} width={0.9} color={PAPER} />
        <group position={[0, 0.27 * srv.card, 0]}>
          <Ink geo={g.one.hero} tone={1} outline={2.6} width={1.5} color={AMBER} />
          <InkLines segs={g.one.die} width={1.8} color={AMBER} />
        </group>
        <Ink geo={g.one.lid} pos={[0, 0, -0.58 * srv.lid]} tone={0.5} outline={1.6} width={1.1} />
      </group>
    </>
  );
};

const FOG = new Fog(C.bg, 10, 100);
/** Depth fog, a little closer than the kit default so what is behind the subject steps back. */
const FogRig2: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 0.9;
  FOG.far = Math.max(d * 2.3, 34);
  scene.fog = FOG;
  return null;
};

/** seg: facets of the wheels (Smooth3D.round passes ROUND_SEG). */
const setGeo = (seg = 20) => ({
  ...groundGeo(),
  gantry: gantryGeo(),
  boom: boomGeo(),
  booth: boothGeo(),
  hall: hallGeo(HALL),
  lorry: lorryGeo(seg),
  rows: ROW_Z.map((z, i) => rowOf(i === 0 ? RACK_X.slice(1) : RACK_X, z)), // the front row's first slot is filled by the forklift
  slot: rowOf([RACK_X[0]], ROW_Z[0]),
  fork: forkliftGeo(seg),
  dolly: merge([box(3.4, 0.12, 1.4, 0.28), ...[-1.3, 1.3].flatMap((x) => [-0.5, 0.5].map((z) => wheel(0.14, 0.1, seg).translate(x, 0.14, z)))]),
});
type SetGeo = ReturnType<typeof setGeo>;
const FLAT: V3 = [-Math.PI / 2, 0, 0];

/** A toned surface, two road lanes a step lighter, the border as one bright band, arrows on the road. */
const Ground: React.FC<{g: SetGeo; T: number}> = ({g, T}) => (
  <>
    <Ink geo={g.apron} tone={0.13} edges={false} />
    <Ink geo={g.laneIn} tone={0.27} edges={false} />
    <Ink geo={g.laneOut} tone={0.27} edges={false} />
    <InkLines segs={g.grid} width={1} opacity={0.1} spacing={4} />
    <InkLines segs={g.edges} width={1.6} opacity={0.55} color={STRUCT.color} />
    <mesh position={[0, 0.016, 1]} rotation={FLAT}>
      <planeGeometry args={[0.42, 60]} />
      <meshBasicMaterial color={PAPER} transparent opacity={0.55} toneMapped={false} depthWrite={false} />
    </mesh>
    <Ink geo={g.fence} {...FAINT} />
    {/* lane MASUK: the arrows flow into Malaysia; lane KELUAR: two still arrows and a stop line */}
    {g.chevIn.map((segs, i) => (
      <InkLines key={i} segs={segs} width={3} opacity={0.16 + 0.62 * (0.5 + 0.5 * Math.cos((CHEV_IN[i] - 5 * T) * (Math.PI / 8))) ** 3} color={PAPER} />
    ))}
    {g.chevOut.map((segs, i) => (
      <InkLines key={i} segs={segs} width={3} opacity={0.22} color={PAPER} />
    ))}
    <mesh position={[1.25, 0.018, LANE_OUT]} rotation={FLAT}>
      <planeGeometry args={[0.32, 2 * LANE_HALF - 0.2]} />
      <meshBasicMaterial color={PAPER} transparent opacity={0.85} toneMapped={false} depthWrite={false} />
    </mesh>
  </>
);

/** Lane MASUK: white word, the boom is up. */
const GateIn: React.FC<{g: SetGeo; ready: boolean}> = ({g, ready}) => (
  <>
    <Gate z={LANE_IN} word="MASUK" color={PAPER} g={g.gantry} ready={ready} />
    <group position={BOOM_IN}>
      <Ink geo={g.boom.post} {...STRUCT} />
      <Ink geo={g.boom.lamp} tone={0.3} outline={1.2} width={0.9} color={STRUCT.color} />
      <group rotation={[-0.14, 0, 0]}>
        <Ink geo={g.boom.upA} tone={0.95} outline={1.4} width={1} />
        <Ink geo={g.boom.upB} tone={0.1} outline={1.4} width={1} />
      </group>
    </group>
  </>
);

/** Lane KELUAR, TRANSIT: amber word, the boom is down, the beacon flashes, a booth and an officer. */
const GateOut: React.FC<{g: SetGeo; ready: boolean; T: number; officer: Officer}> = ({g, ready, T, officer}) => {
  const beacon = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(T * Math.PI * 2 * 1.1)) ** 2;
  return (
    <>
      <Gate z={LANE_OUT} word="KELUAR" color={AMBER} g={g.gantry} ready={ready} />
      <group position={BOOM_OUT}>
        <Ink geo={g.boom.post} {...STRUCT} tone={0.5} outline={2.2} />
        <mesh geometry={g.boom.lamp}>
          <meshBasicMaterial color={AMBER} toneMapped={false} />
        </mesh>
        <Halo pos={[0, 1.36, 0]} size={0.9 + 1.3 * beacon} color={AMBER} opacity={0.85 * beacon} />
        <Pool pos={[0.3, 0.03, -0.4]} size={[4.2, 4.2]} color={AMBER} opacity={0.2 * beacon} light />
        <mesh geometry={g.boom.downA}>
          <meshBasicMaterial color={AMBER} toneMapped={false} />
        </mesh>
        <Ink geo={g.boom.downA} tone={0} edges={false} outline={1.6} color={AMBER} />
        <Ink geo={g.boom.downB} tone={0.08} outline={1.6} width={1} />
        <Pool pos={[0, 0.03, -BOOM_LEN / 2 - 0.3]} size={[1.4, BOOM_LEN + 1]} opacity={0.6} />
      </group>
      <group position={BOOTH}>
        <Pool pos={[0, 0.03, 0]} size={[3.2, 3]} opacity={0.6} />
        <Ink geo={g.booth.body} {...STRUCT} tone={0.45} />
        <Ink geo={g.booth.window} tone={0} width={1.2} color={STRUCT.color} />
        <InkLines segs={g.booth.lines} width={1} opacity={0.6} color={STRUCT.color} />
      </group>
      <Figure pose={officer.pose} pos={officer.at} yaw={officer.yaw} idle={officer.idle} color={STRUCT.color} />
    </>
  );
};

/** The KLIA crate of 28 Okt on its dolly, cut open: 30 servers, one amber light each. */
const CrateSet: React.FC<{g: SetGeo; srv: Srv}> = ({g, srv}) => (
  <>
    <Pool pos={[CRATE_AT[0], 0.03, CRATE_AT[2]]} size={[5.6, 3.2]} opacity={0.85} />
    <Ink geo={g.dolly} pos={[CRATE_AT[0], 0, CRATE_AT[2]]} {...STRUCT} />
    <group position={CRATE_AT}>
      <Servers srv={srv} />
      <Crate sweep={1} />
    </group>
  </>
);

/** The rented data hall: raised floor, cooling units and a cable ladder at the back, rim only so the racks show from above. */
const HallSet: React.FC<{g: SetGeo; rows: number[]; ready: boolean; apron: number; slot: {at: V3; lit: number}}> = ({g, rows, ready, apron, slot}) => (
  <>
    <Ink geo={g.hall.floor} tone={0.3} edges={false} />
    <InkLines segs={g.hall.tiles} width={0.8} opacity={0.13} spacing={1.2} />
    <Ink geo={g.hall.walls} {...STRUCT} outline={2.2} />
    <InkLines segs={g.hall.ribs} width={0.8} opacity={0.3} color={STRUCT.color} />
    <InkLines segs={g.hall.rim} width={2.6} opacity={0.95} />
    <Ink geo={g.hall.cooling} {...STRUCT} />
    <Ink geo={g.hall.tray} tone={0.3} width={0.9} opacity={0.6} color={STRUCT.color} />
    <InkLines segs={g.hall.fittings} width={1} opacity={0.55} color={STRUCT.color} />
    <Painted w={7.4} h={1.3} rows={[{text: 'PUSAT DATA', size: 1.0, y: 0.68, track: 0.08}]} pos={[(HALL.x0 + HALL.x1) / 2, 0.02, HALL.z1 + 1.6]} rot={FLAT} ready={ready} opacity={0.5 * apron} />
    {g.rows.map((r, i) => (
      <RackRow key={i} row={r} k={rows[i]} />
    ))}
    <RackRow row={g.slot} at={slot.at} k={rows[0]} lit={slot.lit} />
  </>
);

export type GateState = {pose: CamPose; T: number; T9: number; L8: number; rows: number[]; arrow: number; srv: Srv; apron: number};

const Scene: React.FC<GateState> = ({pose, T, T9, L8, rows, arrow, srv, apron}) => {
  const ready = useInkFonts();
  const round = Boolean(useContext(Smooth3D).round);
  const g = useMemo(() => setGeo(round ? ROUND_SEG : 20), [round]);
  return (
    <>
      <Rig pose={pose} />
      <FogRig2 pose={pose} />
      <Ground g={g} T={T} />
      <GateIn g={g} ready={ready} />
      <GateOut g={g} ready={ready} T={T} officer={officerOf(T, L8)} />
      <CrateSet g={g} srv={srv} />
      <HallSet g={g} rows={rows} ready={ready} apron={apron} slot={{at: slotAt(T), lit: prog(T, 8.0, 8.8)}} />
      <Forklift z={forkZ(T)} lift={forkLift(T)} g={g.fork} />
      <Lorry x={lorry1X(T)} pitch={dip(T, 3.5, 7, V1 / 3.5)} g={g.lorry} />
      <Lorry x={lorry2X(T, T9)} pitch={dip(T, T9 + 2.5, T9 + 5.5, V2 / 3)} g={g.lorry} />
      {arrow > 0 ? <InkLines segs={g.arrow} width={5} color={AMBER} draw={arrow} fog={false} /> : null}
      {arrow > 0.98 ? <InkLines segs={g.head} width={5} color={AMBER} fog={false} /> : null}
    </>
  );
};

// ---------- physics: lorries keep the lane, clear the posts and the raised boom, stop short of the hall and of each other ----------
const STATIC: Body[] = [
  ...[LANE_IN, LANE_OUT].flatMap((lz) => [-GANTRY.postOff, GANTRY.postOff].map((dz, i): Body => ({name: `post ${lz > 0 ? 'MASUK' : 'KELUAR'} ${i}`, size: [0.36, GANTRY.beamY + 0.45, 0.36], at: () => ({p: [0, 0, lz + dz]})}))),
  {name: 'fence', size: [0.1, 1.0, 1.6], at: () => ({p: [0, 0, 0]})},
  {name: 'boom MASUK', size: [0.5, 1.25, 0.5], at: () => ({p: BOOM_IN})},
  {name: 'boom KELUAR', size: [0.5, 1.25, BOOM_LEN + 0.8], at: () => ({p: [BOOM_OUT[0], 0, BOOM_OUT[2] - BOOM_LEN / 2]})},
  {name: 'booth', size: [1.4, 2.5, 1.2], at: () => ({p: BOOTH})},
  {name: 'crate', size: [3.4, CRATE_TOP, 1.4], at: () => ({p: [CRATE_AT[0], 0, CRATE_AT[2]]})},
  {name: 'hall', size: [HALL.x1 - HALL.x0, HALL_WALL, HALL.z1 - HALL.z0], at: () => ({p: [(HALL.x0 + HALL.x1) / 2, 0, (HALL.z0 + HALL.z1) / 2]})},
];
const staticPairs = STATIC.flatMap((a, i) => STATIC.slice(i + 1).map((b): [string, string] => [a.name, b.name]));
const forkBody: Body = {name: 'forklift', size: [FORKLIFT.len, FORKLIFT.h, FORKLIFT.w], centre: [FORKLIFT.mid, FORKLIFT.h / 2, 0], ground: () => 0, at: (T) => ({p: [FORK_X, 0, forkZ(T)], yaw: Math.PI / 2})};
const officerBody = (L8: number): Body => ({name: 'officer', size: [0.6, 1.8, 0.6], ground: () => 0, at: (T) => ({p: officerAt(T, L8)})});
const lorryBody = (name: string, x: (T: number) => number): Body => ({name, size: LORRY_SIZE, centre: [LORRY_MID, LORRY_SIZE[1] / 2, 0], ground: () => 0, at: (T) => ({p: [x(T), 0, LANE_IN]})});

// ---------- camera: one take, keyed to line starts, every move at least 2.4 s, sine eased. `via` bends the move around something. ----------
type Key = {line: string; t: number; via?: V3} & CamPose;
const KEYS: Key[] = [
  {line: 'C06', t: -0.5, pos: [9.5, 2.4, 13.5], target: [-1.5, 3.0, 3.5], fov: 42}, // low 3/4 on the MASUK gate: its word fills the plate, lorry coming in
  {line: 'C06', t: 2.6, pos: [11, 2.9, 14.5], target: [3.2, 2.5, 3.5], fov: 42}, // lorry under the open gantry
  {line: 'C06', t: 6.6, pos: [20.6, 10.5, 25], target: [20.6, 1.0, 4.4], fov: 44}, // tracking it to the hall
  {line: 'C07', t: 0.4, pos: [20.9, 10.8, 25.3], target: [20.8, 1.0, 4.3], fov: 44},
  {line: 'C08', t: 0, pos: [19, 11.5, 26], target: [19, 1.0, 3.8], fov: 44}, // slow drift behind the document card
  {line: 'C08', t: 3.0, via: [6, 9, 14], pos: [8.8, 3.0, 3.3], target: [2.6, 3.0, -3.5], fov: 46}, // round the lorry's tail to the crate at the boom, KELUAR above it
  {line: 'C08', t: 4.6, pos: [8.9, 3.0, 3.4], target: [2.6, 3.0, -3.5], fov: 46},
  {line: 'C08', t: 7.0, pos: [6.0, 2.95, -1.1], target: [4.5, 1.2, -2.72], fov: 40}, // right in on the server that slid out: 2.6 m away, looking down into it
  {line: 'C09', t: 0, pos: [5.9, 2.95, -1.0], target: [4.5, 1.2, -2.72], fov: 40},
  {line: 'C09', t: 3.0, pos: [13.6, 7.9, -0.9], target: [0, 2.3, 0.1], fov: 42}, // crane up: both gates head-on in one frame
  {line: 'C10', t: 0, pos: [14, 8.2, -0.8], target: [0.3, 2.2, 0.1], fov: 42},
  {line: 'C11', t: 0, pos: [35, 15.5, 12.5], target: [25.5, 0.2, 3.2], fov: 42}, // above the hall
  {line: 'C11', t: 3.2, pos: [34, 16, 11.5], target: [25.5, 0.2, 3.4], fov: 42}, // looking down into the racks
  {line: 'C11', t: 8.6, pos: [39.1, 25.5, 14.05], target: [17.8, 0, 0.35], fov: 44}, // pull back on the diagonal: hall bottom right, exit gate top left
];
type TKey = Key & TakeKey;

// ---------- labels: one list for the frame, so the same list can be checked over the whole take ----------
type Lines = {L7: number; L8: number; T9: number; L10: number; L11: number; E: number};
type Label = {id: string; at: Px; dx?: number; dy: number; w: number; k: number; big: string; small?: string; kind?: Kind; amber?: boolean};
const ROW_STEPS = [1.4, 1.9, 2.4, 2.9];
const plateTop = (z: number): V3 => [0.08, PLATE_Y + GANTRY.plateH / 2, z];
const lifeOf = (T: number) => (a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));

const labelsAt = (T: number, L: Lines, pt: (p: V3) => Px): Label[] => {
  const life = lifeOf(T);
  const {L7, L8, T9, L10, L11, E} = L;
  return [
    // C06: the way in
    {id: 'masuk C06', at: pt(plateTop(LANE_IN)), dy: -14, w: 430, k: life(0.5, 4.0), big: 'TAK PERLU PERMIT', kind: 'sign'},
    {id: 'lori', at: pt([lorry1X(T) + 0.4, 0.1, LANE_IN + 1.6]), dy: 30, w: 530, k: life(3.7, L7), big: 'SERVER DAN CIP AI SPEEDMATRIX'},
    {id: 'pusat data', at: pt([HALL.x0 + 4.5, HALL_WALL, HALL.z0]), dy: -24, w: 470, k: life(4.9, L7), big: 'PUSAT DATA DI MALAYSIA', small: 'RUANG SEWA'},
    // C08: the way out, and the crate stopped at it
    {id: 'keluar C08', at: pt(plateTop(LANE_OUT)), dy: -14, w: 400, k: life(L8 + 3.0, L8 + 4.7), big: 'PERMIT WAJIB', small: 'SEJAK 14 JUL 2025', kind: 'sign', amber: true},
    {id: 'kastam', at: pt([CRATE_AT[0] + 1.5, CRATE_TOP, CRATE_AT[2]]), dx: 300, dy: -230, w: 480, k: life(L8 + 3.4, L8 + 6.2), big: 'KASTAM KLIA, DISITA 15 OKT', small: 'hampir RM49.5 juta'},
    {id: 'cip', at: pt([CRATE_AT[0] + HERO_AT[0] + CARD_X[HERO_CARD], CRATE_AT[1] + HERO_AT[1] + 0.52, CRATE_AT[2] + SLIDE - 0.12]), dx: 250, dy: -70, w: 440, k: life(L8 + 7.6, T9 + 0.3), big: 'CIP AI DI DALAM SERVER', amber: true},
    // C09: both gates in one frame
    {id: 'masuk C09', at: pt(plateTop(LANE_IN)), dy: -14, w: 430, k: life(T9 + 2.6, L10), big: 'TAK PERLU PERMIT', kind: 'sign'},
    {id: 'keluar C09', at: pt(plateTop(LANE_OUT)), dy: -14, w: 400, k: life(T9 + 2.6, L10), big: 'PERMIT WAJIB', small: 'SEJAK 14 JUL 2025', kind: 'sign', amber: true},
    // C11: the question, one half at each end of the arrow
    {id: 'masih', at: pt([HALL.x1 - 2.5, HALL_WALL, HALL.z0 + 1]), dx: 20, dy: -100, w: 300, k: life(L11 + 3.6, E + 0.5), big: 'MASIH DI SINI?', amber: true},
    {id: 'eksport', at: pt([6.4, 0.05, LANE_OUT]), dx: 270, dy: -44, w: 500, k: life(L11 + 5.8, E + 0.5), big: 'ATAU SUDAH DIEKSPORT SEMULA?', amber: true},
  ];
};

const edgeOf = (at: Px) => Math.max(0, Math.min(1, Math.min(at.x, 1080 - at.x) / 80));
const boxOf = (l: Label): Box => tagBox(l.at, l.dx ?? 0, l.dy, l.w, tagHeight(l.kind ?? 'main', Boolean(l.small)));
/** The plate's four corners on screen, in order round the plate (it is skewed by perspective, so a bounding box would lie). */
const plateQuad = (z: number, pt: (p: V3) => Px): Px[] | null => {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => pt([0.08, PLATE_Y + (u * GANTRY.plateH) / 2, z + (s * GANTRY.plateW) / 2]));
  return c.some((p) => p.behind) ? null : c;
};
// Fixed chips under the 3D (C08: the count and the caveat; C11: who is checking). One place for their boxes, drawn and checked.
const TALLY: Box = {left: 64, top: 1214, w: 856, h: 68};
const CAVEAT: Box = {left: 64, top: 1296, w: 856, h: 92};
const SEMAK: Box = {left: 64, top: 1376, w: 520, h: 52};
const chipsAt = (T: number, L: Lines): {id: string; box: Box; k: number}[] => {
  const life = lifeOf(T);
  return [
    {id: 'kes ke-5', box: TALLY, k: life(L.L8 + 8.0, L.T9)},
    {id: 'tiada kenyataan', box: CAVEAT, k: life(L.L8 + 5.5, L.T9)},
    {id: 'sedang semak', box: SEMAK, k: life(L.L11 + 4.2, L.E + 0.5)},
  ];
};
const SHOWN = 0.5; // a label counts once it is half faded in
/** What the label rule looks at, at story second T. */
const labelSample =
  (L: Lines, keys: TKey[], path: PathMode) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys, path), 1080, CANVAS_H, CANVAS_TOP);
    return {
      tags: labelsAt(T, L, pt)
        .filter((l) => !l.at.behind && l.k * edgeOf(l.at) > SHOWN)
        .map((l) => ({id: l.id, box: boxOf(l)})),
      chips: chipsAt(T, L).filter((c) => c.k > SHOWN),
      plates: [LANE_IN, LANE_OUT].map((z) => ({id: z > 0 ? 'plate MASUK' : 'plate KELUAR', quad: plateQuad(z, pt)})),
    };
  };

export const GateStage: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const q = useContext(Smooth3D); // opt-in smooth-3d pass; empty for the posted film
  const path: PathMode = q.path ? 'smooth' : 'sine';
  const base = at('C06');
  const rel = (id: string) => (at(id) - base) / fps;
  const T = (frame - base) / fps;
  const L: Lines = useMemo(() => ({L7: rel('C07'), L8: rel('C08'), T9: rel('C09'), L10: rel('C10'), L11: rel('C11'), E: (end('C11') - base) / fps}), [base]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys = useMemo(() => KEYS.map((q): TKey => ({...q, T: rel(q.line) + q.t, name: `${q.line} ${q.t}`})), [base]); // eslint-disable-line react-hooks/exhaustive-deps
  const {L7, L8, T9, L11, E} = L;
  const k = prog(T, 0, 0.35) * (1 - prog(T, E - 0.4, E)); // in behind the chapter wipe, fully gone before C12 starts (one scene at a time)
  const moving = [lorryBody('lorry 1', lorry1X), lorryBody('lorry 2', (t) => lorry2X(t, T9)), forkBody, officerBody(L8)];
  assertPhysics('cipfokus v2 dua pintu', [...STATIC, ...moving], [-0.5, E + 0.5], {contacts: [...staticPairs, ['forklift', 'hall']]}); // the forklift drives in through the hall's open front
  assertCamera('cipfokus v2 dua pintu', keys, [...STATIC, ...moving], [-0.5, E], path);
  assertLabels('cipfokus v2 dua pintu', `${takeStamp(keys)}|${path}`, [0, E], labelSample(L, keys, path));
  if (k <= 0) return null;

  const pose = poseAt(T, keys, path);
  const P = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const pt = (p: V3): Px => P(p);
  const life = lifeOf(T);
  const rows = ROW_STEPS.map((s) => prog(T, L11 + s, L11 + s + 0.3));
  const arrow = prog(T, L11 + 3.2, L11 + 5.6);
  const srv: Srv = {slide: prog(T, L8 + 4.6, L8 + 5.6, ARRIVE), lid: prog(T, L8 + 5.8, L8 + 6.5, CAMERA), card: prog(T, L8 + 7.0, L8 + 7.7, ARRIVE)}; // the card lifts as the camera lands
  const [tally, caveat, semak] = chipsAt(T, L);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Smooth3D.Provider value={q}>
          <Scene pose={pose} T={T} T9={T9} L8={L8} rows={rows} arrow={arrow} srv={srv} apron={1 - prog(T, L.L10, L.L10 + 1.2)} />
          {q.shutter ? <Shutter poseAt={(dt) => poseAt(T + dt, keys, path)} fps={fps} samples={q.shutter} /> : null}
        </Smooth3D.Provider>
      </ThreeCanvas>
      <GroundWord at={pt([-3.4, 0, 5.9])} k={life(0.5, 3.6)} text="LUAR NEGARA" />
      <GroundWord at={pt([3.4, 0, 5.9])} k={life(0.5, 3.6)} text="MALAYSIA" seal="emblem_malaysia_bulan_bintang_pd.svg" />
      {labelsAt(T, L, pt).map(({id, ...l}) => (
        <Tag key={id} {...l} />
      ))}
      {/* C08: the count and the caveat, under the crate */}
      <Tally left={TALLY.left} top={TALLY.top} w={TALLY.w} k={tally.k} n={5} filled={5 * prog(T, L8 + 8.3, L8 + 9.8)} lead="KES KE-5 TAHUN INI" total="LEBIH RM100 JUTA" totalK={prog(T, L8 + 9.8, L8 + 10.2)} />
      <Chip left={CAVEAT.left} top={CAVEAT.top} w={CAVEAT.w} k={caveat.k} mono="SETAKAT INI, TIADA KENYATAAN RASMI YANG KAITKAN KES KLIA DENGAN MEGASPEED" />
      {/* C11: the question over the racks */}
      {ROW_Z.map((z, i) => (
        <Ask key={z} at={pt([RACK_X[5] + 0.9, 2.3, z])} k={prog(T, L11 + ROW_STEPS[i], L11 + ROW_STEPS[i] + 0.4, ARRIVE)} />
      ))}
      <Chip left={SEMAK.left} top={SEMAK.top} w={SEMAK.w} k={semak.k} small="MITI DAN KASTAM SEDANG SEMAK" />
      <IllustrationTag k={1} />
    </div>
  );
};
