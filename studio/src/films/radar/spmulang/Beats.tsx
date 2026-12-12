// Beats for FOKUS 'SPM ulangan: Anwar mahu lebih awal' (built Fri 4 Dis 2026 evening, user pick #1 from the 16:54 recent-news
// update, closing question A). Facts research/fokus_spm_resit_facts.md. Rules: the Form 1 delay is only being considered (stamp
// DIPERTIMBANG, never 'ditangguh'); no claim on results/UPU dates (no statement found); Anwar gave no new date.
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
const big = (k: number, color = INK, size = 40): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1, left = X, width = W) => <div style={{position: 'absolute', left, top, width, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const stamp = (s: string, k: number, left: number, top: number, rot = -4, dashed = false) => (
  <div style={{position: 'absolute', left, top, transform: `rotate(${rot}deg) scale(${1.25 - 0.25 * k})`, opacity: k, border: `4px ${dashed ? 'dashed' : 'solid'} ${AMBER}`, padding: '4px 14px', background: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: AMBER, whiteSpace: 'nowrap'}}>{s}</div>
);

export const S = {
  head1: 'Ulang SPM: Anwar mahu',
  head2: 'lebih awal daripada pertengahan Januari.',
  head3: 'KPM timbang lewatkan kemasukan Tingkatan 1.',
  brief: 'Perdana Menteri, Jumaat 4 Dis. KPM, dilapor 4 Dis.',
};

// ---------- 1. Anwar's ask (quote card, photo) ----------
export const PM = {
  kick: 'PERDANA MENTERI, JUMAAT 4 DIS',
  // Utusan's direct quote (credited to Buletin TV3). FMT's 'tidak berlarutan sehingga pertengahan Januari' stays reported speech
  // (Fable: FMT BM likely back-translated from its English copy).
  q: '“Kita mencadangkan supaya peperiksaan yang terpaksa diulang itu disegerakan, tetapi tertakluk kepada percetakan.”',
  b: 'Beliau mahu ia tidak berlarutan hingga pertengahan Januari, tetapi tidak beri tarikh baharu.',
  srcQ: 'SUMBER: ANWAR IBRAHIM, MASJID AL-FALAH USJ 9, 4 DIS. PETIKAN: UTUSAN MELAYU PLUS (BULETIN TV3). BARIS BAWAH: FMT.',
  photo: 'radar/spmulang/anwar.jpg',
  credit: 'GAMBAR FAIL: PEJABAT PM, VIA MEDIA SELANGOR',
};
const PB = 1.0 + readS(wordsOf(PM.q)) + 0.4;
export const PM_S = r20(PB + readS(wordsOf(PM.b)) + 1.3);
export const PM_CUES = {b: PB};
export const PmBeat: React.FC<{T: number; photo?: boolean}> = ({T, photo = true}) => {
  const k = life(T, 0, PM_S, 0.35, 0.3);
  if (k <= 0) return null;
  const ph = prog(T, 0.2, 0.7, ARRIVE);
  const z = prog(T, 0.2, PM_S, CAMERA);
  const q = prog(T, 1.0, 1.4, ARRIVE);
  const b = prog(T, PB, PB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(PM.kick)}
      {photo ? (
        <div style={{position: 'absolute', left: X, top: 456, width: 300, height: 360, overflow: 'hidden', outline: `3px solid ${INK}`, background: '#111', ...rise(ph)}}>
          <Img src={staticFile(PM.photo)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.06 * z})`, transformOrigin: '50% 30%'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: AMBER, padding: '4px 10px', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: '#050505'}}>ANWAR IBRAHIM</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: photo ? X + 330 : X, top: 452, width: photo ? W - 330 : W, ...big(q, INK, photo ? 40 : 44)}}>{PM.q}</div>
      {photo ? src(PM.credit, 826, ph, X, 300) : null}
      {src(PM.srcQ, 910, q)}
      <div style={{position: 'absolute', left: X, top: 1000, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, padding: '4px 18px', ...big(b, INK, 34)}}>{PM.b}</div>
    </div>
  );
};

// ---------- 2. hero: split-flap exam board, 8 compromised papers ----------
type Paper = {name: string; n: number; st: 'ULANG' | 'TUNDA'};
const PAPERS: Paper[] = [
  {name: 'Sejarah K1', n: 410808, st: 'ULANG'},
  {name: 'Matematik K2', n: 407225, st: 'ULANG'},
  {name: 'Perniagaan K2', n: 78632, st: 'ULANG'},
  {name: 'Biologi K1', n: 74391, st: 'ULANG'},
  {name: 'Biologi K2', n: 74391, st: 'ULANG'},
  {name: 'Sains K1', n: 309837, st: 'TUNDA'},
  {name: 'Sains K2', n: 309837, st: 'TUNDA'},
  {name: 'Fizik K1', n: 94613, st: 'TUNDA'},
];
const FLAP: Record<Paper['st'], string> = {ULANG: 'AMBIL SEMULA', TUNDA: 'DITUNDA'};
export const BOARD = {
  kick: '8 KERTAS TERJEJAS. 420,828 CALON SPM 2026',
  a: '5 kertas sudah dijawab tetapi didapati bocor, jadi semua calon kertas itu perlu ambil semula.',
  b: '3 kertas belum sempat dijawab, jadi ditunda.',
  c: 'Kertas lain, 7 hingga 17 Dis, ikut jadual biasa.',
  src: 'SUMBER: LEMBAGA PEPERIKSAAN, 2 DIS, VIA FMT. BILANGAN CALON: PENGARAH PEPERIKSAAN AB AZIZ MAMAT, VIA FMT.',
};
const BA = 1.6;
const BB = BA + readS(wordsOf(BOARD.a)) + 0.3;
const BC = BB + readS(wordsOf(BOARD.b)) + 0.3;
export const BOARD_S = r20(BC + readS(wordsOf(BOARD.c)) + 1.4);
export const BOARD_CUES = {a: BA, b: BB, c: BC};
const ROW_H = 50;
const BTOP = 600;
/** Small split-flap letter: falls from its top hinge (k 0 to 1); hairline split kept faint so the letters stay readable. */
const Tile: React.FC<{ch: string; k: number; color: string}> = ({ch, k, color}) => {
  const e = ARRIVE(Math.max(0, Math.min(1, k)));
  const w = ch === ' ' ? 12 : 25;
  return (
    <div style={{position: 'relative', width: w, height: 38, opacity: k > 0 ? 1 : 0, perspective: 500}}>
      {ch === ' ' ? null : (
        <div style={{position: 'absolute', inset: 0, background: '#141412', borderRadius: 2, overflow: 'hidden', transformOrigin: '50% 0%', transform: `rotateX(${(1 - e) * -96}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 27, color}}>
          {ch}
        </div>
      )}
    </div>
  );
};
const fmt = (n: number) => n.toLocaleString('en-US');
export const BoardBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, BOARD_S, 0.35, 0.3);
  if (k <= 0) return null;
  const lineK = (a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (b > 0 ? 1 - prog(T, b - 0.3, b, ARRIVE) : 1);
  let ui = 0;
  let ti = 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(BOARD.kick)}
      <div style={{position: 'absolute', left: X, top: 452, width: W, height: 90}}>
        <div style={{position: 'absolute', inset: 0, ...big(lineK(BA, BB), INK, 34)}}>{BOARD.a}</div>
        <div style={{position: 'absolute', inset: 0, ...big(lineK(BB, BC), INK, 34)}}>{BOARD.b}</div>
        <div style={{position: 'absolute', inset: 0, ...big(lineK(BC, 0), INK, 34)}}>{BOARD.c}</div>
      </div>
      <div style={{position: 'absolute', left: X - 16, top: BTOP - 44, width: W + 32, height: 44 + PAPERS.length * ROW_H + 16, background: '#0a0a09', border: `3px solid ${EDGE}`, boxSizing: 'border-box', opacity: prog(T, 0.15, 0.5, ARRIVE)}} />
      <div style={{position: 'absolute', left: X, top: BTOP - 34, width: W, display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, opacity: prog(T, 0.2, 0.5, ARRIVE)}}>
        <div style={{width: 300}}>KERTAS</div>
        <div style={{width: 190, textAlign: 'right'}}>CALON</div>
        <div style={{marginLeft: 30}}>STATUS</div>
      </div>
      {PAPERS.map((p, i) => {
        const r = prog(T, 0.3 + i * 0.1, 0.7 + i * 0.1, ARRIVE);
        const roll = prog(T, 0.4 + i * 0.1, 1.4 + i * 0.1, CAMERA);
        const at = p.st === 'ULANG' ? BA + 0.3 + ui++ * 0.35 : BB + 0.3 + ti++ * 0.35;
        const word = FLAP[p.st];
        const hot = p.st === 'ULANG';
        return (
          <div key={p.name} style={{position: 'absolute', left: X, top: BTOP + i * ROW_H, width: W, height: ROW_H - 6, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${EDGE}`, ...rise(r)}}>
            <div style={{width: 300, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: INK}}>{p.name}</div>
            <div style={{width: 190, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK}}>{fmt(Math.round(p.n * roll))}</div>
            <div style={{marginLeft: 30, display: 'flex', gap: 2}}>
              {word.split('').map((ch, ci) => (
                <Tile key={ci} ch={ch} k={prog(T, at + ci * 0.04, at + ci * 0.04 + 0.3)} color={hot ? AMBER : INK} />
              ))}
            </div>
          </div>
        );
      })}
      {src(BOARD.src, BTOP + PAPERS.length * ROW_H + 26, prog(T, 0.5, 0.9, ARRIVE))}
    </div>
  );
};

// ---------- 3. three date cards, one idea each (user 4 Dis: the two-lane calendar at 0:41 crammed too much into one scene) ----------
type DateCard = {
  kick: string;
  date: string;
  dateNote: string;
  lines: string[];
  srcs: string[];
  stamp?: {text: string; dashed: boolean};
  hot: boolean;
  arrow?: boolean; // Anwar's 'earlier?' arrow, SPM card only
};
const CARDS: DateCard[] = [
  {
    kick: 'CALON SPM: BILA AMBIL SEMULA?',
    date: '11–21 JAN',
    dateNote: 'KERTAS DIAMBIL SEMULA DAN DITUNDA',
    lines: ['Kertas yang diambil semula dan yang ditunda dijadual 11 hingga 21 Januari 2027.', 'Anwar mahu lebih awal. Tarikh tepat setiap kertas belum diumum.'],
    srcs: ['SUMBER: LEMBAGA PEPERIKSAAN, 2 DIS, VIA FMT', 'SUMBER: ANWAR VIA FMT, 4 DIS'],
    hot: true,
    arrow: true,
  },
  {
    kick: 'TINGKATAN 1 TAHUN 2027',
    date: '4 JAN',
    dateNote: 'SESI SEKOLAH 2027 MULA',
    lines: ['KPM timbang lewatkan kemasukan Tingkatan 1, supaya calon SPM ada ruang untuk bersedia.', 'Pilihan lain: kelas dalam talian untuk Tingkatan 2, dan pelajar asrama Tingkatan 5 balik awal. Belum ada keputusan.'],
    srcs: ['SUMBER: KP PENDIDIKAN AZAM AHMAD KEPADA BERITA HARIAN, VIA KOSMO DAN FMT, 4 DIS. SESI 2027: KPM VIA RTM, 3 OKT'],
    stamp: {text: 'DIPERTIMBANG', dashed: true},
    hot: false,
  },
  {
    kick: 'MRSM',
    date: '25 JAN',
    dateNote: 'DAFTAR MRSM TINGKATAN 1 DAN 4',
    lines: ['MARA tunda pendaftaran pelajar baharu MRSM Tingkatan 1 dan 4, dari 5 Januari ke 25 Januari.'],
    srcs: ['SUMBER: PENGERUSI MARA ASYRAF WAJDI, 4 DIS'],
    stamp: {text: 'SUDAH DIPUTUSKAN', dashed: false},
    hot: true,
  },
];
const LINE0 = 1.4; // date block reads first
const lineAts = (c: DateCard) => c.lines.reduce<number[]>((acc, l, i) => [...acc, i === 0 ? LINE0 : acc[i - 1] + readS(wordsOf(c.lines[i - 1])) + 0.3], []);
const cardS = (c: DateCard) => {
  const at = lineAts(c);
  return r20(at[at.length - 1] + readS(wordsOf(c.lines[c.lines.length - 1])) + 1.4);
};
const CARD_S = CARDS.map(cardS);
const CARD_AT = CARD_S.reduce<number[]>((acc, d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + CARD_S[i - 1]], []);
export const CAL_S = r20(CARD_S.reduce((a, b) => a + b, 0));
/** card starts (cut) and stamp hits, seconds into the date section */
export const CAL_CUES = {cards: CARD_AT, stamps: CARDS.map((c, i) => (c.stamp ? CARD_AT[i] + 0.9 : -1)).filter((x) => x >= 0)};

const DateCardBeat: React.FC<{T: number; c: DateCard; dur: number}> = ({T, c, dur}) => {
  const k = life(T, 0, dur, 0.35, 0.3);
  if (k <= 0) return null;
  const at = lineAts(c);
  const d = prog(T, 0.2, 0.6, ARRIVE);
  const st = prog(T, 0.9, 1.2, ARRIVE);
  const arrow = prog(T, at[1] ?? 99, (at[1] ?? 99) + 0.8, CAMERA);
  const color = c.hot ? AMBER : INK;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(c.kick)}
      <div style={{position: 'absolute', left: X, top: 456, display: 'flex', alignItems: 'center', gap: 26, ...rise(d)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 1, letterSpacing: -3, color}}>{c.date}</div>
      </div>
      {c.arrow ? (
        <div style={{position: 'absolute', left: X, top: 590, display: 'flex', alignItems: 'center', gap: 14, opacity: arrow}}>
          <svg width={110} height={36}>
            <line x1={104} y1={18} x2={104 - 80 * arrow} y2={18} stroke={AMBER} strokeWidth={6} strokeDasharray="12 9" />
            <polygon points={`${90 - 80 * arrow},18 ${108 - 80 * arrow},6 ${108 - 80 * arrow},30`} fill={AMBER} />
          </svg>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: AMBER}}>PM: LEBIH AWAL?</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X, top: c.arrow ? 636 : 600, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK, opacity: d}}>{c.dateNote}</div>
      {c.stamp ? stamp(c.stamp.text, st, X + W - 330, 470, -4, c.stamp.dashed) : null}
      {c.lines.map((l, i) => {
        const a = prog(T, at[i], at[i] + 0.4, ARRIVE) * (i < c.lines.length - 1 ? 1 - prog(T, at[i + 1] - 0.3, at[i + 1], ARRIVE) : 1);
        const sTxt = c.srcs[Math.min(i, c.srcs.length - 1)];
        return (
          <React.Fragment key={l}>
            <div style={{position: 'absolute', left: X, top: 720, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${color}`, padding: '4px 20px', ...big(a, INK, 38)}}>{l}</div>
            {src(sTxt, 900, a, X + 28, W - 28)}
          </React.Fragment>
        );
      })}
    </div>
  );
};
export const CalBeat: React.FC<{T: number}> = ({T}) => (
  <>
    {CARDS.map((c, i) => (
      <DateCardBeat key={c.date} T={T - CARD_AT[i]} c={c} dur={CARD_S[i]} />
    ))}
  </>
);

// ---------- ending (user pick A, 4 Dis) ----------
export const ASK = 'Bila patut KPM tetapkan tarikh ulang 5 kertas SPM ini?';
