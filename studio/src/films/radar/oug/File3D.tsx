// Hero of RADAR 'Kes di tandas sekolah, Taman OUG: polis cari seorang lelaki' (2 Dis 2026): an ILUSTRASI case file on a desk, never a
// real police document and never the school or the child. The file lies open; one page turns per row of what police said (and did not
// say), each row read in the chip under the canvas with its SUMBER; BELUM DITAHAN lands as an amber stamp on the last page.
// World in metres: the spine runs along z at x = 0, right pages at +x, the camera looks down from +z, +y.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {DoubleSide} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';
import {readS, wordsOf} from '../sbpkk/Beats';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const SHEET = '#171715';
export const CANVAS_TOP = 330;
export const CANVAS_H = 640; // ends y 970; the chip sits under it, clear of the head block (y 1130)
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';
const r20 = (s: number) => Math.round(s * 20) / 20;

// ---------- what the pages say (same words as the chips) ----------
export type FileRow = {k: string; lines: string[]; chip: string; src: string; amber?: boolean};
const POLICE = 'SUMBER: KETUA POLIS BRICKFIELDS, VIA FMT DAN UTUSAN, 2 DIS';
export const ROWS: FileRow[] = [
  {k: 'SUSPEK, KATA POLIS', lines: ['Lelaki warga Myanmar,', 'kira-kira 33 tahun.'], chip: 'Lelaki warga Myanmar, kira-kira 33 tahun, kata polis.', src: POLICE},
  {k: 'KAITAN DENGAN SEKOLAH', lines: ['Polis belum', 'nyatakan.'], chip: 'Kaitan dengan sekolah: polis belum nyatakan.', src: 'SEMAKAN PAKSI: FMT, UTUSAN, NST, 2 DIS', amber: true},
  {k: 'STATUS DOKUMEN, GAMBAR', lines: ['Belum didedahkan', 'polis.'], chip: 'Status dokumen dan gambar suspek: belum didedahkan polis.', src: 'SEMAKAN PAKSI: FMT, UTUSAN, NST, 2 DIS'},
];
export const STAMP = {text: 'BELUM DITAHAN', chip: 'Belum ditahan, setakat laporan media 2 Dis.', src: 'SEMAKAN PAKSI: FMT, UTUSAN, NST'};

// ---------- timing: cover page, then one turn per row, then the stamp ----------
const TURN = 0.7;
const COVER_HOLD = 1.1;
export const ROW_AT: number[] = ROWS.reduce<number[]>((acc, _, i) => [...acc, i === 0 ? COVER_HOLD + TURN : acc[i - 1] + readS(wordsOf(ROWS[i - 1].chip)) + 0.15 + TURN], []);
const turnAt = (i: number) => ROW_AT[i] - TURN; // page i (0 = cover) turns, revealing row i
export const STAMP_AT = ROW_AT[ROWS.length - 1] + readS(wordsOf(ROWS[ROWS.length - 1].chip)) + 0.4;
export const FILE_S = r20(STAMP_AT + readS(wordsOf(STAMP.chip)) + 1.0);

// ---------- set ----------
const PAGE = {w: 2.0, d: 2.8};
const GAP = 0.006;
const BASE_Y = 0.04;
const N = ROWS.length + 1; // cover + one page per row
const yRight = (i: number) => BASE_Y + (N - 1 - i) * GAP; // page 0 on top of the right stack
const yLeft = (j: number) => BASE_Y + j * GAP; // the j-th page turned lies on top of the ones turned before it
const geo = () => ({
  desk: box(14, 0.04, 10, -0.04, 0.6, 0),
  covers: [box(2.2, 0.03, 3.0, 0, -1.1, 0), box(2.2, 0.03, 3.0, 0, 1.1, 0)],
  tab: box(0.7, 0.03, 0.5, 0, 1.6, -1.75),
  sheet: box(PAGE.w, 0.004, PAGE.d, 0, PAGE.w / 2, 0),
  frame: (() => {
    const w = 1.5;
    const h = 0.46;
    const c = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
    const s: number[] = [];
    c.forEach((p, i) => {
      const q = c[(i + 1) % 4];
      s.push(p[0], 0, p[1], q[0], 0, q[1]);
    });
    return new Float32Array(s);
  })(),
});

// ---------- camera: slow push towards the right page, a little orbit ----------
const keysOf = (): TakeKey[] => [
  {T: 0, pos: [0.5, 3.1, 2.7], target: [0.75, 0, 0.1], fov: 40, name: 'wide'},
  {T: FILE_S, pos: [1.25, 2.75, 2.25], target: [1.0, 0, 0.1], fov: 38, name: 'push'},
];
const BODIES: Body[] = [{name: 'fail', size: [4.4, 0.08, 3.0], at: () => ({p: [0, 0, 0]})}];

// ---------- words: one chip under the canvas, the ILUSTRASI tag over it ----------
const CHIP: Box = {left: 112, top: 978, w: 856, h: 140};
const ILL: Box = {left: 112, top: CANVAS_TOP + 6, w: 560, h: 34};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const chipsAt = (T: number) => [
  ...ROWS.map((r, i) => ({id: r.k, text: r.chip, src: r.src, amber: r.amber, k: life(T, ROW_AT[i], i < ROWS.length - 1 ? ROW_AT[i + 1] - TURN + 0.2 : STAMP_AT)})),
  {id: 'stamp', text: STAMP.chip, src: STAMP.src, amber: true, k: life(T, STAMP_AT + 0.2, FILE_S + 0.4)},
];
const pageQuad = (pt: (p: V3) => {x: number; y: number}, y: number) =>
  [[0, -PAGE.d / 2], [PAGE.w, -PAGE.d / 2], [PAGE.w, PAGE.d / 2], [0, PAGE.d / 2]].map(([x, z]) => pt([x, y, z]));
const sample =
  (keys: TakeKey[]) =>
  (T: number): LabelSample => {
    const pt = projector(poseAt(T, keys), 1080, CANVAS_H, CANVAS_TOP);
    return {
      tags: [],
      chips: [...chipsAt(T).filter((c) => c.k > 0.5).map((c) => ({id: c.id, box: CHIP})), {id: 'ilustrasi', box: ILL}],
      plates: [{id: 'halaman', quad: pageQuad(pt, BASE_Y)}],
    };
  };

// ---------- pages ----------
const pageRows = (i: number) =>
  i === 0
    ? [
        {text: 'FAIL KES', size: 0.13, y: 0.32, color: LBL, track: 0.03},
        {text: 'DICARI POLIS', size: 0.3, y: 0.9, color: AMBER, track: 0.02},
        {text: 'IPD BRICKFIELDS', size: 0.16, y: 1.35, track: 0.02},
        {text: 'KES TANDAS SEKOLAH', size: 0.13, y: 1.75, color: LBL, track: 0.02},
        {text: 'TAMAN OUG, KUALA LUMPUR', size: 0.13, y: 1.98, color: LBL, track: 0.02},
      ]
    : [
        {text: `FAIL KES  ${i} / ${ROWS.length}`, size: 0.1, y: 0.3, color: LBL, track: 0.03},
        {text: ROWS[i - 1].k, size: 0.14, y: 0.75, color: LBL, track: 0.02},
        ...ROWS[i - 1].lines.map((l, j) => ({text: l, size: 0.21, y: 1.15 + j * 0.32, color: ROWS[i - 1].amber ? AMBER : PAPER, track: 0.005})),
      ];

const Page: React.FC<{i: number; T: number; ready: boolean; sheet: ReturnType<typeof geo>['sheet']}> = ({i, T, ready, sheet}) => {
  const a = i < N - 1 ? prog(T, turnAt(i), turnAt(i) + TURN, CAMERA) : 0;
  const y = yRight(i) + (yLeft(i) - yRight(i)) * a;
  return (
    <group position={[0, y, 0]} rotation={[0, 0, Math.PI * a]}>
      <mesh geometry={sheet}>
        <meshBasicMaterial color={SHEET} side={DoubleSide} toneMapped={false} />
      </mesh>
      <InkLines segs={new Float32Array([0, 0.005, -PAGE.d / 2, PAGE.w, 0.005, -PAGE.d / 2, PAGE.w, 0.005, -PAGE.d / 2, PAGE.w, 0.005, PAGE.d / 2, PAGE.w, 0.005, PAGE.d / 2, 0, 0.005, PAGE.d / 2])} width={1.2} opacity={0.6} color={PAPER} />
      <Painted w={PAGE.w - 0.1} h={PAGE.d - 0.1} pos={[PAGE.w / 2, 0.006, 0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={pageRows(i)} />
    </group>
  );
};

const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const g = useMemo(geo, []);
  const ready = useInkFonts();
  const ks = prog(T, STAMP_AT, STAMP_AT + 0.22, ARRIVE);
  const top = yRight(N - 1) + 0.012;
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.desk} tone={0.13} edges={false} />
      <Pool pos={[0.6, 0.002, 0]} size={[7, 5]} opacity={0.18} light color={AMBER} />
      <Pool pos={[0, 0.003, 0.15]} size={[5.2, 3.6]} opacity={0.4} />
      {g.covers.map((c, i) => (
        <Ink key={i} geo={c} tone={0.34} outline={1.6} width={1} color={PAPER} />
      ))}
      <Ink geo={g.tab} tone={0.34} outline={1.2} width={1} color={PAPER} />
      {Array.from({length: N}, (_, i) => (
        <Page key={i} i={i} T={T} ready={ready} sheet={g.sheet} />
      ))}
      {ks > 0 ? (
        <group position={[1.0, top, 0.62]} rotation={[0, 0.06, 0]} scale={1.15 - 0.15 * ks}>
          <InkLines segs={g.frame} width={3} opacity={ks} color={AMBER} />
          <Painted w={1.44} h={0.4} pos={[0, 0.001, 0]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: STAMP.text, size: 0.24, y: 0.2, color: AMBER, track: 0.03}]} opacity={ks} />
        </group>
      ) : null}
    </>
  );
};

const ChipBox: React.FC<{b: Box; k: number; text: string; src: string; amber?: boolean}> = ({b, k, text, src, amber}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: b.left, top: b.top, width: b.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: b.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: amber ? AMBER : C.ink}}>{text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 19, letterSpacing: 1, lineHeight: 1.25, color: LBL, marginTop: 8}}>{src}</div>
      </div>
    </div>
  );

/** The whole take. `T` = seconds since the beat started; `k` = beat opacity. */
export const FileStage: React.FC<{T: number; k: number}> = ({T, k}) => {
  const keys = useMemo(keysOf, []);
  assertPhysics('oug', BODIES, [0, FILE_S]);
  assertCamera('oug', keys, BODIES, [0, FILE_S]);
  assertLabels('oug', takeStamp(keys), [0, FILE_S], sample(keys));
  if (k <= 0) return null;
  const pose = poseAt(T, keys);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 200}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} />
      </ThreeCanvas>
      {chipsAt(T).map((c) => (
        <ChipBox key={c.id} b={CHIP} k={c.k} text={c.text} src={c.src} amber={c.amber} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>
        <span style={{background: 'rgba(5,5,5,0.82)', padding: '0 8px'}}>ILUSTRASI. BUKAN DOKUMEN POLIS SEBENAR</span>
      </div>
    </div>
  );
};
export const FILE_CUES = {turns: ROWS.map((_, i) => turnAt(i)), stamp: STAMP_AT};
