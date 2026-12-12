import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Grain} from '../../components/fx';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {PaksiLockup} from '../../components/PaksiLogo';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {FogRig} from './Ink';
import {AMBER, Bridge, CZ, Concourse, DECK_Y, GATE_A, GATE_B, L, LAND, SET, VZ, walker} from './World';

// STYLE TEST ONLY (17 Okt 2026, not for posting): storytelling explainer in ink-line 3D, from the Belltake study.
// v3: one camera angle per sentence with hard cuts (top-down, station cutaway, road level, wide side, high isotype,
// low front), slow pushes only, no line boil (v2 stability rules). v4: engraved hatching, depth fog, more model
// detail, pier reflections, engraved sun, person icons. Story: RTS Link JB to Singapore.
// Facts: 4 km Bukit Chagar to Woodlands North, about 5 min, co-located immigration at the departure station (LTA);
// about 40,000 a day at opening (MyMRT, The Star 18 Ogos 2026); Causeway over 300,000 a day (Malay Mail 2023);
// fare estimate RM15.50 to RM21.70, not final (Loke via NST, Feb 2026; still unannounced 18 Ogos 2026);
// opening moved to Feb 2027 (Malay Mail and FMT, 2 Okt 2026).

export const INK_RTS_S = 33;
const CANVAS_H = 1180;
const FADE = 'linear-gradient(to bottom, black 72%, transparent 92%)';
const CUT = [0, 5, 11, 16, 21, 27, INK_RTS_S]; // one shot per sentence
const GO = 11;
const ARR = 20;
const crossK = (t: number) => prog(t, GO, ARR, CAMERA);
const trainX = (t: number) => -12.5 + 25 * crossK(t);

// ---------- camera: each shot holds one angle and only pushes slowly ----------
const mixV = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const push = (t: number, s: number, a: CamPose, b: CamPose): CamPose => {
  const k = prog(t, CUT[s], CUT[s + 1], CAMERA);
  return {pos: mixV(a.pos, b.pos, k), target: mixV(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
const shotAt = (t: number) => CUT.findIndex((c, i) => t >= c && t < (CUT[i + 1] ?? Infinity));
const SX = SET[0];
const poseAt = (t: number): CamPose => {
  const s = shotAt(t);
  if (s === 0) return push(t, 0, {pos: [22, 36, 0.5], target: [-5, 1, 0.5], fov: 34}, {pos: [21, 34, 0.5], target: [-5, 1, 0.5], fov: 34}); // top-down, north up: JB top, Singapore bottom
  if (s === 1) return push(t, 1, {pos: [SX - 7, 10, 14], target: [SX + 0.3, 0.3, 0], fov: 40}, {pos: [SX - 6, 9, 12.5], target: [SX + 0.3, 0.3, 0], fov: 40}); // cutaway
  if (s === 2) {
    const x = -3 + 0.3 * (trainX(t) + 3); // road level: camera drifts at 0.3x the train
    return {pos: [x, 1.0, 14], target: [x, 3.2, -3], fov: 34};
  }
  if (s === 3) {
    const x = 0.5 * trainX(t) + 1; // wide side from the Singapore end: camera at half the train's speed
    return {pos: [x + 5, 6.5, 36], target: [x, 3, -2], fov: 28};
  }
  if (s === 4) return push(t, 4, {pos: [12, 24, 28], target: [-1, 0, 0], fov: 32}, {pos: [13, 26, 31], target: [-1, 0, 0], fov: 32}); // high isotype
  return push(t, 5, {pos: [9, 2.2, 5], target: [15.5, 5, -3], fov: 32}, {pos: [9.6, 2.4, 4.4], target: [15.5, 5, -3], fov: 32}); // low front
};

// draw-on sweeps left to right in the opening shot only
const drawAt = (t: number) => (x: number) => {
  if (t >= CUT[1]) return 1;
  const a = ((x + 20) / 40) * 1.0 - 0.6;
  return prog(t, a, a + 0.8, ARRIVE);
};

const Scene: React.FC<{t: number; pose: CamPose}> = ({t, pose}) => {
  const s = shotAt(t);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Bridge t={t} trainX={trainX(t)} draw={drawAt(t)} glow={prog(t, GO + 1, GO + 2) * (1 - prog(t, ARR - 1.6, ARR - 0.6))} cars={s === 4 ? 0.25 : 1} sun={s === 2 ? 1 : 0} />
      <Concourse />
    </>
  );
};

// ---------- 2D overlays ----------
type Pt = {x: number; y: number};
/** In for a shot: quick fade in after the cut, gone right at the next cut. */
const inShot = (t: number, a: number, b: number) => prog(t, a, a + 0.3, ARRIVE) * (1 - prog(t, b - 0.2, b, LEAVE));

const Label: React.FC<{p: Pt; k: number; text: string; flag?: string}> = ({p, k, text, flag}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: p.x, top: p.y - (flag ? 150 : 92), opacity: k, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {flag ? <Img src={staticFile(`shared/assets/${flag}`)} style={{width: 76, height: 38, objectFit: 'cover', border: `2px solid ${C.ink}`, marginBottom: 10}} /> : null}
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.ink, whiteSpace: 'nowrap'}}>{text}</div>
      <div style={{width: 2, height: 56 * k, background: C.ink, marginTop: 8}} />
    </div>
  ) : null;

const Lines: React.FC<{k: number; lines: React.ReactNode[]; sub?: string; kicker?: string; size?: number}> = ({k, lines, sub, kicker, size = 76}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 112, width: 856, top: 1100, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
      {kicker ? (
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink, marginBottom: 16}}>
          <span style={{width: 8, height: 28, background: AMBER}} />
          {kicker}
        </div>
      ) : null}
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -2.5, color: C.ink}}>
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      {sub ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: '#D8D7D1', marginTop: 18}}>{sub}</div> : null}
    </div>
  ) : null;

const Readout: React.FC<{t: number}> = ({t}) => {
  const k = inShot(t, GO + 0.2, CUT[4]);
  const c = crossK(t);
  const cell = (label: string, value: number, unit: string) => (
    <div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 8}}>
        <RollingNumber value={value} digits={1} decimals={1} size={84} color={C.ink} />
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, marginBottom: 8}}>{unit}</span>
      </div>
    </div>
  );
  return k > 0 ? (
    <div style={{position: 'absolute', left: 112, top: 296, display: 'flex', gap: 72, opacity: k}}>
      {cell('JARAK', 4 * c, 'km')}
      {cell('MASA', 5 * c, 'minit')}
    </div>
  ) : null;
};

/** Passenger dots through both gate lines, drawn over the cutaway. */
const Walkers: React.FC<{t: number; P: (p: V3) => Pt}> = ({t, P}) => {
  const k = inShot(t, CUT[1], CUT[2]);
  if (k <= 0) return null;
  return (
    <svg width={W} height={CANVAS_H} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      {Array.from({length: 26}, (_, i) => {
        const w = walker(i, t, CUT[1] + 0.5);
        if (!w) return null;
        const p = P(w);
        const fade = 1 - prog(w[0] - SX, 3.2, 4.0); // fades as it steps onto the train
        return (
          <g key={i} opacity={fade} transform={`translate(${p.x} ${p.y})`}>
            <circle cx={0} cy={-26} r={6.5} fill={C.ink} />
            <rect x={-7.5} y={-18} width={15} height={20} rx={6} fill={C.ink} />
          </g>
        );
      })}
    </svg>
  );
};

/** Isotype: one dot is 10,000 people a day. Causeway 30, RTS 4 (amber). */
const Isotype: React.FC<{t: number; P: (p: V3) => Pt}> = ({t, P}) => {
  const k = inShot(t, CUT[4], CUT[5]);
  if (k <= 0) return null;
  const road = Array.from({length: 30}, (_, i) => ({p: P([-7 + (i % 15), LAND + 0.5, CZ + (i < 15 ? -0.45 : 0.45)]), at: CUT[4] + 0.5 + i * 0.05}));
  const rail = Array.from({length: 4}, (_, i) => ({p: P([-4.5 + 3 * i, DECK_Y + 1.0, VZ]), at: CUT[4] + 2.6 + i * 0.3}));
  return (
    <>
      <svg width={W} height={CANVAS_H} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        {road.map(({p, at}, i) => (
          <circle key={`r${i}`} cx={p.x} cy={p.y} r={14 * prog(t, at, at + 0.25, ARRIVE)} fill={C.ink} />
        ))}
        {rail.map(({p, at}, i) => (
          <circle key={`a${i}`} cx={p.x} cy={p.y} r={18 * prog(t, at, at + 0.3, ARRIVE)} fill={AMBER} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 112, top: 1030, opacity: k, display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.ink}}>
        <span style={{width: 24, height: 24, borderRadius: 12, background: C.ink}} />
        SATU TITIK, 10,000 ORANG SEHARI
      </div>
    </>
  );
};

/** Hanging tag with a dashed string to a point in the scene. */
const Tag: React.FC<{t: number; at: number; box: {x: number; y: number; w: number}; anchor: Pt; kicker: string; value: React.ReactNode; foot: string; rot: number}> = ({t, at, box, anchor, kicker, value, foot, rot}) => {
  const k = inShot(t, at, INK_RTS_S + 0.3);
  if (k <= 0) return null;
  const s = prog(t, at + 0.2, at + 1.0, ARRIVE);
  const sx = box.x + box.w / 2;
  const sy = box.y + 190;
  return (
    <>
      <svg width={W} height={CANVAS_H} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <path d={`M${sx} ${sy} L${sx + (anchor.x - sx) * s} ${sy + (anchor.y - sy) * s}`} stroke={C.ink} strokeWidth={2.5} strokeDasharray="10 8" fill="none" />
        {s >= 1 ? <circle cx={anchor.x} cy={anchor.y} r={7} fill={AMBER} /> : null}
      </svg>
      <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, opacity: k, transform: `translateY(${(1 - k) * 20}px) rotate(${rot}deg)`, background: 'rgba(5,5,5,0.94)', border: `3px solid ${C.ink}`, padding: '16px 22px 14px'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 21, letterSpacing: 2, color: C.mid}}>{kicker}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.05, letterSpacing: -1.5, color: AMBER, marginTop: 4}}>{value}</div>
        <div style={{borderTop: `2px dashed ${C.dim}`, marginTop: 10, paddingTop: 8, fontFamily: MONO, fontSize: 19, lineHeight: 1.35, color: C.mid}}>{foot}</div>
      </div>
    </>
  );
};

// ---------- sound: reused library clips only (public/inkline/sfxn, loudness-normalised) ----------
const SFX: [number, string, number][] = [
  [0, 'traffic_flow', 0.22],
  [5, 'crowd_murmur', 0.28],
  ...[7.1, 7.6, 8.2, 8.9, 9.6].map((s): [number, string, number] => [s, 'card_beep', 0.3]),
  [11, 'traffic_flow', 0.35],
  [14, 'passby', 0.55],
  [16.2, 'counter_roll', 0.25],
  [19.3, 'airbrake', 0.45],
  [20.1, 'airport_chime', 0.35],
  [21.5, 'tally', 0.35],
  ...[23.6, 23.9, 24.2, 24.5].map((s): [number, string, number] => [s, 'tick', 0.4]),
  [27.6, 'paper_slide', 0.45],
  [28.6, 'paper_slide', 0.4],
];

export const InkRtsSample: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pose = poseAt(t);
  const P = projector(pose, W, CANVAS_H, 0);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={CANVAS_H} dpr={2} style={{position: 'absolute', left: 0, top: 0, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene t={t} pose={pose} />
      </ThreeCanvas>

      {/* shot 1, top-down */}
      <Label p={P([-4, LAND + 0.4, CZ + 0.9])} k={inShot(t, 1.0, CUT[1])} text="TAMBAK JOHOR" />
      <Label p={P([-4, DECK_Y, VZ - 0.6])} k={inShot(t, 1.3, CUT[1])} text="RTS LINK" />
      {/* shot 2, cutaway at Bukit Chagar */}
      <Walkers t={t} P={P} />
      <Label p={P([SX + GATE_A, 1.0, -2.6])} k={inShot(t, CUT[1] + 0.6, CUT[2])} text="KELUAR MALAYSIA" flag="flag_malaysia_pd.svg" />
      <Label p={P([SX + GATE_B, 1.0, -2.6])} k={inShot(t, CUT[1] + 1.0, CUT[2])} text="MASUK SINGAPURA" flag="flag_singapore_pd.svg" />
      {/* shots 3 and 4, the crossing */}
      <Readout t={t} />
      <Label p={P([L + 0.4, LAND + 4.5, VZ])} k={inShot(t, 18.6, CUT[4])} text="WOODLANDS NORTH" />
      {/* shot 5, isotype */}
      <Isotype t={t} P={P} />
      {/* shot 6, fare and date */}
      <Tag t={t} at={CUT[5] + 0.4} box={{x: 96, y: 300, w: 470}} anchor={P([14.5, DECK_Y + 0.9, VZ])} rot={-2} kicker="TAMBANG ANGGARAN" value={<>RM15.50 hingga<br />RM21.70</>} foot="ANGGARAN LOKE, FEB 2026. BELUM MUKTAMAD." />
      <Tag t={t} at={CUT[5] + 1.4} box={{x: 600, y: 330, w: 390}} anchor={P([L + 0.4, LAND + 4.4, VZ])} rot={2} kicker="DIJANGKA BUKA" value="Feb 2027" foot="LAPORAN 2 OKT 2026" />

      <div style={{position: 'absolute', left: 112, top: 222}}>
        <PaksiLockup height={40} color={C.ink} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 226, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>SAMPEL GAYA</div>

      <Lines k={1 - prog(t, CUT[1] - 0.2, CUT[1], LEAVE)} kicker="RTS LINK" lines={[<>JB ke Singapura</>, <>dalam <span style={{color: AMBER}}>5 minit.</span></>]} size={92} sub="Tren RTS dijangka mula Februari 2027." />
      <Lines k={inShot(t, CUT[1], CUT[2])} lines={[<>Imigresen dua negara</>, <>siap di stesen JB.</>]} />
      <Lines k={inShot(t, CUT[2], CUT[3])} lines={[<>Tren lalu atas selat.</>, <>Tambak masih sesak.</>]} />
      <Lines k={inShot(t, CUT[3], CUT[4])} lines={[<>Bukit Chagar ke</>, <>Woodlands North.</>]} />
      <Lines k={inShot(t, CUT[4], CUT[5])} size={64} lines={[<>Tambak Johor:</>, <>lebih 300,000 sehari.</>, <>RTS bermula <span style={{color: AMBER}}>40,000.</span></>]} />
      <Lines k={inShot(t, CUT[5], INK_RTS_S + 0.3)} lines={[<>Bila patut tambang</>, <>rasmi diumum?</>]} />

      <div style={{position: 'absolute', left: 112, width: 856, top: 1560, fontFamily: MONO, fontSize: 20, lineHeight: 1.4, color: '#A9A8A2'}}>
        SAMPEL GAYA, BUKAN UNTUK SIARAN. SUMBER: LTA, MYMRT, THE STAR (18 OGOS 2026), NST (FEB 2026), MALAY MAIL (2023 DAN 2 OKT 2026), FMT. LUKISAN ILUSTRASI, BUKAN IKUT SKALA.
      </div>
      <Grain opacity={0.07} />

      {SFX.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.round(at * fps)} layout="none">
          <Audio src={staticFile(`inkline/sfxn/${name}.mp3`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
