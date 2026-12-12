// On-screen layers for RADAR sabahblackout (Fri 27 Nov 2026): tower T313 on the Kolopis-Segaliud 275 kV line fell in Ranau on
// Thu 26 Nov; 153,599 pelanggan in seven east-coast districts on rationing. Facts: research/radar_sabahblackout_facts.md,
// research/radar_sabahblackout_context.md. Fable fixes (binding): research/plan_sabahblackout_advisor.md: "pelanggan" never
// "pengguna", litar "terjejas" not "terputus", rationing "sejak petang Khamis", every figure stamped "setakat malam Khamis",
// no night-lights dimming (rationing, not a total blackout), Southern Link 17% is ONE section (The Star 12 Jun 2026: "does not
// directly connect the two coasts' grids"), Sep 2025 = a different tower, no count.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';
import {LINE, TOWER_I} from './line';

export const S = {
  asOf: 'SETAKAT MALAM KHAMIS, 26 NOV',
  districts: '7 DAERAH, KATA SESB. MCMC: 8, TERMASUK TELUPID',
  helpK: 'UNTUK PENDUDUK PANTAI TIMUR',
  help: [
    'SESB kata kesan catuan dihadkan antara 1 hingga 2 jam.', // Bernama EN 2640102: "limit load-shedding effects to between one and two hours"
    'Jadual catuan ada di Facebook Sabah Electricity Careline.', // TV Sabah, MCMC
    'Boleh telefon 15444 atau WhatsApp 019-8525427.', // Bernama EN 2640102 (also 088-515000)
  ],
  helpSrc: 'SUMBER: SABAH ELECTRICITY (SESB), BERNAMA, 26 NOV',
  whenK: 'BILA PULIH?',
  when: [
    'SESB sasar sambung litar pertama 1 Dis, dan pulih penuh 2 Dis.', // chairman Bernama 10:42 PM; CEO The Star
    'CEO SESB kata paling lewat 3 Dis, ikut keadaan tapak.', // The Star: "fully restored by Dec 3" due to site conditions
  ], // the viral 'two weeks' = fake line (Bernama EN 2640102) is in the caption: length
  whenSrc: 'SUMBER: SESB (BERNAMA, THE STAR, 26 NOV)',
  mapK: 'KENAPA PANTAI TIMUR TERJEJAS',
  map: [
    'Talian 275 kV ini bawa elektrik dari pantai barat ke pantai timur.', // Borneo Post 14 Sep 2025: lines "carry around 260 MW from the west to the east coast daily"
    'Menara T313 di Ranau tumbang pagi Khamis. SESB kata puncanya hakisan sungai.', // Bernama 10:02 PM (both circuits "terjejas"); CEO, Sabah News (verified 27 Nov) + Sabah Media
  ],
  mapSrc: 'SUMBER: SESB (BERNAMA, SABAH MEDIA, 26 NOV), BORNEO POST (14 SEP 2025). TALIAN: © PENYUMBANG OPENSTREETMAP',
  spmK: 'SPM',
  spm: ['SPM tetap berjalan. JPN Sabah kata kesemua 42,808 calon di seluruh Sabah tidak terjejas.'], // Abidin Marjan, Bernama 10:02 PM
  spmSrc: 'SUMBER: PENGARAH JPN SABAH, BERNAMA, 26 NOV',
  ctxK: 'BUKAN KALI PERTAMA',
  ctx: [
    'Pada 13 Sep 2025, menara lain di talian yang sama tumbang di Penampang.', // Bernama EN 2640102 (Kg Sarapung, landslide); Borneo Post 14 Sep 2025 (Tower 5)
    'Laluan kedua ke pantai timur, Southern Link, masih dibina.', // The Star 12 Jun 2026: "ultimately intended to establish a second 275kV transmission corridor"
  ],
  // The Star: SSML Phase 1A, "As of May 26 ... 17%", "does not directly connect the two coasts' grids"
  ctxNote: 'BAHAGIAN PERTAMA 17% SIAP SETAKAT 26 MEI 2026. BAHAGIAN INI SAHAJA TIDAK SAMBUNG DUA PANTAI.',
  ctxSrc: 'SUMBER: BERNAMA (26 NOV 2026), THE STAR (12 JUN 2026)',
  pin: 'JADUAL CATUAN: FACEBOOK SABAH ELECTRICITY CARELINE',
};

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.35, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Cite: React.FC<{text: string; k: number; top: number}> = ({text, k, top}) => (
  <div style={{position: 'absolute', left: X0, top, width: 856, opacity: k}}>
    <span style={{...small, color: '#D8D6CC', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.22)', padding: '4px 10px', display: 'inline-block'}}>{text}</span>
  </div>
);

/** seconds a stacked list needs: each line gets its reading time (min 2.4 s), then a short hold */
const starts = (lines: string[], t0 = 0.5) => {
  const d = lines.map((l) => Math.max(readS(wordsOf(l)), 2.4));
  const st = d.reduce<number[]>((a, _x, i) => [...a, i === 0 ? t0 : a[i - 1] + d[i - 1]], []);
  return {st, dur: Math.round((st[st.length - 1] + d[d.length - 1] + 0.4) * 20) / 20};
};
export const HELP = starts(S.help);
export const WHEN = starts(S.when);
export const MAPB = starts(S.map, 0.9);
export const SPM = starts(S.spm);
const ctx0 = starts(S.ctx);
export const CTX = {st: ctx0.st, dur: ctx0.dur + 2.2}; // + the small note under the lines

/** a stacked list card over the scrim: kicker, lines that stay once shown (newest bright, older dimmed), source chip */
export const ListCard: React.FC<{t: number; from: number; to: number; k: string; lines: string[]; st: number[]; src: string; stamp?: string; stampAt?: number; amber?: number}> = ({t, from, to, k: kicker, lines, st, src, stamp, stampAt, amber}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const face = prog(T, 0, 0.6, ARRIVE);
  let y = 452;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, ...rise(face, 8)}}>{kicker}</div>
      {lines.map((l, i) => {
        const rk = prog(T, st[i], st[i] + 0.45, ARRIVE);
        const older = i < lines.length - 1 ? prog(T, st[i + 1], st[i + 1] + 0.4, ARRIVE) : 0;
        const top = y;
        y += Math.ceil(l.length / 30) * 50 + 34; // ~30 chars per 44 px line in 856 px
        return (
          <div key={i} style={{position: 'absolute', left: X0, top, width: 856, ...said, color: i === amber ? AMBER : INK, ...rise(rk * (1 - 0.4 * older))}}>
            {l}
          </div>
        );
      })}
      {stamp ? <div style={{position: 'absolute', left: X0, top: y + 4, width: 856, ...kick, fontSize: 24, lineHeight: 1.35, color: INK, opacity: stampAt === undefined ? face : prog(T, st[stampAt] + 0.5, st[stampAt] + 1.0, ARRIVE)}}>{stamp}</div> : null}
      <Cite text={src} k={face} top={stamp ? y + 4 + Math.ceil(stamp.length / 52) * 34 + 18 : y + 4} />
    </div>
  );
};

/** map beat: no scrim; the lines sit low over a dark gradient so the map line stays clear */
export const MapText: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, MAPB.st[i], i < S.map.length - 1 ? MAPB.st[i + 1] : 999, 0.4, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.86) 30%, rgba(5,5,5,0.86) 100%)'}} />
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, textShadow: '0 2px 8px #050505', opacity: prog(T, 0, 0.5, ARRIVE)}}>{S.mapK}</div>
      {S.map.map((l, i) => (
        <div key={i} style={{position: 'absolute', left: X0, top: 896, width: 856, ...said, fontSize: 40, ...rise(v(i))}}>
          {l}
        </div>
      ))}
      <Cite text={S.mapSrc} k={prog(T, 0.3, 0.8, ARRIVE)} top={1040} />
    </div>
  );
};

// ---------- the 275 kV line on the map (real OSM geometry), drawn west to east, broken at the tower area ----------
export const LINE_CUES = {draw: [0.2, 2.4] as [number, number], tower: 3.2};
const Tag: React.FC<{x: number; y: number; text: string; k: number; tone?: string; anchor?: 'left' | 'right' | 'center'}> = ({x, y, text, k, tone = INK, anchor = 'center'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0'}, 0)`, opacity: k, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: tone, background: 'rgba(5,5,5,0.82)', padding: '4px 8px'}}>
    {text}
  </div>
);

export const LineLayer: React.FC<{t: number; proj: Proj; from: number; to: number}> = ({t, proj, from, to}) => {
  const k = life(t, from, to, 0.4, 0.4);
  if (k <= 0) return null;
  const T = t - from;
  const draw = prog(T, LINE_CUES.draw[0], LINE_CUES.draw[1], (x) => 0.5 - 0.5 * Math.cos(Math.PI * x));
  const brk = prog(T, LINE_CUES.tower, LINE_CUES.tower + 0.5, ARRIVE);
  const P = LINE.map(([la, lo]) => proj(la, lo, 0));
  const n = Math.max(2, Math.round(draw * (P.length - 1)) + 1);
  const west = P.slice(0, Math.min(n, TOWER_I + 1));
  const east = n > TOWER_I ? P.slice(TOWER_I, n) : [];
  const path = (pts: typeof P) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const tw = P[TOWER_I];
  const a = P[0];
  const b = P[P.length - 1];
  const mid = P[Math.round(TOWER_I + (P.length - 1 - TOWER_I) * 0.68)];
  const pulse = brk > 0 ? ((T - LINE_CUES.tower) % 1.6) / 1.6 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={path(west)} fill="none" stroke="#050505" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" opacity={0.6} />
        <path d={path(west)} fill="none" stroke={AMBER} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        {east.length > 1 ? (
          <>
            <path d={path(east)} fill="none" stroke={AMBER} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={1 - brk} />
            <path d={path(east)} fill="none" stroke="#050505" strokeWidth={10} strokeLinecap="round" opacity={0.6 * brk} />
            <path d={path(east)} fill="none" stroke="#D8D6CC" strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" opacity={brk} />
          </>
        ) : null}
        <circle cx={a.x} cy={a.y} r={9} fill={AMBER} stroke="#050505" strokeWidth={3} />
        {draw > 0.98 ? <circle cx={b.x} cy={b.y} r={9} fill="#9A9890" stroke="#050505" strokeWidth={3} /> : null}
        {brk > 0 ? (
          <g>
            <circle cx={tw.x} cy={tw.y} r={20 + 26 * pulse} fill="none" stroke={AMBER} strokeWidth={3} opacity={(1 - pulse) * brk} />
            <circle cx={tw.x} cy={tw.y} r={20} fill="none" stroke={AMBER} strokeWidth={3} strokeDasharray="5 5" opacity={brk} />
          </g>
        ) : null}
      </svg>
      <Tag x={a.x - 8} y={a.y - 46} text="KOLOPIS (PENAMPANG)" k={prog(T, 0.1, 0.5, ARRIVE)} tone={AMBER} anchor="left" />
      <Tag x={b.x + 8} y={b.y - 46} text="SEGALIUD (SANDAKAN)" k={prog(T, LINE_CUES.draw[1] - 0.2, LINE_CUES.draw[1] + 0.3, ARRIVE)} anchor="right" />
      <Tag x={tw.x} y={tw.y + 34} text="KG SAGINDAI, RANAU (LOKASI ANGGARAN)" k={brk} tone={AMBER} />
      <Tag x={mid.x} y={mid.y + 40} text="TIADA BEKALAN DARI PANTAI BARAT" k={prog(T, LINE_CUES.tower + 0.6, LINE_CUES.tower + 1.1, ARRIVE)} />
    </div>
  );
};

/** small pinned chip: where the rationing schedule is (from the first card to the end) */
export const SchedChip: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.45, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, top: 330, ...rise(k, 6)}}>
      <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: '#050505', background: AMBER, padding: '5px 10px'}}>{S.pin}</span>
    </div>
  );
};
