// Beats for RADAR 'Dakwaan Hadi: AS cuba jatuhkan kerajaan, polis belum ada kesimpulan' (Selasa 8 Dis 2026, user pick #2).
// Facts research/radar_hadias_facts.md + Kosmo 8 Dis 9:27 (KDN written reply, verbatim) + The Star 8 Dis 8:23. Plan research/plan_hadias.md.
// Official statements only; no verdict words on screen. Kept OFF: Obama year (Hadi gave none), "13 saksi", PAS/PH reactions.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const box: React.CSSProperties = {boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px'};

export const S = {
  head1: 'Hadi mendakwa AS pernah cuba',
  head2: 'menjatuhkan kerajaan BN.',
  head3: 'Siasatan polis masih berjalan.',
  brief: 'KDN: belum ada pengesahan rasmi. Kedutaan AS menafikan.',
};

// a speaker card: name block left, portrait right, verbatim quote box below
type Who = {name: string; role: string; photo: string; pos: string; credit: string};
const Speaker: React.FC<{T: number; who: Who}> = ({T, who}) => (
  <>
    <div style={{position: 'absolute', left: X, top: 470, width: 600, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: INK, ...rise(inK(T, 0.2))}}>
      {who.name}
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: 10, lineHeight: 1.3}}>{who.role}</div>
    </div>
    <div style={{position: 'absolute', left: X + W - 220, top: 462, width: 220, ...rise(inK(T, 0.1))}}>
      <Img src={staticFile(who.photo)} style={{display: 'block', width: 220, height: 261, objectFit: 'cover', objectPosition: who.pos, border: `2px solid ${EDGE}`}} />
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 16, letterSpacing: 0.5, color: LBL, marginTop: 4, lineHeight: 1.2}}>{who.credit}</div>
    </div>
  </>
);
const Quote: React.FC<{q: string; k: number; top?: number}> = ({q, k, top = 770}) => (
  <div style={{position: 'absolute', left: X, top, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(k)}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: INK}}>{q}</div>
  </div>
);

// ---------- 1. the claim, verbatim (Malaysiakini 783614, 5 Sep, checked 8 Dis) ----------
export const CLAIM = {
  kick: 'DAKWAAN BELUM DISAHKAN, SABTU 5 SEP 2026',
  q: '“Nak ajak bincang, sanggup nak jatuh kerajaan, nak ambil alih kerajaan. Amerika sanggup tolong ini.”',
  ctx: 'Menurut Hadi, ia berlaku semasa salah satu lawatan Obama. Ketika itu BN memerintah.',
  src: 'SUMBER: MALAYSIAKINI, 5 SEP 2026',
};
const HADI: Who = {name: 'Abdul Hadi Awang', role: 'PRESIDEN PAS, UCAPAN PENGGULUNGAN MUKTAMAR PAS KE-72, KOTA BHARU', photo: 'radar/hadias/hadi_star_4251610.jpg', pos: '72% 35%', credit: 'FOTO: THE STAR'};
const CQ = 0.6;
const CC = r20(CQ + readS(wordsOf(CLAIM.q)) + 0.1);
export const CLAIM_S = r20(CC + readS(wordsOf(CLAIM.ctx)) + 0.5);
export const CLAIM_CUES = {q: CQ, ctx: CC};
export const ClaimBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CLAIM_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CLAIM.kick)}
      <Speaker T={T} who={HADI} />
      <Quote q={CLAIM.q} k={inK(T, CQ)} />
      {src(CLAIM.src, 946, inK(T, CQ))}
      <div style={{position: 'absolute', left: X, top: 990, width: W, ...big(inK(T, CC), INK, 36)}}>{CLAIM.ctx}</div>
    </div>
  );
};

// ---------- 2. the denial (embassy line as worded in the KDN reply, Kosmo 8 Dis) ----------
export const DENY = {
  kick: 'PENAFIAN, AHAD 6 SEP 2026',
  a: 'Kedutaan Amerika Syarikat di Kuala Lumpur menafikan dakwaan itu.',
  plate: 'KEDUTAAN BESAR AMERIKA SYARIKAT, KUALA LUMPUR',
  q: 'Menurut jawapan KDN, Amerika Syarikat tidak pernah berusaha untuk menentukan kepemimpinan politik Malaysia.',
  who: 'PENAFIAN 6 SEP OLEH KUASA USAHA SEMENTARA DAVID H. GAMBLE JR. (THE STAR, 7 SEP). JAWAPAN KDN: KOSMO, 8 DIS',
};
const DQ = r20(0.4 + readS(wordsOf(DENY.a)));
export const DENY_S = r20(DQ + readS(wordsOf(DENY.q)) + 0.6);
export const DENY_CUES = {q: DQ};
export const DenyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DENY_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(DENY.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, boxSizing: 'border-box', border: `3px solid ${LBL}`, padding: '16px 22px', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, ...rise(inK(T, 0.1))}}>{DENY.plate}</div>
      <div style={{position: 'absolute', left: X, top: 580, width: W, ...big(inK(T, 0.3), INK, 52)}}>{DENY.a}</div>
      <Quote q={DENY.q} k={inK(T, DQ)} top={790} />
      {src(DENY.who, 990, inK(T, DQ))}
    </div>
  );
};

// ---------- 3. HERO, NEW FAMILY "case file": 12 report forms land, then file into one investigation paper ----------
export const FILE = {
  kick: 'SIASATAN POLIS',
  a: 'Polis menerima 12 laporan.',
  reason: 'Kertas siasatan dibuka kerana dakwaan ini melibatkan campur tangan asing dan kedaulatan negara.',
  folder: 'KERTAS SIASATAN',
  src: 'SUMBER: JAWAPAN BERTULIS KDN, 7 DIS (KOSMO, THE STAR)',
};
const SL = {w: 190, h: 140, gx: 32, gy: 20, top: 540}; // 4 x 3 grid fills W exactly
const SLIP_AT = 0.6;
const SLIP_STEP = 0.18;
const FOLD_AT = SLIP_AT + 11 * SLIP_STEP + 0.7; // forms collapse into the file
const FD = {w: 460, h: 300, top: 560};
const REASON_AT = FOLD_AT + 1.0;
export const FILE_S = r20(REASON_AT + readS(wordsOf(FILE.reason)) + 1.0);
export const FILE_CUES = {slips: Array.from({length: 12}, (_, i) => SLIP_AT + i * SLIP_STEP), fold: FOLD_AT, reason: REASON_AT};
const Slip: React.FC<{n: number}> = ({n}) => (
  <div style={{position: 'relative', width: SL.w, height: SL.h, boxSizing: 'border-box', background: '#E9E5D8', border: '2px solid #BDB8A8', padding: '10px 12px'}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 17, letterSpacing: 1, color: '#050505', background: AMBER, padding: '2px 6px', display: 'inline-block'}}>LAPORAN POLIS</div>
    {[0, 1, 2].map((i) => <div key={i} style={{height: 6, background: '#B9B4A4', marginTop: 12, width: `${92 - i * 18}%`}} />)}
    <div style={{position: 'absolute', right: 10, bottom: 6, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: '#3A3A37'}}>{String(n).padStart(2, '0')}</div>
  </div>
);
export const FileBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, FILE_S);
  if (k <= 0) return null;
  const fd = prog(T, FOLD_AT + 0.3, FOLD_AT + 0.8, ARRIVE);
  const fcx = W / 2;
  const fcy = FD.top + FD.h / 2;
  const count = Math.min(12, Math.max(0, Math.floor((T - SLIP_AT) / SLIP_STEP) + 1));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(FILE.kick)}
      <div style={{position: 'absolute', left: X, top: 458, width: W, ...big(inK(T, 0.2), INK, 48)}}>
        Polis menerima <span style={{color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{count}</span> laporan.
      </div>
      {/* the file: behind the forms until they land */}
      <div style={{position: 'absolute', left: X + fcx - FD.w / 2, top: FD.top, width: FD.w, height: FD.h, opacity: fd, transform: `scale(${0.94 + 0.06 * fd})`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 200, height: 44, background: '#C9A24A', borderRadius: '8px 8px 0 0'}} />
        <div style={{position: 'absolute', left: 0, top: 36, width: FD.w, height: FD.h - 36, background: '#D8B45A', borderRadius: '0 8px 8px 8px', boxShadow: '0 18px 40px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: 30, top: 34, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: '#1A1A18'}}>{FILE.folder}</div>
          <div style={{position: 'absolute', left: 30, top: 92, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.5, color: '#3A3220'}}>12 LAPORAN POLIS</div>
          <div style={{position: 'absolute', left: 30, bottom: 30, border: '4px solid #1A1A18', padding: '6px 14px', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#1A1A18', opacity: prog(T, FOLD_AT + 0.7, FOLD_AT + 1.0, ARRIVE)}}>DIBUKA</div>
        </div>
      </div>
      {Array.from({length: 12}).map((_, i) => {
        const a = SLIP_AT + i * SLIP_STEP;
        const inS = prog(T, a, a + 0.3, ARRIVE);
        if (inS <= 0) return null;
        const col = i % 4;
        const row = Math.floor(i / 4);
        const sx = col * (SL.w + SL.gx) + SL.w / 2;
        const sy = SL.top + row * (SL.h + SL.gy) + SL.h / 2;
        const c = prog(T, FOLD_AT + i * 0.03, FOLD_AT + i * 0.03 + 0.55, ARRIVE);
        const gone = prog(c, 0.75, 1);
        return (
          <div key={i} style={{position: 'absolute', left: X + sx - SL.w / 2, top: sy - SL.h / 2, opacity: inS * (1 - gone), transform: `translate(${(fcx - sx) * c}px, ${(fcy - sy) * c + (1 - inS) * -30}px) scale(${1 - 0.55 * c})`}}>
            <Slip n={i + 1} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 890, width: W, ...big(inK(T, REASON_AT), INK, 40)}}>{FILE.reason}</div>
      {src(FILE.src, 1050, inK(T, REASON_AT + 0.4))}
    </div>
  );
};

// ---------- 4. the 7 Dis written reply (Kosmo verbatim) ----------
export const KDN = {
  kick: 'JAWAPAN BERTULIS KDN, 7 DIS 2026',
  asked: 'MENJAWAB SOALAN RAMKARPAL SINGH (PH-BUKIT GELUGOR)',
  q: '“…belum terdapat sebarang pengesahan rasmi bahawa kerajaan Amerika Syarikat pernah berusaha untuk menumbangkan Kerajaan Malaysia…”',
  src: 'SUMBER: JAWAPAN BERTULIS KDN, 7 DIS (KOSMO, 8 DIS)',
  status: 'Siasatan polis masih berjalan. Belum ada keputusan muktamad.',
};
const SAIF: Who = {name: 'Saifuddin Nasution Ismail', role: 'MENTERI DALAM NEGERI', photo: 'radar/hadias/saifuddin_face.jpg', pos: '50% 40%', credit: 'FOTO: THE STAR, NOV 2026'};
const KQ = 0.7;
const KS = r20(KQ + readS(wordsOf(KDN.q)) + 0.1);
export const KDN_S = r20(KS + readS(wordsOf(KDN.status)) + 0.8);
export const KDN_CUES = {q: KQ, status: KS};
export const KdnBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, KDN_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(KDN.kick)}
      <Speaker T={T} who={SAIF} />
      <div style={{position: 'absolute', left: X, top: 640, width: 600, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, ...rise(inK(T, 0.4))}}>{KDN.asked}</div>
      <Quote q={KDN.q} k={inK(T, KQ)} top={736} />
      <div style={{position: 'absolute', left: X, top: 962, width: W, ...big(inK(T, KS), AMBER, 38)}}>{KDN.status}</div>
      {src(KDN.src, 1062, inK(T, KS))}
    </div>
  );
};

export const ASK = 'Sejauh manakah hasil siasatan ini patut didedahkan kepada orang ramai?'; // Fable pick; needs user OK
