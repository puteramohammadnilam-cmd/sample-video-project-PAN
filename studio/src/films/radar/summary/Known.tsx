import React from 'react';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../../lib/motion';
import {AMBER, MONO, clamp01} from '../ui';
import type {Cue, KnownData, SummaryCommon} from './types';

// Closing summary "known" (design D, Nov 2026): an honest status board. What officials have confirmed sits in a solid panel
// (paper header, amber check, source chip on every line); what is still unknown sits in a hollow, dashed panel (grey "?" boxes
// that pulse, a waiting cursor). With `ask`, a dashed amber rail drops out of the unknowns (or, with none, out of the confirmed
// panel) into the closing question, so the question reads as coming from the gaps. Without `ask` the board is centred in the
// stage band. Same family as Dossier: dark glass, corner ticks, scan-line reveal, typed text.
// Data-driven: 1-4 confirmed lines, 0-3 unknowns; text wraps to two lines, and the whole board steps down through DENSE (type
// 44 > 38 > 34 > 31 > 28 px) until it fits the frame. `t` = seconds since the beat starts; it builds, then holds (no exit inside).

type Item = KnownData['known'][number];
type Props = SummaryCommon & KnownData;
type AskData = KnownData & {ask?: string};

const FAKE = 'CONTOH';
const MAX_KNOWN = 4;
const MAX_UNKNOWN = 3;
const HOLD_S = 1.2; // knownMinS: everything shown, then this long still

// Frame: x 64-944 (+ ticks, drift: <= 960), y 476-1496 (>= 460 with ticks and drift), band for a board with no question 476-1100.
const X = 64;
const W = 880;
const PAD = 28;
const TOP = 476;
const BOTTOM = 1496;
const BAND_BOTTOM = 1100;
const FOOT = 6;
const TXT_GAP = 22; // badge to text
const CHIP_GAP = 8;
const ARROW = 20;
const Q_LABEL_H = 30;

// Greys and chips from Dossier / fxMission.
const LABEL = '#BDBCB6';
const SRC = '#8C8C88';
const EDGE = '#3A3A37';
const HALO = 'rgba(5,5,5,0.85)';
const FLOOR = 22; // mono floor
const TICK_OUT = 8;
const SCAN_OUT = 10;

/** Density steps. fs = line text px, q = question px; the first one that fits the frame wins. */
type Dense = {fs: number; badge: number; padY: number; head: number; headFs: number; chipH: number; gap: number; q: number; qPad: number; qGap: number; railGap: number};
const DENSE: Dense[] = [
  {fs: 44, badge: 56, padY: 14, head: 62, headFs: 32, chipH: 36, gap: 38, q: 92, qPad: 34, qGap: 18, railGap: 70},
  {fs: 38, badge: 50, padY: 11, head: 58, headFs: 30, chipH: 36, gap: 32, q: 80, qPad: 30, qGap: 14, railGap: 60},
  {fs: 34, badge: 46, padY: 9, head: 54, headFs: 28, chipH: 34, gap: 28, q: 72, qPad: 28, qGap: 12, railGap: 54},
  {fs: 31, badge: 42, padY: 7, head: 52, headFs: 28, chipH: 32, gap: 26, q: 64, qPad: 26, qGap: 11, railGap: 48},
  {fs: 28, badge: 40, padY: 6, head: 50, headFs: 28, chipH: 32, gap: 24, q: 58, qPad: 24, qGap: 10, railGap: 44},
];

// Advance widths (em) of Inter Tight 800, measured in Chrome; used to wrap before rendering. Others fall back to 0.62.
const GLYPHS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,?!:-()/'";
const EMS = [562, 610, 568, 610, 573, 369, 612, 610, 256, 256, 566, 256, 901, 609, 591, 610, 610, 393, 547, 369, 608, 568, 834, 557, 568, 554, 743, 636, 732, 702, 589, 556, 738, 720, 257, 551, 674, 541, 896, 701, 760, 624, 762, 634, 632, 649, 697, 743, 1035, 710, 717, 652, 681, 414, 610, 639, 662, 633, 650, 563, 653, 650, 188, 327, 343, 554, 334, 327, 443, 354, 354, 373, 329];
const EM: Record<string, number> = Object.fromEntries(GLYPHS.split('').map((g, i) => [g, EMS[i] / 1000]));
const widthOf = (s: string, px: number, ls: number): number => s.split('').reduce((w, ch) => w + (EM[ch] ?? 0.62) * px + ls, 0);

/** Greedy word wrap: lines no wider than maxW (a single longer word keeps its own line). */
const wrap = (text: string, px: number, maxW: number, ls: number): string[] =>
  text.split(' ').reduce<string[]>((lines, word) => {
    const cur = lines[lines.length - 1];
    if (cur !== undefined && widthOf(`${cur} ${word}`, px, ls) <= maxW) return [...lines.slice(0, -1), `${cur} ${word}`];
    return [...lines, word];
  }, []);
/** Same line count as the greedy fit, but with the lines of even length. */
const wrapBalanced = (text: string, px: number, maxW: number, ls = 0): string[] => {
  const fit = maxW - 4;
  const n = wrap(text, px, fit, ls).length;
  if (n < 2) return wrap(text, px, fit, ls);
  let [lo, hi] = [0, fit];
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (wrap(text, px, mid, ls).length <= n) hi = mid;
    else lo = mid;
  }
  return wrap(text, px, hi, ls);
};

type Row = {lines: string[]; y: number; h: number};
type Layout = {p: Dense; lh: number; known: Row[]; unknown: Row[]; aTop: number; aH: number; bTop: number; bH: number; qTop: number; qH: number; qLines: string[]; fits: boolean; total: number};

const layoutAt = (p: Dense, d: KnownData, ask?: string): Layout => {
  const textW = W - 2 * PAD - p.badge - TXT_GAP;
  const lh = Math.round(p.fs * 1.12);
  const uPad = p.padY + 6;
  let y = p.head;
  const known = d.known.map((r) => {
    const lines = wrapBalanced(r.text, p.fs, textW);
    const row = {lines, y, h: 2 * p.padY + lines.length * lh + CHIP_GAP + p.chipH};
    y += row.h;
    return row;
  });
  const aH = y + FOOT;
  y = p.head;
  const unknown = d.unknown.map((text) => {
    const lines = wrapBalanced(text, p.fs, textW);
    const row = {lines, y, h: 2 * uPad + Math.max(p.badge, lines.length * lh)};
    y += row.h;
    return row;
  });
  const bH = unknown.length ? y + FOOT : 0;
  const qLines = ask ? wrapBalanced(ask, p.q, W - 2 * p.qPad, -p.q * 0.022) : [];
  const qH = ask ? 2 * p.qPad + Q_LABEL_H + p.qGap + qLines.length * p.q : 0;
  const total = aH + (bH ? p.gap + bH : 0) + (ask ? p.railGap + qH : 0);
  const fits = [...known, ...unknown].every((r) => r.lines.length <= 2) && qLines.length <= 2;
  return {p, lh, known, unknown, aTop: 0, aH, bTop: 0, bH, qTop: 0, qH, qLines, fits, total};
};

/** Biggest density that fits (the frame with a question, the stage band without), else the tightest; placed centred in the band without a question, else from the top. */
const layoutOf = (d: KnownData, ask?: string): Layout => {
  const all = DENSE.map((p) => layoutAt(p, d, ask));
  const band = ask ? BOTTOM - TOP : BAND_BOTTOM - TOP;
  const pick = (room: number) => all.find((l) => l.fits && l.total <= room);
  const l = pick(band) ?? all[all.length - 1];
  const aTop = ask ? TOP : TOP + Math.max(0, (band - l.total) / 2);
  const bTop = aTop + l.aH + l.p.gap;
  const qTop = (l.bH ? bTop + l.bH : aTop + l.aH) + l.p.railGap;
  return {...l, aTop, bTop, qTop};
};

// Timeline, seconds after the beat starts. Everything derives from the counts, so any mix lays out in order:
// confirmed panel + lines, unknown panel + lines, rail, question.
const BUILD = 0.5;
const TYPE_S = 0.4; // one line of text types in
const RAIL_S = 0.55;
const Q_CPS = 86;
const PULSE_S = 1.8; // slow "?" breathing and cursor blink
type Timeline = {aRow: number[]; b: number; bRow: number[]; rail: [number, number]; q: number; qText: number; qTypeS: number; done: number};
const timeline = (n: number, m: number, ask?: string): Timeline => {
  const aStep = n <= 2 ? 0.46 : 0.34;
  const bStep = m <= 2 ? 0.38 : 0.3;
  const aRow = Array.from({length: n}, (_, i) => 0.38 + i * aStep);
  const aLast = aRow[n - 1] ?? 0;
  const b = aLast + 0.52;
  const bRow = Array.from({length: m}, (_, i) => b + 0.24 + i * bStep);
  const r0 = m ? bRow[m - 1] + 0.22 : aLast + 0.62;
  const rail: [number, number] = [r0, r0 + RAIL_S];
  const q = rail[1] - 0.13;
  const qText = q + 0.16;
  const qTypeS = Math.min(0.8, Math.max(0.35, (ask?.length ?? 0) / Q_CPS));
  const rowsDone = m ? bRow[m - 1] + 0.46 : aLast + 0.6;
  return {aRow, b, bRow, rail, q, qText, qTypeS, done: ask ? qText + qTypeS : rowsDone};
};
const tlOf = (d: AskData): Timeline => timeline(Math.min(d.known.length, MAX_KNOWN), Math.min(d.unknown.length, MAX_UNKNOWN), d.ask);

/** SFX for the board (summary seconds, offset by `from`): a keystroke per confirmed line, a soft blip per gap, the rail, the question. */
export const knownCues = (d: AskData, from: number): Cue[] => {
  const tl = tlOf(d);
  return [
    ...tl.aRow.map((a) => ({at: from + a + 0.04, sfx: 'type', vol: 0.28})),
    ...tl.bRow.map((b) => ({at: from + b + 0.06, sfx: 'blip', vol: 0.22})),
    ...(d.ask ? [{at: from + tl.rail[0], sfx: 'scan', vol: 0.2}, {at: from + tl.qText, sfx: 'type', vol: 0.3}] : []),
  ];
};
/** Shortest the beat can run: every line and the question shown, then held HOLD_S. */
export const knownMinS = (d: AskData): number => tlOf(d).done + HOLD_S;

const tick = (x: number, y: number, sx: number, sy: number, len = 26) => <path key={`${x}${y}`} d={`M${x} ${y + sy * len} L${x} ${y} L${x + sx * len} ${y}`} stroke={AMBER} strokeWidth={4} fill="none" />;
/** rgb() between the pending grey and amber. */
const toAmber = (k: number) => `rgb(${Math.round(189 + 66 * k)}, ${Math.round(188 - 12 * k)}, ${Math.round(182 - 182 * k)})`;
const pulse = (t: number, phase = 0) => 0.5 + 0.5 * Math.sin((t * 2 * Math.PI) / PULSE_S + phase);
/** Lines revealed up to n characters in total (the break between lines costs no character). */
const typedLines = (lines: string[], n: number): string[] => lines.map((l, i) => l.slice(0, Math.max(0, n - lines.slice(0, i).reduce((s, x) => s + x.length, 0))));
const totalLen = (lines: string[]) => lines.reduce((s, l) => s + l.length, 0);
/** Dashed outline of a w x h box; `flow` slides the dashes so a held frame never looks frozen. */
const Dashed: React.FC<{w: number; h: number; color: string; sw: number; dash: string; flow: number; o?: number}> = ({w, h, color, sw, dash, flow, o = 1}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <rect x={sw / 2} y={sw / 2} width={w - sw} height={h - sw} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={dash} strokeDashoffset={flow} opacity={o} />
  </svg>
);
const scanLine = (k: number, h: number) => (k < 1 ? <div style={{position: 'absolute', left: -SCAN_OUT, right: -SCAN_OUT, top: k * h - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 24px ${AMBER}`}} /> : null);

/** Source chip: who said it, with the sample tag kept small (only when the story is a sample). */
const Chip: React.FC<{name: string; k: number; h: number; contoh?: boolean}> = ({name, k, h, contoh}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', height: h, padding: '0 14px', background: HALO, border: '1.5px solid rgba(242,241,236,0.4)', fontFamily: MONO, fontSize: FLOOR, letterSpacing: 1.5, lineHeight: 1, opacity: k, transform: `translateX(${(1 - k) * -14}px)`, whiteSpace: 'nowrap'}}>
    <span style={{width: 8, height: 8, background: C.ink, marginRight: 12}} />
    <span style={{color: C.ink, fontWeight: 700}}>{name.toUpperCase()}</span>
    {contoh ? <span style={{color: SRC, marginLeft: 12}}>{`· ${FAKE}`}</span> : null}
  </div>
);

type PartProps = {t: number; L: Layout; tl: Timeline; contoh?: boolean; headText?: string};

/** One confirmed line: amber check draws in, text types, source chip slides out under it. */
const KnownRow: React.FC<PartProps & {item: Item; i: number}> = ({item, i, t, L, tl, contoh}) => {
  const {p, lh} = L;
  const row = L.known[i];
  const r = t - tl.aRow[i];
  if (r < 0) return null;
  const check = prog(r, 0, 0.26, ARRIVE);
  const live = 1 - prog(r, 0.4, 0.8);
  const n = Math.floor(prog(r, 0.04, 0.04 + TYPE_S) * totalLen(row.lines));
  const left = PAD + p.badge + TXT_GAP;
  const bt = p.padY + 4;
  const s = p.badge / 56;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: row.y, height: row.h}}>
      {i > 0 ? <div style={{position: 'absolute', left, right: PAD, top: 0, height: 1.5, background: 'rgba(242,241,236,0.2)'}} /> : null}
      <div style={{position: 'absolute', left: 0, top: p.padY, width: 5, height: row.h - 2 * p.padY, background: AMBER, opacity: live, boxShadow: `0 0 12px ${AMBER}`}} />
      <div style={{position: 'absolute', left: PAD, top: bt, width: p.badge, height: p.badge, background: AMBER, opacity: clamp01(check * 3), transform: `scale(${0.8 + 0.2 * check})`}}>
        <svg width={p.badge} height={p.badge} viewBox="0 0 56 56">
          <path d="M15 29 L24 38 L42 18" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - check} stroke={C.bg} strokeWidth={7 * Math.max(0.8, s)} fill="none" strokeLinecap="square" />
        </svg>
      </div>
      <div style={{position: 'absolute', left, top: p.padY, fontFamily: SANS, fontSize: p.fs, fontWeight: 800, lineHeight: `${lh}px`, letterSpacing: 0, color: C.ink, whiteSpace: 'pre', fontVariantNumeric: 'tabular-nums'}}>
        {typedLines(row.lines, n).map((l, j) => (
          <div key={j} style={{height: lh}}>
            {l}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left, top: p.padY + row.lines.length * lh + CHIP_GAP}}>
        <Chip name={item.src} k={prog(r, 0.34, 0.6, ARRIVE)} h={p.chipH} contoh={contoh} />
      </div>
    </div>
  );
};

/** Solid panel: paper header, check badges joined by a solid rail, amber corner ticks. */
const KnownPanel: React.FC<PartProps & {items: Item[]}> = ({items, ...pp}) => {
  const {t, L, tl} = pp;
  const {p, aH} = L;
  const k = prog(t, 0, BUILD, ARRIVE);
  const headFull = pp.headText ?? 'DISAHKAN';
  const head = headFull.slice(0, Math.ceil(prog(t, 0.1, 0.45) * headFull.length));
  const bt = p.padY + 4;
  return (
    <div style={{position: 'absolute', left: X, top: L.aTop, width: W, height: aH, transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, boxShadow: '0 24px 56px rgba(0,0,0,0.55)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - k) * 100}% 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.94), rgba(5,5,5,0.9))', border: '2px solid rgba(242,241,236,0.5)', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(-45deg, rgba(242,241,236,0.035) 0 2px, transparent 2px 14px)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: p.head, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${PAD}px`}}>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <svg width={30} height={30} style={{marginRight: 16}}>
              <path d="M4 16 L12 24 L27 6" stroke={C.bg} strokeWidth={5} fill="none" strokeLinecap="square" />
            </svg>
            <div style={{fontFamily: MONO, fontSize: p.headFs, fontWeight: 800, letterSpacing: 5, color: C.bg, whiteSpace: 'pre'}}>{head}</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 3, color: EDGE, opacity: prog(t, 0.3, 0.55)}}>ADA SUMBER</div>
        </div>
        {L.known.map((row, i) => {
          if (i === 0) return null;
          const top = L.known[i - 1].y + bt + p.badge;
          const rail = prog(t, tl.aRow[i], tl.aRow[i] + 0.25, ARRIVE);
          return <div key={i} style={{position: 'absolute', left: PAD + p.badge / 2 - 1.5, top, width: 3, height: (row.y + bt - top) * rail, background: 'rgba(242,241,236,0.4)'}} />;
        })}
        {items.map((item, i) => (
          <KnownRow key={item.text} item={item} i={i} {...pp} />
        ))}
      </div>
      <svg width={W} height={aH} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
        {tick(-TICK_OUT, -TICK_OUT, 1, 1)}
        {tick(W + TICK_OUT, -TICK_OUT, -1, 1)}
        {tick(-TICK_OUT, aH + TICK_OUT, 1, -1)}
        {tick(W + TICK_OUT, aH + TICK_OUT, -1, -1)}
      </svg>
      {scanLine(k, aH)}
    </div>
  );
};

/** The box turns amber as the rail leaves it (only with a question, so only then is there a rail). */
const linkOf = (t: number, tl: Timeline, i: number, asked: boolean) => (asked ? prog(t, tl.rail[0] - 0.1 + i * 0.12, tl.rail[0] + 0.25 + i * 0.12, ARRIVE) : 0);

/** One unknown line: dashed "?" box that breathes, grey text typing with a waiting cursor after it. */
const UnknownRow: React.FC<PartProps & {i: number; asked: boolean}> = ({i, t, L, tl, asked}) => {
  const {p, lh} = L;
  const row = L.unknown[i];
  const r = t - tl.bRow[i];
  if (r < 0) return null;
  const k = prog(r, 0, 0.3, ARRIVE);
  const total = totalLen(row.lines);
  const n = Math.floor(prog(r, 0.06, 0.06 + TYPE_S) * total);
  const typing = n < total;
  const breathe = 0.45 + 0.55 * pulse(t, i * 1.7);
  const link = linkOf(t, tl, i, asked);
  const left = PAD + p.badge + TXT_GAP;
  const shown = typedLines(row.lines, n);
  const cursorLine = Math.max(0, shown.findIndex((l, j) => l.length < row.lines[j].length || j === shown.length - 1));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: row.y, height: row.h}}>
      {i > 0 ? <div style={{position: 'absolute', left, right: PAD, top: 0, height: 0, borderTop: '2px dashed rgba(189,188,182,0.22)'}} /> : null}
      <div style={{position: 'absolute', left: PAD, top: (row.h - p.badge) / 2, width: p.badge, height: p.badge, opacity: k, transform: `scale(${0.85 + 0.15 * k})`}}>
        <Dashed w={p.badge} h={p.badge} color={toAmber(link)} sw={3} dash="9 7" flow={-t * 10} o={breathe} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: Math.round(p.badge * 0.72), fontWeight: 800, color: toAmber(link), opacity: 0.55 + 0.45 * breathe}}>?</div>
      </div>
      <div style={{position: 'absolute', left, top: (row.h - row.lines.length * lh) / 2, fontFamily: SANS, fontSize: p.fs, fontWeight: 700, lineHeight: `${lh}px`, letterSpacing: 0, color: LABEL, whiteSpace: 'pre'}}>
        {shown.map((l, j) => (
          <div key={j} style={{height: lh, display: 'flex', alignItems: 'center'}}>
            {l}
            {j === cursorLine ? <span style={{display: 'inline-block', width: Math.round(p.fs / 2), height: 5, marginLeft: 8, marginTop: Math.round(p.fs * 0.68), background: typing ? AMBER : LABEL, opacity: typing ? 1 : 0.2 + 0.8 * pulse(t, i * 1.7 + Math.PI)}} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Hollow panel: no fill header, dashed outline, hatch, dim greys. */
const UnknownPanel: React.FC<PartProps & {asked: boolean}> = ({asked, ...pp}) => {
  const {t, L, tl} = pp;
  const {p, bH} = L;
  const k = prog(t, tl.b, tl.b + BUILD, ARRIVE);
  const head = 'BELUM DIKETAHUI'.slice(0, Math.ceil(prog(t, tl.b + 0.1, tl.b + 0.5) * 15));
  return (
    <div style={{position: 'absolute', left: X, top: L.bTop, width: W, height: bH, transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - k) * 100}% 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.66), rgba(5,5,5,0.5))'}} />
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(242,241,236,0.05) 0 2px, transparent 2px 13px)'}} />
        <Dashed w={W} h={bH} color="rgba(242,241,236,0.55)" sw={3} dash="16 10" flow={-t * 8} />
        <div style={{position: 'absolute', left: PAD, right: PAD, top: 0, height: p.head, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <div style={{position: 'relative', width: 30, height: 30, marginRight: 16}}>
              <Dashed w={30} h={30} color={LABEL} sw={3} dash="6 4" flow={-t * 6} />
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 22, fontWeight: 800, color: LABEL}}>?</div>
            </div>
            <div style={{fontFamily: MONO, fontSize: p.headFs, fontWeight: 800, letterSpacing: 5, color: LABEL, whiteSpace: 'pre'}}>{head}</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 3, color: SRC, opacity: prog(t, tl.b + 0.3, tl.b + 0.55)}}>BELUM ADA SUMBER</div>
        </div>
        <div style={{position: 'absolute', left: PAD, right: PAD, top: p.head - 1, height: 0, borderTop: '2px dashed rgba(189,188,182,0.3)'}} />
        {L.unknown.map((_, i) => (
          <UnknownRow key={i} i={i} asked={asked} {...pp} />
        ))}
      </div>
    </div>
  );
};

/** Dashed amber rail: out of the "?" boxes (or the confirmed panel when there are none), down into the question; an arrow closes it. */
const Rail: React.FC<PartProps> = ({t, L, tl}) => {
  const {p} = L;
  const railX = X + PAD + p.badge / 2;
  const badgeBottom = (i: number) => L.bTop + L.unknown[i].y + (L.unknown[i].h + p.badge) / 2;
  const badgeTop = (i: number) => L.bTop + L.unknown[i].y + (L.unknown[i].h - p.badge) / 2;
  const end = L.qTop - ARROW;
  const segs: [number, number][] = L.unknown.length
    ? [...L.unknown.slice(1).map((_, i): [number, number] => [badgeBottom(i), badgeTop(i + 1)]), [badgeBottom(L.unknown.length - 1), end]]
    : [[L.aTop + L.aH, end]];
  const lens = segs.map(([a, b]) => b - a);
  const drawn = prog(t, tl.rail[0], tl.rail[1], CAMERA) * lens.reduce((s, l) => s + l, 0);
  if (drawn <= 0) return null;
  const done = prog(t, tl.rail[1] - 0.05, tl.rail[1] + 0.2, ARRIVE);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {segs.map(([a], i) => {
        const len = Math.min(lens[i], Math.max(0, drawn - lens.slice(0, i).reduce((s, l) => s + l, 0)));
        return len > 0 ? <line key={i} x1={railX} y1={a} x2={railX} y2={a + len} stroke={AMBER} strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={-t * 30} /> : null;
      })}
      <path d={`M${railX - 15} ${end} L${railX + 15} ${end} L${railX} ${L.qTop - 3} Z`} fill={AMBER} opacity={done} transform={`translate(0 ${(1 - done) * -10})`} />
    </svg>
  );
};

/** The closing question, the hero: biggest type on the board, in a dashed amber box like the gaps it asks about. */
const QuestionCard: React.FC<PartProps> = ({t, L, tl, contoh}) => {
  const {p, qLines: lines, qH} = L;
  const k = prog(t, tl.q, tl.q + BUILD, ARRIVE);
  if (t < tl.q) return null;
  const total = totalLen(lines);
  const n = Math.floor(prog(t, tl.qText, tl.qText + tl.qTypeS) * total);
  const typing = n < total;
  const landed = prog(t, tl.qText + tl.qTypeS, tl.qText + tl.qTypeS + 0.5, ARRIVE);
  const shown = typedLines(lines, n);
  const lineAt = (i: number) => totalLen(lines.slice(0, i));
  return (
    <div style={{position: 'absolute', left: X, top: L.qTop, width: W, height: qH, transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, boxShadow: '0 24px 56px rgba(0,0,0,0.6)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - k) * 100}% 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.96), rgba(5,5,5,0.94))'}} />
        <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 ${60 * landed}px rgba(255,176,0,${0.1 * landed})`}} />
        <Dashed w={W} h={qH} color={AMBER} sw={4} dash="18 10" flow={-t * 14} o={0.8 + 0.2 * pulse(t)} />
        <div style={{position: 'absolute', left: p.qPad, right: p.qPad, top: p.qPad - 4, height: Q_LABEL_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: MONO, fontSize: FLOOR, fontWeight: 700, letterSpacing: 5, lineHeight: 1}}>
          <div style={{display: 'flex', alignItems: 'center', color: LABEL}}>
            <div style={{width: 12, height: 12, background: AMBER, marginRight: 14}} />
            SOALAN
          </div>
          {contoh ? <div style={{fontWeight: 400, letterSpacing: 3, color: SRC}}>{FAKE}</div> : null}
        </div>
        <div style={{position: 'absolute', left: p.qPad, right: p.qPad, top: p.qPad + Q_LABEL_H + p.qGap - 4}}>
          {lines.map((line, i) => {
            const s = shown[i];
            const last = i === lines.length - 1;
            const mark = last && s.endsWith('?');
            return (
              <div key={i} style={{height: p.q, fontFamily: SANS, fontSize: p.q, fontWeight: 800, lineHeight: 1, letterSpacing: -p.q * 0.022, color: C.ink, whiteSpace: 'pre'}}>
                {mark ? s.slice(0, -1) : s}
                {mark ? <span style={{color: AMBER}}>?</span> : null}
                {typing && n > lineAt(i) && n <= lineAt(i) + line.length ? <span style={{display: 'inline-block', width: p.q * 0.34, height: p.q * 0.7, marginLeft: 6, background: AMBER, verticalAlign: -p.q * 0.02}} /> : null}
              </div>
            );
          })}
        </div>
      </div>
      {scanLine(k, qH)}
    </div>
  );
};

/** Closing summary "known": confirmed vs not yet known, ending (last beat only) on the question the gaps raise. */
export const Known: React.FC<Props> = ({t, ask, contoh, known, unknown, head}) => {
  const items = known.slice(0, MAX_KNOWN);
  const gaps = unknown.slice(0, MAX_UNKNOWN);
  const L = layoutOf({known: items, unknown: gaps}, ask);
  const tl = timeline(items.length, gaps.length, ask);
  const pp = {t, L, tl, contoh, headText: head};
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', transform: drift(t)}}>
      <KnownPanel items={items} {...pp} />
      {gaps.length ? <UnknownPanel asked={!!ask} {...pp} /> : null}
      {ask ? <Rail {...pp} /> : null}
      {ask ? <QuestionCard {...pp} /> : null}
    </div>
  );
};
