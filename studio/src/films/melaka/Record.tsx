import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, Kicker, ease, pop, smooth} from '../../components/lab/hud';
import {BLOC_FILL, BlocSwatch, SeatBoard} from './Board';
import {Bloc} from './seats';

// ---------- L01 cold open: 28 tiles land, then the three numbers ----------
export const DROP = (i: number) => 0.3 + i * 0.06;
export const STAT_AT = [2.3, 3.1, 4.0];
const VOTERS = 687697;
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const v = Math.round(VOTERS * smooth(t, STAT_AT[1], STAT_AT[1] + 0.9));
  const stat = (i: number) => pop(t, STAT_AT[i], STAT_AT[i] + 0.3);
  return (
    <AbsoluteFill>
      <Kicker text="PRN Melaka ke-16 · SPR, 7 Okt 2026" o={ease(t, 0.1, 0.5)} />
      <SeatBoard t={t} top={420} drop={DROP} />
      <div style={{position: 'absolute', left: 72, top: 1290, width: W - 144, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        {[
          {big: '28', small: 'kerusi DUN', k: stat(0)},
          {big: v.toLocaleString('en-US'), small: 'pemilih', k: stat(1)},
          {big: '14.11', small: 'hari mengundi', k: stat(2), amber: true},
        ].map((s) => (
          <div key={s.small} style={{opacity: Math.min(1, s.k * 1.5), transform: `scale(${1.3 - 0.3 * s.k})`, transformOrigin: '0 100%'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 0.95, color: s.amber ? ACCENT : C.ink, letterSpacing: -3, fontVariantNumeric: 'tabular-nums'}}>{s.big}</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', marginTop: 4}}>{s.small}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L03: the basics (SPR, 7 Okt) ----------
const DATES = [
  {d: '23 Sep', what: 'DUN bubar'},
  {d: '7 Okt', what: 'Writ'},
  {d: '31 Okt', what: 'Penamaan calon', hot: true},
  {d: '10 Nov', what: 'Undi awal'},
  {d: '14 Nov', what: 'Mengundi', hot: true},
];
export const DATE_AT = DATES.map((_, i) => 0.4 + i * 0.3);
export const STATS_AT = 2.4;
export const Basics: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const w = W - 144;
  const line = smooth(t, 0.3, 1.9);
  const cards = [
    {big: '687,697', small: 'pemilih layak', sub: '+39% berbanding 495,195 (2021)'},
    {big: '28', small: 'kerusi DUN', sub: '15 untuk majoriti mudah'},
    {big: '1,263', small: 'saluran mengundi', sub: '271 pusat · 11,175 petugas'},
    {big: 'RM28.45j', small: 'anggaran kos SPR', sub: '≈ RM41 setiap pemilih (kiraan Paksi)', amber: true},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 760, width: w * line, height: 3, background: C.dim}} />
      {DATES.map((d, i) => {
        const k = ease(t, DATE_AT[i], DATE_AT[i] + 0.3);
        const x = 72 + (i / (DATES.length - 1)) * (w - 20);
        return (
          <div key={d.d} style={{position: 'absolute', left: x, top: 700, opacity: k}}>
            <div style={{position: 'absolute', left: 0, top: 52, width: 20, height: 20, borderRadius: 10, background: d.hot ? ACCENT : C.ink}} />
            <div style={{position: 'absolute', left: i === DATES.length - 1 ? -90 : 0, width: 120, textAlign: i === DATES.length - 1 ? 'right' : 'left', fontFamily: SANS, fontWeight: 800, fontSize: 28, color: d.hot ? ACCENT : C.ink}}>{d.d}</div>
            <div style={{position: 'absolute', left: i === DATES.length - 1 ? -90 : 0, top: 86, width: 120, textAlign: i === DATES.length - 1 ? 'right' : 'left', fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', lineHeight: 1.25}}>{d.what}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 920, width: w, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
        {cards.map((c, i) => {
          const k = ease(t, STATS_AT + i * 0.35, STATS_AT + i * 0.35 + 0.4);
          return (
            <div key={c.small} style={{...GLASS, padding: '16px 20px', opacity: k, transform: `translateY(${(1 - k) * 24}px)`, borderColor: c.amber ? 'rgba(255,176,0,0.55)' : undefined}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: 1, color: c.amber ? ACCENT : C.ink, letterSpacing: -2}}>{c.big}</div>
              <div style={{fontFamily: MONO, fontSize: 17, color: C.ink, textTransform: 'uppercase', marginTop: 6}}>{c.small}</div>
              <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 6, lineHeight: 1.35}}>{c.sub}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- L04: 2021 — votes vs seats in a three-cornered fight ----------
const VOTES: [Bloc | 'Lain', number][] = [['BN', 38.39], ['PH', 35.8], ['PN', 24.31], ['Lain', 1.5]];
const SEATS21: [Bloc, number][] = [['BN', 21], ['PH', 5], ['PN', 2]];
export const VS = {votes: 0.9, seats: 2.4, call: 4.4} as const;
const Bar: React.FC<{y: number; label: string; parts: {key: string; pct: number; tag: string}[]; k: number}> = ({y, label, parts, k}) => {
  const w = W - 144;
  let x = 0;
  return (
    <div style={{position: 'absolute', left: 72, top: y, width: w}}>
      <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', marginBottom: 8}}>{label}</div>
      <div style={{position: 'relative', height: 84, clipPath: `inset(0 ${100 - 100 * k}% 0 0)`}}>
        {parts.map((p) => {
          const left = x;
          x += (p.pct / 100) * w;
          const fill = p.key === 'Lain' ? {background: C.faint, color: C.mid, border: `2px solid ${C.line}`} : BLOC_FILL[p.key as Bloc];
          return (
            <div key={p.key} style={{position: 'absolute', left, top: 0, width: (p.pct / 100) * w - 4, height: 84, boxSizing: 'border-box', padding: '8px 10px', ...fill}}>
              {p.pct > 6 ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1}}>{p.tag}</div> : null}
              {p.pct > 6 ? <div style={{fontFamily: MONO, fontSize: 15, marginTop: 4}}>{p.key}</div> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export const VotesSeats: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const call = pop(t, VS.call, VS.call + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 690, opacity: ease(t, 0.2, 0.5), fontFamily: MONO, fontSize: 18, color: C.ink, textTransform: 'uppercase'}}>
        <span style={{background: C.ink, color: C.bg, padding: '3px 10px', marginRight: 12}}>20 Nov 2021</span>Pertandingan tiga penjuru
      </div>
      <Bar y={770} label="Undi popular" k={smooth(t, VS.votes, VS.votes + 1.0)} parts={VOTES.map(([key, pct]) => ({key, pct, tag: `${pct.toFixed(1)}%`}))} />
      <Bar y={940} label="Kerusi DUN" k={smooth(t, VS.seats, VS.seats + 1.0)} parts={SEATS21.map(([key, n]) => ({key, pct: (n / 28) * 100, tag: `${n}`}))} />
      {call > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1120, opacity: Math.min(1, call * 1.5), transform: `scale(${1.25 - 0.25 * call})`, transformOrigin: '0 50%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, color: ACCENT, letterSpacing: -2, lineHeight: 1}}>38% undi → 75% kerusi</div>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, marginTop: 10, textTransform: 'uppercase'}}>BN, 2021 · 21 daripada 28 kerusi</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1300, width: W - 144, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', lineHeight: 1.5, opacity: ease(t, 5.4, 5.8)}}>
        PRN mengejut selepas 4 ADUN tarik sokongan terhadap Ketua Menteri, Okt 2021<br />495,195 pemilih · keluar mengundi 65.85%
      </div>
    </AbsoluteFill>
  );
};

// ---------- L05 / L06: the two state elections earlier in 2026 ----------
type Group = {bloc: Bloc; n: number; label?: string};
/** Seats in a half-circle, filled left to right by group. */
const Hemicycle: React.FC<{t: number; total: number; groups: Group[]; rows: number; start: number; cy: number}> = ({t, total, groups, rows, start, cy}) => {
  const R1 = 420;
  const R0 = R1 - (rows - 1) * 62;
  const radii = Array.from({length: rows}, (_, r) => R0 + r * 62);
  const sum = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((r) => Math.round((total * r) / sum));
  perRow[rows - 1] += total - perRow.reduce((a, b) => a + b, 0);
  const pts = radii.flatMap((r, ri) => Array.from({length: perRow[ri]}, (_, k) => {
    const a = Math.PI - (Math.PI * (k + 0.5)) / perRow[ri];
    return {x: W / 2 + r * Math.cos(a), y: cy - r * Math.sin(a), a};
  })).sort((p, q) => q.a - p.a);
  const owner: Bloc[] = groups.flatMap((g) => Array.from({length: g.n}, () => g.bloc));
  return (
    <>
      {pts.map((p, i) => {
        const k = ease(t, start + i * (1.2 / total), start + i * (1.2 / total) + 0.25);
        const b = owner[i];
        const fill = b ? BLOC_FILL[b] : {background: 'transparent', border: `2px solid ${C.dim}`};
        return k > 0 ? <div key={i} style={{position: 'absolute', left: p.x - 20, top: p.y - 20, width: 40, height: 40, borderRadius: 20, boxSizing: 'border-box', opacity: k, transform: `scale(${0.4 + 0.6 * k})`, ...fill}} /> : null;
      })}
    </>
  );
};
const Count: React.FC<{bloc: Bloc; n: number; k: number; note?: string; hot?: boolean}> = ({bloc, n, k, note, hot}) => (
  <div style={{opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}><BlocSwatch bloc={bloc} /><span style={{fontFamily: MONO, fontSize: 18, color: C.ink}}>{bloc}</span></div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 70, color: hot ? ACCENT : C.ink, lineHeight: 1, marginTop: 4}}>{n}</div>
    {note ? <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, marginTop: 4, textTransform: 'uppercase'}}>{note}</div> : null}
  </div>
);
export const ARC_AT = {seats: 0.6, counts: 2.2, note: 3.4} as const;
export const StateArc: React.FC<{id: string; state: 'johor' | 'n9'}> = ({id, state}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const johor = state === 'johor';
  const total = johor ? 56 : 36;
  const groups: Group[] = johor ? [{bloc: 'BN', n: 48}, {bloc: 'PH', n: 8}] : [{bloc: 'BN', n: 18}, {bloc: 'PN', n: 7}, {bloc: 'PH', n: 11}];
  const cy = 1150;
  const note = ease(t, ARC_AT.note, ARC_AT.note + 0.4);
  const ck = (i: number) => ease(t, ARC_AT.counts + i * 0.25, ARC_AT.counts + i * 0.25 + 0.35);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 690, fontFamily: MONO, fontSize: 18, color: C.ink, textTransform: 'uppercase', opacity: ease(t, 0.1, 0.4)}}>
        <span style={{background: C.ink, color: C.bg, padding: '3px 10px', marginRight: 12}}>{johor ? 'PRN Johor · 11 Jul 2026' : 'PRN Negeri Sembilan · 1 Ogos 2026'}</span>{total} kerusi
      </div>
      <Hemicycle t={t} total={total} groups={groups} rows={johor ? 4 : 3} start={ARC_AT.seats} cy={cy} />
      <div style={{position: 'absolute', left: 72, top: cy + 50, width: W - 144, display: 'flex', justifyContent: 'space-between'}}>
        {groups.map((g, i) => <Count key={g.bloc} bloc={g.bloc} n={g.n} k={ck(i)} hot={johor ? g.bloc === 'BN' : g.bloc !== 'PH'} note={!johor && g.bloc === 'PH' ? 'pembangkang' : undefined} />)}
        {johor ? <Count bloc="PN" n={0} k={ck(2)} note="hilang 3 kerusi" /> : null}
      </div>
      <div style={{position: 'absolute', left: 72, top: cy + 195, width: W - 144, fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', opacity: note, lineHeight: 1.45}}>
        {johor ? null : <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: ACCENT, textTransform: 'none', marginBottom: 8}}>BN + PN = 25 kerusi → kerajaan negeri</div>}
        {johor ? 'BN dan PH letak calon di kesemua 56 kerusi · 14 pertandingan satu lawan satu BN–PH' : 'Pakatan pilihan raya BN–PN buat kali pertama · PH bekas kerajaan negeri'}
      </div>
    </AbsoluteFill>
  );
};
export const Johor: React.FC<{id: string}> = ({id}) => <StateArc id={id} state="johor" />;
export const NSembilan: React.FC<{id: string}> = ({id}) => <StateArc id={id} state="n9" />;
