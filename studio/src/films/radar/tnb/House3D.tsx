import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CatmullRomCurve3, Vector3} from 'three';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {Figure, walk} from '../../inkline/Figure';
import {box, cyl, gable, merge} from '../../inkline/kit/geo';
import {AMBER, MONO} from '../ui';

// Ink-line 3D cutaway for the TNB Bitcoin RADAR (18 Okt 2026): a single-storey terrace unit with its front wall and roof
// removed, 15 mining rigs inside, the TNB pole on the verge, the legal service line to the meter and an amber cable that
// skips the meter. ILUSTRASI: not the real house (facts: research/radar_tnb_bitcoin_facts.md). Metres, front faces +z.

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;
const ROWS = [-3.5, -1.2, 1.1];
const RIGS: V3[] = ROWS.flatMap((z) => [-2.9, -1.45, 0, 1.45, 2.9].map((x) => [x, 0.25, z] as V3));
const POLE: V3 = [-7.2, 0, 10.5];
const TAP: V3 = [-7.2, 6.6, 10.5]; // where the illegal cable is clamped on
const METER: V3 = [-3.55, 1.5, 6.15];

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const curve = (pts: V3[], n = 48) => new CatmullRomCurve3(pts.map((p) => new Vector3(...p))).getPoints(n).map((v) => [v.x, v.y, v.z] as V3);

// the stolen line: sags from the pole to the eave, drops inside, runs along the floor behind each row of rigs
const CABLE: V3[] = [
  ...curve([TAP, [-2, 5.4, 9.4], [2.2, 4.0, 7.4], [3.3, 3.2, 6.0]], 30),
  [3.3, 0.3, 5.4],
  [3.3, 0.3, 1.8],
  [-3.4, 0.3, 1.8],
  [-3.4, 0.3, -0.5],
  [3.4, 0.3, -0.5],
  [3.4, 0.3, -2.8],
  [-3.4, 0.3, -2.8],
];
const cumLen = (pts: V3[]) => pts.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], p[2] - pts[i - 1][2]) : 0], []);
const CABLE_L = cumLen(CABLE);
const at = (u: number): V3 => {
  const d = Math.min(1, Math.max(0, u)) * CABLE_L[CABLE_L.length - 1];
  const i = Math.max(1, CABLE_L.findIndex((l) => l >= d));
  const k = (d - CABLE_L[i - 1]) / (CABLE_L[i] - CABLE_L[i - 1] || 1);
  const [a, b] = [CABLE[i - 1], CABLE[i]];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
/** The cable drawn up to fraction u of its length (so it grows from the pole). */
const cableTo = (u: number) => {
  const d = u * CABLE_L[CABLE_L.length - 1];
  const pts = CABLE.filter((_, i) => CABLE_L[i] <= d);
  return pts.length ? seg([...pts, at(u)]) : new Float32Array(6);
};

const House: React.FC = () => {
  const g = useMemo(() => {
    const unit = (x: number) => merge([box(8, 3.2, 12, 0, x, 0)]);
    const roof = (x: number) => gable(8.2, 12.6, 2.2, 3.2).translate(x, 0, 0);
    const shell = merge([box(8.2, 0.25, 12.4, 0, 0, 0), box(8, 3.2, 0.2, 0, 0, -6), box(0.2, 3.2, 12, 0, -4, 0), box(0.2, 3.2, 12, 0, 4, 0)]);
    const ghostFront = seg([[-4, 0.25, 6], [-4, 3.2, 6], [4, 3.2, 6], [4, 0.25, 6]]);
    const ghostRoof = edgesOf(gable(8.2, 12.6, 2.2, 3.2), 20);
    const rig = merge(RIGS.map(([x, y, z]) => box(1.15, 0.72, 0.75, y, x, z)));
    const racks = merge(ROWS.map((z) => box(7.4, 0.25, 1.0, 0, 0, z)));
    const fronts = merge([-8.2, 8.2].flatMap((x) => [box(1.0, 2.1, 0.06, 0, x - 1.8, 6.03), box(2.4, 1.5, 0.06, 0.9, x + 1.2, 6.03)]));
    const fans = new Float32Array(
      RIGS.flatMap(([x, y, z]) =>
        Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const b = ((i + 1) / 16) * Math.PI * 2;
          const r = 0.26;
          return [x - 0.12 + Math.cos(a) * r, y + 0.36 + Math.sin(a) * r, z + 0.38, x - 0.12 + Math.cos(b) * r, y + 0.36 + Math.sin(b) * r, z + 0.38];
        }).flat(),
      ),
    );
    const pole = merge([cyl(0.16, 9.2, 0, POLE[0], POLE[2], 10), box(1.8, 0.14, 0.14, 8.4, POLE[0], POLE[2])]);
    const meter = box(0.55, 0.75, 0.22, METER[1] - 0.37, METER[0], METER[2]);
    const legal = seg(curve([[POLE[0] + 0.7, 8.5, POLE[2]], [-5.4, 5.6, 8.4], [-3.55, 3.2, 6.1]], 20));
    const meterDrop = seg([[-3.55, 3.2, 6.1], [-3.55, METER[1] + 0.38, METER[2]]]);
    const gate = seg([[-4, 0, 9.4], [-1.2, 0, 9.4], [-1.2, 1.2, 9.4], [-4, 1.2, 9.4], [-4, 0, 9.4]]);
    const road = seg([[-30, 0, 12.4], [30, 0, 12.4]]);
    const road2 = seg([[-30, 0, 20], [30, 0, 20]]);
    return {unit, roof, shell, ghostFront, ghostRoof, rig, racks, fronts, fans, pole, meter, legal, meterDrop, gate, road, road2};
  }, []);
  const left = useMemo(() => g.unit(-8.2), [g]);
  const right = useMemo(() => g.unit(8.2), [g]);
  const roofL = useMemo(() => g.roof(-8.2), [g]);
  const roofR = useMemo(() => g.roof(8.2), [g]);
  return (
    <>
      <InkLines segs={g.road} width={1.6} opacity={0.5} />
      <InkLines segs={g.road2} width={1.6} opacity={0.35} />
      <Ink geo={left} tone={0.5} outline={2.2} />
      <Ink geo={roofL} tone={0.65} outline={2.2} />
      <Ink geo={right} tone={0.5} outline={2.2} />
      <Ink geo={roofR} tone={0.65} outline={2.2} />
      <Ink geo={g.shell} tone={0.45} outline={2.5} />
      <InkLines segs={g.ghostFront} width={1.8} opacity={0.6} dash={0.45} />
      <InkLines segs={g.ghostRoof} width={1.6} opacity={0.45} dash={0.45} />
      <Ink geo={g.fronts} tone={0} width={1.4} opacity={0.7} />
      <Ink geo={g.racks} tone={0.3} outline={1.6} width={1.2} />
      <Ink geo={g.rig} tone={0.6} outline={2} width={1.4} />
      <InkLines segs={g.fans} width={1.4} opacity={0.8} />
      <Ink geo={g.pole} tone={0.5} outline={2} />
      <InkLines segs={g.legal} width={2} opacity={0.9} />
      <InkLines segs={g.meterDrop} width={2} opacity={0.9} />
      <Ink geo={g.meter} tone={0.5} outline={2} />
      <InkLines segs={g.gate} width={1.4} opacity={0.6} />
    </>
  );
};

/** LEDs on every rig: smooth sine blink with a per-rig phase (no random flicker). */
const Leds: React.FC<{t: number; on: number}> = ({t, on}) => (
  <>
    {RIGS.map(([x, y, z], i) => {
      const k = on * (0.55 + 0.45 * Math.sin(t * 5.2 + i * 1.7));
      return (
        <mesh key={i} position={[x + 0.38, y + 0.55, z + 0.38]}>
          <boxGeometry args={[0.16, 0.1, 0.02]} />
          <meshBasicMaterial color={AMBER} toneMapped={false} transparent opacity={k} />
        </mesh>
      );
    })}
  </>
);

/** Current pulses running down the stolen cable from the pole. */
const Pulses: React.FC<{t: number; k: number}> = ({t, k}) => (
  <>
    {Array.from({length: 9}, (_, i) => {
      const u = (t * 0.32 + i / 9) % 1;
      const p = at(u);
      const fade = k * Math.min(1, u * 8) * Math.min(1, (1 - u) * 8);
      return (
        <group key={i} position={p}>
          <mesh>
            <sphereGeometry args={[0.13, 12, 8]} />
            <meshBasicMaterial color="#FFF3CF" toneMapped={false} transparent opacity={fade} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.34, 12, 8]} />
            <meshBasicMaterial color={AMBER} toneMapped={false} transparent opacity={fade * 0.35} depthWrite={false} />
          </mesh>
        </group>
      );
    })}
  </>
);

export const HOUSE_START: CamPose = {pos: [-17, 6, 31], target: [-3.5, 3.0, 6], fov: 40};
export const HOUSE_END: CamPose = {pos: [6.5, 14.5, 18.5], target: [-0.6, 0.8, 0.4], fov: 44};
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const housePose = (k: number): CamPose => ({pos: lerp(HOUSE_START.pos, HOUSE_END.pos, k), target: lerp(HOUSE_START.target, HOUSE_END.target, k), fov: HOUSE_START.fov + (HOUSE_END.fov - HOUSE_START.fov) * k});

/** Tenant walks out of the gate and away down the street (k 0..1). */
export const tenantAt = (k: number): V3 => [-2.6 - 9 * k, 0, 11 + 2.2 * Math.min(1, k * 3)];

export type HouseState = {t: number; pose: CamPose; cable: number; pulse: number; leds: number; tenant: number};

const Scene: React.FC<HouseState> = ({t, pose, cable, pulse, leds, tenant}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <House />
    <InkLines segs={cableTo(cable)} color={AMBER} width={5} />
    <Pulses t={t} k={pulse} />
    <Leds t={t} on={leds} />
    {tenant > 0 && tenant < 1 ? <Figure pose={walk(t)} pos={tenantAt(tenant)} yaw={-Math.PI / 2 + 0.2} status="unknown" /> : null}
  </>
);

export const HouseCanvas: React.FC<HouseState & {top?: number; h?: number}> = ({top = CANVAS_TOP, h = CANVAS_H, ...s}) => (
  <ThreeCanvas width={1080} height={h} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top}}>
    <Scene {...s} />
  </ThreeCanvas>
);

/** Screen point of a scene point for the current pose (HTML labels). */
export const houseProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
export const HOUSE_PTS = {tap: TAP, meter: METER, rigs: [2.9, 0.97, -1.2] as V3};

/** Chip with a leader line to a scene point. */
export const Callout: React.FC<{k: number; x: number; y: number; to: {x: number; y: number}; text: string; big?: string; hero?: boolean}> = ({k, x, y, to, text, big, hero}) => {
  if (k <= 0) return null;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
        <line x1={x} y1={y} x2={to.x} y2={to.y} stroke={hero ? AMBER : C.ink} strokeWidth={3} strokeDasharray="8 7" />
        <circle cx={to.x} cy={to.y} r={9} fill={hero ? AMBER : C.ink} />
      </svg>
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - k) * 18}px)`, opacity: k, background: 'rgba(5,5,5,0.92)', border: `3px solid ${hero ? AMBER : '#3A3A37'}`, padding: '12px 20px', whiteSpace: 'nowrap', textAlign: 'center'}}>
        {big ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: AMBER}}>{big}</div> : null}
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink, marginTop: big ? 6 : 0}}>{text}</div>
      </div>
    </>
  );
};

export const IlusTag: React.FC<{k: number; y: number}> = ({k, y}) => (
  <div style={{position: 'absolute', left: 64, top: y, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#A9A8A2'}}>ILUSTRASI 3D, BUKAN RUMAH SEBENAR</div>
);

export const houseK = (t: number, a: number, b: number) => prog(t, a, b, CAMERA);
export const inK = (t: number, a: number) => prog(t, a, a + 0.4, ARRIVE);
