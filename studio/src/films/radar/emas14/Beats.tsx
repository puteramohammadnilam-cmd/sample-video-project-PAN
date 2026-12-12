// On-screen layers for RADAR Emas (22 Nov 2026). Hero family X-RAY: a schematic airport-scanner panel (dark, mono), shoes with bars lit
// (Padang), then plain outline torsos with bars under clothes (Banjarmasin case B), then the real press-conference photo with the totals.
// Every string traces to research/radar_emas14_facts.md. No realistic body, no names or initials, no airline.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {FPS} from '../../../lib/theme';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export {life, wordsOf};
const SOFT = '#D6D4CB';
const LINE = '#8C9690';
const PANEL_W = 788;
const PANEL_TOP = 580;
const PANEL_H = 440;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const sub: React.CSSProperties = {fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.15, color: SOFT};
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- strings ----------
export const T_PDG = {
  kick: 'BANDARA MINANGKABAU, PADANG, 12 NOV', // C: Padang case, 12 Nov
  said: <>Empat batang {amber('disyaki emas')} dalam kasut.</>,
  words: 'Empat batang disyaki emas dalam kasut. Lelaki Malaysia, 34 tahun. Penerbangan ke Malaysia.',
  sub: 'Lelaki Malaysia, 34 tahun. Penerbangan ke Malaysia.',
  tag: '4 BATANG, KIRA-KIRA 4 KG',
};
export const T_BJM = {
  kick: 'BANDARA SYAMSUDIN NOOR, BANJARMASIN, 12 NOV', // B
  said: <>17 batang {amber('emas')} dalam seluar pendek dan baju dalam.</>,
  words: '17 batang emas dalam seluar pendek dan baju dalam. Tiga orang. Ditutup pakaian luar.',
  sub: 'Tiga orang. Ditutup pakaian luar.',
  tag: '17 BATANG, 17.6 KG',
};
export const T_TOT = {
  kick: 'JUMLAH TIGA KES',
  a: <>{amber('25.8 kg')} ditahan, Rp62.5 bilion.</>,
  aSub: '17.6 kg disahkan emas, 8.2 kg lagi disyaki. Kira-kira RM14 juta, kata FMT.',
  aWords: '25.8 kg ditahan, Rp62.5 bilion. 17.6 kg disahkan emas, 8.2 kg lagi disyaki. Kira-kira RM14 juta, kata FMT.',
  credit: 'FOTO: SIDANG MEDIA BEA CUKAI, 16 NOV. HUMAS BEA CUKAI MELALUI INFOPUBLIK',
};

// reading time: the said line and its sub at about 3 words a second (kicker and tag are labels, read in passing)
const readS = (words: number, extra = 1.0) => Math.round((words / 3 + extra) * 20) / 20;
export const S1 = Math.max(5.4, readS(wordsOf(T_PDG.words)));
export const S2 = Math.max(5.6, readS(wordsOf(T_BJM.words)));
export const S3 = readS(wordsOf(T_TOT.aWords), 0.5);
export const HERO_S = Math.round((S1 + S2 + S3) * 20) / 20;
export const SCAN_SFX = 'bil/sfxn/scan.mp3'; // hero sound outside the sound kit

// ---------- the scanner panel ----------
const Panel: React.FC<{T: number; len: number; children: React.ReactNode; tag: string; tagAt: number; sweepFrom: number}> = ({T, len, children, tag, tagAt, sweepFrom}) => {
  const k = life(T, 0, len, 0.35, 0.3);
  const sw = prog(T, sweepFrom, sweepFrom + 1.8, ARRIVE);
  const tg = prog(T, tagAt, tagAt + 0.4, ARRIVE);
  const grid = Array.from({length: 9}, (_, i) => i);
  return (
    <div style={{position: 'absolute', left: X0, top: PANEL_TOP, width: PANEL_W, height: PANEL_H, background: 'rgba(6,9,8,0.94)', border: `3px solid ${LINE}`, boxSizing: 'border-box', overflow: 'hidden', opacity: k}}>
      {grid.map((i) => (
        <div key={i} style={{position: 'absolute', left: (i + 1) * 78, top: 0, width: 1, height: PANEL_H, background: '#1B2420'}} />
      ))}
      <div style={{position: 'absolute', left: 0, top: PANEL_H / 2, width: PANEL_W, height: 1, background: '#1B2420'}} />
      <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: LBL}}>X-RAY, ILUSTRASI</div>
      {children}
      <div style={{position: 'absolute', left: 0, top: 0, width: 4, height: PANEL_H, background: AMBER, transform: `translateX(${sw * (PANEL_W - 4)}px)`, opacity: sw > 0 && sw < 1 ? 0.9 : 0}} />
      <div style={{position: 'absolute', right: 18, top: 10, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, background: AMBER, color: '#050505', padding: '4px 12px', ...rise(tg, 8)}}>{tag}</div>
    </div>
  );
};

const lit = (T: number, x: number, from: number) => prog(T, from + (x / PANEL_W) * 1.8, from + (x / PANEL_W) * 1.8 + 0.3, ARRIVE);

const Shoe: React.FC<{flip?: boolean; T: number; x: number; from: number}> = ({flip, T, x, from}) => {
  const on = lit(T, x + 190, from);
  return (
    <svg width={375} height={212} viewBox="0 0 300 170" style={{position: 'absolute', left: x, top: 120, transform: flip ? 'scaleX(-1)' : undefined}}>
      <path d="M14 126 L14 74 Q14 62 28 60 L112 52 Q132 50 150 70 L202 90 Q272 98 284 122 L284 140 Q284 148 274 148 L26 148 Q14 148 14 136 Z" fill="none" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M14 128 L284 128" stroke={LINE} strokeWidth={2} />
      <g opacity={on}>
        <rect x={44} y={88} width={56} height={12} rx={2} fill={AMBER} />
        <rect x={44} y={106} width={56} height={12} rx={2} fill={AMBER} />
      </g>
    </svg>
  );
};

const Torso: React.FC<{T: number; x: number; from: number; bars: number}> = ({T, x, from, bars}) => {
  const on = lit(T, x + 125, from);
  const upper = Math.ceil(bars / 2);
  const row = (n: number, y: number) =>
    Array.from({length: n}, (_, i) => <rect key={`${y}-${i}`} x={50 + (i % 3) * 32 - (n === 2 ? -16 : 0)} y={y} width={28} height={12} rx={2} fill={AMBER} />);
  return (
    <svg width={250} height={337} viewBox="0 0 200 270" style={{position: 'absolute', left: x, top: 70}}>
      <circle cx={100} cy={26} r={20} fill="none" stroke={LINE} strokeWidth={3} />
      <path d="M38 80 Q38 62 68 56 L132 56 Q162 62 162 80 L168 170 L150 172 L146 250 L54 250 L50 172 L32 170 Z" fill="none" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M50 172 L150 172" stroke={LINE} strokeWidth={2} />
      <g opacity={on}>
        {row(upper, 88)}
        {row(bars - upper, 190)}
      </g>
    </svg>
  );
};

const Lines: React.FC<{T: number; len: number; kicker: string; node: React.ReactNode; subText: string}> = ({T, len, kicker, node, subText}) => {
  const v = life(T, 0.05, len, 0.3, 0.25);
  const s = life(T, 0.9, len, 0.3, 0.25);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, width: 820, ...kick, opacity: v}}>{kicker}</div>
      <div style={{position: 'absolute', left: X0, top: 450, width: 830, ...said, ...rise(v)}}>{node}</div>
      <div style={{position: 'absolute', left: X0, top: 1030, width: 800, ...sub, ...rise(s, 8)}}>{subText}</div>
    </>
  );
};

const Padang: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, S1, 0.1, 0.1);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Lines T={T} len={S1} kicker={T_PDG.kick} node={T_PDG.said} subText={T_PDG.sub} />
      <Panel T={T} len={S1} tag={T_PDG.tag} tagAt={2.8} sweepFrom={0.7}>
        <Shoe T={T} x={8} from={0.7} />
        <Shoe T={T} x={405} from={0.7} flip />
      </Panel>
    </div>
  );
};

const Banjarmasin: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, S2, 0.1, 0.1);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Lines T={T} len={S2} kicker={T_BJM.kick} node={T_BJM.said} subText={T_BJM.sub} />
      <Panel T={T} len={S2} tag={T_BJM.tag} tagAt={3.0} sweepFrom={0.7}>
        <Torso T={T} x={12} from={0.7} bars={6} />
        <Torso T={T} x={269} from={0.7} bars={5} />
        <Torso T={T} x={526} from={0.7} bars={6} />
      </Panel>
    </div>
  );
};

const PHOTO_H = 300;
const Totals: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, S3, 0.3, 0.3);
  if (k <= 0) return null;
  const ph = prog(T, 0.2, 0.8, ARRIVE);
  const a = life(T, 0.1, S3, 0.3, 0.25);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: X0, top: 412, width: 820, ...kick, opacity: k}}>{T_TOT.kick}</div>
      <div style={{position: 'absolute', left: X0, top: 450, width: 830, ...said, ...rise(a)}}>{T_TOT.a}</div>
      <div style={{position: 'absolute', left: X0, top: PANEL_TOP, width: PANEL_W, height: PHOTO_H, overflow: 'hidden', border: '3px solid #3A3A38', boxSizing: 'border-box', opacity: ph * k}}>
        <Img src={staticFile('radar/emas14/press_conf.jpg')} style={{width: PANEL_W, height: 527, marginTop: -40, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: PANEL_TOP + PHOTO_H + 10, width: 800, ...kick, fontSize: 22, lineHeight: 1.25, opacity: ph * k}}>{T_TOT.credit}</div>
      <div style={{position: 'absolute', left: X0, top: 972, width: 800, ...sub, ...rise(a, 8)}}>{T_TOT.aSub}</div>
    </div>
  );
};

export const AT_B = S1;
export const AT_C = S1 + S2;

export const HeroBeat: React.FC<{T: number}> = ({T}) => {
  const open = life(T, 0, HERO_S, 0.4, 0.3);
  if (open <= 0) return null;
  return (
    <>
      <Padang T={T} />
      <Banjarmasin T={T - AT_B} />
      <Totals T={T - AT_C} />
      <Sequence from={Math.round(0.7 * FPS)} durationInFrames={FPS * 2}>
        <Audio src={staticFile(SCAN_SFX)} volume={0.3} />
      </Sequence>
    </>
  );
};
