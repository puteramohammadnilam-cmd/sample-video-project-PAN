// Second 3D take for FOKUS graduan (2 Dis 2026), advisor MUST 3-7: NOT a second row of columns (same shape would read as the same
// unit as the % table). A floor ruler from 0 to 1 (ILO 2025 gen-AI exposure index, as used in an UNOFFICIAL chart by a UMT lecturer),
// five job signs standing at their score. The caveat (tidak rasmi, terdedah tidak bermaksud kerja hilang) holds for the whole take.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';
import {CANVAS_H, CANVAS_TOP, Chip} from './Columns3D';
import {readS, wordsOf} from '../sbpkk/Beats';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';
const r20 = (s: number) => Math.round(s * 20) / 20;

const X0 = -7;
const LEN = 14; // metres for the 0 to 1 scale
const xAt = (v: number) => X0 + LEN * v;
type Job = {name: string[]; v: number; z: number; y: number};
export const JOBS: Job[] = [
  {name: ['PENGIMPAL'], v: 0.13, z: -1.0, y: 1.3},
  {name: ['JURUELEKTRIK'], v: 0.19, z: -3.2, y: 2.3},
  {name: ['PEMBANGUN', 'PERISIAN'], v: 0.53, z: -1.0, y: 1.3},
  {name: ['PEMBANGUN WEB'], v: 0.6, z: -3.2, y: 2.3},
  {name: ['PENGANALISIS', 'KEWANGAN'], v: 0.62, z: -5.4, y: 3.3},
];
const PLATE = {w: 2.5, h: 0.95};

// ---------- timing ----------
export const LINES = {
  a: 'ICT paling rendah, 12.1%. Tapi carta lain tunjuk kerja seperti pembangun web antara paling terdedah kepada AI.',
  b: 'Kerja tukang mahir seperti juruelektrik dan pengimpal paling kurang terdedah.',
  c: 'Dua data berbeza. Terdedah belum tentu hilang kerja.',
};
const SRC = 'SUMBER: CARTA PENSYARAH UMT, INDEKS ILO 2025, VIA SAYS';
const A_AT = 1.2;
const B_AT = A_AT + readS(wordsOf(LINES.a)) + 0.3;
const C_AT = B_AT + readS(wordsOf(LINES.b)) + 0.3;
export const RULER_S = r20(C_AT + readS(wordsOf(LINES.c)) + 1.0);
export const RULER_CUES = {a: A_AT, b: B_AT, c: C_AT};
const CHIPS: Chip[] = [
  {text: LINES.a, src: SRC, from: A_AT, to: B_AT},
  {text: LINES.b, src: SRC, from: B_AT, to: C_AT},
  {text: LINES.c, src: 'KPT KIRA IKUT BIDANG PENGAJIAN. CARTA KIRA IKUT PEKERJAAN', from: C_AT, to: RULER_S + 0.4, amber: true},
];
const CAVEAT = 'CARTA TIDAK RASMI OLEH PENSYARAH UMT, GUNA INDEKS ILO 2025. SKALA 0 HINGGA 1, BUKAN PERATUS.';

// ---------- camera: high end with line a (web dev), low end with line b (trades), then back to the whole scale ----------
const keys: TakeKey[] = [
  {T: 0, pos: [2.8, 3.7, 7.2], target: [1.3, 2.0, -3.0], fov: 42, name: 'high wide'},
  {T: B_AT - 1.0, pos: [1.9, 3.3, 5.8], target: [1.1, 2.1, -3.2], fov: 40, name: 'high end'},
  {T: B_AT + 1.8, pos: [-7.4, 2.9, 6.4], target: [-5.9, 1.4, -2.0], fov: 38, name: 'low end'},
  {T: C_AT - 0.2, pos: [-6.8, 3.0, 6.6], target: [-5.3, 1.45, -2.0], fov: 38, name: 'low hold'},
  {T: RULER_S, pos: [-1.6, 4.6, 10.4], target: [-1.2, 1.8, -2.6], fov: 50, name: 'whole'},
];
const BODIES: Body[] = JOBS.map((j) => ({name: j.name.join(' '), size: [PLATE.w, j.y + PLATE.h / 2, 0.3], at: () => ({p: [xAt(j.v), 0, j.z]})}));

const CHIP: Box = {left: 112, top: 900, w: 856, h: 210};
const CAV: Box = {left: 112, top: 340, w: 540, h: 100};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const sample = (T: number): LabelSample => ({
  tags: [],
  chips: [...CHIPS.filter((c) => life(T, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'caveat', box: CAV}],
  plates: [],
});

const geo = () => {
  const ticks: number[] = [];
  [0, 0.25, 0.5, 0.75, 1].forEach((v) => ticks.push(xAt(v), 0.03, 0.5, xAt(v), 0.03, -0.5));
  const leads: number[] = [];
  JOBS.forEach((j) => leads.push(xAt(j.v), 0.03, 0, xAt(j.v), 0.03, j.z));
  return {
    floor: box(60, 0.04, 40, -0.04, 0, -6),
    strip: box(LEN, 0.03, 0.9, 0, 0, 0),
    ticks: new Float32Array(ticks),
    leads: new Float32Array(leads),
    posts: JOBS.map((j) => box(0.12, j.y - PLATE.h / 2, 0.12, 0, xAt(j.v), j.z)),
    plates: JOBS.map((j) => box(PLATE.w, PLATE.h, 0.06, j.y - PLATE.h / 2, xAt(j.v), j.z)),
  };
};

const Scene: React.FC<{pose: CamPose}> = ({pose}) => {
  const g = useMemo(geo, []);
  const ready = useInkFonts();
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.floor} tone={0.13} edges={false} />
      <Ink geo={g.strip} tone={0.3} outline={1.6} width={1} color={PAPER} />
      <InkLines segs={g.ticks} width={2} opacity={0.9} color={PAPER} />
      <InkLines segs={g.leads} width={1.4} opacity={0.7} dash={2} color={LBL} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <Painted key={v} w={1.2} h={0.6} pos={[xAt(v), 0.04, 1.0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: String(v), size: 0.42, y: 0.3, color: PAPER}]} />
      ))}
      <Painted w={9} h={0.7} pos={[0, 0.04, 2.0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'INDEKS PENDEDAHAN AI (ILO), 0 HINGGA 1', size: 0.36, y: 0.35, color: LBL, track: 0.03}]} />
      <Painted w={4.6} h={0.5} pos={[xAt(0) + 2.3, 0.04, 2.7]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'KURANG TERDEDAH', size: 0.3, y: 0.25, color: LBL, track: 0.03}]} />
      <Painted w={4.6} h={0.5} pos={[xAt(1) - 2.3, 0.04, 2.7]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'LEBIH TERDEDAH', size: 0.3, y: 0.25, color: AMBER, track: 0.03}]} />
      {JOBS.map((j, i) => {
        const hot = j.v >= 0.5;
        return (
          <React.Fragment key={j.name.join()}>
            <Ink geo={g.posts[i]} tone={0.5} outline={1.2} width={1} color={PAPER} />
            <Ink geo={g.plates[i]} tone={0.3} outline={hot ? 2.4 : 1.6} width={1} color={hot ? AMBER : STRUCT.color} />
            <Painted
              w={PLATE.w - 0.1}
              h={PLATE.h - 0.1}
              pos={[xAt(j.v), j.y, j.z + 0.04]}
              ready={ready}
              bg="#141412"
              rows={[...j.name.map((n, k) => ({text: n, size: 0.22, y: j.name.length === 1 ? 0.25 : 0.16 + k * 0.24, color: PAPER, track: 0.01})), {text: j.v.toFixed(2), size: 0.3, y: 0.66, color: hot ? AMBER : PAPER}]}
            />
            <Pool pos={[xAt(j.v), 0.01, j.z + 0.3]} size={[PLATE.w, 1.2]} opacity={0.35} />
            <mesh position={[xAt(j.v), 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.18, 24]} />
              <meshBasicMaterial color={hot ? AMBER : PAPER} toneMapped={false} />
            </mesh>
          </React.Fragment>
        );
      })}
    </>
  );
};

/** The take. `T` = seconds since it started; `k` = beat opacity. */
export const RulerStage: React.FC<{T: number; k: number}> = ({T, k}) => {
  assertPhysics('graduan-ruler', BODIES, [0, RULER_S]);
  assertCamera('graduan-ruler', keys, BODIES, [0, RULER_S]);
  assertLabels('graduan-ruler', takeStamp(keys), [0, RULER_S], sample);
  if (k <= 0) return null;
  const pose = poseAt(T, keys);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: CAV.left, top: CAV.top, width: CAV.w, boxSizing: 'border-box', background: 'rgba(5,5,5,0.88)', border: `2px dashed ${AMBER}`, padding: '8px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: AMBER}}>
        {CAVEAT}
      </div>
      {CHIPS.map((c) => {
        const kc = life(T, c.from, c.to);
        return kc <= 0 ? null : (
          <div key={c.text} style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: kc, transform: `translateY(${(1 - kc) * 10}px)`}}>
            <div style={{boxSizing: 'border-box', minHeight: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.12, color: c.amber ? AMBER : C.ink}}>{c.text}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6}}>{c.src}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
