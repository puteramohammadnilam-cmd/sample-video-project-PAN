// Beats for FOKUS 'Projek hidrogen RM8.5 bilion Bintulu dibatalkan Sumitomo' (Sabtu 12 Dis 2026, user pick #14 of the 24 h list).
// Facts research/fokus_h2ornbill_agentA.md, _agentB.md, _verify.md. Assets public/radar/h2/ (CREDITS.md).
// Hero (map layer, stories_hidrogen.tsx): NEW FAMILY in the last 5 "globe flight: Bintulu → Jepun tanker with a price tag".
// Scrim beats here: claim split (BATAL vs TERUSKAN), money (three official lines), deadline rail, views + government last word.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const DIM = '#5E5D58';
const X = 112;
const W = 818; // clear of the TikTok rail
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 42): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kickS: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const srcS: React.CSSProperties = {fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL};
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const at2 = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.1);
const KICK_Y = 412;
const Kick: React.FC<{s: string; T: number; top?: number; color?: string}> = ({s, T, top = KICK_Y, color = AMBER}) => (
  <div style={{position: 'absolute', left: X, top, ...kickS, color, opacity: prog(T, 0.1, 0.45)}}>{s}</div>
);
const Face: React.FC<{src: string; size: number; k: number}> = ({src, size, k}) => (
  <div style={{width: size, height: size, flex: 'none', borderRadius: 8, overflow: 'hidden', border: `2px solid ${EDGE}`, opacity: k}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%'}} />
  </div>
);

export const S = {
  head1: 'Projek hidrogen RM8.5 bilion di Bintulu dibatalkan Sumitomo.',
  head2: 'Sarawak kata akan teruskan.',
  brief: 'Nilai itu anggaran Bloomberg. Premier Sarawak berkata rancangan hidrogen diteruskan.',
};

// ---------- route text: the band over the map while the tanker sails (the map itself is in stories_hidrogen.tsx) ----------
export const ROUTE = {
  k1: 'RANCANGAN H2ORNBILL, DIMETERAI 2023',
  l1: 'Sasarannya kira-kira 90,000 tan hidrogen setahun, mulai 2030.',
  l2: 'Kebanyakannya untuk Jepun. Nilainya, menurut Bloomberg: RM8.5 bilion.',
  k2: 'KOS SEKILOGRAM HIDROGEN',
  l3: 'Anggaran Borneo Post: kurang RM20 untuk menghasilkannya di Sarawak.',
  s3: 'BORNEO POST, 27 MEI 2026',
  l4: 'Pengerusi SEDC Energy: apabila sampai di Jepun, kira-kira RM50.',
  s4: 'SEDC ENERGY KEPADA NIKKEI ASIA, VIA BORNEO POST, 27 MEI 2026',
  l5: 'Menurut Bloomberg, ia tidak terpilih untuk subsidi 15 tahun Jepun.',
  s5: 'BLOOMBERG, VIA THE STAR, 9 DIS',
};
const R1 = 0.5;
const R2 = at2(R1, ROUTE.k1, ROUTE.l1);
export const SHIP: [number, number] = [r20(at2(R2, ROUTE.l2) - 0.3), 0]; // [start, end] filled below
const R3 = r20(SHIP[0] + 0.3);
const R4 = at2(R3, ROUTE.k2, ROUTE.l3) + 0.6;
SHIP[1] = r20(R4 - 0.4);
const R5 = at2(R4, ROUTE.l4);
export const ROUTE_S = r20(R5 + readS(wordsOf(ROUTE.l5)) + 1.2);
export const ROUTE_CUES = {ship: SHIP[0], land: SHIP[1], l4: R4, l5: R5};
export const RouteText: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ROUTE_S);
  if (k <= 0) return null;
  const a = 1 - prog(T, R3 - 0.4, R3 - 0.05); // plan lines give way to the cost lines
  const b = prog(T, R3 - 0.05, R3 + 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 340, background: 'linear-gradient(rgba(5,5,5,0.92), rgba(5,5,5,0.85) 72%, rgba(5,5,5,0))'}} />
      <div style={{opacity: a}}>
        <Kick s={ROUTE.k1} T={T - R1} top={380} />
        <div style={{position: 'absolute', left: X, top: 424, width: W, ...big(inK(T, R1), INK, 42)}}>{ROUTE.l1}</div>
        <div style={{position: 'absolute', left: X, top: 530, width: W, ...big(inK(T, R2), AMBER, 40)}}>{ROUTE.l2}</div>
      </div>
      <div style={{opacity: b}}>
        <Kick s={ROUTE.k2} T={T - R3} top={380} />
        <div style={{position: 'absolute', left: X, top: 424, width: W, ...big(inK(T, R3), INK, 42), opacity: inK(T, R3) * (1 - prog(T, R4 - 0.35, R4))}}>{ROUTE.l3}</div>
        <div style={{position: 'absolute', left: X, top: 424, width: W, ...big(inK(T, R4), INK, 42), opacity: inK(T, R4) * (1 - prog(T, R5 - 0.35, R5))}}>{ROUTE.l4}</div>
        <div style={{position: 'absolute', left: X, top: 424, width: W, ...big(inK(T, R5), AMBER, 42)}}>{ROUTE.l5}</div>
        <div style={{position: 'absolute', left: X, top: 590, width: W, ...srcS, opacity: inK(T, R3) * (1 - prog(T, R4 - 0.35, R4))}}>{ROUTE.s3}</div>
        <div style={{position: 'absolute', left: X, top: 590, width: W, ...srcS, opacity: inK(T, R4) * (1 - prog(T, R5 - 0.35, R5))}}>{ROUTE.s4}</div>
        <div style={{position: 'absolute', left: X, top: 590, width: W, ...srcS, opacity: inK(T, R5)}}>{ROUTE.s5}</div>
      </div>
    </div>
  );
};

// ---------- 1. claim split: Sumitomo BATAL vs Premier TERUSKAN ----------
export const CLAIM = {
  kick: 'DUA KENYATAAN',
  a: {who: 'SUMITOMO KEPADA BLOOMBERG', when: '8 DIS', said: '"Kami memutuskan untuk membatalkan projek hidrogen H2ornbill di Sarawak."', note: 'TERJEMAHAN PAKSI', stamp: 'DIBATALKAN'},
  b: {who: 'PREMIER ABANG JOHARI', when: '9 DIS', said: '"Kita akan teruskan."', note: 'TERJEMAHAN PAKSI, MALAY MAIL', stamp: 'DITERUSKAN'},
  line: 'Menurut Bloomberg, keputusan dibuat pada akhir Ogos. Ia hanya diketahui umum pada 8 Dis.',
};
const CA = 0.6;
const CB = at2(CA, CLAIM.a.said) + 0.4;
const CL = at2(CB, CLAIM.b.said) + 0.3;
export const CLAIM_S = r20(CL + readS(wordsOf(CLAIM.line)) + 1.2);
export const CLAIM_CUES = {a: CA, sa: CA + 1.2, b: CB, sb: CB + 1.0};
const Said: React.FC<{T: number; at: number; top: number; who: string; when: string; said: string; note: string; stamp: string; face?: string; logo?: string; tone: string}> = (p) => {
  const c = inK(p.T, p.at);
  const s = prog(p.T, p.at + 1.0, p.at + 1.35, STAMP);
  return (
    <div style={{position: 'absolute', left: X, top: p.top, width: W, boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(14,14,13,0.95)', padding: '22px 26px', display: 'flex', gap: 24, ...rise(c, 14)}}>
      {p.face ? <Face src={p.face} size={150} k={1} /> : null}
      {p.logo ? (
        <div style={{width: 150, height: 150, flex: 'none', background: '#F2F0E8', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14, boxSizing: 'border-box'}}>
          <Img src={staticFile(p.logo)} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}} />
        </div>
      ) : null}
      <div style={{flex: 1}}>
        <div style={{...kickS, fontSize: 22, color: LBL}}>{p.who}, {p.when}</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{p.said}</div>
        <div style={{marginTop: 10, ...srcS, fontSize: 22}}>{p.note}</div>
      </div>
      <div style={{position: 'absolute', right: 96, top: -48, background: p.tone, padding: '6px 16px', ...kickS, fontSize: 26, fontWeight: 800, color: '#050505', opacity: prog(p.T, p.at + 1.0, p.at + 1.15), transform: `rotate(-3deg) scale(${0.6 + 0.4 * s})`}}>{p.stamp}</div>
    </div>
  );
};
export const ClaimBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CLAIM_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={CLAIM.kick} T={T} />
      <Said T={T} at={CA} top={450} {...CLAIM.a} logo="radar/h2/logo_sumitomo.png" tone={AMBER} />
      <Said T={T} at={CB} top={750} {...CLAIM.b} face="radar/h2/abangjo.jpg" tone={INK} />
      <div style={{position: 'absolute', left: X, top: 960, width: W, ...big(inK(T, CL), AMBER, 40)}}>{CLAIM.line}</div>
    </div>
  );
};

// ---------- 2. money: three official lines, then what is not known ----------
export const MONEY = {
  kick: 'ADAKAH SARAWAK RUGI?',
  rows: [
    {face: 'radar/h2/simkuihian.jpg', who: 'SIM KUI HIAN, TIMBALAN PREMIER SARAWAK, 8 DIS', said: '"Kita tidak rugi wang."', note: 'TERJEMAHAN PAKSI'},
    {logo: 'radar/h2/logo_sedc.png', who: 'SEDC ENERGY, SYARIKAT KERAJAAN NEGERI, VIA THE STAR, 9 DIS', said: 'Kos awal ditanggung rakan kongsi dari Jepun dan Korea.'},
    {who: 'TIMBALAN MENTERI EKONOMI, DEWAN NEGARA, 10 DIS', said: 'Tiada implikasi kewangan kepada kerajaan persekutuan dan negeri.'},
  ] as {face?: string; logo?: string; who: string; said: string; note?: string}[],
  line: 'Jumlah yang telah dibelanjakan untuk hidrogen tidak didedahkan.',
};
const M0 = 0.15;
const MT = MONEY.rows.reduce<number[]>((acc, r, i) => [...acc, i === 0 ? M0 : at2(acc[i - 1], MONEY.rows[i - 1].who, MONEY.rows[i - 1].said) - 0.6], []);
const ML = at2(MT[MT.length - 1], MONEY.rows[MONEY.rows.length - 1].said) + 0.2;
export const MONEY_S = r20(ML + readS(wordsOf(MONEY.line)) + 1.3);
export const MONEY_CUES = {rows: MT, line: ML};
export const MoneyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, MONEY_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={MONEY.kick} T={T} />
      {MONEY.rows.map((r, i) => {
        const c = inK(T, MT[i]);
        return (
          <div key={r.who} style={{position: 'absolute', left: X, top: 470 + i * 168, width: W, display: 'flex', gap: 22, alignItems: 'center', borderBottom: `2px solid ${EDGE}`, paddingBottom: 18, ...rise(c, 12)}}>
            {r.face ? <Face src={r.face} size={110} k={1} /> : null}
            {r.logo ? (
              <div style={{width: 120, height: 120, flex: 'none', background: INK, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10, boxSizing: 'border-box'}}>
                <Img src={staticFile(r.logo)} style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}} />
              </div>
            ) : null}
            {!r.face && !r.logo ? <div style={{width: 6, alignSelf: 'stretch', flex: 'none', background: LBL, marginLeft: 57, marginRight: 57}} /> : null}
            <div style={{flex: 1}}>
              <div style={{...kickS, fontSize: 22, color: LBL}}>{r.who}</div>
              <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{r.said}</div>
              {r.note ? <div style={{marginTop: 6, ...srcS, fontSize: 22}}>{r.note}</div> : null}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 470 + 3 * 168 + 6, width: W, ...big(inK(T, ML), AMBER, 42)}}>{MONEY.line}</div>
    </div>
  );
};

// ---------- 3. deadline rail: the export year slides 2023 → 2027 → 2030 ----------
export const RAIL = {
  kick: 'BILA EKSPORT DIJANGKA BERMULA',
  y0: 2020,
  y1: 2031,
  stops: [
    {said: 'DISEBUT PADA 2020', year: 2023, big: '2023'},
    {said: 'SASARAN H2ORNBILL, 2023', year: 2030, big: '2030'},
    {said: 'PENGERUSI SEDC ENERGY, MEI 2026', year: 2030, big: '2030', strike: '90,000 TAN TIDAK LAGI DAPAT DICAPAI'},
  ] as {said: string; year: number; big: string; strike?: string}[],
  line: 'Pada 2025, H2ornbill dan H2biscus mengecilkan kapasiti kerana kurang permintaan.',
  src: 'SUMBER: MALAY MAIL (23 OKT 2020), SUMITOMO (18 DIS 2023), BORNEO POST (27 MEI 2026), MAJLIS INDUSTRI TENAGA VIA FMT (8 APR 2026)',
};
const S0 = 0.9;
const SDT = 2.2;
const RL = r20(S0 + SDT * RAIL.stops.length + 0.4);
export const RAIL_S = r20(RL + readS(wordsOf(RAIL.line)) + 1.3);
export const RAIL_CUES = {stops: RAIL.stops.map((_, i) => S0 + i * SDT)};
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S);
  if (k <= 0) return null;
  const top = 720;
  const xOf = (y: number) => X + 40 + ((y - RAIL.y0) / (RAIL.y1 - RAIL.y0)) * (W - 80);
  const idx = RAIL.stops.reduce((acc, _, i) => (T >= S0 + i * SDT - 0.1 ? i : acc), 0);
  const cur = RAIL.stops[idx];
  // the marker slides from stop to stop (timeline slide, literal motion)
  const pos = RAIL.stops.reduce((p, s, i) => (i === 0 ? s.year : p + (s.year - RAIL.stops[i - 1].year) * prog(T, S0 + i * SDT - 0.2, S0 + i * SDT + 0.8, ARRIVE)), 0);
  const mk = prog(T, S0, S0 + 0.4, ARRIVE);
  const sk = cur.strike ? prog(T, S0 + idx * SDT + 0.2, S0 + idx * SDT + 0.6, ARRIVE) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={RAIL.kick} T={T} />
      <div style={{position: 'absolute', left: X, top, width: W, height: 4, background: EDGE}} />
      {[2020, 2023, 2026, 2030].map((y) => (
        <div key={y} style={{position: 'absolute', left: xOf(y) - 50, width: 100, top: top + 22, textAlign: 'center', ...kickS, fontSize: 22, color: y === 2026 ? INK : DIM}}>{y === 2026 ? 'KINI' : y}</div>
      ))}
      <div style={{position: 'absolute', left: xOf(2026.95) - 2, top: top - 16, width: 4, height: 36, background: INK}} />
      {[2023, 2030].map((y, i) => (
        <div key={y} style={{position: 'absolute', left: xOf(y) - 8, top: top - 6, width: 16, height: 16, borderRadius: 8, background: i === 0 && idx > 0 ? DIM : AMBER, opacity: inK(T, S0 + i * SDT)}} />
      ))}
      <div style={{position: 'absolute', left: xOf(pos) - 200, width: 400, top: top - 196, textAlign: 'center', opacity: mk}}>
        <div style={{...kickS, fontSize: 22, color: LBL}}>{cur.said}</div>
        <div style={{position: 'relative', display: 'inline-block', fontFamily: SANS, fontWeight: 900, fontSize: 80, lineHeight: 1.05, color: sk > 0.5 ? DIM : AMBER}}>
          {cur.big}
          <div style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 7, background: AMBER, transform: `scaleX(${sk})`, transformOrigin: 'left'}} />
        </div>
        <div style={{margin: '6px auto 0', width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `18px solid ${AMBER}`}} />
      </div>
      {cur.strike ? <div style={{position: 'absolute', left: X, top: top + 84, width: W, ...kickS, fontSize: 30, fontWeight: 800, color: AMBER, opacity: sk}}>{cur.strike}</div> : null}
      <div style={{position: 'absolute', left: X, top: top + 140, width: W, ...big(inK(T, RL), INK, 44)}}>{RAIL.line}</div>
      <div style={{position: 'absolute', left: X, top: top + 310, width: W, ...srcS, fontSize: 22, opacity: inK(T, RL)}}>{RAIL.src}</div>
    </div>
  );
};

// ---------- 4. views, then the government's last word ----------
export const VIEWS = {
  kick: 'PANDANGAN',
  rows: [
    {face: 'radar/h2/chong.jpg', who: 'CHONG CHIENG JEN, DAP SARAWAK, 9 DIS', said: 'Mahu jawatankuasa dwipartisan dan pendedahan kepada umum.'},
    {who: 'AWANG AZMAN PAWI, UNIVERSITI MALAYA, 12 DIS', said: 'Bezakan aspirasi daripada pencapaian.'},
  ] as {face?: string; who: string; said: string}[],
  last: {face: 'radar/h2/abangjo.jpg', who: 'ABANG JOHARI, PREMIER SARAWAK, 9 DIS', said: 'Isunya eksport: mereka memerlukan insentif kerajaan Jepun. Sarawak sudah menghasilkan hidrogen secara kecil untuk kegunaan domestik.'},
  src: 'FMT 9, 12 DIS; MALAY MAIL 9 DIS',
};
const V0 = 0.15;
const V1 = at2(V0, VIEWS.rows[0].who, VIEWS.rows[0].said) - 0.6;
const VL = at2(V1, VIEWS.rows[1].who, VIEWS.rows[1].said) - 0.3;
export const VIEWS_S = r20(VL + readS(wordsOf(VIEWS.last.who, VIEWS.last.said)) + 1.0);
export const VIEWS_CUES = {rows: [V0, V1], last: VL};
export const ViewsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, VIEWS_S);
  if (k <= 0) return null;
  const lk = inK(T, VL);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={VIEWS.kick} T={T} color={LBL} />
      {VIEWS.rows.map((r, i) => {
        const at = i === 0 ? V0 : V1;
        return (
          <div key={r.who} style={{position: 'absolute', left: X, top: 460 + i * 160, width: W, display: 'flex', gap: 22, alignItems: 'center', borderBottom: `2px solid ${EDGE}`, paddingBottom: 18, ...rise(inK(T, at), 12)}}>
            {r.face ? <Face src={r.face} size={116} k={1} /> : <div style={{width: 6, alignSelf: 'stretch', flex: 'none', background: LBL, marginLeft: 55, marginRight: 55}} />}
            <div style={{flex: 1}}>
              <div style={{...kickS, fontSize: 22, color: LBL}}>{r.who}</div>
              <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{r.said}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 790, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(14,14,13,0.95)', padding: '20px 24px', display: 'flex', gap: 22, ...rise(lk, 14)}}>
        <Face src={VIEWS.last.face} size={100} k={1} />
        <div style={{flex: 1}}>
          <div style={{...kickS, fontSize: 22, color: AMBER}}>{VIEWS.last.who}</div>
          <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{VIEWS.last.said}</div>
        </div>
      </div>
      
    </div>
  );
};

export const ASK = 'Bilakah Sarawak patut mendedahkan belanja hidrogennya?'; // Fable pick (user: "ask fable")
