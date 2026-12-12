import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {Shape, ShapeGeometry} from 'three';
import {BRAND, C, W, H} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {LogoBadge, PhotoCard} from '../../components/Cards';
import {Ink, InkLines} from '../inkline/Ink';
import {useThree} from '@react-three/fiber';
import {Fog} from 'three';
import {CITY_SCALE, CityData, InkCity} from '../inkline/InkCity';
import {Figure, STAND, walk} from '../inkline/Figure';
import {Cash} from '../inkline/kit/Props';
import {Shophouses} from '../inkline/kit/Buildings';
import {box, merge} from '../inkline/kit/geo';
import COURT_JSON from '../../../public/inkline/city/perda/mahkamah.json';
import TECH_JSON from '../../../public/inkline/city/perda/perdatech.json';
import BANK_JSON from '../../../public/inkline/city/perda/bandarperda.json';
import OUTLINE_JSON from '../../../public/inkline/city/perda/pulau_pinang_outline.json';

// 3D backdrop for FOKUS Perda (17 Okt 2026). One canvas, five sets far apart; each script line cuts to one shot
// that only pushes slowly. Real places from the OSM extract (16 Okt 2026, ODbL): the George Town court complex,
// Bandar Perda around Bank Islam, the Perda-Tech campus outline. Perda-Tech has no building footprints in OSM, so the
// hostel and campus blocks are ILUSTRASI. Money arcs are dashed: they are what the charge alleges, not proven facts.

type Ground = {name: string; amenity: string; ring: number[][]};
type Site = CityData & {grounds: Ground[]};
const COURT = COURT_JSON as unknown as Site;
const TECH = TECH_JSON as unknown as Site;
const BANK = BANK_JSON as unknown as Site;
const OUTLINE = OUTLINE_JSON as unknown as number[][][];
const AMBER = BRAND.accent;
const K = CITY_SCALE; // metres -> scene units in the city sets

const SET = {court: [0, 0, 0], tech: [3000, 0, 0], bank: [6000, 0, 0], flow: [9000, 0, 0], map: [-4000, 0, 0]} as const;
const add = (o: readonly number[], p: number[]): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];

// ---------- the map set: Penang, 1 unit = 100 m, centred near Bukit Mertajam ----------
const MAP_C = {lat: 5.35, lon: 100.4};
const MAP_K = 1 / 100;
const toMap = (lon: number, lat: number): [number, number] => [(lon - MAP_C.lon) * 111320 * Math.cos((MAP_C.lat * Math.PI) / 180) * MAP_K, -(lat - MAP_C.lat) * 110574 * MAP_K];
export const PINS = {
  court: {lat: 5.42084, lon: 100.33936, label: 'MAHKAMAH SESYEN GEORGE TOWN'},
  bank: {lat: 5.36708, lon: 100.43709, label: 'BANK ISLAM BANDAR BARU PERDA'},
  tech: {lat: 5.16379, lon: 100.53498, label: 'PERDA-TECH, BUKIT PANCHOR'},
};

// ---------- illustrative hostel: 10 floors, the top 3 still an open frame (metres) ----------
const HOSTEL = {w: 40, d: 14, floor: 3.3, floors: 10, done: 7};
const useHostel = () =>
  useMemo(() => {
    const {w, d, floor, floors, done} = HOSTEL;
    const xs = Array.from({length: 9}, (_, i) => -w / 2 + (i * w) / 8);
    return {
      walls: box(w, floor * done, d),
      slabs: merge(Array.from({length: floors + 1}, (_, i) => box(w + 0.6, 0.3, d + 0.6, i * floor))),
      columns: merge(xs.flatMap((x) => [-d / 2, d / 2].map((z) => box(0.5, floor * floors, 0.5, 0, x, z)))),
      windows: merge(Array.from({length: done}, (_, f) => xs.slice(0, 8).map((x) => box(2.2, 1.3, d + 0.12, f * floor + 1.2, x + w / 16, 0))).flat()),
      mast: box(1.2, 48, 1.2, 0, w / 2 + 6, 0),
      jib: merge([box(38, 1, 1, 46, w / 2 + 6 - 14, 0), box(10, 1, 1, 46, w / 2 + 6 + 9, 0), box(2.5, 2.5, 2.5, 43.5, w / 2 + 6 + 12, 0)]),
      block: box(24, 7, 12),
    };
  }, []);

export const Hostel: React.FC<{color?: string}> = ({color = AMBER}) => {
  const g = useHostel();
  return (
    <>
      <Ink geo={g.walls} color={color} tone={0.55} outline={3} width={2} />
      <Ink geo={g.windows} color={color} tone={0} width={1.2} opacity={0.7} />
      <Ink geo={g.slabs} color={color} tone={0.35} width={1.6} />
      <Ink geo={g.columns} color={color} tone={0.3} width={1.4} />
      <Ink geo={g.mast} tone={0.3} width={1.4} />
      <Ink geo={g.jib} tone={0.3} width={1.4} />
    </>
  );
};
const CampusBlocks: React.FC = () => {
  const g = useHostel();
  const spots: [number, number, number][] = [[-70, 0, -40], [-70, 0, 30], [70, 0, -45], [80, 0, 35], [0, 0, 85]];
  return (
    <>
      {spots.map((p, i) => (
        <Ink key={i} geo={g.block} pos={p} rot={[0, i * 0.4, 0]} tone={0.4} width={1.6} opacity={0.75} />
      ))}
    </>
  );
};

const ringSegs = (ring: number[][], y: number) => new Float32Array(ring.flatMap((p, i) => {
  const q = ring[(i + 1) % ring.length];
  return [p[0], y, p[1], q[0], y, q[1]];
}));

// ---------- money path on the diorama stage (metres) ----------
// laid out front to back so the money path runs down a vertical frame: ATSH at the back, Aliran Ilham, then the accused
const STAGE = {atsh: [-1.5, 0, -12] as V3, aisb: [2, 0, -5] as V3, man: [-0.5, 0, 3] as V3, giver: [1.6, 0, 2.4] as V3, hostel: [3.6, 0, -14] as V3};
const arc = (a: V3, b: V3, h: number, n = 28): V3[] => Array.from({length: n + 1}, (_, i) => {
  const u = i / n;
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + h * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u];
});
const pathSegs = (pts: V3[]) => new Float32Array(pts.slice(0, -1).flatMap((p, i) => [...p, ...pts[i + 1]]));
const ARC1 = arc([STAGE.atsh[0], 3.2, STAGE.atsh[2]], [STAGE.aisb[0], 2.4, STAGE.aisb[2]], 4);
const ARC2 = arc([STAGE.aisb[0], 2.4, STAGE.aisb[2]], [STAGE.man[0], 1.6, STAGE.man[2]], 4);
const ARC0 = arc([STAGE.man[0], 1.4, STAGE.man[2]], [STAGE.atsh[0], 3.4, STAGE.atsh[2]], 5);
const along = (pts: V3[], u: number): V3 => {
  const f = Math.max(0, Math.min(1, u)) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(f));
  const k = f - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, pts[i][2] + (pts[i + 1][2] - pts[i][2]) * k];
};

// ---------- shots ----------
type Shot = {pose: (t: number) => CamPose};
const push = (a: CamPose, b: CamPose, dur: number) => (t: number): CamPose => {
  const k = prog(t, 0, dur, CAMERA);
  const m = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k];
  return {pos: m(a.pos, b.pos), target: m(a.target, b.target), fov: a.fov + (b.fov - a.fov) * k};
};
const hero = (): V3 => {
  const h = COURT.labels.hero ?? [0, 25, 0];
  return [h[0] * K, h[1] * K, h[2] * K];
};
const HC = hero();
const at = (o: readonly number[], p: number[]): V3 => add(o, p);
const SHOTS: Record<string, Shot> = {
  L01: {pose: push({pos: at(SET.court, [HC[0] + 26, 24, HC[2] + 34]), target: at(SET.court, [HC[0], 4.5, HC[2] - 5]), fov: 30}, {pos: at(SET.court, [HC[0] + 23, 21, HC[2] + 30]), target: at(SET.court, [HC[0], 4.5, HC[2] - 5]), fov: 30}, 5)},
  L02: {pose: push({pos: at(SET.court, [HC[0] + 10, 4.6, HC[2] + 13]), target: at(SET.court, [HC[0] + 1.0, 1.6, HC[2] + 0.5]), fov: 34}, {pos: at(SET.court, [HC[0] + 9.2, 4.3, HC[2] + 12]), target: at(SET.court, [HC[0] + 1.0, 1.6, HC[2] + 0.5]), fov: 34}, 6)},
  L03: {pose: push({pos: at(SET.map, [10, 1150, 980]), target: at(SET.map, [10, 0, 36]), fov: 36}, {pos: at(SET.map, [10, 1080, 920]), target: at(SET.map, [10, 0, 36]), fov: 36}, 6)},
  L04: {pose: push({pos: at(SET.tech, [38, 26, 48]), target: at(SET.tech, [0, 1.4, 0]), fov: 32}, {pos: at(SET.tech, [33, 22, 42]), target: at(SET.tech, [0, 1.4, 0]), fov: 32}, 6)},
  L05: {pose: push({pos: at(SET.tech, [11, 3.6, 14]), target: at(SET.tech, [0, 1.9, 0]), fov: 36}, {pos: at(SET.tech, [10, 3.4, 12.5]), target: at(SET.tech, [0, 1.9, 0]), fov: 36}, 5)},
  L06: {pose: push({pos: at(SET.tech, [-13, 2.6, 10]), target: at(SET.tech, [0, 2.4, 0]), fov: 36}, {pos: at(SET.tech, [-12, 2.6, 9]), target: at(SET.tech, [0, 2.5, 0]), fov: 36}, 6)},
  L07: {pose: push({pos: at(SET.flow, [0, 18, 20]), target: at(SET.flow, [0.5, 3.4, -4.5]), fov: 40}, {pos: at(SET.flow, [0, 17.2, 19]), target: at(SET.flow, [0.5, 3.4, -4.5]), fov: 40}, 5)},
  L08: {pose: push({pos: at(SET.flow, [3, 18, 19]), target: at(SET.flow, [0.5, 3.6, -4.5]), fov: 40}, {pos: at(SET.flow, [2.6, 17.2, 18]), target: at(SET.flow, [0.5, 3.6, -4.5]), fov: 40}, 6)},
  L09: {pose: push({pos: at(SET.bank, [24, 20, 30]), target: at(SET.bank, [0, 0.6, 0]), fov: 30}, {pos: at(SET.bank, [21, 17, 26]), target: at(SET.bank, [0, 0.6, 0]), fov: 30}, 6)},
  L10: {pose: push({pos: at(SET.bank, [-10, 6, 12]), target: at(SET.bank, [0, 0.8, 0]), fov: 34}, {pos: at(SET.bank, [-9, 5.5, 11]), target: at(SET.bank, [0, 0.8, 0]), fov: 34}, 5)},
  L11: {pose: push({pos: at(SET.court, [HC[0] - 30, 16, HC[2] + 34]), target: at(SET.court, [HC[0], 1.4, HC[2]]), fov: 30}, {pos: at(SET.court, [HC[0] - 27, 14, HC[2] + 30]), target: at(SET.court, [HC[0], 1.4, HC[2]]), fov: 30}, 6)},
  L12: {pose: push({pos: at(SET.court, [HC[0] + 14, 4, HC[2] + 18]), target: at(SET.court, [HC[0], 1.8, HC[2]]), fov: 34}, {pos: at(SET.court, [HC[0] + 12.5, 3.8, HC[2] + 16]), target: at(SET.court, [HC[0], 1.8, HC[2]]), fov: 34}, 5)},
  L13: {pose: push({pos: at(SET.flow, [2.6, 1.1, 8.8]), target: at(SET.flow, [-0.5, 1.7, 3]), fov: 36}, {pos: at(SET.flow, [2.4, 1.1, 8.3]), target: at(SET.flow, [-0.5, 1.7, 3]), fov: 36}, 7)},
  L14: {pose: push({pos: at(SET.flow, [0.55, 1.2, 11.2]), target: at(SET.flow, [0.55, 1.9, 2.7]), fov: 36}, {pos: at(SET.flow, [0.55, 1.2, 10.6]), target: at(SET.flow, [0.55, 1.9, 2.7]), fov: 36}, 7)},
  L15: {pose: push({pos: at(SET.tech, [14, 1.8, 9]), target: at(SET.tech, [0, 4.6, 0]), fov: 38}, {pos: at(SET.tech, [12, 1.8, 7.7]), target: at(SET.tech, [0, 4.6, 0]), fov: 38}, 5.5)},
  L16: {pose: push({pos: at(SET.tech, [60, 30, 70]), target: at(SET.tech, [0, 2, 0]), fov: 30}, {pos: at(SET.tech, [55, 28, 64]), target: at(SET.tech, [0, 2, 0]), fov: 30}, 7)},
};

/** Gentler depth fog than the shared FogRig: the diorama's far end must stay readable. */
const FOG = new Fog(C.bg, 10, 100);
const SoftFog: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 1.4;
  FOG.far = d * 3.6;
  scene.fog = FOG;
  return null;
};

/** Which line is on screen, and how far into it (s). Before line 1 (the cover) counts as line 1 at 0. */
const useLine = () => {
  const {slots, frame, fps} = useBeat();
  const s = slots.find((x) => frame >= x.start && frame < x.end) ?? (frame < slots[0].start ? slots[0] : slots[slots.length - 1]);
  return {id: s.id, t: Math.max(0, (frame - s.start) / fps)};
};

// ---------- scene ----------
const MapSet: React.FC = () => {
  const geo = useMemo(() => {
    const big = OUTLINE.filter((r) => r.length > 150).map((r) => new Shape(r.map(([lon, lat]) => {
      const [x, z] = toMap(lon, lat);
      return {x, y: -z} as never;
    })));
    return merge(big.map((s) => new ShapeGeometry(s).rotateX(-Math.PI / 2)));
  }, []);
  // Array.from: flatMap does not flatten typed arrays (left NaN coast lines in the first render)
  const coast = useMemo(() => new Float32Array(OUTLINE.flatMap((r) => Array.from(ringSegs(r.map(([lon, lat]) => toMap(lon, lat)), 0.4)))), []);
  return (
    <group position={SET.map as unknown as V3}>
      <Ink geo={geo} edges={false} tone={0.45} />
      <InkLines segs={coast} width={2} opacity={0.8} />
      {Object.values(PINS).map((p) => {
        const [x, z] = toMap(p.lon, p.lat);
        const ring = Array.from({length: 40}, (_, i) => [x + 9 * Math.cos((i / 40) * Math.PI * 2), z + 9 * Math.sin((i / 40) * Math.PI * 2)]);
        return (
          <React.Fragment key={p.label}>
            <InkLines segs={new Float32Array([x, 0, z, x, 40, z])} color={AMBER} width={3} />
            <InkLines segs={ringSegs(ring, 0.6)} color={AMBER} width={3} />
          </React.Fragment>
        );
      })}
    </group>
  );
};

const FlowSet: React.FC<{id: string; t: number}> = ({id, t}) => {
  const disc = useMemo(() => box(24, 0.4, 36, -0.4, 0, -5), []);
  const atsh = useMemo(() => box(4.4, 3.4, 3.2), []);
  const bundle = (pts: V3[], u: number, key: string) => {
    const p = along(pts, u);
    return u > 0 && u < 1 ? (
      <group key={key} position={p} scale={5}>
        <Cash color={AMBER} />
      </group>
    ) : null;
  };
  const money = id === 'L08' ? [0, 1, 2].flatMap((i) => [bundle(ARC1, prog(t, 0.6 + i * 0.9, 2.0 + i * 0.9), `a${i}`), bundle(ARC2, prog(t, 2.0 + i * 0.9, 3.4 + i * 0.9), `b${i}`)]) : [];
  const showArcs = id === 'L08' ? prog(t, 0.3, 1.0) : 0;
  const showContract = id === 'L07' ? prog(t, 0.8, 1.6) : 0;
  const giver = id === 'L14';
  return (
    <group position={SET.flow as unknown as V3}>
      <Ink geo={disc} tone={0.25} width={1.6} />
      <Ink geo={atsh} pos={STAGE.atsh} tone={0.5} outline={2.5} width={1.8} />
      <group position={STAGE.aisb} scale={0.13}>
        <Shophouses />
      </group>
      <group position={STAGE.hostel} scale={0.08}>
        <Hostel />
      </group>
      <Figure pose={STAND} pos={STAGE.man} yaw={-0.6} color={AMBER} />
      {giver ? <Figure pose={STAND} pos={STAGE.giver} yaw={0.5} status="unknown" /> : null}
      {showContract > 0 ? <InkLines segs={pathSegs(ARC0)} color={AMBER} width={3} opacity={showContract} dash={0.35} /> : null}
      {showArcs > 0 ? (
        <>
          <InkLines segs={pathSegs(ARC1)} color={AMBER} width={3} opacity={showArcs} dash={0.35} />
          <InkLines segs={pathSegs(ARC2)} color={AMBER} width={3} opacity={showArcs} dash={0.35} />
        </>
      ) : null}
      {money}
    </group>
  );
};

/** 15 alleged payments land on the bank one after another (illustrative timing; amounts per charge not shown). */
const BankDrops: React.FC<{t: number}> = ({t}) => (
  <group position={SET.bank as unknown as V3}>
    {Array.from({length: 15}, (_, i) => {
      const k = prog(t, 0.5 + i * 0.28, 0.9 + i * 0.28, ARRIVE);
      if (k <= 0) return null;
      return (
        <group key={i} position={[(i % 5) * 0.5 - 1, 0.25 + Math.floor(i / 5) * 0.32 + 6 * (1 - k), 0.6]} scale={2.6}>
          <Cash color={AMBER} />
        </group>
      );
    })}
  </group>
);

const Scene: React.FC<{id: string; t: number; pose: CamPose}> = ({id, t, pose}) => {
  const walkK = prog(t, 0, 5.5);
  const manPos: V3 = [HC[0] / K + 46 - 30 * walkK, 0, HC[2] / K + 40 - 24 * walkK]; // walks up to the court
  return (
    <>
      <Rig pose={pose} />
      <SoftFog pose={pose} />
      <group position={SET.court as unknown as V3}>
        <InkCity data={COURT} />
        {id === 'L02' ? (
          <group scale={K}>
            <Figure pose={walkK < 1 ? walk(t) : STAND} pos={manPos} yaw={Math.atan2(-30, -24)} color={AMBER} />
          </group>
        ) : null}
      </group>
      <group position={SET.tech as unknown as V3}>
        <InkCity data={TECH} />
        {TECH.grounds.map((g) => (
          <group key={g.name} scale={K}>
            <InkLines segs={ringSegs(g.ring, 1)} color={C.ink} width={2.2} opacity={0.85} dash={8} />
          </group>
        ))}
        <group scale={K}>
          <Hostel />
          <CampusBlocks />
        </group>
      </group>
      <group position={SET.bank as unknown as V3}>
        <InkCity data={BANK} />
        <InkLines segs={new Float32Array([0, 0, 0, 0, 3.2, 0])} color={AMBER} width={3} />
      </group>
      {id === 'L09' ? <BankDrops t={t} /> : null}
      <FlowSet id={id} t={t} />
      <MapSet />
    </>
  );
};

// ---------- 2D labels tied to the 3D shot ----------
type Pt = {x: number; y: number};
const Tag: React.FC<{p: Pt; k: number; title: string; sub?: string; color?: string; up?: number; left?: boolean}> = ({p, k, title, sub, color = C.ink, up = 70, left}) =>
  k > 0 && p.x > -200 && p.x < W + 200 ? (
    <div style={{position: 'absolute', left: left ? p.x - 1 : p.x, top: p.y - up - (sub ? 70 : 40), opacity: k, transform: left ? 'none' : 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: left ? 'flex-start' : 'center', maxWidth: 520}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 23, letterSpacing: 2, color, textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line'}}>{title}</div>
      {sub ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color, marginTop: 4, whiteSpace: 'nowrap'}}>{sub}</div> : null}
      <div style={{width: 2, height: up * k, background: color, marginTop: 6}} />
    </div>
  ) : null;

const Labels: React.FC<{id: string; t: number; P: (p: V3) => Pt}> = ({id, t, P}) => {
  const k = (a: number) => prog(t, a, a + 0.45, ARRIVE);
  const tech = (p: number[]) => P(at(SET.tech, p));
  switch (id) {
    case 'L01':
      return <Tag p={P(at(SET.court, [HC[0], HC[1] + 0.4, HC[2]]))} k={k(0.6)} title="MAHKAMAH SESYEN GEORGE TOWN" color={AMBER} />;
    case 'L02':
      return <PhotoCard src="shared/assets/shaik_hussein_2026-10-15_tvs.jpg" credit="FOTO: TVS, 15 OKT 2026" tag="15 Okt, Mahkamah Sesyen" name="Shaik Hussein Mydin" role="Pengerusi Perda, 53" k={k(0.7)} x={72} y={1050} w={290} ratio={520 / 380} />;
    case 'L03':
      return (
        <>
          <LogoBadge src="shared/assets/logo_perda_wordmark.png" k={k(0.4)} x={72} y={1330} h={44} ratio={196 / 83} label="Lembaga Kemajuan Wilayah Pulau Pinang" />
          {Object.entries(PINS).map(([key, p], i) => {
            const [x, z] = toMap(p.lon, p.lat);
            return <Tag key={key} p={P(at(SET.map, [x, 40, z]))} k={k(0.6 + i * 0.5)} title={p.label} color={AMBER} up={key === 'court' ? 45 : 30} left={key === 'bank'} />;
          })}
        </>
      );
    case 'L04':
      return (
        <>
          <Tag p={tech([0, 3.6, 0])} k={k(0.6)} title="ASRAMA 10 TINGKAT" sub="ILUSTRASI" color={AMBER} />
          <PhotoCard src="shared/assets/perdatech_arena_2018_perdatech.jpg" credit="FOTO: PERDA-TECH (LAMAN RASMI)" tag="Foto sebenar: kampus" name="Perda-Tech" role="Bukit Panchor, Pulau Pinang" k={k(1.2)} x={72} y={1150} w={330} ratio={644 / 966} />
        </>
      );
    case 'L05':
      return <Tag p={tech([0, 3.5, 0])} k={k(0.5)} title="KONTRAK SIAPKAN ASRAMA" sub="RM23.27 JUTA" color={AMBER} up={60} />;
    case 'L06':
      return <Tag p={tech([0, 3.5, 0])} k={k(0.5)} title="STATUS SIAP" sub="BELUM DILAPORKAN" up={60} />;
    case 'L07':
    case 'L08': {
      const f = (p: V3, h: number) => P(at(SET.flow, [p[0], h, p[2]]));
      return (
        <>
          <Tag p={f(STAGE.atsh, 3.6)} k={k(0.3)} title={'ATSH MANAGEMENT\nSDN BHD'} up={40} />
          {id === 'L08' ? <Tag p={f(STAGE.aisb, 2.0)} k={k(0.5)} title={'ALIRAN ILHAM\nSDN BHD'} up={40} /> : <Tag p={f(STAGE.hostel, 2.8)} k={k(0.5)} title="ASRAMA, RM23.27 JUTA" up={30} />}
          <Tag p={f(STAGE.man, 2.0)} k={k(0.7)} title="SHAIK HUSSEIN" color={AMBER} up={40} />
          <div style={{position: 'absolute', left: 72, top: 660, opacity: k(1.2), fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.ink}}>GARISAN PUTUS: MENURUT PERTUDUHAN</div>
        </>
      );
    }
    case 'L09':
      return (
        <>
          <Tag p={P(at(SET.bank, [0, 3.2, 0]))} k={k(0.3)} title="BANK ISLAM BANDAR BARU PERDA" sub={`${Math.min(15, Math.max(0, Math.floor((t - 0.5) / 0.28) + 1))} DARIPADA 15`} color={AMBER} up={40} />
          <LogoBadge src="shared/assets/logo_bankislam_ccbysa.jpg" k={k(0.6)} x={72} y={1300} h={46} ratio={1130 / 262} />
        </>
      );
    case 'L11':
      return <PhotoCard src="shared/assets/mahkamah_sesyen_georgetown_2023_timothytye.jpg" credit="FOTO: TIMOTHY TYE, PENANG-TRAVELTIPS.COM" tag="Foto sebenar" name="Mahkamah Sesyen George Town" role="Lebuh Light" k={k(0.6)} x={72} y={1130} w={340} ratio={604 / 1024} />;
    case 'L13':
      return <Tag p={P(at(SET.flow, [STAGE.man[0], 2.0, STAGE.man[2]]))} k={k(0.4)} title="SHAIK HUSSEIN MYDIN" sub="MENAFIKAN" color={AMBER} up={40} />;
    case 'L14':
      return (
        <>
          <LogoBadge src="shared/assets/logo_sprm_pd.svg" k={k(0.4)} x={72} y={660} h={88} ratio={960 / 985} label="Akta SPRM 2009, seksyen 17(b)" />
          <Tag p={P(at(SET.flow, [STAGE.man[0], 2.0, STAGE.man[2]]))} k={k(0.4)} title="PENERIMA" sub="DITUDUH" color={AMBER} up={40} />
          <Tag p={P(at(SET.flow, [STAGE.giver[0], 2.0, STAGE.giver[2]]))} k={k(1.0)} title="PEMBERI" sub="?" up={40} />
        </>
      );
    default:
      return null;
  }
};

const CANVAS_TOP = 0;
/** Full-frame 3D backdrop behind the script lines (SilentConfig.backdrop). */
export const PerdaWorld: React.FC = () => {
  const {id, t} = useLine();
  const shot = SHOTS[id] ?? SHOTS.L16;
  const pose = shot.pose(t);
  const P = projector(pose, W, H, CANVAS_TOP);
  return (
    <>
      <ThreeCanvas width={W} height={H} dpr={2} camera={{near: 0.2, far: 5000}} style={{position: 'absolute', left: 0, top: CANVAS_TOP}}>
        <Scene id={id} t={t} pose={pose} />
      </ThreeCanvas>
      {/* keep the script text area readable */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.85) 30%, rgba(5,5,5,0) 42%, rgba(5,5,5,0) 78%, rgba(5,5,5,0.9) 92%)'}} />
      {/* credits: the 3D steps back so the source list and follow card read cleanly */}
      {id === 'L16' ? <div style={{position: 'absolute', inset: 0, background: C.bg, opacity: 0.82 * prog(t, 0, 0.5)}} /> : null}
      <Labels id={id} t={t} P={P} />
    </>
  );
};

/** Static 3D frame for the cover card (hostel at Perda-Tech). */
export const HostelStill: React.FC = () => {
  const pose: CamPose = {pos: at(SET.tech, [11, 2.4, 13]), target: at(SET.tech, [0, -0.6, 0]), fov: 40};
  return (
    <ThreeCanvas width={W} height={H} dpr={2} camera={{near: 0.2, far: 5000}} style={{position: 'absolute', inset: 0}}>
      <Scene id="cover" t={0} pose={pose} />
    </ThreeCanvas>
  );
};
