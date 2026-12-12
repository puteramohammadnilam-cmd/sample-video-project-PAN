import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, drift, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {Cue, PanelData, SummaryCommon} from './types';

// PANEL (design A, closing summary): plain APA / SIAPA / BILA / BERAPA facts as a mission-debrief panel, 2-5 rows.
// Same family as Dossier (dark intel glass, paper folder tab, amber corner ticks, hatch, open sweep). Order on screen:
// 1. the fact rows type in one by one, each with a small source chip (a value that starts with a number shows it big);
// 2. an optional status line (who confirmed it);
// 3. with `ask`: the closing question types in last, biggest on the frame, with an amber block cursor, on a slab that grows
//    out of the bottom edge. Without `ask` there is no slab: the facts panel is centred in the stage band instead.
// Data-driven: rows and the question wrap and shrink to fit (a long value goes to 2 lines, the type steps down before it
// overflows). Build and hold only, no exit (the engine fades the beat). `t` = seconds since the beat starts.

type Input = PanelData & {ask?: string};

const DEFAULT_TITLE = 'Apa yang kita tahu';
const TAB = 'RUMUSAN';
const MARK = 'CONTOH';
const MAX_ROWS = 5;

// Palette: the mission family's (fxMission, Dossier). Amber is for the UI marks and the cursor only.
const PAPER = '#F2F0E8';
const LABEL = '#BDBCB6';
const SRC = '#8C8C88';
const VALUE = '#D9D8D2';
const CHIP = 'rgba(5,5,5,0.85)';

// Box in the 1080 x 1920 frame: x 64-960 (TikTok rail), nothing above y 460 or below y 1500. Ticks hang TICK_OUT outside the box and
// the whole panel drifts a few px, so the box is 16 + 8 px narrower than the safe window on each side.
const X = 76;
const W = 872;
const PAD = 32;
const TEXT_W = W - 2 * PAD;
const TAB_H = 44;
const TICK_OUT = 8;
const HEAD_H = 64;
const STATUS_H = 64;
const LABEL_H = 30;
const FLOOR = 22; // smallest label type
const READ_FLOOR = 28; // smallest reading type
const ASK_Y = 514; // with a question the panel hangs from here (tab at 470)
const ASK_BOTTOM_Y = 1470; // and ends by here
const BAND_TOP = 470; // no question: the panel (tab included) is centred in the stage band
const BAND_H = 630;

// Row type steps. A level shrinks the type cap and the row padding together when the rows would not fit the budget.
const LEVELS = [
  {cap: 44, pad: 8},
  {cap: 40, pad: 7},
  {cap: 36, pad: 6},
  {cap: 32, pad: 5},
  {cap: 28, pad: 4},
];
const ASK_SIZES = [88, 80, 72, 64, 56, 48];
const ASK_TOP = 36; // slab top to its label
const ASK_LABEL_H = 26;
const ASK_GAP = 14;
const ASK_BOTTOM = 44;

// Timeline, seconds after the beat starts.
const BUILD_S = 0.45; // facts panel scans open
const ROW_AT = 0.4;
const ROW_STEP = 0.42;
const ROW_TYPE_S = 0.32;
const ROW_DONE_S = 0.7; // chip has snapped in
const STATUS_CPS = 80;
const RULE_S = 0.3; // the question slab grows out of the bottom edge
const ASK_CPS = 66;
const BLINK_S = 1.0;
const BLINK_ON = 0.6;
const HOLD_S = 1.2; // least stillness after the last element lands

// Inter Tight 800 advance widths (per mille em) for ASCII 32-126, measured in the browser; other glyphs count 560. Wrapping and
// fitting need widths without a DOM, and the render is a pure function of `t`.
const ADV = [188,334,564,628,632,847,656,329,354,354,559,658,278,443,277,373,665,665,665,665,663,665,665,665,665,665,277,275,658,658,658,554,1034,743,636,732,702,589,556,738,720,257,551,674,541,896,701,760,624,762,634,632,649,697,743,1035,710,717,652,354,373,354,466,457,447,562,610,568,610,573,369,612,610,256,256,566,256,901,609,591,610,610,393,547,369,608,568,834,557,568,554,460,362,460,658];
/** Width in px of s set at `px` with `ls` px letter-spacing. */
const adv = (s: string, px: number, ls = 0): number => [...s].reduce((w, ch) => w + ((ADV[ch.charCodeAt(0) - 32] ?? 560) / 1000) * px + ls, 0);

type Measure = (s: string, first: boolean) => number;
/** Fewest lines of `words` that fit `avail` (greedy count), or 0 when a single word is too wide. */
const lineCount = (words: string[], wOf: Measure, avail: number): number => {
  let n = 1;
  let cur = '';
  for (const wd of words) {
    const next = cur ? `${cur} ${wd}` : wd;
    if (wOf(next, n === 1) <= avail) cur = next;
    else if (cur && wOf(wd, false) <= avail) {
      n += 1;
      cur = wd;
    } else return 0;
  }
  return n;
};
/** Split words into k lines with the narrowest widest line. */
const balance = (words: string[], k: number, wOf: Measure, first: boolean): {lines: string[]; max: number} => {
  if (k === 1) {
    const s = words.join(' ');
    return {lines: [s], max: wOf(s, first)};
  }
  let best = {lines: [] as string[], max: Infinity};
  for (let i = 1; i <= words.length - (k - 1); i++) {
    const head = words.slice(0, i).join(' ');
    const hw = wOf(head, first);
    if (hw >= best.max) continue;
    const rest = balance(words.slice(i), k - 1, wOf, false);
    if (Math.max(hw, rest.max) < best.max) best = {lines: [head, ...rest.lines], max: Math.max(hw, rest.max)};
  }
  return best;
};
/** Wrap text into at most maxLines lines of width <= avail, evenly; null when it cannot. */
const wrap = (text: string, wOf: Measure, avail: number, maxLines: number): string[] | null => {
  const words = text.split(/\s+/).filter(Boolean);
  const k = lineCount(words, wOf, avail);
  if (!k || k > maxLines) return null;
  const b = balance(words, k, wOf, true);
  return b.max <= avail ? b.lines : null;
};

// ---------------------------------------------------------------- layout
const LEAD_RE = /^(?:RM)?\d[\d.,]*%?/;
const MONTH_RE = /^(jan(uari)?|feb(ruari)?|mac|mar(et)?|apr(il)?|mei|jun|jul(ai)?|ogos|sep(tember)?|okt(ober)?|nov(ember)?|dis(ember)?)\b/i;
/** The leading number of a value, shown big ("42 pekerja" -> "42", "RM250 juta" -> "RM250"); none for dates and times. */
const leadOf = (v: string): string => {
  const m = LEAD_RE.exec(v);
  if (!m) return '';
  const lead = m[0].replace(/[.,]+$/, '');
  const after = v.slice(lead.length);
  return lead.length > 8 || /^[:/-]/.test(after) || MONTH_RE.test(after.trimStart()) ? '' : lead;
};
const hotOf = (px: number) => Math.round(px * 1.4);

type Fit = {lead: string; lines: string[]; px: number; hot: number; firstH: number; nextH: number; boxH: number};
const fitAt = (v: string, lead: string, px: number, n: number): Fit | null => {
  const hot = hotOf(px);
  const wOf: Measure = (s, first) => (first && lead ? adv(lead, hot) + adv(s.slice(lead.length), px) : adv(s, px));
  const lines = wrap(v, wOf, TEXT_W, n);
  if (!lines) return null;
  const nextH = Math.round(px * 1.2);
  const firstH = lead || lines.length === 1 ? hot : nextH;
  return {lead, lines, px, hot, firstH, nextH, boxH: firstH + (lines.length - 1) * nextH};
};
/** Biggest type that fits: one line from the cap down to 32, then two lines from 40 down to 28, then cut with an ellipsis. */
const fitRow = (v: string, cap: number): Fit => {
  const lead = leadOf(v);
  const one = [cap, cap - 4, cap - 8].filter((px, i) => i === 0 || px >= 32);
  const two = [40, 36, 32, 28].filter((px) => px <= cap);
  const tries: [number, number][] = [...one.map((px): [number, number] => [1, px]), ...two.map((px): [number, number] => [2, px])];
  for (const [n, px] of tries) {
    const f = fitAt(v, lead, px, n);
    if (f) return f;
  }
  for (let cut = v.length - 1; cut > 2; cut--) {
    const f = fitAt(`${v.slice(0, cut).trimEnd()}…`, lead, READ_FLOOR, 2);
    if (f) return f;
  }
  return fitAt('…', '', READ_FLOOR, 1) as Fit;
};
const rowHeight = (f: Fit, pad: number) => 2 * pad + LABEL_H + 2 + f.boxH;

type AskFit = {lines: string[]; px: number; lh: number; ls: number; h: number};
/** The question as big as it goes: 88 px on two lines, then smaller on up to three. */
const fitAsk = (ask: string): AskFit => {
  const make = (px: number, lines: string[]): AskFit => {
    const lh = Math.round(px * 1.07);
    return {lines, px, lh, ls: -px * 0.017, h: ASK_TOP + ASK_LABEL_H + ASK_GAP + lines.length * lh + ASK_BOTTOM};
  };
  for (const px of ASK_SIZES) {
    const ls = -px * 0.017;
    const lines = wrap(ask, (s) => adv(s, px, ls), TEXT_W, px >= 72 ? 2 : 3);
    if (lines) return make(px, lines);
  }
  const px = ASK_SIZES[ASK_SIZES.length - 1];
  return make(px, wrap(ask, (s) => adv(s, px, -px * 0.017), TEXT_W, 8) ?? [ask]);
};

const STATUS_MAX = 44;
type Layout = {fits: Fit[]; pads: number; tops: number[]; heights: number[]; factsH: number; askFit: AskFit | null; H: number; Y: number; status: string};
/** Fit rows and question into the frame: step the row type down a level until the panel fits its budget. */
const layoutOf = (d: Input): Layout => {
  const rows = d.rows.slice(0, MAX_ROWS);
  const askFit = d.ask ? fitAsk(d.ask) : null;
  const status = d.status && d.status.length > STATUS_MAX ? `${d.status.slice(0, STATUS_MAX - 1)}…` : d.status ?? '';
  const budget = askFit ? ASK_BOTTOM_Y - ASK_Y : BAND_H - TAB_H;
  const build = (lv: (typeof LEVELS)[number]) => {
    const fits = rows.map((r) => fitRow(r.v, lv.cap));
    const heights = fits.map((f) => rowHeight(f, lv.pad));
    const factsH = HEAD_H + heights.reduce((a, b) => a + b, 0) + (status ? STATUS_H : 0);
    return {fits, heights, factsH, pads: lv.pad, H: factsH + (askFit?.h ?? 0)};
  };
  const lv = LEVELS.map(build).find((b) => b.H <= budget) ?? build(LEVELS[LEVELS.length - 1]);
  const tops = lv.heights.map((_, i) => HEAD_H + lv.heights.slice(0, i).reduce((a, b) => a + b, 0));
  const Y = askFit ? ASK_Y : Math.max(BAND_TOP + TAB_H, BAND_TOP + (BAND_H - (TAB_H + lv.H)) / 2 + TAB_H);
  return {...lv, tops, askFit, Y, status};
};

// ---------------------------------------------------------------- timing
type Timing = {rowAt: number[]; statusAt: number; ruleAt: number; askAt: number; askDone: number; land: number};
const timingOf = (d: Input): Timing => {
  const n = Math.min(d.rows.length, MAX_ROWS);
  const rowAt = Array.from({length: n}, (_, i) => ROW_AT + i * ROW_STEP);
  const factsEnd = ROW_AT + n * ROW_STEP + 0.04;
  const statusAt = factsEnd;
  const statusDone = statusAt + Math.max(0.5, 0.1 + (d.status?.length ?? 0) / STATUS_CPS);
  const ruleAt = (d.status ? statusAt : factsEnd) + 0.28;
  const askAt = ruleAt + 0.2;
  const askDone = askAt + (d.ask?.length ?? 0) / ASK_CPS;
  const rowsDone = rowAt[n - 1] + ROW_DONE_S;
  return {rowAt, statusAt, ruleAt, askAt, askDone, land: d.ask ? askDone : d.status ? statusDone : rowsDone};
};

/** SFX (story seconds, `from` = where the beat starts): a keystroke per row, a ping on the status, one keystroke run for the question. */
export const panelCues = (d: Input, from: number): Cue[] => {
  const tm = timingOf(d);
  return [
    ...tm.rowAt.map((at) => ({at: from + at, sfx: 'type', vol: 0.3})),
    ...(d.status ? [{at: from + tm.statusAt + 0.25, sfx: 'ping', vol: 0.3}] : []),
    ...(d.ask ? [{at: from + tm.ruleAt, sfx: 'scan', vol: 0.22}, {at: from + tm.askAt, sfx: 'type', vol: 0.3}] : []),
  ];
};

/** Shortest beat (seconds) that shows every row, the status and the question (if `ask`), then holds HOLD_S after the last lands. */
export const panelMinS = (d: Input): number => timingOf(d).land + HOLD_S;

// ---------------------------------------------------------------- pieces
/** First n characters of s after u seconds at cps (never a random glyph, so a paused frame is always real text). */
const typed = (s: string, u: number, cps: number) => s.slice(0, Math.max(0, Math.min(s.length, Math.floor(u * cps))));

const tick = (x: number, y: number, sx: number, sy: number) => <path key={`${x}${y}`} d={`M${x} ${y + sy * 26} L${x} ${y} L${x + sx * 26} ${y}`} stroke={AMBER} strokeWidth={4} fill="none" />;

/** Folder tab on the panel's top edge: paper white, kind in dark mono (as Dossier). */
const Tab: React.FC<{u: number}> = ({u}) => {
  const k = prog(u, 0, 0.22, ARRIVE);
  const w = TAB.length * 22 + 100;
  return (
    <div style={{position: 'absolute', left: 0, top: -TAB_H, width: w, height: TAB_H, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * TAB_H}px)`, background: PAPER, clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 100%, 0 100%)', display: 'flex', alignItems: 'center', paddingLeft: PAD}}>
        <div style={{width: 10, height: 10, background: AMBER, marginRight: 14}} />
        <div style={{fontFamily: MONO, fontSize: FLOOR + 2, fontWeight: 800, letterSpacing: 5, color: '#050505', whiteSpace: 'pre'}}>{typed(TAB, u - 0.1, 40)}</div>
      </div>
    </div>
  );
};

/** Title strip: the headline types in, an amber stub draws under it, CONTOH (only when `contoh`) sits quiet on the right. */
const Head: React.FC<{u: number; title: string; contoh?: boolean}> = ({u, title, contoh}) => {
  const avail = TEXT_W - (contoh ? 130 : 0);
  const px = [38, 34, 30, READ_FLOOR].find((p) => adv(title, p) <= avail) ?? READ_FLOOR;
  return (
    <>
      <div style={{position: 'absolute', left: PAD, right: PAD, top: 0, height: HEAD_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: SANS, fontSize: px, fontWeight: 800, color: PAPER, whiteSpace: 'pre'}}>{typed(title, u - 0.15, 60)}</div>
        {contoh ? <div style={{fontFamily: MONO, fontSize: FLOOR, letterSpacing: 4, color: SRC, opacity: prog(u, 0.3, 0.5)}}>{MARK}</div> : null}
      </div>
      <div style={{position: 'absolute', left: PAD, right: PAD, top: HEAD_H, height: 1.5, background: 'rgba(242,241,236,0.28)'}} />
      <div style={{position: 'absolute', left: PAD, top: HEAD_H - 2, width: 96 * prog(u, 0.2, 0.55, ARRIVE), height: 5, background: AMBER}} />
    </>
  );
};

/** Small source chip: amber square + source name in a dark outlined chip. It snaps in after the value. */
const Chip: React.FC<{text: string; r: number}> = ({text, r}) => {
  const k = prog(r, 0.26, 0.42, ARRIVE);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '2px 11px 2px 10px', background: CHIP, border: '1.5px solid rgba(242,240,232,0.5)', fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 2, lineHeight: 1.2, color: PAPER, opacity: k, transform: `scale(${1.18 - 0.18 * k})`, transformOrigin: 'right center'}}>
      <div style={{width: 8, height: 8, background: AMBER}} />
      {text}
    </div>
  );
};

/** One fact: rule draws, label types, value types (a lead number bigger, long values on 2 lines), live amber bar while it is read, chip. */
const FactRow: React.FC<{k: string; src?: string; f: Fit; top: number; h: number; pad: number; first: boolean; r: number}> = ({k, src, f, top, h, pad, first, r}) => {
  if (r < 0) return null;
  const all = f.lines.join('');
  const shown = typed(all, r - 0.08, all.length / (ROW_TYPE_S - 0.08));
  const live = 1 - prog(r, ROW_TYPE_S, ROW_TYPE_S + 0.3);
  const bar = pad + 6;
  let at = 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: h}}>
      {first ? null : <div style={{position: 'absolute', left: PAD, top: 0, height: 1.5, width: TEXT_W * prog(r, 0, 0.25, ARRIVE), background: 'rgba(242,241,236,0.2)'}} />}
      <div style={{position: 'absolute', left: 0, top: bar, width: 5, height: h - 2 * bar, background: AMBER, opacity: live, boxShadow: `0 0 12px ${AMBER}`}} />
      <div style={{position: 'absolute', left: PAD, right: PAD, top: 0, height: h, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: LABEL_H}}>
          <span style={{fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 4, color: LABEL, whiteSpace: 'pre'}}>{typed(k, r, 80)}</span>
          {src ? <Chip text={src} r={r} /> : null}
        </div>
        {f.lines.map((ln, li) => {
          const part = shown.slice(at, at + ln.length);
          at += ln.length;
          const lead = li === 0 ? f.lead.length : 0;
          return (
            <div key={li} style={{height: li === 0 ? f.firstH : f.nextH, marginTop: li === 0 ? 2 : 0, display: 'flex', alignItems: 'baseline', fontFamily: SANS, lineHeight: 1, whiteSpace: 'pre'}}>
              {lead ? <span style={{fontSize: f.hot, fontWeight: 800, color: PAPER, fontVariantNumeric: 'tabular-nums'}}>{part.slice(0, lead)}</span> : null}
              <span style={{fontSize: f.px, fontWeight: lead ? 700 : 800, color: VALUE, fontVariantNumeric: 'tabular-nums'}}>{part.slice(lead)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Status line under the facts: amber square pings once, then who confirmed it types in. */
const Status: React.FC<{u: number; at: number; top: number; text: string}> = ({u, at, top, text}) => {
  const r = u - at;
  if (r < 0) return null;
  const ring = prog(r, 0, 0.5, ARRIVE);
  const ls = text.length > 38 ? 1 : 3;
  return (
    <div style={{position: 'absolute', left: PAD, right: PAD, top, height: STATUS_H, borderTop: '1.5px solid rgba(242,241,236,0.28)', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: FLOOR, letterSpacing: ls, whiteSpace: 'pre'}}>
      <div style={{position: 'relative', width: 14, height: 14, marginRight: 16}}>
        <div style={{position: 'absolute', inset: 0, background: AMBER}} />
        {ring < 1 ? <div style={{position: 'absolute', inset: -4, border: `2px solid ${AMBER}`, opacity: 0.8 * (1 - ring), transform: `scale(${1 + 1.4 * ring})`}} /> : null}
      </div>
      <span style={{color: LABEL, width: 132}}>{typed('STATUS', r, 80)}</span>
      <span style={{color: PAPER, fontWeight: 500}}>
        {typed(text, r - 0.1, STATUS_CPS)
          .split('·')
          .map((part, j) => (
            <React.Fragment key={j}>
              {j > 0 ? <span style={{color: AMBER}}>·</span> : null}
              {part}
            </React.Fragment>
          ))}
      </span>
    </div>
  );
};

/** The closing question: amber rule draws in, label types, then the question types big with an amber block cursor. */
const Ask: React.FC<{u: number; fit: AskFit; top: number; tm: Timing}> = ({u, fit, top, tm}) => {
  const rule = prog(u, tm.ruleAt, tm.ruleAt + RULE_S, ARRIVE);
  if (rule <= 0) return null;
  const total = fit.lines.reduce((a, l) => a + l.length, 0);
  const n = Math.floor(Math.max(0, Math.min(total, (u - tm.askAt) * ASK_CPS)));
  let end = 0;
  const line = Math.max(0, fit.lines.findIndex((l) => n <= (end += l.length))); // the cursor sits at the end of the line being typed
  const blink = u < tm.askDone || (u - tm.askDone) % BLINK_S < BLINK_ON;
  const cursor = (
    <span style={{display: 'inline-block', width: fit.px * 0.4, height: fit.px * 0.78, marginLeft: 8, background: AMBER, verticalAlign: -fit.px * 0.02, opacity: u >= tm.ruleAt + RULE_S * 0.6 && blink ? 1 : 0}} />
  );
  let at = 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: fit.h}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.55), rgba(5,5,5,0.9))'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W * rule, height: 4, background: AMBER, boxShadow: '0 0 18px rgba(255,176,0,0.55)'}} />
      <div style={{position: 'absolute', left: PAD, right: PAD, top: ASK_TOP}}>
        <div style={{height: ASK_LABEL_H, fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 5, color: LABEL, whiteSpace: 'pre'}}>{typed('SOALAN', u - tm.ruleAt, 60)}</div>
        <div style={{marginTop: ASK_GAP}}>
          {fit.lines.map((ln, i) => {
            const part = ln.slice(0, Math.max(0, n - at));
            at += ln.length;
            return (
              <div key={i} style={{height: fit.lh, fontFamily: SANS, fontSize: fit.px, fontWeight: 800, lineHeight: `${fit.lh}px`, letterSpacing: fit.ls, color: PAPER, whiteSpace: 'pre'}}>
                {part}
                {line === i ? cursor : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Facts panel in the map band. It scans open from t = 0, the question slab (if `ask`) grows out of its bottom edge, then it holds:
 * the engine fades and slides the beat out, so there is no exit here. */
export const Panel: React.FC<SummaryCommon & PanelData> = ({t, ask, contoh, title = DEFAULT_TITLE, rows, status}) => {
  if (t < 0) return null;
  const d: Input = {rows, status, ask};
  const L = layoutOf(d);
  const tm = timingOf(d);
  const slabH = L.askFit?.h ?? 0;
  const build = prog(t, 0, BUILD_S, ARRIVE);
  const grow = L.askFit ? prog(t, tm.ruleAt, tm.ruleAt + RULE_S, ARRIVE) : 0;
  const vis = L.factsH * build + slabH * grow; // visible panel height: the clip, shadow, sweep and bottom ticks follow it
  const sweep = build < 1 ? L.factsH * build : grow > 0 && grow < 1 ? vis : -1;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: X, top: L.Y, width: W, height: L.H, transform: `${drift(t)} translateY(${(1 - build) * 36}px)`}}>
        <Tab u={t} />
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: vis, boxShadow: '0 28px 64px rgba(0,0,0,0.6)', opacity: build}} />
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${L.H - vis}px 0)`}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.94), rgba(5,5,5,0.92))', border: '1.5px solid rgba(242,241,236,0.34)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(-45deg, rgba(242,241,236,0.035) 0 2px, transparent 2px 14px)'}} />
          <Head u={t} title={title} contoh={contoh} />
          {L.fits.map((f, i) => (
            <FactRow key={i} k={rows[i].k} src={rows[i].src} f={f} top={L.tops[i]} h={L.heights[i]} pad={L.pads} first={i === 0} r={t - tm.rowAt[i]} />
          ))}
          {L.status ? <Status u={t} at={tm.statusAt} top={L.factsH - STATUS_H} text={L.status} /> : null}
          {L.askFit ? <Ask u={t} fit={L.askFit} top={L.factsH} tm={tm} /> : null}
        </div>
        <svg width={W} height={L.H} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: build}}>
          {tick(-TICK_OUT, -TICK_OUT, 1, 1)}
          {tick(W + TICK_OUT, -TICK_OUT, -1, 1)}
          {tick(-TICK_OUT, vis + TICK_OUT, 1, -1)}
          {tick(W + TICK_OUT, vis + TICK_OUT, -1, -1)}
        </svg>
        {sweep >= 0 ? <div style={{position: 'absolute', left: -TICK_OUT, right: -TICK_OUT, top: sweep - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 24px ${AMBER}`}} /> : null}
      </div>
    </div>
  );
};
