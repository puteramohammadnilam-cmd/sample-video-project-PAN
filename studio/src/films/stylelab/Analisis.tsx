// Demo 2: sports-analysis drawing on real footage. Story: waterspout off Penang, 22 Dis 2026.
// Facts: the audited RADAR Belalai Air (Kosmo 22 Dis; met.gov.my/pendidikan/fenomena-cuaca; Utusan 7 Jul 2022). Clip: Threads @dedicatedsheep.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {C} from '../../lib/theme';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, life, useT} from './Frame';

const DIR = 'stylelab';
const CLIP = staticFile(`${DIR}/belalai.mp4`);
const GRADE = 'contrast(1.35) brightness(0.9) saturate(1.1)';
const K = 1.5; // 720 px clip to 1080
const TOP = 120; // the clip sits lower so the cloud clears the headline
const FROZEN_AT = 8; // clip second of the frozen picture b8.jpg
const PLAY_S = 2.6;

const ONE = 3.1;
const TWO = 5.0;
const THREE = 7.0;
const SPLIT = 9.6;
const SAFE = 14.2;
const OUT = 17.4;
export const ANALISIS_DUR = OUT + OUTRO_S;

type Pt = [number, number];
// measured on b8.jpg (720 x 1280)
const FUNNEL = ([[250, 425], [288, 490], [317, 540], [338, 590], [360, 641], [377, 684], [392, 727], [404, 780]] as Pt[]).map(([x, y]): Pt => [x * K, y * K + TOP]);
const FOOT = FUNNEL[FUNNEL.length - 1];
/** The funnel's edge, `off` px to one side. */
const edge = (off: number) => {
  const p = FUNNEL.map(([x, y]): Pt => [x + off, y - off * 0.4]);
  return `M${p[0].join(' ')} ` + p.slice(1, -1).map(([x, y], i) => `Q${x} ${y} ${(x + p[i + 2][0]) / 2} ${(y + p[i + 2][1]) / 2}`).join(' ') + ` L${p[p.length - 1].join(' ')}`;
};
/** Hand-drawn ring: a turn and a bit, slightly off itself. */
const ring = (cx: number, cy: number, rx: number, ry: number) =>
  Array.from({length: 64}, (_, i) => {
    const a = -2.2 + (i / 63) * Math.PI * 2.16;
    const g = 1 + 0.05 * Math.sin(a * 1.3) + (i / 63) * 0.05;
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * g).toFixed(1)} ${(cy + Math.sin(a) * ry * g).toFixed(1)}`;
  }).join(' ');

const Pen: React.FC<{d: string; k: number; w?: number; dash?: boolean}> = ({d, k, w = 11, dash}) =>
  k > 0 ? (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} stroke="rgba(5,5,5,0.55)" strokeWidth={w + 8} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? undefined : 1 - k} opacity={dash ? 0 : 1} />
      <path d={d} pathLength={dash ? undefined : 1} stroke={AMBER} strokeWidth={w} strokeDasharray={dash ? '26 22' : 1} strokeDashoffset={dash ? 0 : 1 - k} opacity={dash ? k : 1} />
    </g>
  ) : null;

const Tag: React.FC<{n: number; x: number; y: number; w: number; k: number; title: string; sub: string}> = ({n, x, y, w, k, title, sub}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
      <div style={{background: AMBER, color: C.bg, width: 74, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 56}}>{n}</div>
      <div style={{background: 'rgba(5,5,5,0.92)', padding: '14px 20px 16px', flex: 1}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, letterSpacing: -0.8, color: C.ink}}>{title}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.2, color: '#D8D6CE', marginTop: 6}}>{sub}</div>
      </div>
    </div>
  ) : null;

/** One half of the comparison: the same clip, early and late. */
const Half: React.FC<{right?: boolean; from: number; dur: number; src0: number; rate: number; img: React.CSSProperties; word: string; k: number}> = ({right, from, dur, src0, rate, img, word, k}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{position: 'absolute', left: right ? 545 : 0, top: 440, width: 535, height: 830, overflow: 'hidden', transform: `translateX(${(1 - k) * (right ? 560 : -560)}px)`}}>
      <Sequence from={Math.round(from * fps)} durationInFrames={Math.round(dur * fps)} layout="none">
        <OffthreadVideo muted src={CLIP} trimBefore={Math.round(src0 * fps)} playbackRate={rate} style={{position: 'absolute', filter: GRADE, ...img}} />
      </Sequence>
      <div style={{position: 'absolute', left: right ? 24 : 72, top: 32, background: right ? AMBER : 'rgba(5,5,5,0.9)', color: right ? C.bg : C.ink, padding: '8px 18px', fontFamily: SANS, fontWeight: 800, fontSize: 40}}>{word}</div>
    </div>
  );
};

const HEADS: Head[] = [
  {at: 0, end: PLAY_S + 0.2, lines: ['Belalai air dirakam di', hot('perairan Pulau Pinang.')]},
  {at: PLAY_S + 0.2, end: SPLIT, lines: ['Klip dihentikan:', hot('lihat tiga bahagian ini.')]},
  {at: SPLIT, end: SAFE, lines: ['Dalam klip yang sama,', hot('pusaran semakin pudar.')]},
  {at: SAFE, end: OUT, lines: ['Jangan menghampiri', hot('lokasi belalai air.')]},
];
const VID = 'VIDEO: THREADS @DEDICATEDSHEEP';
const SOURCES: Source[] = [
  {at: 0.6, end: PLAY_S + 0.2, text: `KOSMO, 22 DIS 2026. ${VID}`},
  {at: PLAY_S + 0.2, end: SPLIT, text: `MET.GOV.MY. ${VID}`},
  {at: SPLIT, end: SAFE, text: `MET.GOV.MY. ${VID}`},
  {at: SAFE, end: OUT, text: 'METMALAYSIA MELALUI UTUSAN, 7 JUL 2022'},
];
const CUES: Cue[] = [
  {at: 0.05, sfx: 'g_dive_alt', vol: 0.25},
  {at: PLAY_S, sfx: 'g_cut_photo', vol: 0.45},
  ...[ONE, TWO, THREE].flatMap((a) => [{at: a, sfx: 'g_tick_pen', vol: 0.4}, {at: a + 0.55, sfx: 'g_pin_mark', vol: 0.3}]),
  {at: SPLIT, sfx: 'g_cut_proj', vol: 0.4},
  {at: SPLIT + 1.6, sfx: 'g_pin_mark', vol: 0.3},
  {at: SAFE, sfx: 'g_cut_photo', vol: 0.4},
  {at: SAFE + 0.5, sfx: 'g_tick_pen', vol: 0.4},
];

const picture: React.CSSProperties = {position: 'absolute', left: 0, top: TOP, width: 1080, height: 1920, filter: GRADE};

export const Analisis: React.FC = () => {
  const t = useT();
  const {fps} = useVideoConfig();
  const draw = (a: number, d = 0.7) => prog(t, a, a + d, CAMERA);
  const show = (a: number) => life(t, a, SPLIT, 0.35, 0.15);
  const flash = t >= PLAY_S ? 1 - prog(t, PLAY_S, PLAY_S + 0.25) : 0;
  const zoom = 1 + 0.07 * prog(t, PLAY_S, SPLIT, CAMERA);
  const split = prog(t, SPLIT, SPLIT + 0.45, ARRIVE);
  const safe = t >= SAFE;
  const stillOn = (t >= PLAY_S && t < SPLIT + 0.5) || safe;
  const arrows = prog(t, SAFE + 1.0, SAFE + 1.5, ARRIVE);
  return (
    <LabFrame dur={ANALISIS_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <Sequence durationInFrames={Math.round(PLAY_S * fps)} layout="none">
        <OffthreadVideo muted src={CLIP} trimBefore={Math.round((FROZEN_AT - PLAY_S) * fps)} style={picture} />
      </Sequence>
      {stillOn ? (
        <AbsoluteFill style={{transform: `scale(${safe ? 1.07 - 0.05 * prog(t, SAFE, OUT, CAMERA) : zoom})`, transformOrigin: '42% 55%'}}>
          <Img src={staticFile(`${DIR}/b8.jpg`)} style={picture} />
          <AbsoluteFill style={{background: '#050505', opacity: (safe ? 0.5 : 0.24) * prog(t, PLAY_S, PLAY_S + 0.5)}} />
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            {!safe ? (
              <>
                <Pen d={ring(345, 610, 282, 104)} k={draw(ONE)} />
                <Pen d={edge(-21)} k={draw(TWO)} />
                <Pen d={edge(21)} k={draw(TWO + 0.15)} />
                <Pen d={ring(FOOT[0], FOOT[1] + 6, 92, 46)} k={draw(THREE)} />
              </>
            ) : (
              <>
                <Pen d={ring(FOOT[0], FOOT[1] + 16, 225, 92)} k={prog(t, SAFE + 0.4, SAFE + 0.9)} dash />
                {[[-1, -250], [1, 250]].map(([s, dx]) => (
                  <g key={s} opacity={arrows} transform={`translate(${s * 40 * arrows} 0)`}>
                    <path d={`M${FOOT[0] + dx} ${FOOT[1] + 16} h${s * 110} m${-s * 46} -42 l${s * 46} 42 l${-s * 46} 42`} fill="none" stroke={AMBER} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ))}
              </>
            )}
          </svg>
        </AbsoluteFill>
      ) : null}
      <Tag n={1} x={636} y={700} w={372} k={show(ONE + 0.5)} title="Awan ribut" sub="Pusaran bersambung dengannya." />
      <Tag n={2} x={636} y={960} w={372} k={show(TWO + 0.6)} title="Pusaran" sub="Biasanya bersaiz kecil." />
      <Tag n={3} x={64} y={1060} w={410} k={show(THREE + 0.5)} title="Hujung bawah" sub="Tidak kelihatan jelas dalam klip ini." />
      {t >= SPLIT && !safe ? (
        <>
          <AbsoluteFill style={{background: '#050505', opacity: split}} />
          <Half from={SPLIT} dur={SAFE - SPLIT} src0={13.6} rate={0.5} k={split} word="Saat ke-14" img={{left: -430, top: -938, width: 1262}} />
          <Half right from={SPLIT} dur={SAFE - SPLIT} src0={31} rate={0.5} k={split} word="Saat ke-31" img={{left: -250, top: -560, width: 864}} />
          <div style={{position: 'absolute', left: 535, top: 440, width: 10, height: 830 * split, background: AMBER}} />
          <div style={{position: 'absolute', left: 72, top: 1306, width: 850, opacity: prog(t, SPLIT + 1.5, SPLIT + 1.9, ARRIVE), fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.15, letterSpacing: -0.7, color: C.ink}}>
            Belalai air tidak bertahan lama: {hot('sehingga puluhan minit.')}
          </div>
        </>
      ) : null}
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash * 0.7}} />
    </LabFrame>
  );
};
