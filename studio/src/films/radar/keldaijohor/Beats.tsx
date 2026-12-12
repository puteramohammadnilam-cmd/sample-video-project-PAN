// Beats for RADAR 'Akaun keldai: 13 didakwa' (Fri 4 Dis 2026). Facts research/radar_sextortkeldai_facts.md: Johor police chief
// Comm Datuk Ab Rahaman Arsad via The Star 4 Dis 10:14 (single source). Fable plan MUSTs: 13 ORANG (not accounts), no pairing of a
// person to a case or place, charges counted in CASES, "menurut polis", charged not convicted, no penalty figures (no official text
// of s.424C reachable), no "seksual" in big text, police advice and PAKSI's general steps kept apart.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER, k = 1) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color, opacity: k}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const SRC_STAR = 'SUMBER: POLIS JOHOR MELALUI THE STAR, 4 DIS';

export const S = {
  head1: 'Akaun keldai: 13 didakwa',
  head2: 'dalam kes ugut sebar',
  head3: 'gambar peribadi.',
  brief: '12 kes di Johor, rugi RM66,819. Polis Johor, 4 Dis.',
};

// ---------- 0. map overlay: the 12 cases by police district, circles by count (cases reported, not victims' homes) ----------
type LL = [number, number];
const DISTRICTS: {name: string; at: LL; n: number; dx: number; dy: number; side: 'l' | 'r'}[] = [
  {name: 'BATU PAHAT', at: [1.8548, 102.9325], n: 6, dx: -30, dy: 40, side: 'l'},
  {name: 'MUAR', at: [2.0442, 102.5689], n: 2, dx: -24, dy: -70, side: 'l'},
  {name: 'SEGAMAT', at: [2.5148, 102.8158], n: 1, dx: 26, dy: -40, side: 'r'},
  {name: 'KULAI', at: [1.6561, 103.6032], n: 1, dx: -10, dy: -84, side: 'l'},
  {name: 'JB SELATAN', at: [1.462, 103.761], n: 1, dx: -22, dy: 36, side: 'l'},
  {name: 'SERI ALAM', at: [1.501, 103.879], n: 1, dx: 24, dy: -30, side: 'r'},
];
const R1 = 22; // radius of one case; area grows with the count
export const DIST_S = 4.6;
export const Districts: React.FC<OverlayProps & {from: number}> = ({t, proj, cover, from}) => {
  const k = life(t, from, from + DIST_S, 0.35, 0.4) * (1 - cover);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 1072, display: 'flex', alignItems: 'center', gap: 12, ...rise(prog(s, 0.1, 0.4, ARRIVE), 8)}}>
        <span style={{width: 22, height: 22, borderRadius: 11, background: AMBER}} />
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: INK}}>12 KES DILAPORKAN, IKUT DAERAH POLIS</span>
      </div>
      {DISTRICTS.map((d, i) => {
        const p = proj(d.at[0], d.at[1]);
        const at = 0.4 + i * 0.3;
        const a = prog(s, at, at + 0.5, ARRIVE);
        const r = R1 * Math.sqrt(d.n) * a;
        const c = prog(s, at + 0.25, at + 0.6, ARRIVE);
        const lx = p.x + d.dx + (d.side === 'l' ? -r : r);
        return (
          <React.Fragment key={d.name}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <circle cx={p.x} cy={p.y} r={r} fill={AMBER} fillOpacity={0.35} stroke={AMBER} strokeWidth={3} />
              <circle cx={p.x} cy={p.y} r={5} fill="#fff" opacity={a} />
            </svg>
            <div style={{position: 'absolute', top: p.y + d.dy - 30, ...(d.side === 'l' ? {right: 1080 - lx} : {left: lx}), display: 'flex', flexDirection: 'column', alignItems: d.side === 'l' ? 'flex-end' : 'flex-start', gap: 4, ...rise(c, 8)}}>
              <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '4px 12px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{d.name}</div>
              <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '2px 10px'}}>{d.n} KES</div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- 1. how victims were threatened, in the police chief's order (plain icons, no people) ----------
const Icon: React.FC<{i: number; color: string}> = ({i, color}) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{flex: '0 0 auto'}} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {i === 0 ? <><rect x={18} y={6} width={28} height={52} rx={5} /><path d="M27 50h10" /><path d="M24 22l8 6-8 6z" fill={color} /></> : null}
    {i === 1 ? <><path d="M8 20V8h12M44 8h12v12M56 44v12H44M20 56H8V44" /><circle cx={32} cy={32} r={6} /></> : null}
    {i === 2 ? <><path d="M8 12h48v32H28l-12 10V44H8z" /><path d="M20 24h24M20 32h14" /></> : null}
    {i === 3 ? <><rect x={6} y={14} width={52} height={36} rx={5} /><path d="M6 24h52M14 40h12" /></> : null}
  </svg>
);
const STEPS = ['Panggilan video, kononnya nak berkenalan.', 'Mangsa dipujuk buka pakaian. Skrin dirakam.', 'Gambar dihantar di WhatsApp: bayar, atau disebar.', 'Wang dibayar ke akaun keldai.'];
const STEP_AT = STEPS.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0.6 : acc[i - 1] + readS(wordsOf(STEPS[i - 1])) + 0.1], []);
export const METHOD_S = r20(STEP_AT[3] + readS(wordsOf(STEPS[3])) + 0.9);
export const METHOD_CUES = STEP_AT;
export const MethodBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, METHOD_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('CARA MANGSA DIUGUT, MENURUT POLIS')}
      {STEPS.map((s, i) => {
        const p = prog(T, STEP_AT[i], STEP_AT[i] + 0.45, ARRIVE);
        const last = i === STEPS.length - 1;
        const col = last ? AMBER : INK;
        return (
          <div key={s} style={{position: 'absolute', left: X, top: 476 + i * 132, width: W, height: 112, boxSizing: 'border-box', border: `${last ? 3 : 2}px solid ${last ? AMBER : EDGE}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', ...rise(p)}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: LBL, width: 30}}>{i + 1}</div>
            <Icon i={i} color={col} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.08, color: col, textWrap: 'balance'}}>{s}</div>
          </div>
        );
      })}
      {src(SRC_STAR, 1012, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 2. hero: arrest sheet, 13 people (not accounts), stamped charged; charges counted by case ----------
const PLACES = ['JOHOR', 'MELAKA', 'SELANGOR', 'KUALA LUMPUR', 'PAHANG', 'SARAWAK', 'PULAU PINANG'];
export const SHEET = {
  kick: 'DITAHAN 1 DIS DI 7 LOKASI',
  who: '13 orang disyaki pemegang akaun keldai.',
  stamp: 'DIDAKWA DI MAHKAMAH, 2 DIS',
  a: '10 kes: Seksyen 424C Kanun Keseksaan.',
  b: '2 kes: Seksyen 29(1) Akta Kesalahan Kecil 1955.',
};
const TILE_AT = 1.4;
const TILE_GAP = 0.1;
const STAMP_AT = TILE_AT + 13 * TILE_GAP + 0.6;
const WHO_AT = 0.9;
const CA = Math.max(STAMP_AT + 0.9, WHO_AT + readS(wordsOf(SHEET.who)) + 1.0); // the 7 place chips are labels, read while the tiles fill
const CB = CA + readS(wordsOf(SHEET.a)) + 0.1;
export const SHEET_S = r20(CB + readS(wordsOf(SHEET.b)) + 1.0);
export const SHEET_CUES = {tiles: TILE_AT, stamp: STAMP_AT, a: CA};
export const SheetBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SHEET_S, 0.35, 0.3);
  if (k <= 0) return null;
  const st = prog(T, STAMP_AT, STAMP_AT + 0.22, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SHEET.kick)}
      <div style={{position: 'absolute', left: X, top: 458, width: W, display: 'flex', flexWrap: 'wrap', gap: 8}}>
        {PLACES.map((p, i) => (
          <div key={p} style={{border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.9)', padding: '3px 10px', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, ...rise(prog(T, 0.4 + i * 0.08, 0.7 + i * 0.08, ARRIVE), 8)}}>{p}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X, top: 560, width: W, ...big(prog(T, WHO_AT, WHO_AT + 0.4, ARRIVE), INK, 34)}}>{SHEET.who}</div>
      <div style={{position: 'absolute', left: X, top: 664, width: W, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10}}>
        {Array.from({length: 13}, (_, i) => {
          const at = TILE_AT + i * TILE_GAP;
          const p = prog(T, at, at + 0.3, ARRIVE);
          return (
            <div key={i} style={{height: 64, boxSizing: 'border-box', border: `2px solid ${st > 0.5 ? AMBER : EDGE}`, background: 'rgba(20,20,18,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: st > 0.5 ? AMBER : LBL, ...rise(p, 8)}}>
              <span>ORANG</span>
              <span style={{fontSize: 26, color: st > 0.5 ? AMBER : INK}}>{String(i + 1).padStart(2, '0')}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X + 120, top: 742, transform: `rotate(-5deg) scale(${1.3 - 0.3 * st})`, opacity: st, border: `5px solid ${AMBER}`, background: '#050505', padding: '6px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 38, letterSpacing: 2, color: AMBER}}>{SHEET.stamp}</div>
      <div style={{position: 'absolute', left: X, top: 920, width: W, ...big(prog(T, CA, CA + 0.4, ARRIVE), INK, 36)}}>{SHEET.a}</div>
      <div style={{position: 'absolute', left: X, top: 976, width: W, ...big(prog(T, CB, CB + 0.4, ARRIVE), INK, 36)}}>{SHEET.b}</div>
      {src(`${SRC_STAR}. DIKIRA IKUT KES, BUKAN IKUT ORANG`, 1032, prog(T, CA, CA + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 3. what to do: the police's own line, then PAKSI's general steps, kept apart ----------
export const ADV = {
  kick: 'NASIHAT POLIS JOHOR',
  a: 'Jangan benarkan orang lain guna akaun bank anda.',
  kick2: 'LANGKAH UMUM, BUKAN DARI KENYATAAN POLIS',
  b: 'Kalau diugut: putuskan panggilan, jangan bayar, simpan bukti, lapor polis.',
};
const AB = 0.5 + readS(wordsOf(ADV.a)) + 0.2;
export const ADV_S = r20(AB + readS(wordsOf(ADV.kick2, ADV.b)) + 1.0);
export const ADV_CUES = {b: AB};
export const AdviceBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ADV_S, 0.35, 0.3);
  if (k <= 0) return null;
  const kb = prog(T, AB, AB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ADV.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '18px 24px', ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 44)}}>{ADV.a}</div>
      {src(SRC_STAR, 690, prog(T, 0.6, 1.0, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 780, display: 'inline-block', border: `3px dashed ${LBL}`, padding: '4px 12px', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL, opacity: kb}}>{ADV.kick2}</div>
      <div style={{position: 'absolute', left: X, top: 846, width: W, ...big(kb, INK, 40)}}>{ADV.b}</div>
    </div>
  );
};

// ---------- ending (Fable pick a; user: "Yes, build it") ----------
export const ASK = 'Apa patut bank buat supaya akaun keldai susah dibuka dan disewa?';
