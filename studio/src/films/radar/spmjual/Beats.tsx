// Beats for RADAR 'Kertas SPM bocor dijual? Polis tidak tolak kemungkinan' (post Thu 3 Dis 2026 afternoon), follow-up to FOKUS
// spmbocor2. Facts research/radar_spmjual_facts.md: Ketua Polis Perak Mohd Alwi Zainal Abidin, Sungkai 3 Dis ("Kita tidak menafikan
// kemungkinan itu (dijual)" FMT; "Sebarang keputusan kena tunggu siasatan nanti" Sinar; suspect 3 "obtained the papers from the first
// suspect" Star). RM500 = two anonymous Threads claims via Kosmo 13:32, NOT confirmed: shown only as REAKSI NETIZEN, BUKAN BUKTI.
// KPM 1 Dis: obtaining, keeping or spreading classified exam documents may be acted on under OSA 1972 (Kosmo 1 Dis 3.04 ptg).
// Candidates are minors: nothing suggests any candidate is a criminal; no names, schools or handles.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;

export const S = {
  head1: 'Polis tak tolak kemungkinan',
  head2: 'kertas SPM yang bocor dijual.',
  head3: 'Polis: keputusan tunggu siasatan.',
  brief: 'Ketua Polis Perak, Khamis 3 Dis.',
};

// ---------- 1. the police chief, his two lines ----------
export const COP = {
  kick: 'KETUA POLIS PERAK, SUNGKAI, 3 DIS',
  name: 'Datuk Mohd Alwi Zainal Abidin. Ditanya sama ada kertas itu dijual:',
  q1: '"Kita tidak menafikan kemungkinan itu (dijual)."',
  q2: '"Sebarang keputusan kena tunggu siasatan nanti."',
};
const CB = 0.6 + readS(wordsOf(COP.q1)) + 0.3;
export const COP_S = r20(CB + readS(wordsOf(COP.q2)) + 1.3);
export const COP_CUES = {q2: CB};
export const CopBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, COP_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(COP.kick)}
      <div style={{position: 'absolute', left: X, top: 460, width: 300, height: 242, overflow: 'hidden', outline: `3px solid ${INK}`, ...rise(prog(T, 0.2, 0.6, ARRIVE))}}>
        <Img src={staticFile('radar/spmjual/alwi.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.04 * prog(T, 0, COP_S, ARRIVE)})`}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 710, fontFamily: MONO, fontWeight: 600, fontSize: 22, color: LBL}}>GAMBAR: SIDANG MEDIA 2 DIS, ASTRO AWANI</div>
      <div style={{position: 'absolute', left: 440, top: 470, width: 490, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 34)}}>{COP.name}</div>
      <div style={{position: 'absolute', left: X, top: 770, width: W, ...big(prog(T, 0.6, 1.0, ARRIVE), AMBER, 46)}}>{COP.q1}</div>
      <div style={{position: 'absolute', left: X, top: 900, width: W, ...big(prog(T, CB, CB + 0.4, ARRIVE), INK, 40)}}>{COP.q2}</div>
      {src('SUMBER: PETIKAN 1 FMT, PETIKAN 2 SINAR HARIAN, KEDUA-DUA 3 DIS', 1040, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 2. hero: the trade chain, each link stamped by what is confirmed ----------
type Link = {what: string; detail: string; stamp: string; kind: 'ok' | 'said' | 'open'};
const LINKS: Link[] = [
  {what: 'Bilik kebal, Ipoh', detail: 'Penyelia masuk seorang diri', stamp: 'DISAHKAN LP', kind: 'ok'},
  {what: 'Telefon', detail: 'Gambar kertas diambil, ikut CCTV', stamp: 'KATA LP', kind: 'ok'},
  {what: 'Suspek ketiga', detail: 'Kawan suspek 1, dapat kertas daripadanya', stamp: 'KATA POLIS', kind: 'said'},
  {what: 'Tular di Threads', detail: 'Siapa hantar belum dinyatakan', stamp: 'TULAR', kind: 'said'},
  {what: 'Dijual?', detail: 'Dakwaan RM500 satu set', stamp: 'BELUM DISAHKAN', kind: 'open'},
];
const STEP = 1.55;
export const CHAIN_S = r20(0.6 + LINKS.length * STEP + 2.2);
export const CHAIN_CUES = LINKS.map((_, i) => 0.6 + i * STEP);
const ROW = 112;
export const ChainBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CHAIN_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('DARI BILIK KEBAL KE TELEFON ANDA')}
      {LINKS.map((l, i) => {
        const at = CHAIN_CUES[i];
        const p = prog(T, at, at + 0.45, ARRIVE);
        const st = prog(T, at + 0.55, at + 0.75, ARRIVE);
        const top = 500 + i * ROW;
        const open = l.kind === 'open';
        const col = open ? AMBER : l.kind === 'said' ? LBL : INK;
        const line = i < LINKS.length - 1 ? prog(T, at + 0.6, at + STEP, CAMERA) : 0;
        return (
          <React.Fragment key={l.what}>
            {i < LINKS.length - 1 && i !== 2 ? <div style={{position: 'absolute', left: X + 22, top: top + 70, width: 4, height: (ROW - 70) * line, background: LINKS[i + 1].kind === 'open' ? AMBER : EDGE}} /> : null}
            {i === 2 ? <div style={{position: 'absolute', left: X + 10, top: top + 66, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: LBL, opacity: line}}>?</div> : null}
            <div style={{position: 'absolute', left: X, top, width: W, height: 70, boxSizing: 'border-box', border: `${open ? 3 : 2}px ${open ? 'dashed' : 'solid'} ${open ? AMBER : EDGE}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', padding: '0 190px 0 18px', gap: 16, ...rise(p)}}>
              <div style={{width: 16, height: 16, borderRadius: 8, background: col, flex: '0 0 auto'}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: col, flex: '0 0 auto'}}>{l.what}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 25, lineHeight: 1.05, color: LBL, flex: '1 1 auto'}}>{l.detail}</div>
            </div>
            <div style={{position: 'absolute', right: 1080 - X - W - 6, top: top - 14, transform: `rotate(-4deg) scale(${1.25 - 0.25 * st})`, opacity: st, border: `3px solid ${open ? AMBER : l.kind === 'said' ? LBL : INK}`, padding: '2px 10px', background: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: open ? AMBER : l.kind === 'said' ? LBL : INK}}>{l.stamp}</div>
          </React.Fragment>
        );
      })}
      {src('SUMBER: LP, SIDANG MEDIA 2 DIS. POLIS PERAK VIA THE STAR, FMT, 3 DIS. RM500: DAKWAAN THREADS VIA KOSMO', 1072, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 3. the RM500 claim, labelled for what it is ----------
export const NET = {
  kick: 'REAKSI NETIZEN, BUKAN BUKTI',
  a: 'Satu akaun tanpa nama dakwa nampak chat yang tawar RM500 satu kertas.',
  b: 'Satu lagi dakwa RM500 untuk langganan. Dua dakwaan ini tidak sama, dan tiada bukti ditunjukkan.',
  c: 'Polis dan Lembaga Peperiksaan belum sahkan sebarang jual beli.',
};
const NB = 0.5 + readS(wordsOf(NET.a)) + 0.2;
const NC = NB + readS(wordsOf(NET.b)) + 0.2;
export const NET_S = r20(NC + readS(wordsOf(NET.c)) + 1.3);
export const NET_CUES = {c: NC};
const Bubble: React.FC<{top: number; text: string; k: number}> = ({top, text, k}) => (
  <div style={{position: 'absolute', left: X, top, width: W, boxSizing: 'border-box', border: `2px dashed ${LBL}`, borderRadius: 18, background: 'rgba(20,20,18,0.95)', padding: '14px 22px', fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: INK, ...rise(k)}}>{text}</div>
);
export const NetBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, NET_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 406, display: 'inline-block', border: `3px solid ${AMBER}`, padding: '4px 12px', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>{NET.kick}</div>
      <Bubble top={470} text={NET.a} k={prog(T, 0.4, 0.8, ARRIVE)} />
      <Bubble top={640} text={NET.b} k={prog(T, NB, NB + 0.4, ARRIVE)} />
      <div style={{position: 'absolute', left: X, top: 830, width: W, ...big(prog(T, NC, NC + 0.4, ARRIVE), AMBER, 42)}}>{NET.c}</div>
      {src('DILAPOR KOSMO 3 DIS, DARI 2 AKAUN THREADS TANPA NAMA', 960, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 4. the useful part ----------
export const WARN = {
  kick: 'APA ANDA PERLU TAHU',
  a: 'KPM kata dapatkan, simpan atau sebar dokumen peperiksaan terperingkat boleh diambil tindakan bawah Akta Rahsia Rasmi 1972.',
  b: 'Polis akan rampas perakam CCTV sekolah dan semak sama ada klip yang tular itu tulen.',
  srcA: 'SUMBER: KENYATAAN KPM, 1 DIS, VIA KOSMO',
  srcB: 'SUMBER: POLIS PERAK, 3 DIS, VIA FMT',
};
const WB = 0.5 + readS(wordsOf(WARN.a)) + 0.2;
export const WARN_S = r20(WB + readS(wordsOf(WARN.b)) + 1.3);
export const WarnBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WARN_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WARN.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '18px 24px', ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{WARN.a}</div>
      {src(WARN.srcA, 770, prog(T, 0.6, 1.0, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 840, width: W, ...big(prog(T, WB, WB + 0.4, ARRIVE), LBL, 38)}}>{WARN.b}</div>
      {src(WARN.srcB, 1000, prog(T, WB, WB + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- ending (Fable pick; user: follow Fable) ----------
export const ASK = 'Siapa patut jawab kalau kertas SPM ini memang dijual?'; // Fable pick
