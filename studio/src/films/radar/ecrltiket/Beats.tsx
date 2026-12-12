// Beats for RADAR 'Tiket ECRL dijual esok, diskaun 30%' (Fri 4 Dis 2026, user pick "make ecrl" from the evening news list).
// Facts research/radar_ecrl_tiket_facts.md: MRL statement via Bernama (mediaselangor.com/en/2026/12/410635, 3 Dis 3:01 pg) and
// SoyaCincau BM (4 Dis 4:36 ptg). Sale online only at www.ecrl.com.my from Sat 5 Dis 12.01 tengah hari; counters from 12 Dis;
// 30% off Economy, Express and Transit, trips 12 Dis 2026 to 12 Jan 2027; not with concession fares. Gombak to Kota Bharu from
// RM125 Transit (promo from RM88), RM147 Express (promo not stated: RM102.90 DIKIRA PAKSI). Dynamic fares. Citizen-only and
// adult-only limits are SoyaCincau only: caption, never on screen.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const PAPER = '#EDE7D3';
const PINK = '#26241C';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER, k = 1) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color, opacity: k}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const SRC_MRL = 'SUMBER: KENYATAAN MRL MELALUI BERNAMA, 3 DIS';

export const S = {
  head1: 'Tiket ECRL dijual Sabtu 5 Dis,',
  head2: '12.01\u2002tengah hari.', // en space: the tall stage tracking ate the plain space after 12.01
  head3: 'Diskaun 30% kelas Ekonomi.',
  brief: 'Tren Gombak ke Kota Bharu mula 12 Dis, kata MRL.',
};

// ---------- 0. map overlay: the line draws Gombak to Kota Bharu, the 4 express stops (approximate alignment) ----------
type LL = [number, number];
const LINE: LL[] = [
  [3.235, 101.722], [3.52, 101.91], [3.45, 102.38], [3.59, 102.77], [3.84, 103.27], [3.97, 103.4], [4.23, 103.42],
  [4.76, 103.41], [5.29, 103.13], [5.74, 102.5], [5.83, 102.4], [6.1, 102.27],
];
const cum = LINE.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0], []);
const TOTAL = cum[cum.length - 1];
const along = (u: number): LL => {
  const d = Math.max(0, Math.min(1, u)) * TOTAL;
  const i = Math.max(1, cum.findIndex((c) => c >= d));
  const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
  return [LINE[i - 1][0] + (LINE[i][0] - LINE[i - 1][0]) * k, LINE[i - 1][1] + (LINE[i][1] - LINE[i - 1][1]) * k];
};
const STOPS: {name: string; idx: number; side: 'l' | 'r'}[] = [
  {name: 'GOMBAK', idx: 0, side: 'l'},
  {name: 'KOTASAS', idx: 4, side: 'l'},
  {name: 'KUALA TERENGGANU', idx: 8, side: 'l'},
  {name: 'KOTA BHARU', idx: 11, side: 'l'},
];
export const ROUTE_DRAW = 3.0; // seconds the line takes to reach Kota Bharu
export const Route: React.FC<OverlayProps & {from: number; to: number}> = ({t, proj, cover, from, to}) => {
  const k = prog(t, from, from + 0.3, ARRIVE) * (1 - prog(t, to - 0.3, to + 0.3, LEAVE)) * (1 - cover);
  if (k <= 0) return null;
  const u = prog(t, from + 0.2, from + 0.2 + ROUTE_DRAW);
  const n = 80;
  const pts = Array.from({length: n + 1}, (_, i) => proj(...along((i / n) * u)));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const head = proj(...along(u));
  const note = prog(t, from + 0.4, from + 0.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={d} fill="none" stroke="#050505" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
        <path d={d} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        {u > 0 && u < 1 ? <circle cx={head.x} cy={head.y} r={11} fill="#FFF3CF" /> : null}
        {STOPS.map((s) => {
          const p = proj(...LINE[s.idx]);
          const c = u >= cum[s.idx] / TOTAL ? 1 : 0;
          return <circle key={s.name} cx={p.x} cy={p.y} r={9} fill="#fff" stroke="#050505" strokeWidth={3} opacity={c} />;
        })}
      </svg>
      {STOPS.map((s) => {
        const p = proj(...LINE[s.idx]);
        const at = from + 0.2 + (cum[s.idx] / TOTAL) * ROUTE_DRAW;
        const c = prog(t, at, at + 0.35, ARRIVE);
        const left = s.side === 'l';
        return (
          <div key={s.name} style={{position: 'absolute', top: p.y - 22, ...(left ? {right: 1080 - p.x + 22} : {left: p.x + 22}), background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '4px 12px', whiteSpace: 'nowrap', boxShadow: '0 3px 10px rgba(0,0,0,0.6)', ...rise(c, 8)}}>{s.name}</div>
        );
      })}
      <div style={{position: 'absolute', left: 640, top: 840, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.85)', padding: '8px 14px', ...rise(note, 8)}}>
        <span style={{width: 34, height: 7, background: AMBER}} />
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: 1.25, letterSpacing: 1, color: INK}}>4 HENTIAN EKSPRES<br />LALUAN ANGGARAN</span>
      </div>
    </div>
  );
};

// ---------- 1. where to buy: the official address, typed into a plain browser bar, then MRL's own warning ----------
const URL = 'www.ecrl.com.my';
export const WHERE = {
  kick: 'BELI DI MANA',
  a: 'Buat masa ini, tiket dijual di laman rasmi ECRL sahaja.',
  a2: 'Kaunter stesen buka 12 Dis.',
  b: 'Jangan beli di laman web, pautan atau agen yang tidak dikenali, kata MRL.',
};
const WA = 1.2;
const WB = WA + readS(wordsOf(WHERE.a, WHERE.a2)) + 0.1;
export const WHERE_S = r20(WB + readS(wordsOf(WHERE.b)) + 0.9);
export const WHERE_CUES = {type: 0.4, b: WB};
export const WhereBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHERE_S, 0.35, 0.3);
  if (k <= 0) return null;
  const bar = prog(T, 0.1, 0.4, ARRIVE);
  const n = Math.round(URL.length * prog(T, 0.4, 1.1));
  const kb = prog(T, WB, WB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHERE.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, height: 96, boxSizing: 'border-box', borderRadius: 48, background: '#F2F0E8', display: 'flex', alignItems: 'center', gap: 18, padding: '0 34px', boxShadow: '0 10px 26px rgba(0,0,0,0.55)', ...rise(bar)}}>
        <svg width={30} height={36} viewBox="0 0 30 36" fill="none" stroke={PINK} strokeWidth={3.5}>
          <rect x={3} y={15} width={24} height={18} rx={3} fill={PINK} />
          <path d="M8 15v-5a7 7 0 0 1 14 0v5" />
        </svg>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: PINK, letterSpacing: 0}}>
          {URL.slice(0, n)}
          <span style={{opacity: T % 0.8 < 0.4 && n < URL.length ? 1 : 0}}>|</span>
        </span>
      </div>
      <div style={{position: 'absolute', left: X, top: 600, width: W, ...big(prog(T, WA, WA + 0.4, ARRIVE), INK, 44)}}>{WHERE.a}</div>
      <div style={{position: 'absolute', left: X, top: 718, width: W, ...big(prog(T, WA + 0.5, WA + 0.9, ARRIVE), AMBER, 34)}}>{WHERE.a2}</div>
      <div style={{position: 'absolute', left: X, top: 800, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '16px 24px', ...big(kb, INK, 40)}}>{WHERE.b}</div>
      {src(SRC_MRL, 1010, kb)}
    </div>
  );
};

// ---------- 2. hero (new family TICKET): one paper economy ticket, the two classes cut 30%, stamped, with the trip window ----------
export const TICKET = {
  kick: 'DISKAUN 30%, KELAS EKONOMI',
  line: 'Untuk perjalanan 12 Dis hingga 12 Jan.',
  note: '* Ekspres: 30% daripada RM147, dikira PAKSI. MRL belum umum harga promosi Ekspres.',
  note2: 'Tambang dinamik, harga boleh berubah.',
};
const ROWS = [
  {cls: 'TRANSIT', was: 'RM125', now: 'RM88', calc: false},
  {cls: 'EKSPRES', was: 'RM147', now: '±RM103', calc: true},
];
const ROW_AT = [0.9, 1.3];
const CUT_AT = [1.9, 2.5];
const STAMP_AT = 3.2;
const STRIP_AT = 3.7;
const LINE_AT = 4.1;
const NOTE_AT = LINE_AT + readS(wordsOf(TICKET.line)) + 0.1;
export const TICKET_S = r20(NOTE_AT + readS(wordsOf(TICKET.note, TICKET.note2)) + 1.0);
export const TICKET_CUES = {cut: CUT_AT, stamp: STAMP_AT, strip: STRIP_AT};
const TK = {x: X, y: 452, w: W, h: 462};
export const TicketBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TICKET_S, 0.35, 0.3);
  if (k <= 0) return null;
  const arrive = prog(T, 0.15, 0.75, ARRIVE);
  const st = prog(T, STAMP_AT, STAMP_AT + 0.25, STAMP);
  const strip = prog(T, STRIP_AT, STRIP_AT + 0.4, ARRIVE);
  const drift = 1 + 0.02 * prog(T, 0, TICKET_S);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TICKET.kick)}
      <div style={{position: 'absolute', left: TK.x, top: TK.y, width: TK.w, height: TK.h, transformOrigin: '50% 50%', transform: `translateY(${(1 - arrive) * 40}px) rotate(${-1.5 + 1.5 * arrive}deg) scale(${drift})`, opacity: arrive}}>
        <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
          <div style={{height: 78, background: '#1B1B19', borderBottom: `6px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px'}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: INK}}>ECRL</span>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL}}>ILUSTRASI, EKONOMI, SEHALA</span>
          </div>
          <div style={{padding: '18px 30px 0', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: PINK, letterSpacing: -0.5}}>GOMBAK KE KOTA BHARU</div>
          <div style={{margin: '14px 30px 0', borderTop: `3px dashed #B9B19A`}} />
          {ROWS.map((r, i) => {
            const c = prog(T, ROW_AT[i], ROW_AT[i] + 0.35, ARRIVE);
            const cut = prog(T, CUT_AT[i], CUT_AT[i] + 0.3, ARRIVE);
            const nw = prog(T, CUT_AT[i] + 0.25, CUT_AT[i] + 0.6, ARRIVE);
            return (
              <div key={r.cls} style={{display: 'flex', alignItems: 'center', height: 104, padding: '0 30px', borderBottom: i === 0 ? '2px solid #D3CBB2' : 'none', ...rise(c, 8)}}>
                <span style={{width: 210, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: '#5E584A'}}>{r.cls}</span>
                <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 46, color: '#77715F'}}>
                  {r.was}
                  <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 6, background: '#C2410C', transformOrigin: '0 50%', transform: `scaleX(${cut}) rotate(-6deg)`}} />
                </span>
                <span style={{marginLeft: 26, display: 'flex', alignItems: 'baseline', gap: 10, fontFamily: SANS, fontWeight: 900, fontSize: 64, color: PINK, ...rise(nw, 10)}}>
                  <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#5E584A'}}>DARI</span>
                  {r.now}
                  {r.calc ? <span style={{fontSize: 40, color: '#B45309'}}>*</span> : null}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', right: 24, top: 96, transform: `rotate(-8deg) scale(${1.35 - 0.35 * st})`, opacity: st, border: `5px solid #B45309`, borderRadius: 8, padding: '4px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 2, color: '#B45309', background: 'rgba(237,231,211,0.85)'}}>-30%</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: TK.h - 72, height: 72, background: '#1B1B19', borderTop: `3px dashed #8A8473`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, borderRadius: '0 0 14px 14px', opacity: strip}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL}}>PERJALANAN</span>
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 1, color: AMBER}}>12 DIS 2026 HINGGA 12 JAN 2027</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: X, top: 934, width: W, ...big(prog(T, LINE_AT, LINE_AT + 0.4, ARRIVE), INK, 40)}}>{TICKET.line}</div>
      <div style={{position: 'absolute', left: X, top: 996, width: W, fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.22, color: INK, opacity: prog(T, NOTE_AT, NOTE_AT + 0.4, ARRIVE)}}>
        {TICKET.note}
        <div style={{marginTop: 6, color: LBL}}>{TICKET.note2}</div>
      </div>
    </div>
  );
};

// ---------- 3. who does not get it: the 30% does not stack with concession fares; the concessions themselves stay ----------
export const CONC = {
  kick: 'TAK BOLEH DIGABUNG',
  a: 'Diskaun 30% ini tak boleh digabung dengan tambang konsesi.',
  kick2: 'KONSESI SEDIA ADA',
  rows: [
    {pct: '50%', who: 'Kanak-kanak 2 hingga 12 tahun, warga emas, OKU, pesara kerajaan.'},
    {pct: '40%', who: 'Pelajar 13 hingga 24 tahun.'},
  ],
};
const CB = 0.4 + readS(wordsOf(CONC.a)) + 0.1;
const CB2 = CB + 0.5; // both concession rows are one idea: they arrive together and read as one block
export const CONC_S = r20(CB + readS(wordsOf(CONC.kick2, ...CONC.rows.flatMap((r) => [r.pct, r.who]))) + 0.9);
export const CONC_CUES = {b: CB, b2: CB2};
export const ConcBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CONC_S, 0.35, 0.3);
  if (k <= 0) return null;
  const kb = prog(T, CB, CB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CONC.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 50)}}>{CONC.a}</div>
      <div style={{position: 'absolute', left: X, top: 664, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL, opacity: kb}}>{CONC.kick2}</div>
      {CONC.rows.map((r, i) => {
        const c = prog(T, i ? CB2 : CB, (i ? CB2 : CB) + 0.4, ARRIVE);
        return (
          <div key={r.pct} style={{position: 'absolute', left: X, top: 712 + i * 150, width: W, minHeight: 126, boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', gap: 24, padding: '12px 24px', ...rise(c)}}>
            <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 56, color: AMBER, width: 130}}>{r.pct}</span>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.12, color: INK, textWrap: 'balance'}}>{r.who}</span>
          </div>
        );
      })}
      {src(SRC_MRL, 1032, kb)}
    </div>
  );
};

// ---------- ending: draft, user approves before the final render ----------
export const ASK = 'Berapa tambang ECRL ke Kota Bharu yang anda sanggup bayar?'; // Fable pick (reworked C); user: "ask fable and proceed"
