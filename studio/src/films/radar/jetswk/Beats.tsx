// Beats for FOKUS 'Jet VVIP Sarawak dibawa ke SPRM' (built Thu 3 Dis 2026 night, user pick #1 from the 19:50 recent-news list,
// closing question A). Follow-up to RADAR 'Sarawak Chong Digantung' (15 Okt). Facts research/fokus_jetsarawak_facts.md.
// Every claim carries a SUMBER chip (allegation post, feedback-cite-every-claim). Nothing is stated as proven: Chong's claims are
// KATA CHONG, Hornbill/PwC/state answers are their own words. No 'skandal'. SPRM has said nothing on record (3 Dis night).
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
const src = (s: string, top: number, k = 1, left = X, width = W) => <div style={{position: 'absolute', left, top, width, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const photo = (file: string, T: number, dur: number, left: number, top: number, w: number, h: number) => (
  <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', outline: `3px solid ${INK}`, ...rise(prog(T, 0.2, 0.6, ARRIVE))}}>
    <Img src={staticFile(file)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.04 * prog(T, 0, dur, ARRIVE)})`}} />
  </div>
);

export const S = {
  head1: 'DAP serah dokumen sewa jet',
  head2: 'kepada SPRM. Hornbill kata',
  head3: 'sewaan itu ikut prosedur.',
  brief: 'Kuching, Khamis 3 Dis. Sarawak mengundi 12 Dis.',
};

// ---------- 1. the jet ----------
export const JET = {
  kick: 'JET YANG DIPERSOAL',
  a: 'Jet eksekutif Falcon 8X ini dipakai Premier Sarawak untuk urusan rasmi.',
  b: 'Penyewanya Hornbill Skyways, syarikat milik kerajaan negeri.',
  srcA: 'SUMBER: FMT, 3 DIS',
  srcB: 'SUMBER: HORNBILL SKYWAYS VIA FMT, THE STAR, 3 DIS',
};
const JB = 0.6 + readS(wordsOf(JET.a)) + 0.2;
export const JET_S = r20(JB + readS(wordsOf(JET.b)) + 1.3);
export const JET_CUES = {b: JB};
export const JetBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, JET_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(JET.kick)}
      {photo('shared/assets/falcon8x_2019_commons.jpg', T, JET_S, X, 456, W, 300)}
      <div style={{position: 'absolute', left: X + 14, top: 712, background: 'rgba(5,5,5,0.85)', padding: '3px 10px', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: INK, opacity: prog(T, 0.4, 0.8, ARRIVE)}}>FOTO FAIL. BUKAN JET SARAWAK.</div>
      <div style={{position: 'absolute', left: X, top: 786, width: W, ...big(prog(T, 0.6, 1.0, ARRIVE), INK, 38)}}>{JET.a}</div>
      {src(JET.srcA, 920, prog(T, 0.6, 1.0, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 966, width: W, ...big(prog(T, JB, JB + 0.4, ARRIVE), AMBER, 36)}}>{JET.b}</div>
      {src(JET.srcB, 1050, prog(T, JB, JB + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 2. Chong at SPRM ----------
export const CHONG = {
  kick: 'KHAMIS 3 DIS, PEJABAT SPRM KUCHING',
  name: 'Chong Chieng Jen, Pengerusi DAP Sarawak, calon Kota Sentosa.',
  a: 'Dia serah perjanjian sewa jet 2023 dan minit mesyuarat lembaga Hornbill.',
  b: 'Kata Chong, SPRM beritahu satu laporan sudah dibuat dua hari sebelum itu.',
  srcA: 'SUMBER: SURAT CHONG KEPADA SPRM (GAMBAR), FMT, THE BORNEO POST, 3 DIS',
  srcB: 'SUMBER: CHONG VIA FMT, 3 DIS. SPRM BELUM BERI KENYATAAN.',
};
const CHB = 0.6 + readS(wordsOf(CHONG.name, CHONG.a)) + 0.2;
export const CHONG_S = r20(CHB + readS(wordsOf(CHONG.b)) + 1.3);
export const CHONG_CUES = {b: CHB};
// Borneo Post photo 2560x1839: Chong in front of SPRM Kuching holding his letter (document list readable, lower right).
export const ChongBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CHONG_S, 0.35, 0.3);
  if (k <= 0) return null;
  const z = prog(T, 0.8, CHB, CAMERA); // push from his face to the letter's document list
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CHONG.kick)}
      <div style={{position: 'absolute', left: X, top: 456, width: W, height: 330, overflow: 'hidden', outline: `3px solid ${INK}`, ...rise(prog(T, 0.2, 0.6, ARRIVE))}}>
        <Img src={staticFile('radar/jetswk/chong_borneopost.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${30 + 60 * z}% ${35 + 50 * z}%`, transform: `scale(${1 + 0.9 * z})`, transformOrigin: `${30 + 60 * z}% ${35 + 50 * z}%`}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 792, fontFamily: MONO, fontWeight: 600, fontSize: 20, color: LBL}}>GAMBAR: CHIMON UPON, THE BORNEO POST, 3 DIS</div>
      <div style={{position: 'absolute', left: X, top: 826, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 28)}}>{CHONG.name}</div>
      <div style={{position: 'absolute', left: X, top: 910, width: W, ...big(prog(T, 0.6, 1.0, ARRIVE) * (1 - prog(T, CHB - 0.3, CHB, ARRIVE)), AMBER, 34)}}>{CHONG.a}</div>
      {src(CHONG.srcA, 1030, prog(T, 0.6, 1.0, ARRIVE) * (1 - prog(T, CHB - 0.3, CHB, ARRIVE)))}
      <div style={{position: 'absolute', left: X, top: 910, width: W, ...big(prog(T, CHB, CHB + 0.4, ARRIVE), INK, 34)}}>{CHONG.b}</div>
      {src(CHONG.srcB, 1030, prog(T, CHB, CHB + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 3. wet or dry: what the two sides say the contract is ----------
type Item = {name: string};
const ITEMS: Item[] = [{name: 'KREW'}, {name: 'PENYELENGGARAAN'}, {name: 'INSURANS'}];
export const LEASE = {
  kick: 'SEWA BASAH ATAU SEWA KERING?',
  wet: 'Hornbill kata ini sewa basah: jet datang bersama krew, penyelenggaraan dan insurans.',
  dry: 'Chong kata perjanjian itu tulis sewa kering: jet sahaja, tanpa krew dan penyelenggaraan.',
  c: 'Hanya isi perjanjian 2023 itu boleh jawab. Salinannya kini di tangan SPRM.',
  srcWet: 'SUMBER: HORNBILL SKYWAYS VIA FMT, 3 DIS',
  srcDry: 'SUMBER: CHONG VIA FMT, 3 DIS',
  srcC: 'SUMBER: CHONG VIA FMT, 3 DIS. PERJANJIAN BELUM DITERBITKAN.',
};
const LB = 0.6 + readS(wordsOf(LEASE.wet)) + 0.4;
const LC = LB + readS(wordsOf(LEASE.dry)) + 0.4;
export const LEASE_S = r20(LC + readS(wordsOf(LEASE.c)) + 1.4);
export const LEASE_CUES = {dry: LB, c: LC};
export const LeaseBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, LEASE_S, 0.35, 0.3);
  if (k <= 0) return null;
  const dry = prog(T, LB + 0.3, LB + 0.9, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(LEASE.kick)}
      <div style={{position: 'absolute', left: X, top: 460, display: 'flex', gap: 14, ...rise(prog(T, 0.3, 0.7, ARRIVE))}}>
        <div style={{border: `3px solid ${INK}`, padding: '8px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, background: '#050505'}}>JET</div>
        {ITEMS.map((it, i) => {
          const gone = prog(T, LB + 0.3 + i * 0.15, LB + 0.8 + i * 0.15, CAMERA);
          return (
            <div key={it.name} style={{border: `3px ${gone > 0.5 ? 'dashed' : 'solid'} ${gone > 0.5 ? EDGE : AMBER}`, padding: '8px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: gone > 0.5 ? EDGE : AMBER, background: '#050505', opacity: 1 - 0.55 * gone, transform: `translateY(${gone * 26}px)`}}>
              + {it.name}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X, top: 556, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: dry > 0.5 ? LBL : AMBER}}>{dry > 0.5 ? 'SEWA KERING: JET SAHAJA' : 'SEWA BASAH: SEMUA TERMASUK'}</div>
      <div style={{position: 'absolute', left: X, top: 610, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, padding: '6px 20px', ...big(prog(T, 0.6, 1.0, ARRIVE), INK, 34)}}>{LEASE.wet}</div>
      {src(LEASE.srcWet, 730, prog(T, 0.6, 1.0, ARRIVE), X + 28)}
      <div style={{position: 'absolute', left: X, top: 780, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${LBL}`, padding: '6px 20px', ...big(prog(T, LB, LB + 0.4, ARRIVE), INK, 34)}}>{LEASE.dry}</div>
      {src(LEASE.srcDry, 900, prog(T, LB, LB + 0.4, ARRIVE), X + 28)}
      <div style={{position: 'absolute', left: X, top: 946, width: W, ...big(prog(T, LC, LC + 0.4, ARRIVE), AMBER, 34)}}>{LEASE.c}</div>
      {src(LEASE.srcC, 1036, prog(T, LC, LC + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 4. hero: the ledger, claim vs answer, stamped ----------
type Row = {label: string; claim: string; answer: string; src: string; stamp: string};
export const ROWS: Row[] = [
  {label: 'HARGA', claim: 'US$71.77 juta, kira-kira RM300 juta, untuk sewa 5 tahun.', answer: 'Hornbill: tak adil banding dengan harga jet terpakai, sebab sewa termasuk perkhidmatan.', src: 'CHONG VIA THE STAR, 21 OKT. HORNBILL VIA FMT', stamp: 'BELUM DISAHKAN'},
  {label: 'LAPORAN PwC', claim: 'Laporan PwC 2024 dikaitkan dengan sewa jet ini.', answer: 'PwC dan Hornbill: laporan itu untuk cadangan Falcon 7X, bukan jet ini. Chong akui.', src: 'THE STAR, THE MALAYSIA PRESS, 3 DIS', stamp: 'BUKAN JET INI'},
];
const ROW_S = (r: Row) => readS(wordsOf(r.claim, r.answer)) + 0.6;
const ROW_AT = ROWS.reduce<number[]>((acc, r, i) => [...acc, i === 0 ? 0.9 : acc[i - 1] + ROW_S(ROWS[i - 1])], []);
export const LEDGER_S = r20(ROW_AT[ROWS.length - 1] + ROW_S(ROWS[ROWS.length - 1]) + 1.4);
export const LEDGER_CUES = ROW_AT;
const COL = 400;
const GAP = 20;
const RH = 250;
export const LedgerBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, LEDGER_S, 0.35, 0.3);
  if (k <= 0) return null;
  const hd = prog(T, 0.2, 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 410, width: COL, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER, ...rise(hd)}}>KATA CHONG</div>
      <div style={{position: 'absolute', left: X + COL + GAP, top: 410, width: COL, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: INK, ...rise(hd)}}>JAWAPAN</div>
      <div style={{position: 'absolute', left: X + COL + GAP / 2 - 1, top: 470, width: 2, height: (RH + 8) * ROWS.length * prog(T, 0.3, 1.2, CAMERA), background: EDGE}} />
      {ROWS.map((r, i) => {
        const at = ROW_AT[i];
        const a = prog(T, at, at + 0.4, ARRIVE);
        const b = prog(T, at + 0.5, at + 0.9, ARRIVE);
        const st = prog(T, at + ROW_S(r) - 0.9, at + ROW_S(r) - 0.6, ARRIVE);
        const top = 474 + i * (RH + 8);
        const cell: React.CSSProperties = {position: 'absolute', top: top + 30, width: COL, height: RH - 62, boxSizing: 'border-box', padding: '10px 14px', background: 'rgba(5,5,5,0.9)', fontFamily: SANS, fontWeight: 700, fontSize: 31, lineHeight: 1.12, color: INK};
        return (
          <React.Fragment key={r.label}>
            <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: LBL, opacity: a}}>{r.label}</div>
            <div style={{...cell, left: X, border: `2px solid ${AMBER}`, ...rise(a)}}>{r.claim}</div>
            <div style={{...cell, left: X + COL + GAP, border: `2px solid ${EDGE}`, ...rise(b)}}>{r.answer}</div>
            {src(`SUMBER: ${r.src}`, top + RH - 26, b)}
            <div style={{position: 'absolute', left: X + COL - 200, top: top - 6, transform: `rotate(-4deg) scale(${1.25 - 0.25 * st})`, opacity: st, border: `3px solid ${AMBER}`, padding: '2px 10px', background: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: AMBER}}>{r.stamp}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- 5. the state side ----------
export const STATE = {
  kick: 'JAWAPAN PIHAK NEGERI',
  a: 'Uggah, Timbalan Premier, di DUN 21 Okt: Hornbill ikut prosedur yang betul.',
  c: '"Kalau tak puas hati, buat laporan, dan biar badan bebas siasat."',
  srcA: 'SUMBER: THE STAR, 21 OKT',
  srcC: 'ABDUL KARIM RAHMAN HAMZAH, KETUA PENERANGAN PBB, PETRA JAYA, 3 DIS. TERJEMAHAN, VIA THE STAR',
};
const SB = 0.6 + readS(wordsOf(STATE.a)) + 0.2;
const SC = SB + 0.3;
export const STATE_S = r20(SC + readS(wordsOf(STATE.c)) + 1.4);
export const STATE_CUES = {b: SB, c: SC};
export const StateBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, STATE_S, 0.35, 0.3);
  if (k <= 0) return null;
  const pc = prog(T, SC, SC + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(STATE.kick)}
      <div style={{position: 'absolute', left: X, top: 462, display: 'flex', gap: 22, alignItems: 'flex-start', ...rise(prog(T, 0.4, 0.8, ARRIVE))}}>
        <div style={{width: 150, height: 150, overflow: 'hidden', outline: `3px solid ${INK}`, flex: '0 0 auto'}}><Img src={staticFile('radar/jetswk/uggah.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
        <div style={{...big(1, INK, 34), width: W - 172}}>{STATE.a}</div>
      </div>
      {src(STATE.srcA, 622, prog(T, 0.6, 1.0, ARRIVE), X + 172, W - 172)}
      <div style={{position: 'absolute', left: X, top: 700, display: 'flex', gap: 22, alignItems: 'flex-start', ...rise(pc)}}>
        <div style={{width: 150, height: 150, overflow: 'hidden', outline: `3px solid ${AMBER}`, flex: '0 0 auto'}}><Img src={staticFile('radar/jetswk/karim.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
        <div style={{...big(1, AMBER, 36), width: W - 172}}>{STATE.c}</div>
      </div>
      {src(STATE.srcC, 862, pc)}
    </div>
  );
};

// ---------- 6. the clock: SPRM silent, polls in 9 days ----------
type Stop = {day: number; label: string; note: string; open?: boolean};
const STOPS: Stop[] = [
  {day: 3, label: '3 DIS', note: 'Dokumen diserah kepada SPRM'},
  {day: 8, label: '8 DIS', note: 'Undi awal'},
  {day: 12, label: '12 DIS', note: 'Hari mengundi'},
];
export const RAIL = {
  kick: 'SPRM: BELUM ADA KENYATAAN',
  a: 'SPRM belum umum sama ada siasatan dibuka, setakat malam 3 Dis.',
  srcA: 'SEMAKAN PAKSI: TIADA KENYATAAN SPRM DALAM FMT, THE STAR, SINAR, KOSMO, 3 DIS',
};
export const RAIL_S = r20(0.6 + STOPS.length * 0.9 + readS(wordsOf(RAIL.a)) + 1.3);
export const RAIL_CUES = STOPS.map((_, i) => 0.6 + i * 0.9);
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S, 0.35, 0.3);
  if (k <= 0) return null;
  const x0 = X + 20;
  const x1 = X + W - 40;
  const xOf = (d: number) => x0 + ((d - 3) / 9) * (x1 - x0);
  const line = prog(T, 0.5, 0.6 + STOPS.length * 0.9, CAMERA);
  const aAt = 0.6 + STOPS.length * 0.9;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RAIL.kick)}
      <div style={{position: 'absolute', left: x0, top: 600, width: (x1 - x0) * line, height: 4, background: EDGE}} />
      {STOPS.map((s, i) => {
        const p = prog(T, RAIL_CUES[i], RAIL_CUES[i] + 0.4, ARRIVE);
        const last = i === STOPS.length - 1;
        return (
          <div key={s.label} style={{position: 'absolute', left: xOf(s.day) - 12, top: 588, opacity: p}}>
            <div style={{width: 24, height: 24, borderRadius: 12, background: last ? AMBER : INK}} />
            <div style={{position: 'absolute', left: last ? -150 : 0, top: -66, width: 180, textAlign: last ? 'right' : 'left', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: last ? AMBER : INK}}>{s.label}</div>
            <div style={{position: 'absolute', left: last ? -230 : 0, top: 40, width: 260, textAlign: last ? 'right' : 'left', fontFamily: SANS, fontWeight: 700, fontSize: 26, lineHeight: 1.1, color: LBL}}>{s.note}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: xOf(5.2), top: 568, fontFamily: MONO, fontWeight: 800, fontSize: 56, color: AMBER, opacity: prog(T, aAt - 0.3, aAt + 0.1, ARRIVE)}}>?</div>
      <div style={{position: 'absolute', left: X, top: 780, width: W, ...big(prog(T, aAt, aAt + 0.4, ARRIVE), INK, 42)}}>{RAIL.a}</div>
      {src(RAIL.srcA, 926, prog(T, aAt, aAt + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- ending (user OK, 3 Dis: option A) ----------
export const ASK = 'Siapa patut dedahkan perjanjian sewa jet ini sebelum 12 Disember?';
