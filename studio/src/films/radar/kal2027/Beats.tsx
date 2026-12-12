// Beats for FOKUS 'Kalendar sekolah 2027' (built Thu 10 Dis 2026, user pick #12: "parents need to plan. One date per card").
// Facts research/kalendar2027_facts.md. Hero: tear-off desk calendar, one page per date (calendar family, new detail).
// Real artifact: KPM Kalendar Akademik 2027, Lampiran B (moe.gov.my PDF), push-in on the 04.01.2027 row.
// Dates are Kumpulan B unless the card says otherwise; Kumpulan A breaks start one day earlier (own card).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const PAPER = '#ECE8DC';
const PAPER_INK = '#141414';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick = (s: string, k = 1, top = 412) => (
  <div style={{position: 'absolute', left: X, top, width: W - 250, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER, opacity: k}}>{s}</div>
);
const src = (s: string, top: number, k = 1) => (
  <div style={{position: 'absolute', left: X + 28, top, width: W - 28, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>
);
const line = (s: string, k: number, top: number, color: string = AMBER) => (
  <div style={{position: 'absolute', left: X, top, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${color}`, padding: '4px 20px', fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.14, letterSpacing: -0.5, color: INK, textWrap: 'balance', ...rise(k)}}>
    {s}
  </div>
);

// ---------- 1. the real document: KPM Lampiran B, push-in on the 04.01.2027 row ----------
export const DOC = {
  kick: 'KALENDAR RASMI KPM',
  line: 'Ini kalendar akademik rasmi KPM untuk tahun 2027.',
  src: 'SUMBER: KPM, KALENDAR AKADEMIK TAHUN 2027, LAMPIRAN B (MOE.GOV.MY)',
};
const DOC_LINE = 0.9;
export const DOC_S = r20(DOC_LINE + readS(wordsOf(DOC.line)) + 2.2);
const IMG_W = 1820; // lampiranB.png at 220 dpi
const IMG_H = 2574;
const FRAME = {left: X, top: 460, w: W, h: 400};
// row 04.01.2027 (Mula Persekolahan, Penggal 1), as a fraction of the page
const ROW = {fx: 0.365, fy: 0.216, bw: 0.2, bh: 0.024};
export const DocBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DOC_S, 0.35, 0.35);
  if (k <= 0) return null;
  const z = prog(T, 0.4, 3.0, CAMERA); // slow push, ends before the line is read
  const s0 = (FRAME.w / IMG_W) * 1.35; // title and state list readable
  const s1 = (FRAME.w / IMG_W) * 2.3;
  const sc = s0 + (s1 - s0) * z;
  // focus point moves from the page title area to the 04.01.2027 row
  const fx = 0.5 + (ROW.fx - 0.5) * z;
  const fy = 0.085 + (ROW.fy - 0.085) * z;
  const ox = FRAME.w / 2 - fx * IMG_W * sc;
  const oy = FRAME.h / 2 - fy * IMG_H * sc;
  const box = prog(T, 2.6, 3.0, ARRIVE);
  const a = prog(T, DOC_LINE, DOC_LINE + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(DOC.kick)}
      <div style={{position: 'absolute', left: FRAME.left, top: FRAME.top, width: FRAME.w, height: FRAME.h, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', border: `2px solid ${AMBER}`}}>
        <Img src={staticFile('radar/kal2027/lampiranB.png')} style={{position: 'absolute', left: ox, top: oy, width: IMG_W * sc, height: IMG_H * sc}} />
        <div
          style={{
            position: 'absolute',
            left: ox + (ROW.fx - ROW.bw / 2) * IMG_W * sc,
            top: oy + (ROW.fy - ROW.bh / 2) * IMG_H * sc,
            width: ROW.bw * IMG_W * sc,
            height: ROW.bh * IMG_H * sc,
            border: `5px solid ${AMBER}`,
            boxSizing: 'border-box',
            opacity: box,
          }}
        />
      </div>
      {line(DOC.line, a, FRAME.top + FRAME.h + 28)}
      {src(DOC.src, FRAME.top + FRAME.h + 150, a)}
    </div>
  );
};

// ---------- 2. which states: two cards, one idea each (Fable 10 Dis: name the states, never 'Kumpulan B') ----------
export type Grp = {kick: string; big: string; note: string; line: string; src: string; hot?: boolean};
export const GRPS: Grp[] = [
  {
    kick: 'TARIKH CUTI DALAM VIDEO INI',
    big: '13 NEGERI DAN WILAYAH',
    note: 'SEMUA KECUALI KEDAH, KELANTAN, TERENGGANU',
    line: 'Tarikh cuti ini untuk semua negeri kecuali Kedah, Kelantan dan Terengganu.',
    src: 'SUMBER: KPM, KALENDAR AKADEMIK TAHUN 2027, LAMPIRAN B',
  },
  {
    kick: 'KEDAH, KELANTAN, TERENGGANU',
    big: 'SEHARI LEBIH AWAL',
    note: 'CUTI PENGGAL DAN AKHIR TAHUN',
    line: 'Di tiga negeri itu, cuti penggal bermula sehari lebih awal. Tarikh penuh ada dalam kapsyen.',
    src: 'SUMBER: KPM, LAMPIRAN A DAN B. PERBANDINGAN DIKIRA PAKSI',
    hot: true,
  },
];
const GRP_LINE = 1.2;
export const grpS = (g: Grp) => r20(GRP_LINE + readS(wordsOf(g.line)) + 1.3);
export const GrpBeat: React.FC<{T: number; g: Grp}> = ({T, g}) => {
  const k = life(T, 0, grpS(g), 0.35, 0.3);
  if (k <= 0) return null;
  const d = prog(T, 0.2, 0.6, ARRIVE);
  const a = prog(T, GRP_LINE, GRP_LINE + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(g.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: W, fontFamily: SANS, fontWeight: 800, fontSize: 66, whiteSpace: 'nowrap', lineHeight: 1, letterSpacing: -2, color: g.hot ? AMBER : INK, ...rise(d)}}>{g.big}</div>
      <div style={{position: 'absolute', left: X, top: 590, width: W, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: LBL, opacity: d}}>{g.note}</div>
      {line(g.line, a, 680, g.hot ? AMBER : INK)}
      {src(g.src, 900, a)}
    </div>
  );
};

// ---------- 3. tear-off calendar pages, one date each ----------
export type Page = {
  kick: string; // who or what, names the card
  month: string; // header strip, e.g. 'JANUARI 2027'
  day: string; // big number
  wd: string; // weekday under the number
  until?: string; // range end, e.g. 'HINGGA 14 MAC'
  label: string; // one short label right of the page
  line: string; // one sentence, describes this page
  src: string;
  hot?: boolean;
};
const PAGE = {left: X, top: 462, w: 360, h: 330};
const LINE0 = 1.1;
const pageS = (p: Page) => r20(LINE0 + readS(wordsOf(p.line)) + 1.3);
export const pagesTiming = (pages: Page[]) => {
  const dur = pages.map(pageS);
  const at = dur.reduce<number[]>((acc, d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + dur[i - 1]], []);
  return {dur, at, total: r20(dur.reduce((a, b) => a + b, 0))};
};

const Sheet: React.FC<{p: Page; tear: number}> = ({p, tear}) => {
  // tear: 0 = attached, 1 = torn off and gone (hinge at the top edge, falls forward and down)
  // torn off: the sheet tips forward a little, turns, and drops out of the pad
  const rot = tear * 32;
  const drop = tear * tear * 640;
  const turn = -9 * tear;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: PAGE.w,
        height: PAGE.h,
        background: PAPER,
        borderRadius: 6,
        overflow: 'hidden',
        transformOrigin: '50% 0%',
        transform: `perspective(1400px) translateY(${drop}px) rotateZ(${turn}deg) rotateX(${-rot}deg)`,
        opacity: 1 - prog(tear, 0.35, 0.85),
        boxShadow: '0 14px 30px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{height: 64, background: p.hot ? AMBER : '#2A2A28', color: p.hot ? PAPER_INK : INK, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{p.month}</div>
      <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: p.until ? 150 : 176, lineHeight: 1, letterSpacing: -6, color: PAPER_INK, marginTop: p.until ? 10 : 18}}>{p.day}</div>
      <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#4A4A46', marginTop: 6}}>{p.wd}</div>
      {p.until ? <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: '#B36B00', marginTop: 8}}>{p.until}</div> : null}
    </div>
  );
};

export const PagesBeat: React.FC<{T: number; pages: Page[]}> = ({T, pages}) => {
  const {dur, at, total} = pagesTiming(pages);
  if (T < -0.4 || T > total + 0.4) return null;
  const k = life(T, 0, total, 0.4, 0.35);
  const idx = Math.max(0, Math.min(pages.length - 1, at.filter((a) => a <= T).length - 1));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {/* the pad: two sheets of depth under the live page, and the binding */}
      <div style={{position: 'absolute', left: PAGE.left + 10, top: PAGE.top + 12, width: PAGE.w, height: PAGE.h, background: '#BDB8AA', borderRadius: 6}} />
      <div style={{position: 'absolute', left: PAGE.left + 5, top: PAGE.top + 6, width: PAGE.w, height: PAGE.h, background: '#D6D1C4', borderRadius: 6}} />
      {pages.map((p, i) => {
        if (i < idx - 1 || i > idx + 1) return null;
        const tLocal = T - at[i];
        const tear = prog(tLocal, dur[i] - 0.5, dur[i] + 0.1, LEAVE); // words fade first, then the page tears and drops
        if (tear >= 1) return null;
        // the next page sits under the current one, so draw higher index first
        return (
          <div key={i} style={{position: 'absolute', left: PAGE.left, top: PAGE.top, width: PAGE.w, height: PAGE.h, zIndex: pages.length - i}}>
            <Sheet p={p} tear={tear} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: PAGE.left - 6, top: PAGE.top - 14, width: PAGE.w + 12, height: 22, background: '#1E1E1C', borderRadius: 4, zIndex: pages.length + 2}} />
      {pages.map((p, i) => {
        const tl = T - at[i];
        const kk = life(tl, 0, dur[i] - 0.45, 0.3, 0.3);
        if (kk <= 0) return null;
        const d = prog(tl, 0.15, 0.5, ARRIVE);
        const a = prog(tl, LINE0, LINE0 + 0.4, ARRIVE);
        return (
          <div key={'t' + i} style={{position: 'absolute', inset: 0, opacity: kk}}>
            {kick(p.kick)}
            <div style={{position: 'absolute', left: PAGE.left + PAGE.w + 36, top: PAGE.top + 40, width: W - PAGE.w - 36, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.08, letterSpacing: -0.6, color: p.hot ? AMBER : INK, textWrap: 'balance', ...rise(d)}}>{p.label}</div>
            {line(p.line, a, PAGE.top + PAGE.h + 34, p.hot ? AMBER : INK)}
            {src(p.src, PAGE.top + PAGE.h + 190, a)}
          </div>
        );
      })}
    </div>
  );
};
