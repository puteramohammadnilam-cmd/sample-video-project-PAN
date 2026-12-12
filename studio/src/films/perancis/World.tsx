import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {CapsuleGeometry, CylinderGeometry, Fog, PlaneGeometry, QuadraticBezierCurve3, SphereGeometry, Vector3} from 'three';
import {BRAND, C, W, H} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {Ink, InkLines} from '../inkline/Ink';
import {CITY_SCALE, CityData, InkCity} from '../inkline/InkCity';
import {ARMS_CROSSED, Figure, Pawn, SIT, SIT_DROP, STAND, mixPose, walk} from '../inkline/Figure';
import {Barrier, Chair} from '../inkline/kit/Props';
import {Car} from '../inkline/kit/Vehicles';
import {box, cyl, merge} from '../inkline/kit/geo';
import {Stamp} from '../radar/fxBold';
import REP_JSON from '../../../public/inkline/city/perancis/republique.json';

// 3D ink sets for FOKUS Perancis (19 Okt 2026): F08 fuel pump, F09 school blockade and a full classroom, F12 a teacher
// moved from one classroom to another, F13 to F15 Place de la République from the OSM extract (ODbL), F16 a shopfront
// row. One canvas; each line gets one shot that only pushes slowly. Sets other than the square are ILUSTRASI.
// Amber marks each line's subject only (the price, the moved teacher, the jaket kuning stream, the broken windows).

export const INK_IDS = ['F08', 'F09', 'F12', 'F13', 'F14', 'F15', 'F16'] as const;

const AMBER = BRAND.accent;
const GREY = C.mid;
const K = CITY_SCALE; // metres -> scene units in the Paris set
const RAW = REP_JSON as unknown as CityData;
// The extract's hero (Caserne Vérines) would draw amber, and the metro lines run underground: neither is the story here.
const REP: CityData = {...RAW, b: RAW.b.map((r) => (r[2] === 'h' ? [r[0], r[1], 'm', ...r.slice(3)] : r)), rail: []};

const SET = {paris: [0, 0, 0], pump: [3000, 0, 0], school: [3500, 0, 0], rooms: [4000, 0, 0], shops: [4500, 0, 0]} as const;
const at = (o: readonly number[], p: number[]): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const city = (p: number[]): V3 => [p[0] * K, p[1] * K, p[2] * K]; // Paris metres -> scene
const range = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const segsOf = (pts: V3[]) => new Float32Array(pts.slice(0, -1).flatMap((p, i) => [...p, ...pts[i + 1]]));
/** Rectangle outline in the XY plane at depth z. */
const rectSegs = (x0: number, y0: number, x1: number, y1: number, z: number) => segsOf([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]]);
const rnd = (n: number) => {
  const s = Math.sin(n * 91.345) * 47453.5453;
  return s - Math.floor(s);
};

const Ground: React.FC<{size?: number; tone?: number}> = ({size = 400, tone = 0.22}) => {
  const g = useMemo(() => new PlaneGeometry(size, size).rotateX(-Math.PI / 2).translate(0, -0.02, 0), [size]);
  return <Ink geo={g} edges={false} tone={tone} />;
};

// ---------- F08: fuel pump under a small canopy (metres; pump faces +z, island along x) ----------
const PumpSet: React.FC = () => {
  const g = useMemo(() => {
    const hose = new QuadraticBezierCurve3(new Vector3(0.47, 1.85, 0.02), new Vector3(1.05, 0.25, 0.14), new Vector3(0.6, 1.08, 0.08)).getPoints(28).map((v) => [v.x, v.y, v.z] as V3);
    return {
      apron: box(22, 0.08, 16, -0.08, 0, -1),
      island: box(5.2, 0.18, 1.4),
      plinth: box(1.1, 0.12, 0.7, 0.18),
      body: box(0.9, 1.75, 0.55, 0.3),
      head: box(1.04, 0.34, 0.66, 2.05),
      display: box(0.64, 0.44, 0.04, 1.42, 0, 0.29),
      rows: merge([0, 1, 2].map((i) => box(0.5, 0.05, 0.05, 1.5 + i * 0.12, 0, 0.3))),
      keypad: box(0.3, 0.22, 0.04, 1.0, 0, 0.29),
      holster: box(0.14, 0.36, 0.22, 0.92, 0.52, 0.06),
      nozzle: merge([box(0.07, 0.2, 0.07, 1.06, 0.6, 0.08), box(0.06, 0.06, 0.28, 1.22, 0.6, 0.2)]),
      hose: segsOf(hose),
      posts: merge([-2.3, 2.3].map((x) => cyl(0.16, 4.6, 0.18, x, 0, 16))),
      roof: box(10, 0.6, 8, 4.78, 0, -1.2),
      fascia: box(10.1, 0.1, 8.1, 5.0, 0, -1.2),
      bays: new Float32Array([-5, 0.01, 1.1, 5, 0.01, 1.1, -5, 0.01, -3.6, 5, 0.01, -3.6]),
    };
  }, []);
  return (
    <group position={SET.pump as unknown as V3}>
      <Ground />
      <Ink geo={g.apron} tone={0.3} width={1.2} opacity={0.5} />
      <InkLines segs={g.bays} width={1.4} opacity={0.4} dash={0.5} />
      <Ink geo={g.island} tone={0.45} width={1.6} />
      <Ink geo={g.plinth} tone={0.4} width={1.4} />
      <Ink geo={g.body} tone={0.6} outline={2.5} width={1.8} />
      <Ink geo={g.head} tone={0.75} outline={2.5} width={1.8} />
      <Ink geo={g.display} tone={0.05} outline={2} width={1.6} />
      <Ink geo={g.rows} tone={0} width={1.4} opacity={0.8} />
      <Ink geo={g.keypad} tone={0.2} width={1.2} />
      <Ink geo={g.holster} tone={0.35} width={1.4} />
      <Ink geo={g.nozzle} tone={0.5} outline={1.5} width={1.4} />
      <InkLines segs={g.hose} width={3.5} />
      <Ink geo={g.posts} edges={false} tone={0.45} outline={2} />
      <Ink geo={g.roof} tone={0.5} outline={2.5} width={1.6} />
      <Ink geo={g.fascia} tone={0.8} width={1.2} />
      <group position={[0.4, 0, -2.25]}>
        <Car />
      </group>
    </group>
  );
};

// ---------- F09: school gate blocked with wheelie bins, and a full classroom ----------
const useBin = () =>
  useMemo(() => {
    const wheel = new CylinderGeometry(0.1, 0.1, 0.06, 14).rotateZ(Math.PI / 2);
    return merge([box(0.58, 0.95, 0.72), box(0.64, 0.06, 0.8, 0.95, 0, -0.02), box(0.5, 0.04, 0.05, 0.9, 0, -0.42), wheel.clone().translate(-0.27, 0.1, -0.32), wheel.clone().translate(0.27, 0.1, -0.32)]);
  }, []);
const BINS: {p: V3; yaw: number}[] = [
  ...[-1.6, -0.8, 0, 0.8, 1.6].map((x, i) => ({p: [x, 0, 0.5] as V3, yaw: (rnd(i) - 0.5) * 0.3})),
  ...[-1.2, 0, 1.2].map((x, i) => ({p: [x, 1.01, 0.5] as V3, yaw: (rnd(i + 9) - 0.5) * 0.4})),
];
const PUPILS_OUT: {p: V3; yaw: number; crossed: boolean}[] = [
  {p: [-3.4, 0, 1.6], yaw: 0.3, crossed: true},
  {p: [-2.5, 0, 2.6], yaw: 0.1, crossed: false},
  {p: [-1.0, 0, 2.2], yaw: -0.1, crossed: true},
  {p: [0.6, 0, 2.7], yaw: 0.15, crossed: false},
  {p: [2.0, 0, 2.1], yaw: -0.2, crossed: true},
  {p: [3.3, 0, 1.7], yaw: -0.35, crossed: false},
];

const SchoolBlock: React.FC = () => {
  const g = useMemo(() => {
    const floor = 3.6;
    const xs = range(12, (i) => -18.15 + i * 3.3);
    const wins = range(4, (f) => xs.filter((x) => f > 0 || Math.abs(x) > 3).map((x) => box(1.6, 1.8, 0.12, f * floor + 1.0, x, -7.95))).flat();
    const bars = (x0: number, x1: number, step: number) => range(Math.round((x1 - x0) / step) + 1, (i) => box(0.04, 1.6, 0.04, 0.5, x0 + i * step, 0));
    return {
      block: box(40, 4 * floor, 12, 0, 0, -14),
      bands: merge(range(3, (i) => box(40.3, 0.22, 12.3, (i + 1) * floor - 0.11, 0, -14))),
      parapet: box(40.4, 0.7, 12.4, 4 * floor, 0, -14),
      wins: merge(wins),
      door: box(3.2, 3.0, 0.14, 0, 0, -7.95),
      porch: box(5, 0.25, 2.2, 3.3, 0, -7),
      court: box(40, 0.05, 8, 0, 0, -4),
      walls: merge([box(13.5, 0.5, 0.3, 0, -9.25, 0), box(13.5, 0.5, 0.3, 0, 9.25, 0)]),
      rails: merge([-1, 1].flatMap((s) => [box(13.5, 0.06, 0.06, 2.05, 9.25 * s, 0), box(13.5, 0.06, 0.06, 1.2, 9.25 * s, 0)])),
      bars: merge([...bars(-16, -2.6, 0.45), ...bars(2.6, 16, 0.45)]),
      pillars: merge([box(0.5, 2.6, 0.5, 0, -2.25, 0), box(0.5, 2.6, 0.5, 0, 2.25, 0)]),
      gate: merge([box(4, 0.08, 0.08, 1.95), box(4, 0.08, 0.08, 0.12), box(4, 0.06, 0.06, 1.0), ...range(16, (i) => box(0.04, 1.9, 0.04, 0.12, -1.875 + i * 0.25, 0))]),
    };
  }, []);
  return (
    <>
      <Ink geo={g.court} tone={0.3} edges={false} />
      <Ink geo={g.block} tone={0.45} outline={2.5} width={1.6} />
      <Ink geo={g.bands} tone={0.3} width={1} opacity={0.6} />
      <Ink geo={g.parapet} tone={0.5} width={1.4} />
      <Ink geo={g.wins} tone={0.1} width={1.2} opacity={0.8} />
      <Ink geo={g.door} tone={0.05} width={1.6} />
      <Ink geo={g.porch} tone={0.6} width={1.4} />
      <Ink geo={g.walls} tone={0.45} width={1.4} />
      <Ink geo={g.rails} tone={0.3} width={1.2} />
      <Ink geo={g.bars} tone={0.3} width={1} opacity={0.75} />
      <Ink geo={g.pillars} tone={0.55} outline={2} width={1.4} />
      <Ink geo={g.gate} tone={0.4} width={1.4} />
    </>
  );
};

/** A double desk with two seated pupils facing -z (the board). */
const DeskPair: React.FC<{pos: V3; pawn?: boolean}> = ({pos, pawn}) => {
  const g = useMemo(() => ({top: box(1.2, 0.04, 0.5, 0.71), sides: merge([box(0.04, 0.71, 0.46, 0, -0.56), box(0.04, 0.71, 0.46, 0, 0.56)])}), []);
  return (
    <group position={pos} rotation={[0, Math.PI, 0]}>
      <Ink geo={g.top} tone={0.6} width={1.2} pos={[0, 0, 0.55]} />
      <Ink geo={g.sides} tone={0.3} width={1} pos={[0, 0, 0.55]} />
      {[-0.3, 0.3].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Chair />
          {pawn ? <Pawn pos={[0, 0.45, 0.05]} /> : <Figure pose={SIT} pos={[0, -SIT_DROP, 0]} />}
        </group>
      ))}
    </group>
  );
};

/** Cutaway classroom: floor, back wall with a board, one side wall; open to the front and left. Desks centred on x. */
const Classroom: React.FC<{w: number; d: number; desks: V3[]; crack?: boolean; leftWall?: boolean; pawnsFrom?: number}> = ({w, d, desks, crack, leftWall, pawnsFrom = 99}) => {
  const g = useMemo(
    () => ({
      floor: box(w + 0.4, 0.2, d, -0.2),
      back: box(w + 0.4, 3.2, 0.2, 0, 0, -d / 2 - 0.1),
      right: box(0.2, 3.2, d, 0, w / 2 + 0.1, 0),
      left: box(0.2, 3.2, d, 0, -w / 2 - 0.1, 0),
      board: box(3, 1.2, 0.06, 1.0, 0, -d / 2 + 0.03),
      crack: segsOf([[1.9, 3.2, -d / 2 + 0.01], [2.1, 2.7, -d / 2 + 0.01], [1.85, 2.35, -d / 2 + 0.01], [2.15, 1.85, -d / 2 + 0.01], [2.0, 1.4, -d / 2 + 0.01]]),
    }),
    [w, d],
  );
  return (
    <>
      <Ink geo={g.floor} tone={0.35} outline={2} width={1.4} />
      <Ink geo={g.back} tone={0.5} outline={2} width={1.6} />
      <Ink geo={g.right} tone={0.45} outline={2} width={1.6} />
      {leftWall ? <Ink geo={g.left} tone={0.45} outline={2} width={1.6} /> : null}
      <Ink geo={g.board} tone={0.03} outline={2} width={1.4} />
      {crack ? <InkLines segs={g.crack} color={C.bg} width={3} /> : null}
      {desks.map((p, i) => (
        <DeskPair key={i} pos={p} pawn={i >= pawnsFrom} />
      ))}
    </>
  );
};
// 30 pupils: five rows of three double desks.
const DESKS_30: V3[] = range(15, (i) => [-2.4 + (i % 3) * 2.4, 0, -1.7 + Math.floor(i / 3) * 1.25]);

const SchoolSet: React.FC = () => {
  const bin = useBin();
  return (
    <group position={SET.school as unknown as V3}>
      <Ground />
      <SchoolBlock />
      {BINS.map((b, i) => (
        <Ink key={i} geo={bin} pos={b.p} rot={[0, b.yaw, 0]} tone={0.5} outline={2} width={1.2} />
      ))}
      {PUPILS_OUT.map((f, i) => (
        <Figure key={i} pose={f.crossed ? ARMS_CROSSED : STAND} pos={f.p} yaw={f.yaw} />
      ))}
      <group position={[10.5, 0, 6.4]}>
        <Classroom w={8} d={8.4} desks={DESKS_30} crack />
        <Figure pose={STAND} pos={[-2.6, 0, -3.2]} yaw={0.25} />
      </group>
    </group>
  );
};

// ---------- F12: two classrooms sharing a wall; the teacher walks from the right room to the left ----------
const ROOM = {w: 6.5, d: 6.2, door: [-2.75, -1.25] as [number, number], walkZ: -2.0, x0: 2.5, x1: -2.9, t0: 0.8, t1: 4.0};
const DESKS_10: V3[] = [...[-2, 0, 2].map((x) => [x, 0, -0.4] as V3), ...[-1, 1].map((x) => [x, 0, 1.1] as V3)];
const teacherAt = (t: number) => {
  const k = prog(t, ROOM.t0, ROOM.t1, CAMERA);
  const x = ROOM.x0 + (ROOM.x1 - ROOM.x0) * k;
  const dist = Math.abs(x - ROOM.x0);
  const moving = Math.min(prog(t, ROOM.t0, ROOM.t0 + 0.3), 1 - prog(t, ROOM.t1 - 0.3, ROOM.t1));
  const yaw = -Math.PI / 2 * Math.min(prog(t, ROOM.t0 - 0.1, ROOM.t0 + 0.25), 1 - prog(t, ROOM.t1, ROOM.t1 + 0.4));
  return {x, yaw, pose: mixPose(STAND, walk(dist / 0.94 / 1.7), moving)};
};
const RoomsSet: React.FC<{t: number}> = ({t}) => {
  const g = useMemo(() => {
    const {w, d, door} = ROOM;
    return {
      wallA: box(0.2, 3.2, door[0] + d / 2, 0, 0, (-d / 2 + door[0]) / 2),
      wallB: box(0.2, 3.2, d / 2 - door[1], 0, 0, (door[1] + d / 2) / 2),
      lintel: box(0.2, 1.0, door[1] - door[0], 2.2, 0, (door[0] + door[1]) / 2),
      sill: box(0.2, 0.02, door[1] - door[0], 0, 0, (door[0] + door[1]) / 2),
      w,
    };
  }, []);
  const tc = teacherAt(t);
  const half = ROOM.w / 2 + 0.1;
  return (
    <group position={SET.rooms as unknown as V3}>
      <Ground />
      <group position={[-half, 0, 0]}>
        <Classroom w={ROOM.w} d={ROOM.d} desks={DESKS_10} leftWall />
      </group>
      <group position={[half, 0, 0]}>
        <Classroom w={ROOM.w} d={ROOM.d} desks={DESKS_10} />
      </group>
      <Ink geo={g.wallA} tone={0.45} outline={2} width={1.6} />
      <Ink geo={g.wallB} tone={0.45} outline={2} width={1.6} />
      <Ink geo={g.lintel} tone={0.45} outline={2} width={1.6} />
      <Figure pose={tc.pose} pos={[tc.x, 0, ROOM.walkZ]} yaw={tc.yaw} color={AMBER} />
    </group>
  );
};

// ---------- F13 to F15: Place de la République (OSM, metres from the square's centre; x east, z south) ----------
type Stream = {path: [number, number][]; color: string; rows: number};
// out on the boulevard -> boulevard mouth -> a stop inside the square (paths checked clear of footprints at +-6 m)
const STREAMS: Record<'martin' | 'magenta' | 'temple', Stream> = {
  martin: {path: [[-288, -84], [-207, -67], [-133, -50], [-119, -46], [-80, -28]], color: C.ink, rows: 12},
  magenta: {path: [[-157, -256], [-117, -189], [-103, -156], [-82, -121], [-72, -103], [-50, -70]], color: GREY, rows: 12},
  temple: {path: [[117, 276], [68, 156], [60, 135], [61, 111], [42, 75]], color: AMBER, rows: 12},
};
const PAWN_S = 10; // isotype pawns scaled up so a group reads from the air (about 8 m tall)
const ROW_GAP = 7;
const LANE = 5;
const SPEED = 4; // m/s, time-compressed and steady
const pathLen = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const pointAt = (p: [number, number][], s: number) => {
  let rest = Math.max(0, s);
  for (let i = 0; i < p.length - 1; i++) {
    const L = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]);
    if (rest <= L || i === p.length - 2) {
      const k = Math.min(1, rest / L);
      const dx = (p[i + 1][0] - p[i][0]) / L;
      const dz = (p[i + 1][1] - p[i][1]) / L;
      return {x: p[i][0] + dx * L * k, z: p[i][1] + dz * L * k, dx, dz};
    }
    rest -= L;
  }
  return {x: p[0][0], z: p[0][1], dx: 1, dz: 0};
};
/** Where pawn (row, lane) of a stream stands at t: rows walk at one steady speed; the front row reaches the stop at 6 s. */
const pawnAt = (s: Stream, row: number, lane: number, t: number) => {
  const L = pathLen(s.path);
  const front = L - SPEED * (6 - t);
  const q = pointAt(s.path, front - row * ROW_GAP - (lane > 0 ? ROW_GAP / 2 : 0));
  return [q.x - q.dz * lane * LANE, 0, q.z + q.dx * lane * LANE] as V3;
};
let marcherGeo: {body: CapsuleGeometry; head: SphereGeometry} | null = null;
const Marcher: React.FC<{color: string}> = ({color}) => {
  const g = (marcherGeo ??= {body: new CapsuleGeometry(0.15, 0.3, 4, 16).translate(0, 0.3, 0), head: new SphereGeometry(0.1, 16, 12).translate(0, 0.72, 0)});
  return (
    <>
      <Ink geo={g.body} color={color} edges={false} outline={2.5} tone={0.85} />
      <Ink geo={g.head} color={color} edges={false} outline={2.5} tone={0.85} />
    </>
  );
};
const Streams: React.FC<{t: number}> = ({t}) => (
  <group scale={K}>
    {Object.entries(STREAMS).flatMap(([key, s]) =>
      range(s.rows * 2, (i) => {
        const row = Math.floor(i / 2);
        const lane = i % 2 === 0 ? -0.5 : 0.5;
        return (
          <group key={`${key}${i}`} position={pawnAt(s, row, lane, t)} scale={PAWN_S}>
            <Marcher color={s.color} />
          </group>
        );
      }),
    )}
  </group>
);

// police line across Avenue de la République, 40 m out from the square (avenue about 30 m between facades)
const AVE = {p: [149.5, 72] as [number, number], d: [0.962, 0.275] as [number, number]};
const across = (s: number, back: number): V3 => [AVE.p[0] - AVE.d[1] * s + AVE.d[0] * back, 0, AVE.p[1] + AVE.d[0] * s + AVE.d[1] * back];
const POLICE_YAW = Math.atan2(-AVE.d[0], -AVE.d[1]); // facing the square
const NightLine: React.FC = () => {
  const lamp = useMemo(() => ({pole: cyl(0.08, 6, 0, 0, 0, 10), arm: box(1.2, 0.08, 0.08, 5.9, 0.5), head: box(0.5, 0.18, 0.3, 5.75, 1.0)}), []);
  return (
    <group scale={K}>
      {range(16, (i) => (
        <Figure key={i} pose={STAND} pos={across(-12 + i * 1.6, 0)} yaw={POLICE_YAW} color={GREY} />
      ))}
      {range(6, (i) => (
        <group key={i} position={across(-13.2 + i * 4.45, -4)} rotation={[0, POLICE_YAW, 0]}>
          <Barrier />
        </group>
      ))}
      {[-13.5, 13.5].flatMap((s) => [3, 27, 51].map((b) => (
        <group key={`${s}${b}`} position={across(s, b)} rotation={[0, s > 0 ? POLICE_YAW + Math.PI : POLICE_YAW, 0]}>
          <Ink geo={lamp.pole} edges={false} tone={0.3} outline={1.5} />
          <Ink geo={lamp.arm} tone={0.3} width={1.2} />
          <Ink geo={lamp.head} tone={1} outline={2} width={1.2} />
        </group>
      )))}
    </group>
  );
};

// ---------- F16: Paris shopfront row, shutters down, two shop windows broken (metres; front faces +z at z 0) ----------
const BAY = 5;
const BROKEN = [1, 4];
const ShopsSet: React.FC = () => {
  const g = useMemo(() => {
    const xs = range(6, (i) => -12.5 + i * BAY);
    const floors = [4.5, 7.7, 10.9, 14.1, 17.3];
    const shutters = xs.map((x) => [x - 0.7, 0.05, x + 1.6, 3.4] as const);
    const windows = xs.map((x) => [x - 2.0, 0.5, x - 0.9, 3.2] as const);
    const slats: number[] = [];
    shutters.forEach(([x0, y0, x1, y1]) => range(Math.floor((y1 - y0) / 0.17), (i) => slats.push(x0, y0 + 0.17 * (i + 1), 0.09, x1, y0 + 0.17 * (i + 1), 0.09)));
    return {
      mass: box(30, 20.5, 12, 0, 0, -6),
      mansard: merge([box(30, 0.4, 12.4, 20.5, 0, -6), box(29, 3.2, 10.5, 20.9, 0, -6.4)]),
      dormers: merge(xs.flatMap((x) => [box(1.3, 1.5, 0.8, 21.4, x - 1.2, -0.95), box(1.3, 1.5, 0.8, 21.4, x + 1.2, -0.95)])),
      cornice: box(30.4, 0.35, 0.5, 4.3, 0, 0.1),
      fascia: box(30, 0.7, 0.12, 3.55, 0, 0.06),
      piers: merge(range(7, (i) => box(0.45, 4.5, 0.3, 0, -15 + i * BAY + (i === 0 ? 0.22 : i === 6 ? -0.22 : 0), 0.05))),
      wins: merge(floors.flatMap((y) => xs.flatMap((x) => [box(1.2, 2.2, 0.1, y + 0.45, x - 1.2, 0.02), box(1.2, 2.2, 0.1, y + 0.45, x + 1.2, 0.02)]))),
      balconies: merge([7.7, 17.3].flatMap((y) => [box(30, 0.18, 0.9, y, 0, 0.45), box(30, 0.06, 0.06, y + 1.0, 0, 0.88)])),
      balBars: merge([7.7, 17.3].flatMap((y) => range(60, (i) => box(0.035, 1.0, 0.035, y + 0.18, -14.75 + i * 0.5, 0.88)))),
      shutterBoxes: merge(shutters.map(([x0, y0, x1, y1]) => box(x1 - x0, y1 - y0, 0.06, y0, (x0 + x1) / 2, 0.05))),
      slats: new Float32Array(slats),
      intact: merge(windows.filter((_, i) => !BROKEN.includes(i)).map(([x0, y0, x1, y1]) => box(x1 - x0, y1 - y0, 0.06, y0, (x0 + x1) / 2, 0.04))),
      broken: new Float32Array(windows.filter((_, i) => BROKEN.includes(i)).flatMap(([x0, y0, x1, y1]) => Array.from(rectSegs(x0, y0, x1, y1, 0.1)))),
      pavement: box(40, 0.15, 5, 0, 0, 2.5),
      kerb: new Float32Array([-20, 0.16, 5, 20, 0.16, 5]),
      windows,
    };
  }, []);
  return (
    <group position={SET.shops as unknown as V3}>
      <Ground />
      <Ink geo={g.pavement} tone={0.3} width={1.2} opacity={0.6} />
      <InkLines segs={g.kerb} width={2} opacity={0.6} />
      <Ink geo={g.mass} tone={0.45} outline={2.5} width={1.4} />
      <Ink geo={g.mansard} tone={0.6} width={1.4} />
      <Ink geo={g.dormers} tone={0.5} width={1.2} />
      <Ink geo={g.cornice} tone={0.6} width={1.4} />
      <Ink geo={g.fascia} tone={0.3} width={1.2} />
      <Ink geo={g.piers} tone={0.5} width={1.4} />
      <Ink geo={g.wins} tone={0.12} width={1.2} opacity={0.8} />
      <Ink geo={g.balconies} tone={0.4} width={1.4} />
      <Ink geo={g.balBars} tone={0.3} width={1} opacity={0.6} />
      <Ink geo={g.shutterBoxes} tone={0.7} width={1.6} />
      <InkLines segs={g.slats} width={1.2} opacity={0.75} />
      <Ink geo={g.intact} tone={0.08} width={1.6} />
      <InkLines segs={g.broken} color={AMBER} width={3} dash={0.18} />
    </group>
  );
};

// ---------- shots (scene units; the Paris set is metres x 0.1) ----------
type Shot = {pose: (t: number) => CamPose; fogNear?: number; fogFar?: number};
const push = (a: CamPose, b: CamPose, dur = 6) => (t: number): CamPose => {
  const k = prog(t, 0, dur, CAMERA);
  const m = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k];
  return {pos: m(a.pos, b.pos), target: m(a.target, b.target), fov: a.fov + (b.fov - a.fov) * k};
};
/** A slow push of `amount` (fraction of the distance) toward a fixed target. */
const pushIn = (pos: V3, target: V3, fov: number, amount = 0.06): Shot['pose'] => push({pos, target, fov}, {pos: [pos[0] + (target[0] - pos[0]) * amount, pos[1] + (target[1] - pos[1]) * amount, pos[2] + (target[2] - pos[2]) * amount], target, fov});
const SHOTS: Record<string, Shot> = {
  F08: {pose: pushIn(at(SET.pump, [12.1, 3.6, 19.3]), at(SET.pump, [-1.1, 1.25, -0.6]), 34)},
  F09: {pose: pushIn(at(SET.school, [5.25, 50.5, 73.4]), at(SET.school, [5.25, 1.2, 3]), 30)},
  F12: {pose: pushIn(at(SET.rooms, [0, 32.3, 37.2]), at(SET.rooms, [0, 0.8, -0.3]), 34, 0.04)},
  F13: {pose: pushIn(city([606, 805, 529]), city([0, 0, 10]), 30, 0.08)},
  F14: {pose: pushIn(city([-338, 1072, 856]), city([-30, 0, 10]), 30, 0.05)},
  F15: {pose: pushIn(city([across(30, -110)[0], 20, across(30, -110)[2]]), city(across(-20, 60)), 30, 0.06), fogNear: 0.8, fogFar: 2.6},
  F16: {pose: pushIn(at(SET.shops, [-50, 3, 60]), at(SET.shops, [0, 6, 0]), 36, 0.07)},
};

const FOG = new Fog(C.bg, 10, 100);
const SoftFog: React.FC<{pose: CamPose; near?: number; far?: number}> = ({pose, near = 1.4, far = 3.6}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * near;
  FOG.far = d * far;
  scene.fog = FOG;
  return null;
};

const Scene: React.FC<{id: string; t: number; pose: CamPose; shot: Shot}> = ({id, t, pose, shot}) => {
  const paris = id === 'F13' || id === 'F14' || id === 'F15';
  return (
    <>
      <Rig pose={pose} />
      <SoftFog pose={pose} near={shot.fogNear} far={shot.fogFar} />
      {id === 'F08' ? <PumpSet /> : null}
      {id === 'F09' ? <SchoolSet /> : null}
      {id === 'F12' ? <RoomsSet t={t} /> : null}
      {paris ? (
        <group position={SET.paris as unknown as V3}>
          <InkCity data={REP} reveal={id === 'F15' ? 0.7 : 1} />
          {id === 'F14' ? <Streams t={t} /> : null}
          {id === 'F15' ? <NightLine /> : null}
        </group>
      ) : null}
      {id === 'F16' ? <ShopsSet /> : null}
    </>
  );
};

// ---------- 2D labels ----------
type Pt = {x: number; y: number};
const HALO = '0 0 4px #050505, 0 0 10px #050505, 0 0 18px #050505';
const clampX = (x: number, half: number) => Math.max(72 + half, Math.min(920 - half, x));
/** Specimen tag: mono kicker, sans value, small note, and a leader line down to the point. */
const Tag: React.FC<{p: Pt; k: number; kicker?: string; value?: string; note?: string; color?: string; up?: number; w?: number; dx?: number}> = ({p, k, kicker, value, note, color = C.ink, up = 60, w = 460, dx = 0}) => {
  if (k <= 0) return null;
  const cx = clampX(p.x + dx, w / 2);
  const h = (kicker ? 30 * kicker.split('\n').length : 0) + (value ? 44 : 0) + (note ? 30 : 0);
  // negative up: the text hangs below the point
  const top = up >= 0 ? p.y - up - h - 8 : p.y - up + 8;
  return (
    <>
      <div style={{position: 'absolute', left: cx - w / 2, top, width: w, opacity: k, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', textShadow: HALO}}>
        {kicker ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 23, letterSpacing: 2, color, lineHeight: '30px', whiteSpace: 'pre-line'}}>{kicker}</div> : null}
        {value ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color, lineHeight: '44px', whiteSpace: 'nowrap'}}>{value}</div> : null}
        {note ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid, lineHeight: '30px'}}>{note}</div> : null}
      </div>
      <div style={{position: 'absolute', left: p.x - 1, top: up >= 0 ? p.y - up * k : p.y, width: 2, height: Math.abs(up) * k, background: color, opacity: k}} />
    </>
  );
};
/** Small fixed credits at the bottom-left of the 3D band. */
const Credits: React.FC<{osm?: boolean; k: number; y?: number}> = ({osm, k, y = 1262}) => (
  <div style={{position: 'absolute', left: 60, top: y - (osm ? 30 : 0) - 4, padding: '4px 12px', background: 'rgba(5,5,5,0.72)', boxShadow: '0 0 16px 8px rgba(5,5,5,0.72)', opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid, lineHeight: '30px', textShadow: HALO}}>
    <div>ILUSTRASI 3D</div>
    {osm ? <div>© OPENSTREETMAP CONTRIBUTORS (ODBL)</div> : null}
  </div>
);

const PriceTag: React.FC<{t: number; disp: Pt}> = ({t, disp}) => {
  const k = prog(t, 0.4, 0.85, ARRIVE);
  if (k <= 0) return null;
  const x0 = 72;
  const y0 = 700;
  const lineEnd = 470;
  return (
    <>
      <div style={{position: 'absolute', left: x0 - 12, top: y0 - 8, padding: '8px 12px', background: 'rgba(5,5,5,0.78)', boxShadow: '0 0 18px 10px rgba(5,5,5,0.78)', opacity: k, textShadow: HALO}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 23, letterSpacing: 2, color: C.ink, lineHeight: '30px'}}>DIESEL, PURATA PERANCIS</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 6}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: AMBER, lineHeight: '100px'}}>€2.41</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: AMBER}}>SELITER</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid, lineHeight: '30px', marginTop: 6}}>AFP, 20 SEP 2026</div>
      </div>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: k}}>
        <polyline points={`${x0},${y0 + 182} ${lineEnd},${y0 + 182} ${disp.x},${disp.y}`} fill="none" stroke={C.ink} strokeWidth={2} />
        <circle cx={disp.x} cy={disp.y} r={5} fill={C.ink} />
      </svg>
      <Stamp text="REKOD" k={prog(t, 1.3, 1.7, STAMP)} size={40} style={{left: 660, top: y0 + 52}} />
    </>
  );
};

const Labels: React.FC<{id: string; t: number; P: (p: V3) => Pt}> = ({id, t, P}) => {
  const k = (a: number) => prog(t, a, a + 0.45, ARRIVE);
  switch (id) {
    case 'F08':
      return (
        <>
          <PriceTag t={t} disp={P(at(SET.pump, [-0.3, 1.64, 0.31]))} />
          <Credits k={k(0.2)} />
        </>
      );
    case 'F09': {
      const s = (p: number[]) => P(at(SET.school, p));
      return (
        <>
          <Tag p={s([0, 2.2, 0.5])} k={k(0.5)} kicker={'PAGAR DISEKAT\nDENGAN TONG SAMPAH'} up={70} w={380} />
          <Tag p={s([10.5, 3.3, 2.2])} k={k(1.4)} kicker="PURATA" value="30 MURID SEKELAS" note="SEKOLAH MENENGAH ATAS, 2025" up={40} w={440} />
          <Credits k={k(0.2)} />
        </>
      );
    }
    case 'F12': {
      const r = (p: number[]) => P(at(SET.rooms, p));
      const half = ROOM.w / 2 + 0.1;
      return (
        <>
          <Tag p={r([-half, 3.3, -ROOM.d / 2])} k={prog(t, ROOM.t1, ROOM.t1 + 0.45, ARRIVE)} value="ADA GURU" color={AMBER} up={36} w={300} />
          <Tag p={r([half, 3.3, -ROOM.d / 2])} k={prog(t, 2.7, 3.15, ARRIVE)} value="KINI TIADA GURU" up={36} w={340} />
          <Credits k={k(0.2)} />
        </>
      );
    }
    case 'F13':
      return (
        <>
          <Tag p={P(city([0, 0, 0]))} k={k(0.6)} value="PLACE DE LA RÉPUBLIQUE, PARIS" up={150} w={600} />
          <Credits osm k={k(0.2)} />
        </>
      );
    case 'F14': {
      const head = (s: Stream, row: number) => {
        const p = pawnAt(s, row, 0, t);
        return P(city([p[0], PAWN_S * 0.85, p[2]]));
      };
      return (
        <>
          <Tag p={head(STREAMS.magenta, 1)} k={k(0.5)} value="KESATUAN SEKERJA" color={C.ink} up={85} w={360} dx={120} />
          <Tag p={head(STREAMS.martin, 3)} k={k(0.9)} value="PELAJAR" up={50} w={220} dx={-60} />
          <Tag p={head(STREAMS.temple, 3)} k={k(1.3)} value="JAKET KUNING" color={AMBER} up={50} w={300} />
          <Credits osm k={k(0.2)} />
        </>
      );
    }
    case 'F15':
      return (
        <>
          <Tag p={P(city([across(6, 0)[0], 2.2, across(6, 0)[2]]))} k={k(0.8)} kicker="POLIS DAN GENDARME" up={60} w={340} />
          <Credits osm k={k(0.2)} y={1330} />
        </>
      );
    case 'F16':
      return (
        <>
          <Tag p={P(at(SET.shops, [-12.5 + BROKEN[0] * BAY - 1.45, 0.5, 0.1]))} k={k(0.6)} value="1,500 KEDAI ROSAK" note="MENURUT PERSEKUTUAN PERUNCIT FCD" color={AMBER} up={-90} w={520} />
          <Credits k={k(0.2)} y={1420} />
        </>
      );
    default:
      return null;
  }
};

/** Full-frame 3D backdrop for the ink lines of FOKUS Perancis; null for any other line. */
export const InkWorld: React.FC<{id: string; t: number}> = ({id, t}) => {
  const shot = SHOTS[id];
  if (!shot) return null;
  const pose = shot.pose(t);
  const P = projector(pose, W, H, 0);
  return (
    <>
      <ThreeCanvas width={W} height={H} dpr={2} camera={{near: 0.2, far: 5000}} style={{position: 'absolute', left: 0, top: 0}}>
        <Scene id={id} t={t} pose={pose} shot={shot} />
      </ThreeCanvas>
      {/* night: darker everywhere except the lamp-lit police line */}
      {id === 'F15' ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 600px 360px at 640px 1170px, rgba(5,5,5,0) 0%, rgba(5,5,5,0.2) 55%, rgba(5,5,5,0.45) 100%)'}} /> : null}
      {/* keep the script text area readable */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.85) 30%, rgba(5,5,5,0) 42%, rgba(5,5,5,0) 78%, rgba(5,5,5,0.9) 92%)'}} />
      <Labels id={id} t={t} P={P} />
    </>
  );
};
