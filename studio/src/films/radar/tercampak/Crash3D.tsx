// Hero of RADAR Tercampak (22 Nov 2026): ILUSTRASI of the police account only (Bernama, IPD Petaling Jaya): the car lost control, hit the
// embankment on the left shoulder, spun, stopped; the two rear passengers were thrown out through the rear windscreen. Nothing else is stated, so
// nothing else is drawn: no lane claim beyond "mid-road", no speed, no skid marks, no people, no glass leaving the car, no badge on the car.
// After the stop the rear windscreen outline is simply gone. World in metres, traffic runs +x towards Kuala Lumpur, the left shoulder and the
// embankment are at -z, the camera looks from +z.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Fog} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {Ink, InkLines} from '../../inkline/Ink';
import {box, merge, profile, wheel} from '../../inkline/kit/geo';
import {FAINT, HERO, PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C, BRAND} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';

const AMBER = BRAND.accent;
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
export const CANVAS_TOP = 330; // above the tall text block (starts y 1140)
export const CANVAS_H = 800;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 92%, transparent 100%)';

// ---------- the road ----------
const LANE = 3.5;
const ROAD_Z = 1.5 * LANE; // road edge, three lanes centred on z = 0
const BANK_TOE = -8.0; // foot of the embankment on the left shoulder
const BANK_H = 3.6;
const BANK_RUN = 3.4;
const X0 = -44;
const X1 = 84;
const FLAT: V3 = [-Math.PI / 2, 0, 0];

// ---------- the car: a plain sedan, front at +x ----------
const CAR: V3 = [4.8, 1.45, 1.86];
const WR = 0.32;
const WHEEL_AT: V3[] = [1.5, -1.5].flatMap((x) => [-0.83, 0.83].map((z): V3 => [x, WR, z]));

// ---------- the take (T = seconds into the hero beat) ----------
const START_X = -8;
const V0 = 8; // m/s, slow enough to follow; no speed is stated by police
const DRIFT_FROM = 0;
export const T_HIT = 2.2; // contact with the embankment
const SLIDE = 3.2; // spin and stop
export const T_STOP = T_HIT + SLIDE;
const HIT_Z = -5.9;
const END_Z = -4.8;
const ease = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, k)));
const HIT_X = START_X + V0 * T_HIT;

const carX = (T: number): number => {
  if (T <= T_HIT) return START_X + V0 * T;
  const k = Math.min(1, (T - T_HIT) / SLIDE);
  return HIT_X + V0 * SLIDE * (0.5 * k + Math.sin(Math.PI * k) / (2 * Math.PI));
};
const VZ0 = (2 * -HIT_Z) / (T_HIT - DRIFT_FROM); // lateral speed at contact (m/s, towards the bank)
const BOUNCE = 0.45; // s: the contact turns the lateral speed round, not instantly
const VZ_R = 2.0; // m/s away from the bank after it, then eased to rest
/** Lateral position after contact, integrated from a continuous speed (the mass rule bans instant reversals). */
const AFTER_Z: number[] = (() => {
  const dt = 1 / 120;
  const out = [HIT_Z];
  for (let i = 1; i <= 120 * 6; i++) {
    const tau = (i - 0.5) * dt;
    const v = tau < BOUNCE ? -VZ0 + (VZ_R + VZ0) * ease(tau / BOUNCE) : VZ_R * (1 - ease((tau - BOUNCE) / 2.0));
    out.push(out[i - 1] + v * dt);
  }
  return out;
})();
const carZ = (T: number): number => {
  if (T <= T_HIT) {
    const u = Math.max(0, (T - DRIFT_FROM) / (T_HIT - DRIFT_FROM));
    return HIT_Z * u * u;
  }
  return AFTER_Z[Math.min(AFTER_Z.length - 1, Math.round((T - T_HIT) * 120))];
};
const driftYaw = Math.atan((2 * -HIT_Z) / (T_HIT - DRIFT_FROM) / V0);
const carYaw = (T: number): number => {
  if (T <= T_HIT) {
    const u = Math.max(0, (T - DRIFT_FROM) / (T_HIT - DRIFT_FROM));
    return Math.atan((2 * -HIT_Z * u) / (T_HIT - DRIFT_FROM) / V0);
  }
  return driftYaw - (2 * Math.PI - 1.0 + driftYaw) * ease((T - T_HIT) / SLIDE); // one slow turn, settling askew
};
/** Distance the wheels have rolled (m), for turning them. */
const ROLL: number[] = (() => {
  const out = [0];
  for (let i = 1; i <= 30 * 14; i++) {
    const [a, b] = [(i - 1) / 30, i / 30];
    out.push(out[i - 1] + Math.hypot(carX(b) - carX(a), carZ(b) - carZ(a)));
  }
  return out;
})();
const rolled = (T: number) => ROLL[Math.min(ROLL.length - 1, Math.max(0, Math.round(T * 30)))];
/** Rear windscreen outline: present until the car has stopped, then gone. */
const glassK = (T: number) => 1 - prog(T, T_STOP + 0.3, T_STOP + 0.9);

// ---------- geometry ----------
const geo = () => {
  const bank = profile(
    [
      [0, 0],
      [BANK_RUN, BANK_H],
      [BANK_RUN + 2, BANK_H],
      [BANK_RUN + 2, 0],
    ],
    X1 - X0,
  )
    .rotateY(Math.PI / 2)
    .translate((X0 + X1) / 2, 0, BANK_TOE);
  const ridge: number[] = [];
  [0.9, 1.8, 2.7].forEach((y) => ridge.push(X0, y, BANK_TOE - (BANK_RUN * y) / BANK_H, X1, y, BANK_TOE - (BANK_RUN * y) / BANK_H));
  const dash: number[] = [];
  [-LANE / 2, LANE / 2].forEach((z) => {
    for (let x = X0; x < X1; x += 9) dash.push(x, 0.02, z, x + 4.5, 0.02, z);
  });
  const edges = [-ROAD_Z, ROAD_Z].flatMap((z) => [X0, 0.02, z, X1, 0.02, z]);
  const body = merge([box(CAR[0], 0.5, CAR[2], 0.38), box(0.3, 0.26, CAR[2] - 0.2, 0.3, 2.1), box(0.3, 0.26, CAR[2] - 0.2, 0.3, -2.1)]);
  const cabin = profile(
    [
      [-1.35, 0.88],
      [-0.95, 1.4],
      [0.7, 1.4],
      [1.3, 0.88],
    ],
    1.62,
  );
  // window outlines on the cabin: side windows, windscreen, and the rear windscreen kept apart so it can go
  const win: number[] = [];
  [-0.82, 0.82].forEach((z) => win.push(-0.8, 0.98, z, 0.55, 0.98, z, 0.55, 0.98, z, 0.2, 1.34, z, 0.2, 1.34, z, -0.8, 1.34, z, -0.8, 1.34, z, -0.8, 0.98, z));
  win.push(0.75, 0.92, -0.74, 0.75, 0.92, 0.74, 0.75, 0.92, 0.74, 0.62, 1.34, 0.74, 0.62, 1.34, 0.74, 0.62, 1.34, -0.74, 0.62, 1.34, -0.74, 0.75, 0.92, -0.74); // windscreen
  const rear = [-1.2, 0.92, -0.74, -1.2, 0.92, 0.74, -1.2, 0.92, 0.74, -0.9, 1.34, 0.74, -0.9, 1.34, 0.74, -0.9, 1.34, -0.74, -0.9, 1.34, -0.74, -1.2, 0.92, -0.74];
  return {
    apron: box(X1 - X0, 0.04, 36, -0.04, (X0 + X1) / 2, -2),
    road: box(X1 - X0, 0.04, 2 * ROAD_Z, -0.03, (X0 + X1) / 2, 0),
    shoulder: box(X1 - X0, 0.04, ROAD_Z + BANK_TOE * -1 - ROAD_Z, -0.03, (X0 + X1) / 2, (-ROAD_Z + BANK_TOE) / 2),
    bank,
    ridge: new Float32Array(ridge),
    dash: new Float32Array(dash),
    edges: new Float32Array(edges),
    body,
    cabin,
    win: new Float32Array(win),
    rear: new Float32Array(rear),
    tyre: wheel(WR, 0.24),
    hub: wheel(0.16, 0.26),
  };
};
type Geo = ReturnType<typeof geo>;

// ---------- physics: the car against the embankment (declared contact) ----------
const BODIES: Body[] = [
  {name: 'sedan', size: CAR, ground: () => 0, maxAccel: 35, // 30 m/s²: the turn-round at the embankment, over 0.4 s
    at: (T) => ({p: [carX(T), 0, carZ(T)], yaw: carYaw(T)})},
  {name: 'tebing', size: [X1 - X0, BANK_H, BANK_RUN], at: () => ({p: [(X0 + X1) / 2, 0, BANK_TOE - BANK_RUN / 2]})},
];
const CONTACTS: [string, string][] = [['sedan', 'tebing']];

// ---------- camera ----------
type Key = {t: number} & CamPose;
const KEYS: Key[] = [
  {t: -0.5, pos: [-6, 7.5, 15], target: [-2, 0.5, -4], fov: 42},
  {t: 2.4, pos: [8, 7.5, 15.5], target: [9, 0.5, -4.5], fov: 42},
  {t: 5.4, pos: [15, 8, 15.5], target: [16, 0.5, -4], fov: 42},
  {t: 9.5, pos: [17, 8, 16], target: [18, 0.5, -4], fov: 42},
];
const keysOf = (): TakeKey[] => KEYS.map((k) => ({...k, T: k.t, name: `${k.t}`}));

// ---------- fixed labels (one list: drawn and checked) ----------
const LINE_A = 'Dipercayai hilang kawalan, langgar tebing di bahu kiri, kata polis';
const LINE_B = '2 penumpang belakang tercampak, meninggal di lokasi';
export const LINES = {A: LINE_A, B: LINE_B};
const CHIP_A: Box = {left: 112, top: 1000, w: 770, h: 124};
const CHIP_B: Box = {left: 112, top: 1000, w: 770, h: 124};
const ILL: Box = {left: 112, top: 330, w: 650, h: 34};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
export const WIN_A: [number, number] = [0.6, 4.7];
export const WIN_B: [number, number] = [T_STOP + 0.2, T_STOP + 3.5];
export const HERO_LEN = WIN_B[1] + 0.3;
const chipsAt = (T: number) => [
  {id: 'tebing', box: CHIP_A, k: life(T, ...WIN_A)},
  {id: 'tercampak', box: CHIP_B, k: life(T, ...WIN_B)},
  {id: 'ilustrasi', box: ILL, k: 1},
];
const PLATE = {x: 3, z: 1.6, w: 11, h: 1.4};
const plateQuad = (pt: (p: V3) => {x: number; y: number; behind?: boolean}) =>
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pt([PLATE.x + (a * PLATE.w) / 2, 0.03, PLATE.z + (b * PLATE.h) / 2]));
const sample =
  (keys: TakeKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    const quad = plateQuad(pt);
    return {tags: [], chips: chipsAt(T).filter((c) => c.k > 0.5), plates: [{id: 'ARAH KUALA LUMPUR', quad: quad.some((p) => p.behind) ? null : quad}]};
  };

const FOG = new Fog(C.bg, 10, 100);
const FogRig: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 0.95;
  FOG.far = Math.max(d * 2.6, 44);
  scene.fog = FOG;
  return null;
};

const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const ready = useInkFonts();
  const g = useMemo(geo, []);
  const gk = glassK(T);
  const r = rolled(T) / WR;
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.apron} tone={0.13} edges={false} />
      <Ink geo={g.road} tone={0.2} edges={false} />
      <Ink geo={g.shoulder} tone={0.2} edges={false} />
      <InkLines segs={g.dash} width={2.2} opacity={0.28} color={PAPER} />
      <InkLines segs={g.edges} width={2.2} opacity={0.45} color={PAPER} />
      <Pool pos={[16, 0.045, BANK_TOE + 0.7]} size={[60, 3.4]} opacity={0.7} />
      <Ink geo={g.bank} {...STRUCT} tone={0.55} outline={2.4} />
      <InkLines segs={g.ridge} width={1.6} opacity={0.75} color={STRUCT.color} />
      <Painted w={PLATE.w} h={PLATE.h} rows={[{text: 'ARAH KUALA LUMPUR', size: 1.15, y: PLATE.h / 2, track: 0.06}]} pos={[PLATE.x, 0.03, PLATE.z]} rot={FLAT} ready={ready} opacity={0.4} />
      <Pool pos={[HIT_X + 1.4, 0.05, BANK_TOE + 0.3]} size={[5, 3]} color={AMBER} light opacity={0.8 * (prog(T, T_HIT, T_HIT + 0.15) * (1 - prog(T, T_HIT + 0.3, T_HIT + 1.2)))} />
      <group position={[carX(T), 0, carZ(T)]} rotation={[0, carYaw(T), 0]}>
        <Ink geo={g.body} {...HERO} width={2.2} outline={2.8} />
        <Ink geo={g.cabin} {...HERO} width={2.2} outline={2.8} />
        <InkLines segs={g.win} width={1.6} opacity={0.8} color={PAPER} />
        {gk > 0.01 ? <InkLines segs={g.rear} width={2.4} opacity={gk} color={AMBER} fog={false} /> : null}
        {WHEEL_AT.map((p, i) => (
          <group key={i} position={p} rotation={[0, 0, -r]}>
            <Ink geo={g.tyre} tone={0.2} outline={1.2} width={1} />
          </group>
        ))}
      </group>
    </>
  );
};

/** The whole take. `T` = seconds since the hero beat started; `k` = beat opacity. */
export const CrashStage: React.FC<{T: number; k: number}> = ({T, k}) => {
  const keys = useMemo(keysOf, []);
  assertPhysics('tercampak', BODIES, [0, HERO_LEN], {contacts: CONTACTS});
  assertCamera('tercampak', keys, BODIES, [0, HERO_LEN]);
  assertLabels('tercampak', takeStamp(keys), [0, HERO_LEN], sample(keys));
  if (k <= 0) return null;
  const pose = poseAt(T, keys);
  const [a, b] = chipsAt(T);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} />
      </ThreeCanvas>
      <ChipBox box={CHIP_A} k={a.k} text={LINE_A} />
      <ChipBox box={CHIP_B} k={b.k} text={LINE_B} />
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'}}>ILUSTRASI, BUKAN RAKAMAN SEBENAR</div>
    </div>
  );
};

const ChipBox: React.FC<{box: Box; k: number; text: string}> = ({box: b, k, text}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, minHeight: b.h, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, boxSizing: 'border-box', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, padding: '10px 20px', fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: C.ink}}>
      {text}
    </div>
  );

void FAINT;
