import React, {useContext, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BufferAttribute, BufferGeometry} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {PathMode, smoothPose} from '../../../components/three/takeRules';
import {Shutter} from '../../../components/three/Shutter';
import {Smooth3D} from '../../../components/three/Smooth3D';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {Lorry} from '../../inkline/kit/Vehicles';
import {box, cyl, merge, plan} from '../../inkline/kit/geo';
import {AMBER} from '../ui';
import {FPS} from '../../../lib/theme';

// Ink-line 3D of the LPG decanting store in an oil palm estate at Sungai Pelek, Sepang (RADAR 27 Okt 2026).
// From Sinar Harian, whose reporter joined the raid: a store hidden in the estate, covered only by black netting, about
// 100 m from the main road, one way in; gas moved from subsidised 14 kg cylinders into 50 kg ones with connecting hoses
// and ice packs; 207 cylinders (14 and 50 kg) and a bonded lorry seized. The photos show blue zinc walls under the netting.
// ILUSTRASI: the 14/50 kg split of the 207 is not given, the palm layout and the track's line are drawn, not mapped.
// Nothing moves but the camera, the gas levels and the count, so there are no physics bodies (the lorry is parked).
// Metres, store centred on the origin, front +z, main road along x at z = 100. Facts: research/radar_lpg_sepang_facts.md.

export const CANVAS_TOP = 380;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 80%, transparent 97%)';

const ROAD_Z = 100;
/** The one way in, from the main road to the store front: about 100 m. */
export const TRACK: V3[] = [[34, 0, ROAD_Z - 4], [30, 0, 70], [18, 0, 40], [6, 0, 18], [2, 0, 5]];
const STORE = {w: 14, d: 9, wall: 1.8, roof: 3.0};
const NET = '#8A8880'; // black shade cloth, drawn dim so it reads as netting, not wire

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const distToTrack = (x: number, z: number) =>
  Math.min(
    ...TRACK.slice(1).map((b, i) => {
      const a = TRACK[i];
      const [dx, dz] = [b[0] - a[0], b[2] - a[2]];
      const u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz)));
      return Math.hypot(x - a[0] - u * dx, z - a[2] - u * dz);
    }),
  );
/** Track drawn from the road to fraction u of its length (for the 100 m measure). */
export const trackTo = (u: number, y = 0.15): Float32Array => {
  const L = TRACK.slice(1).map((b, i) => Math.hypot(b[0] - TRACK[i][0], b[2] - TRACK[i][2]));
  let left = Math.max(0, Math.min(1, u)) * L.reduce((s, l) => s + l, 0);
  const pts: V3[] = [[TRACK[0][0], y, TRACK[0][2]]];
  for (let i = 0; i < L.length && left > 0; i++) {
    const k = Math.min(1, left / L[i]);
    const [a, b] = [TRACK[i], TRACK[i + 1]];
    pts.push([a[0] + (b[0] - a[0]) * k, y, a[2] + (b[2] - a[2]) * k]);
    left -= L[i];
  }
  return pts.length > 1 ? seg(pts) : new Float32Array(6);
};

// ---------- the estate ----------
const PALMS: V3[] = (() => {
  const out: V3[] = [];
  for (let i = -11; i <= 11; i++) {
    for (let j = -6; j <= 9; j++) {
      const x = i * 9 + (j % 2 ? 4.5 : 0) + Math.sin(i * 12.9 + j * 7.3) * 0.8;
      const z = j * 9 + Math.cos(i * 4.1 + j * 9.7) * 0.8;
      const inClearing = Math.abs(x) < 13 && z > -10 && z < 17;
      if (!inClearing && distToTrack(x, z) > 5.5 && z < ROAD_Z - 9) out.push([x, 0, z]);
    }
  }
  return out;
})();

/** One drooping frond: a ribbon that rises from the crown, arches and hangs, widest in the middle (leaflets read as a blade). */
const frond = (L: number, lift: number, sag: number): BufferGeometry => {
  const N = 9;
  const pos: number[] = [];
  const at = (i: number) => {
    const u = i / N;
    const x = u * L;
    const y = lift * Math.sin(Math.PI * u * 0.8) - sag * u * u;
    const w = 0.08 + 0.42 * Math.sin(Math.PI * Math.min(1, u * 1.15));
    return {x, y, w};
  };
  for (let i = 0; i < N; i++) {
    const [a, b] = [at(i), at(i + 1)];
    pos.push(a.x, a.y, -a.w, b.x, b.y, -b.w, b.x, b.y, b.w, a.x, a.y, -a.w, b.x, b.y, b.w, a.x, a.y, a.w);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.computeVertexNormals();
  return g;
};

/** hero (stage 'tall' prototype, 30 Okt 2026): palms step back to a dim backdrop, the one way in and the store step forward. */
const Estate: React.FC<{hero?: boolean}> = ({hero}) => {
  const dim = hero ? 0.4 : 1;
  const g = useMemo(() => {
    const height = (n: number) => 4.6 + ((n * 37) % 10) / 8;
    const trunks = merge(PALMS.map(([x, , z], n) => cyl(0.42, height(n), 0, x, z, 8, 0.34)));
    const crowns = merge(PALMS.map(([x, , z], n) => cyl(0.55, 0.7, height(n) - 0.2, x, z, 8, 0.3)));
    const fronds = merge(
      PALMS.flatMap(([x, , z], n) =>
        Array.from({length: 9}, (_, i) => {
          const up = (i * 5 + n) % 3; // a few young fronds stand higher, older ones hang lower
          return frond(4.2 + up * 0.3, 1.4 - up * 0.35, 1.6 + up * 0.5)
            .rotateY((i / 9) * Math.PI * 2 + n * 0.7)
            .translate(x, height(n) + 0.35, z);
        }),
      ),
    );
    const road = new Float32Array([-160, 0, ROAD_Z - 4, 160, 0, ROAD_Z - 4, -160, 0, ROAD_Z + 4, 160, 0, ROAD_Z + 4]);
    const centre = seg([[-160, 0, ROAD_Z], [160, 0, ROAD_Z]]);
    return {trunks, crowns, fronds, road, centre, track: seg(TRACK)};
  }, []);
  return (
    <>
      <InkLines segs={g.road} width={2.2} opacity={0.8} />
      <InkLines segs={g.centre} width={1.4} opacity={0.5} dash={2.4} />
      <InkLines segs={g.track} width={hero ? 2.6 : 2} opacity={hero ? 0.85 : 0.55} />
      <Ink geo={g.trunks} edges={false} tone={0.25} outline={1} opacity={0.8 * dim} />
      <Ink geo={g.crowns} edges={false} tone={0.3} outline={1} opacity={0.8 * dim} />
      <Ink geo={g.fronds} tone={0.45} width={0.7} opacity={0.5 * dim} angle={70} />
    </>
  );
};

// ---------- the store: zinc walls, netting on posts ----------
const Store: React.FC<{hero?: boolean}> = ({hero}) => {
  const g = useMemo(() => {
    const {w, d, wall, roof} = STORE;
    const walls = merge([box(w, wall, 0.06, 0, 0, -d / 2), box(0.06, wall, d, 0, -w / 2, 0), box(0.06, wall, d, 0, w / 2, 0), box(2.4, wall, 0.06, 0, -w / 2 + 1.2, d / 2)]);
    // corrugation lines on the zinc (the photos show ribbed sheets)
    const ribs: number[] = [];
    for (let y = 0.2; y < wall; y += 0.22) {
      ribs.push(-w / 2, y, -d / 2 + 0.04, w / 2, y, -d / 2 + 0.04);
      ribs.push(-w / 2 - 0.04, y, -d / 2, -w / 2 - 0.04, y, d / 2, w / 2 + 0.04, y, -d / 2, w / 2 + 0.04, y, d / 2);
      ribs.push(-w / 2, y, d / 2 + 0.04, -w / 2 + 2.4, y, d / 2 + 0.04);
    }
    const posts = merge([-w / 2, 0, w / 2].flatMap((x) => [-d / 2, d / 2].map((z) => box(0.1, roof, 0.1, 0, x, z))));
    // black netting: a loose mesh over the top and down to the walls
    const net: number[] = [];
    for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.25) net.push(x, roof, -d / 2, x, roof + 0.1 * Math.sin(x), d / 2);
    for (let z = -d / 2; z <= d / 2 + 0.01; z += 0.25) net.push(-w / 2, roof, z, w / 2, roof, z);
    for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.25) net.push(x, wall, -d / 2, x, roof, -d / 2);
    for (let z = -d / 2; z <= d / 2 + 0.01; z += 0.25) net.push(-w / 2, wall, z, -w / 2, roof, z, w / 2, wall, z, w / 2, roof, z);
    const rim = seg([[-w / 2, roof, -d / 2], [w / 2, roof, -d / 2], [w / 2, roof, d / 2], [-w / 2, roof, d / 2], [-w / 2, roof, -d / 2]]);
    return {walls, ribs: new Float32Array(ribs), posts, net: new Float32Array(net), rim};
  }, []);
  return (
    <>
      <Ink geo={g.walls} tone={0.45} outline={hero ? 3.2 : 1.6} width={hero ? 1.8 : 1.2} />
      <InkLines segs={g.ribs} width={0.8} opacity={0.45} spacing={0.22} />
      <Ink geo={g.posts} tone={0.4} outline={hero ? 2 : 1.2} width={1} />
      <InkLines segs={g.net} width={1.1} opacity={hero ? 0.8 : 0.55} color={NET} spacing={0.25} />
      <InkLines segs={g.rim} width={hero ? 2.8 : 1.8} opacity={hero ? 1 : 0.8} color={hero ? undefined : NET} />
    </>
  );
};

// ---------- cylinders ----------
/** 14 kg household cylinder, about 0.31 m wide and 0.7 m tall with its collar. */
const small = (x: number, z: number) => merge([cyl(0.155, 0.52, 0.02, x, z, 24), cyl(0.155, 0.07, 0.54, x, z, 24, 0.09), cyl(0.1, 0.12, 0.6, x, z, 24)]);
/** 50 kg cylinder, about 0.38 m wide and 1.45 m tall. */
const big = (x: number, z: number) => merge([cyl(0.19, 1.22, 0.02, x, z, 24), cyl(0.19, 0.09, 1.24, x, z, 24, 0.1), cyl(0.12, 0.13, 1.32, x, z, 24)]);

type Cyl = {x: number; z: number; big: boolean};
/** The 207 seized, as a store-room grid: 153 small and 54 large is our layout, not the reported split. */
export const STOCK: Cyl[] = [
  ...Array.from({length: 153}, (_, i) => ({x: -6.2 + (i % 17) * 0.42, z: -3.8 + Math.floor(i / 17) * 0.42, big: false})),
  ...Array.from({length: 54}, (_, i) => ({x: 1.6 + (i % 9) * 0.5, z: -3.8 + Math.floor(i / 9) * 0.5, big: true})),
].sort((a, b) => a.x - b.x || a.z - b.z);
export const STOCK_N = STOCK.length; // 207

const Stock: React.FC<{lit: number}> = ({lit}) => {
  const n = Math.round(Math.max(0, Math.min(1, lit)) * STOCK_N);
  const all = useMemo(() => merge(STOCK.map((c) => (c.big ? big(c.x, c.z) : small(c.x, c.z)))), []);
  const litGeo = useMemo<BufferGeometry | null>(() => (n > 0 ? merge(STOCK.slice(0, n).map((c) => (c.big ? big(c.x, c.z) : small(c.x, c.z)))) : null), [n]);
  return (
    <>
      <Ink geo={all} tone={0.5} outline={1.1} width={0.8} angle={30} spacing={0.42} />
      {litGeo ? <Ink geo={litGeo} tone={0.9} outline={1.6} width={1} angle={30} color={AMBER} /> : null}
    </>
  );
};

// ---------- the decanting rig: four 14 kg cylinders hosed into one 50 kg, ice packs round its base ----------
export const RIG_BIG: V3 = [-0.9, 0, 2.5];
export const RIG_SMALL: V3[] = [0, 1, 2, 3].map((i) => [-3.5 + i * 0.55, 0, 3.2] as V3);
const hose = (a: V3, b: V3): number[] => {
  const pts: V3[] = Array.from({length: 13}, (_, i) => {
    const k = i / 12;
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * 0.5, a[2] + (b[2] - a[2]) * k];
  });
  return Array.from(seg(pts));
};
/** Gas still in each 14 kg cylinder and the share in the 50 kg one, for transfer progress k (0..1). 50 / 14 = 3.57. */
export const levels = (k: number) => ({big: k, small: RIG_SMALL.map((_, i) => 1 - Math.max(0, Math.min(1, k * 3.57 - i)))});

const Rig3D: React.FC<{k: number; flow: number}> = ({k, flow}) => {
  const g = useMemo(() => {
    const smalls = merge(RIG_SMALL.map(([x, , z]) => small(x, z)));
    const bigC = big(RIG_BIG[0], RIG_BIG[2]);
    const ice = merge([0, 1, 2, 3].map((i) => {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      return box(0.34, 0.24, 0.26, 0.02, RIG_BIG[0] + Math.cos(a) * 0.42, RIG_BIG[2] + Math.sin(a) * 0.42);
    }));
    const hoses = new Float32Array(RIG_SMALL.flatMap(([x, , z]) => hose([x, 0.74, z], [RIG_BIG[0], 1.46, RIG_BIG[2]])));
    return {smalls, bigC, ice, hoses};
  }, []);
  const lv = levels(k);
  return (
    <>
      <Ink geo={g.smalls} tone={0.5} outline={1.8} width={1.1} angle={30} />
      <Ink geo={g.bigC} tone={0.5} outline={2.2} width={1.2} angle={30} />
      <Ink geo={g.ice} tone={0.9} outline={2} width={1.2} />
      <InkLines segs={g.hoses} width={2.6} color={flow > 0 ? AMBER : '#D8D6CF'} opacity={0.6 + 0.4 * flow} />
      {/* gas level, painted as an amber band from the base up (amber = the subsidised gas) */}
      {lv.small.map((l, i) =>
        l > 0.01 ? <Ink key={i} geo={levelGeo(RIG_SMALL[i], 0.158, 0.5 * l)} edges={false} tone={0.9} outline={1.2} color={AMBER} /> : null,
      )}
      {lv.big > 0.01 ? <Ink geo={levelGeo(RIG_BIG, 0.193, 1.2 * lv.big)} edges={false} tone={0.9} outline={1.6} color={AMBER} /> : null}
    </>
  );
};
const levelCache = new Map<string, BufferGeometry>();
const levelGeo = ([x, , z]: V3, r: number, h: number) => {
  const key = `${x},${z},${r},${h.toFixed(3)}`;
  if (!levelCache.has(key)) levelCache.set(key, cyl(r, Math.max(0.005, h), 0.03, x, z, 24));
  return levelCache.get(key) as BufferGeometry;
};

// ---------- scene ----------
export const LORRY_AT: V3 = [6.2, 0, 12.4];
export type LpgState = {pose: CamPose; measure: number; k: number; flow: number; lit: number; lorry: number; hero?: boolean};

const Scene: React.FC<LpgState> = ({pose, measure, k, flow, lit, lorry, hero}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Estate hero={hero} />
    <Store hero={hero} />
    <Stock lit={lit} />
    <Rig3D k={k} flow={flow} />
    <group position={LORRY_AT} rotation={[0, Math.PI / 2, 0]}>
      <Lorry color={lorry > 0 ? AMBER : undefined} />
    </group>
    {measure > 0 ? <InkLines segs={trackTo(measure)} color={AMBER} width={5} fog={false} /> : null}
  </>
);

/** Canvas placement on the 1080x1920 frame; stage 'tall' passes a bigger box. */
export type LpgBox = {top: number; h: number};
const BOX: LpgBox = {top: CANVAS_TOP, h: CANVAS_H};

/** Smooth3D context (opt-in): `shutter` needs `poseAt`, the camera pose dt seconds from this frame (lpgPose(t + dt, keys, path)). */
export const LpgCanvas: React.FC<LpgState & {box?: LpgBox; poseAt?: (dt: number) => CamPose}> = ({box = BOX, poseAt, ...s}) => {
  const q = useContext(Smooth3D);
  return (
    <ThreeCanvas width={1080} height={box.h} dpr={2} camera={{near: 0.2, far: 800}} style={{position: 'absolute', left: 0, top: box.top, maskImage: FADE, WebkitMaskImage: FADE}}>
      <Smooth3D.Provider value={q}>
        <Scene {...s} />
        {q.shutter && poseAt ? <Shutter poseAt={poseAt} fps={FPS} samples={q.shutter} /> : null}
      </Smooth3D.Provider>
    </ThreeCanvas>
  );
};

export const lpgProj = (pose: CamPose, box: LpgBox = BOX) => projector(pose, 1080, box.h, box.top);

// ---------- one take: road and estate, into the store, the rig, then up over the stock ----------
export type Key = {t: number} & CamPose;
export const LPG_KEYS: Key[] = [
  {t: 3.6, pos: [-58, 70, 150], target: [10, 0, 48], fov: 44}, // road, track and the store in one frame
  {t: 8.6, pos: [-30, 32, 44], target: [1, 0, 6], fov: 44}, // closer over the netting
  {t: 11.0, pos: [-2.5, 3.1, 7.9], target: [-1.0, -0.5, 2.6], fov: 42}, // dive to the rig (2.4 s)
  {t: 16.6, pos: [-4.1, 2.9, 6.9], target: [-0.8, -0.5, 2.5], fov: 42}, // slow orbit while the gas moves
  {t: 19.0, pos: [-13.5, 15, 19], target: [0.6, -1.5, -0.6], fov: 44}, // up over the stock (2.4 s)
  {t: 21.6, pos: [-16, 18.5, 22.5], target: [1, -1.5, -0.4], fov: 44},
];
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
/** path 'smooth' (opt-in, Smooth3D.path): one continuous move through the keys, distance eased in log space (takeRules). */
export const lpgPose = (t: number, keys: Key[] = LPG_KEYS, path: PathMode = 'sine'): CamPose => {
  if (path === 'smooth') return smoothPose(t, keys.map((k) => ({...k, T: k.t})));
  const next = keys.findIndex((k) => k.t > t);
  const i = next < 0 ? keys.length - 1 : Math.max(0, next - 1);
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.t > a.t ? sine(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)))) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
