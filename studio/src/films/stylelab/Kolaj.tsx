// Demo 1: paper collage on the PAKSI map. Story: BN withdraws support, 21 Dis 2026. Facts: research/bnpullout/bnpullout_facts.md.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, rnd, useT} from './Frame';

const DIR = 'stylelab';
const PAPER = '#F2F0E8';
const INK = '#0D0D0C';
const STEP = 12; // paper moves at 12 pictures a second, like stop motion

const B = 4.6;
const CC = 9.3;
const Q = 14.6;
const OUT = 18.2;
export const KOLAJ_DUR = OUT + OUTRO_S;

/** Small paper wobble that changes four times a second. */
const boil = (t: number, seed: number, amp = 0.35) => (rnd(Math.floor(t * 4) * 13 + seed) - 0.5) * 2 * amp;

/** Torn-edge outline as a clip path; `rough` in px. */
const torn = (w: number, h: number, seed: number, rough: number, inset = 0) => {
  const pts: string[] = [];
  const n = Math.max(6, Math.round(w / 26));
  const m = Math.max(3, Math.round(h / 26));
  const j = (i: number) => inset + rnd(seed + i) * rough;
  for (let i = 0; i <= n; i++) pts.push(`${(w * i) / n}px ${j(i)}px`);
  for (let i = 1; i < m; i++) pts.push(`${w - j(100 + i)}px ${(h * i) / m}px`);
  for (let i = n; i >= 0; i--) pts.push(`${(w * i) / n}px ${h - j(200 + i)}px`);
  for (let i = m - 1; i > 0; i--) pts.push(`${j(300 + i)}px ${(h * i) / m}px`);
  return `polygon(${pts.join(',')})`;
};

type PaperProps = {x: number; y: number; w: number; h: number; rot: number; seed: number; k?: number; from?: [number, number]; color?: string; rough?: number; t: number; children?: React.ReactNode; opacity?: number};
/** One piece of torn paper that is thrown in from `from` as k goes 0 to 1. */
const Paper: React.FC<PaperProps> = ({x, y, w, h, rot, seed, k = 1, from = [0, -300], color = PAPER, rough = 10, t, children, opacity = 1}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, k * 3) * opacity, transform: `translate(${(1 - k) * from[0]}px, ${(1 - k) * from[1]}px) rotate(${rot + (1 - k) * 9 + boil(t, seed)}deg) scale(${1 + (1 - k) * 0.12})`, filter: 'drop-shadow(0 16px 18px rgba(0,0,0,0.55))'}}>
      <div style={{position: 'absolute', inset: -5, background: color === PAPER ? '#CFCBBE' : PAPER, clipPath: torn(w + 10, h + 10, seed + 40, rough)}} />
      <div style={{position: 'absolute', inset: 0, background: color, clipPath: torn(w, h, seed, rough)}}>
        {children}
        <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${staticFile(`${DIR}/grain.png`)})`, backgroundSize: 700, mixBlendMode: 'soft-light', opacity: 0.55}} />
      </div>
    </div>
  ) : null;

const Words: React.FC<{size: number; color?: string; children: React.ReactNode; mono?: boolean}> = ({size, color = INK, children, mono}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', whiteSpace: size > 50 && size < 60 ? 'normal' : 'nowrap', flexDirection: 'column', justifyContent: 'center', padding: '0 34px', fontFamily: mono ? MONO : SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: mono ? 0 : -size * 0.02, color}}>{children}</div>
);

const Person: React.FC<{src: string; h: number; x: number; bottom: number; rot: number; seed: number; t: number; k: number; from: number}> = ({src, h, x, bottom, rot, seed, t, k, from}) =>
  k > 0 ? (
    <Img src={staticFile(`${DIR}/${src}.png`)} style={{position: 'absolute', left: x, top: bottom - h, height: h, transform: `translateX(${(1 - k) * from}px) rotate(${rot + (1 - k) * (from < 0 ? -8 : 8) + boil(t, seed, 0.25)}deg)`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 22px 26px rgba(0,0,0,0.7))'}} />
  ) : null;

const MAP_W = 1625;
const MAP_H = (MAP_W * 2112) / 3072;
const mask = `url(${staticFile('stylelab/my.png')})`;
/** The PAKSI satellite map as the bottom sheet of the collage, Malaysia lit in amber. */
const MapSheet: React.FC<{t: number; dim: number}> = ({t, dim}) => (
  <div style={{position: 'absolute', left: -256, top: 400, width: MAP_W, height: MAP_H, transform: `rotate(${-2 + boil(t, 5, 0.12)}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.8))'}}>
    <div style={{position: 'absolute', inset: -8, background: PAPER, clipPath: torn(MAP_W + 16, MAP_H + 16, 900, 16)}} />
    <div style={{position: 'absolute', inset: 0, clipPath: torn(MAP_W, MAP_H, 940, 14), background: '#111'}}>
      <Img src={staticFile('radar/seasia.jpg')} style={{width: MAP_W, height: MAP_H, filter: 'grayscale(1) contrast(1.15) brightness(1.5)'}} />
      <div style={{position: 'absolute', inset: 0, filter: `drop-shadow(0 0 2px ${AMBER}) drop-shadow(0 0 1px ${AMBER})`, opacity: prog(t, 0.15, 0.6)}}>
        <div style={{position: 'absolute', inset: 0, background: AMBER, opacity: 0.8, maskImage: mask, WebkitMaskImage: mask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: '#050505', opacity: 0.55 * dim}} />
      <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${staticFile(`${DIR}/grain.png`)})`, mixBlendMode: 'overlay', opacity: 0.4}} />
    </div>
  </div>
);

/** Highlighter over the statement: boxes in the crop's own pixels (1259 x 284). */
const MARKS = [
  {x: 978, y: 128, w: 178, at: B + 1.3, d: 0.3},
  {x: 24, y: 178, w: 604, at: B + 1.6, d: 0.7},
];
const DOC_W = 980;
const DOC_K = DOC_W / 1259;

const HEADS: Head[] = [
  {at: 0, end: B, lines: ['BN menarik sokongan', hot('daripada kerajaan.')]},
  {at: B, end: CC, lines: ['BN: tidak lagi menyokong', hot('Kerajaan Perpaduan.')]},
  {at: CC, end: Q, lines: [<>{hot('126')} ahli Parlimen masih</>, 'menyokong PM.']},
  {at: Q, end: OUT, lines: ['Bilakah Dewan Rakyat patut', hot('menguji sokongan ini?')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: B, text: 'SINAR HARIAN, BERNAMA, 21 DIS 2026'},
  {at: B, end: CC, text: 'KENYATAAN BN, 21 DIS, MELALUI ASTRO AWANI'},
  {at: CC, end: Q, text: 'FMT, MALAY MAIL, SAYS, 21 DIS. KIRAAN KENYATAAN SOKONGAN, BUKAN UNDIAN'},
  {at: Q, end: OUT, label: 'FOTO', text: 'WIKIMEDIA COMMONS (TAUFIK; PEJABAT KABINET JEPUN)'},
];
const CUES: Cue[] = [
  {at: 1.15, sfx: 'g_cut_photo', vol: 0.4},
  {at: 1.95, sfx: 'g_cut_folder', vol: 0.3},
  {at: B + 0.1, sfx: 'g_hit_dossier', vol: 0.4},
  {at: B + 1.3, sfx: 'g_tick_pen', vol: 0.4},
  {at: B + 1.7, sfx: 'g_tick_pen', vol: 0.4},
  {at: CC + 0.1, sfx: 'g_cut_photo', vol: 0.4},
  {at: CC + 0.7, sfx: 'g_cut_folder', vol: 0.3},
  {at: CC + 1.7, sfx: 'g_hit_case', vol: 0.4},
  {at: CC + 2.5, sfx: 'g_cut_folder', vol: 0.35},
  {at: CC + 3.3, sfx: 'g_tick_clip', vol: 0.3},
  {at: Q, sfx: 'g_cut_photo', vol: 0.4},
];

export const Kolaj: React.FC = () => {
  const real = useT();
  const t = Math.floor(real * STEP) / STEP;
  const inn = (a: number, d = 0.45) => prog(t, a, a + d, ARRIVE);
  const slap = (a: number) => prog(t, a, a + 0.34, STAMP);
  const gone = (a: number) => 1 - prog(t, a, a + 0.34, LEAVE);
  const zahid = t < Q ? inn(1.1, 0.6) * gone(CC - 0.15) : inn(Q);
  const back = prog(t, B, B + 0.5, CAMERA); // Zahid steps back for the statement
  const last = t >= Q;
  const push = 1 + 0.07 * prog(real, 0, OUT); // the camera itself stays smooth
  const doc = inn(B + 0.1, 0.5) * gone(CC - 0.2);
  const nums = t < Q ? gone(Q - 0.3) : 0;
  return (
    <LabFrame dur={KOLAJ_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <AbsoluteFill style={{background: '#12110F', transform: `scale(${push})`, transformOrigin: '50% 55%'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${staticFile(`${DIR}/grain.png`)})`, mixBlendMode: 'overlay', opacity: 0.5}} />
        <MapSheet t={t} dim={Math.max(back, last ? 1 : 0)} />
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1 + (push - 1) * 1.7}) translateX(${-14 * prog(real, 0, OUT)}px)`, transformOrigin: '50% 60%'}}>
        <Person src="zahid" t={t} seed={11} k={zahid} from={-900} rot={-2} h={last ? 760 : 1010 - 150 * back} x={last ? -70 : -40 - 30 * back} bottom={last ? 1640 : 1640 + 60 * back} />
        <Paper t={t} seed={21} x={470} y={1300} w={530} h={138} rot={2.5} k={inn(1.9) * gone(B - 0.1)} from={[500, 60]}>
          <Words size={42}>Ahmad Zahid Hamidi<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 0, marginTop: 8}}>Pengerusi BN</span></Words>
        </Paper>
        <Paper t={t} seed={31} x={650} y={560} w={352} h={96} rot={-4} color={AMBER} k={inn(2.4) * gone(B - 0.1)} from={[400, -80]}>
          <Words size={44}>Isnin, 21 Dis</Words>
        </Paper>

        <Paper t={t} seed={51} x={50} y={600} w={DOC_W} h={284 * DOC_K + 100} rot={-2} rough={14} color="#FFFFFF" k={doc} from={[200, -900]}>
          <div style={{position: 'absolute', left: 0, top: 50, width: 1259, height: 284, transform: `scale(${DOC_K})`, transformOrigin: '0 0'}}>
            <Img src={staticFile(`${DIR}/kenyataan.png`)} style={{width: 1259, height: 284}} />
            {MARKS.map((m) => (
              <div key={m.y} style={{position: 'absolute', left: m.x, top: m.y, width: m.w * prog(t, m.at, m.at + m.d, CAMERA), height: 48, background: AMBER, mixBlendMode: 'multiply', opacity: 0.85, transform: 'rotate(-0.4deg)'}} />
            ))}
          </div>
        </Paper>
        <Paper t={t} seed={61} x={520} y={968} w={480} h={92} rot={2} color={AMBER} k={inn(B + 0.8) * gone(CC - 0.2)} from={[400, 60]}>
          <Words size={36}>Perenggan 6 kenyataan</Words>
        </Paper>

        <Person src="anwar" t={t} seed={71} k={t < Q ? inn(CC + 0.1, 0.6) : 1} from={1000} rot={last ? 1.5 : 2} h={last ? 760 : 960} x={last ? 500 : 400} bottom={1640} />
        <Paper t={t} seed={81} x={92} y={560} w={430} h={270} rot={-3} k={Math.min(inn(CC + 0.7), nums)} from={[-600, 0]}>
          <Words size={176}><span style={{fontSize: 34, letterSpacing: 0}}>Sebelum</span><span style={{opacity: 1 - 0.6 * prog(t, CC + 2.5, CC + 2.8)}}>156</span></Words>
        </Paper>
        <Paper t={t} seed={91} x={250} y={782} w={330} h={104} rot={5} color={INK} k={Math.min(slap(CC + 1.7), nums)} from={[0, -260]}>
          <Words size={54} color={PAPER}>BN: −30</Words>
        </Paper>
        <Paper t={t} seed={101} x={84} y={900} w={500} h={330} rot={-2} color={AMBER} rough={13} k={Math.min(slap(CC + 2.5), nums)} from={[0, 400]}>
          <Words size={236}><span style={{fontSize: 38, letterSpacing: 0}}>Setakat 22 Dis</span><span>126</span></Words>
        </Paper>
        <Paper t={t} seed={111} x={104} y={1246} w={450} h={104} rot={1.5} k={Math.min(inn(CC + 3.3), nums)} from={[-500, 0]}>
          <Words size={42}>Majoriti mudah: 110</Words>
        </Paper>
        <Paper t={t} seed={121} x={590} y={1350} w={420} h={130} rot={-2} k={Math.min(inn(CC + 1.0), nums)} from={[500, 40]}>
          <Words size={42}>Anwar Ibrahim<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 0, marginTop: 8}}>Perdana Menteri</span></Words>
        </Paper>

        <Paper t={t} seed={131} x={190} y={560} w={700} h={210} rot={-2} color={AMBER} rough={13} k={last ? slap(Q + 0.4) : 0} from={[0, -400]}>
          <Words size={52}>Tarikh sidang semula belum diumumkan.<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 0, marginTop: 10}}>Parlimen.gov.my, 22 Dis</span></Words>
        </Paper>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, #050505 42%)'}} />
    </LabFrame>
  );
};
