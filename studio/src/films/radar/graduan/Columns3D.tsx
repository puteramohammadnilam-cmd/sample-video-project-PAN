// Ink-line 3D column takes for FOKUS 'Graduan kerja bawah kelayakan + kerja terdedah AI' (2 Dis 2026).
// One generic set: a row of columns on a toned floor, height to scale with each value, the value painted on a plate above each
// column, the name on a low sign at its foot, an optional see-through reference plane (e.g. PURATA 27.5%) and a floor label that
// names the unit. The camera dollies along the row. Words that carry a claim are in the chip under the canvas, with SUMBER.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink} from '../../inkline/Ink';
import {box} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
export const CANVAS_TOP = 330;
export const CANVAS_H = 640; // ends y 970; chip under it, clear of the head block (y 1130)
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';

export type Col = {name: string[]; value: number; text: string; amber?: boolean};
export type Chip = {text: string; src: string; from: number; to: number; amber?: boolean};
export type ColumnsSpec = {
  id: string;
  cols: Col[]; // left to right
  scale: number; // metres per unit of value
  len: number; // take length (s)
  keys: TakeKey[];
  chips: Chip[];
  floor: string; // unit label painted on the floor
  ref?: {value: number; label: string};
  ill: string; // small tag over the canvas
  grow?: [number, number]; // columns rise one after another over this span (s)
};

const GAP = 1.7;
const W = 1.0;
export const colX = (s: ColumnsSpec, i: number) => (i - (s.cols.length - 1) / 2) * GAP;
const CHIP: Box = {left: 112, top: 978, w: 856, h: 140};
const ILL: Box = {left: 112, top: CANVAS_TOP + 6, w: 620, h: 34};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const growK = (s: ColumnsSpec, i: number, T: number) => {
  if (!s.grow) return 1;
  const [a, b] = s.grow;
  const step = (b - a) / Math.max(1, s.cols.length);
  return prog(T, a + i * step, a + i * step + 0.9, CAMERA);
};

const bodiesOf = (s: ColumnsSpec): Body[] => s.cols.map((c, i) => ({name: c.name.join(' '), size: [W, c.value * s.scale, W], at: () => ({p: [colX(s, i), 0, 0]})}));

const Scene: React.FC<{s: ColumnsSpec; pose: CamPose; T: number}> = ({s, pose, T}) => {
  const ready = useInkFonts();
  const span = (s.cols.length - 1) * GAP + 6;
  const floor = useMemo(() => box(span + 30, 0.04, 40, -0.04, 0, -6), [span]);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={floor} tone={0.13} edges={false} />
      <Painted w={span} h={1.0} pos={[0, 0.01, 2.6]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: s.floor, size: 0.34, y: 0.5, color: LBL, track: 0.04}]} />
      {s.ref ? (
        <>
          <mesh position={[0, s.ref.value * s.scale, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[span - 2, 2.4]} />
            <meshBasicMaterial color={AMBER} transparent opacity={0.14 * prog(T, 0.8, 1.6, ARRIVE)} depthWrite={false} toneMapped={false} />
          </mesh>
          <Painted w={3.2} h={0.5} pos={[-(span - 2) / 2 + 1.6, s.ref.value * s.scale + 0.3, 1.25]} ready={ready} rows={[{text: s.ref.label, size: 0.3, y: 0.25, color: AMBER, track: 0.03}]} opacity={prog(T, 1.0, 1.6, ARRIVE)} />
        </>
      ) : null}
      {s.cols.map((c, i) => {
        const x = colX(s, i);
        const h = Math.max(0.05, c.value * s.scale * growK(s, i, T));
        const col = box(W, h, W, 0, x, 0);
        const kv = prog(growK(s, i, T), 0.8, 1);
        return (
          <React.Fragment key={c.name.join()}>
            <Ink geo={col} tone={c.amber ? 0.55 : STRUCT.tone} outline={c.amber ? 2.6 : STRUCT.outline} width={c.amber ? 1.5 : STRUCT.width} color={c.amber ? AMBER : STRUCT.color} />
            <Pool pos={[x, 0.01, 0.2]} size={[W + 0.9, W + 1.2]} opacity={0.4} />
            {c.amber ? <Pool pos={[x, 0.012, 0.6]} size={[W + 1.6, 2.2]} opacity={0.3} light color={AMBER} /> : null}
            <Painted w={1.6} h={0.55} pos={[x, h + 0.42, 0]} ready={ready} rows={[{text: c.text, size: 0.4, y: 0.28, color: c.amber ? AMBER : PAPER, track: 0.01}]} opacity={kv} />
            <Painted
              w={1.6}
              h={0.62}
              pos={[x, 0.33, W / 2 + 0.35]}
              ready={ready}
              bg="#141412"
              rows={c.name.map((n, j) => ({text: n, size: 0.2, y: c.name.length === 1 ? 0.31 : 0.19 + j * 0.25, color: c.amber ? AMBER : PAPER, track: 0.01}))}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

const ChipBox: React.FC<{c: Chip; k: number}> = ({c, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: c.amber ? AMBER : C.ink}}>{c.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6}}>{c.src}</div>
      </div>
    </div>
  );

/** One take. `T` = seconds since the take started; `k` = beat opacity. */
export const ColumnsStage: React.FC<{s: ColumnsSpec; T: number; k: number}> = ({s, T, k}) => {
  const bodies = useMemo(() => bodiesOf(s), [s]);
  assertPhysics(s.id, bodies, [0, s.len]);
  assertCamera(s.id, s.keys, bodies, [0, s.len]);
  const sample = (t: number): LabelSample => ({
    tags: [],
    chips: [...s.chips.filter((c) => life(t, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'ill', box: ILL}],
    plates: [],
  });
  assertLabels(s.id, takeStamp(s.keys), [0, s.len], sample);
  if (k <= 0) return null;
  const pose = poseAt(T, s.keys);
  void projector;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene s={s} pose={pose} T={T} />
      </ThreeCanvas>
      {s.chips.map((c) => (
        <ChipBox key={c.text} c={c} k={life(T, c.from, c.to)} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>
        <span style={{background: 'rgba(5,5,5,0.82)', padding: '0 8px'}}>{s.ill}</span>
      </div>
    </div>
  );
};

/** Static still of a take at time T (cover hero). */
export const ColumnsStill: React.FC<{s: ColumnsSpec; T: number}> = ({s, T}) => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene s={s} pose={poseAt(T, s.keys)} T={T} />
    </ThreeCanvas>
  </div>
);
