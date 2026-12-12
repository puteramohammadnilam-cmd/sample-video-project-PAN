import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, drift, prog} from '../../../lib/motion';
import {C} from '../../../lib/theme';
import {AMBER, MONO, decode} from '../ui';
import type {Cue, LogData, SummaryCommon} from './types';

// Summary C, TIME LOG (Nov 2026): the story as an incident log. A vertical amber rail fills downward, one square node per
// entry, the time in mono on the left and the line typing in on the right after its node lights. A `live` entry is a circle
// with pulsing rings and the rail runs dashed into it. With `ask`, the rail then drops, dashed, to a hollow node on a rule:
// the next entry nobody has written yet is the closing question, which lands big under it. Without `ask` the log is centred
// in the stage band alone. Same glass, tab, ticks and greys as the Dossier. Data-driven: 2-6 entries, the type and row pitch
// shrink before anything overflows, long lines wrap to 2 and the node sits on the first line.
// Frame: x 64-944 (nothing right of 960), y 480-1488 (nothing above 460 or below 1500). Pure function of `t`; no exit.

const TITLE = 'LOG KEJADIAN';
const SRC_SEP = '  ·  ';

// Greys and edges as in Dossier / fxMission.
const LABEL = '#BDBCB6';
const SRC = '#8C8C88';
const DATA = '#D9D8D2';
const TRACK = '#3A3A37';
const FLOOR = 22; // smallest mono type
const DASH = `repeating-linear-gradient(180deg, ${AMBER} 0 10px, transparent 10px 20px)`;

/** Inter Tight 800 advance widths of ASCII 32-126 per 1000 em (measured), to wrap text without a DOM. */
const W800 = [188,334,564,628,632,847,656,329,354,354,559,658,343,443,327,373,681,414,610,639,662,633,650,563,653,650,327,334,658,658,658,554,1034,743,636,732,702,589,557,739,720,258,551,674,541,896,701,760,624,762,634,632,650,698,743,1035,710,717,652,354,373,354,466,457,447,562,610,568,610,573,369,612,610,256,256,566,256,901,609,591,610,610,393,547,369,608,568,834,557,568,554,460,362,460,658]; // prettier-ignore
const sw = (s: string, px: number, ls = 0) => [...s].reduce((a, c) => a + ((W800[c.charCodeAt(0) - 32] ?? 600) / 1000) * px + ls, 0);
const wrapAt = (text: string, px: number, ls: number, maxW: number): string[] =>
  text.split(' ').reduce<string[]>((out, w) => {
    const cur = out[out.length - 1];
    return cur !== undefined && sw(`${cur} ${w}`, px, ls) <= maxW ? [...out.slice(0, -1), `${cur} ${w}`] : [...out, w];
  }, []);
/** Greedy wrap, then narrowed while the line count holds so the lines come out even (no one-word last line). */
const balanced = (text: string, px: number, ls: number, maxW: number): string[] => {
  const n = wrapAt(text, px, ls, maxW).length;
  let w = maxW;
  while (w > maxW * 0.5 && wrapAt(text, px, ls, w - 8).length === n) w -= 8;
  return wrapAt(text, px, ls, w);
};

// Frame geometry.
const PANEL_X = 64;
const PANEL_W = 880;
const TAB_H = 44;
const HEAD = 36; // panel top to the first row
const FOOT_ROW = 32;
const NODE = 24;
const RAIL_W = 4;
const BAND_MID = 783; // stage band 470-1100
const BAND_TOP = 476;
const BAND_BOTTOM = 1090;
const ASK_TOP = 480; // tab top when the question follows
const ASK_BOTTOM = 1488;
const ASK_GAP = 70; // panel bottom to the question rule
const SCALES = [[44, 32], [40, 30], [36, 28], [32, 26], [30, 24]] as const; // [entry px, time px] by how much the log has to hold
const ASK_SIZES = [96, 88, 80, 72];
const TIME_MAX = 200;
const PAD_MIN = 14;
const PAD_MAX = 38;

// Timeline (seconds since the summary starts).
const BUILD_S = 0.5; // panel scans open
const ENTRY_AT = 0.3; // first node lights
const TYPE_S = 0.4;
const RAIL_LEAD = [0.24, 0.02]; // the rail into a node runs from node - 0.24 s to node - 0.02 s
const ASK_STEP = 0.17;
const ASK_S = 0.5;
const PULSE_S = 1.2;
const HOLD_S = 1.2; // everything shown, still, before the engine may fade the beat

type Data = LogData & {ask?: string};
type Plan = {
  n: number;
  px: number;
  tPx: number;
  lh: number;
  lines: string[][];
  padV: number;
  rowH: number[];
  rowTop: number[];
  timeR: number;
  railX: number;
  textX: number;
  srcLines: string[];
  footY: number;
  panelY: number;
  panelH: number;
  ruleY: number;
  askPx: number;
  askLh: number;
  askLines: string[];
  step: number;
  lastAt: number;
  dropA: number;
  dropB: number;
  ruleA: number;
  ruleB: number;
  askAt: number;
  end: number;
};

/** The first characters of s for a progress p: sans text types in with the cursor right behind it (decode would keep blank width, fine for mono only). */
const typed = (s: string, p: number) => s.slice(0, Math.ceil(p * s.length));
/** Typing progress p spread over several lines: [text so far, is the cursor on this line] per line. */
const typedLines = (lines: string[], p: number) => {
  const count = Math.ceil(p * lines.join('').length);
  return lines.map((ln, i) => {
    const used = lines.slice(0, i).join('').length;
    const k = Math.max(0, Math.min(ln.length, count - used));
    return {text: ln.slice(0, k), cursor: p > 0 && p < 1 && count > used && count <= used + ln.length};
  });
};

/** Everything the layout and the timeline depend on, from the data alone (so cues and the minimum length match the picture). */
const plan = (d: Data): Plan => {
  const n = d.entries.length;
  const hasAsk = Boolean(d.ask);
  const maxLen = Math.max(5, ...d.entries.map((e) => e.time.length));
  const parts = (d.sources ?? '').split('·').map((s) => s.trim()).filter(Boolean);
  const SRC_CH = 0.6 * FLOOR + 1;

  const askPick = hasAsk ? ASK_SIZES.map((px) => ({px, lines: balanced(d.ask ?? '', px, -0.023 * px, PANEL_W - 24)})).find((a) => a.lines.length <= 2) ?? {px: 72, lines: balanced(d.ask ?? '', 72, -1.65, PANEL_W - 24)} : {px: 96, lines: [] as string[]};
  const askLh = Math.round(askPick.px * 1.125);
  const askBlock = hasAsk ? ASK_GAP + 74 + askPick.lines.length * (askLh - 4) + 12 : 0;
  const maxH = hasAsk ? ASK_BOTTOM - (ASK_TOP + TAB_H) - askBlock : BAND_BOTTOM - BAND_TOP - TAB_H;

  const sized = SCALES.map(([px, time]) => {
    const tPx = Math.max(FLOOR, Math.min(time, Math.floor((TIME_MAX / maxLen - 1) / 0.6)));
    const timeR = PANEL_X + 28 + maxLen * (0.6 * tPx + 1);
    const railX = timeR + 32;
    const textX = railX + 40;
    const textW = PANEL_X + PANEL_W - 32 - textX;
    const lh = Math.round(px * 1.18);
    const lines = d.entries.map((e) => balanced(e.text, px, -0.3, textW - 24));
    const srcLines = parts.reduce<string[]>((acc, part) => {
      const cur = acc[acc.length - 1];
      return cur !== undefined && (cur + SRC_SEP + part).length * SRC_CH <= textW ? [...acc.slice(0, -1), cur + SRC_SEP + part] : [...acc, part];
    }, []);
    const foot = srcLines.length ? FOOT_ROW * (srcLines.length + 1) + 8 : 12;
    const need = HEAD + lines.reduce((a, l) => a + l.length * lh, 0) + 2 * PAD_MIN * n + foot;
    return {px, tPx, timeR, railX, textX, lh, lines, srcLines, foot, need, ok: need <= maxH && lines.every((l) => l.length <= 2)};
  });
  const s = sized.find((x) => x.ok) ?? sized[sized.length - 1];

  const textH = s.lines.reduce((a, l) => a + l.length * s.lh, 0);
  const padV = Math.max(PAD_MIN, Math.min(PAD_MAX, (maxH - HEAD - s.foot - textH) / (2 * n)));
  const rowH = s.lines.map((l) => l.length * s.lh + 2 * padV);
  const rowTop = rowH.map((_, i) => HEAD + rowH.slice(0, i).reduce((a, h) => a + h, 0)); // relative to the panel
  const panelH = HEAD + rowH.reduce((a, h) => a + h, 0) + s.foot;
  const spare = Math.max(0, maxH - panelH);
  const panelY = hasAsk ? ASK_TOP + TAB_H + Math.min(70, spare / 2) : Math.max(BAND_TOP, BAND_MID - (TAB_H + panelH) / 2) + TAB_H;
  const abs = rowTop.map((r) => panelY + r);

  const step = n > 4 ? 0.3 : 0.38;
  const lastAt = ENTRY_AT + (n - 1) * step;
  const srcAt = lastAt + 0.45;
  const dropA = lastAt + 0.46;
  const dropB = dropA + 0.4;
  const askAt = dropB + 0.2;
  const askEnd = askAt + (askPick.lines.length - 1) * ASK_STEP + 0.78;
  const bodyEnd = Math.max(BUILD_S, lastAt + 0.08 + TYPE_S, s.srcLines.length ? srcAt + 0.35 : 0);

  return {
    n, px: s.px, tPx: s.tPx, lh: s.lh, lines: s.lines, padV, rowH, rowTop: abs,
    timeR: s.timeR, railX: s.railX, textX: s.textX, srcLines: s.srcLines,
    footY: panelY + panelH - s.foot, panelY, panelH, ruleY: panelY + panelH + ASK_GAP,
    askPx: askPick.px, askLh, askLines: askPick.lines,
    step, lastAt, dropA, dropB, ruleA: dropB - 0.05, ruleB: dropB + 0.23, askAt,
    end: hasAsk ? askEnd : bodyEnd,
  };
};

const entryAt = (p: Plan, i: number) => ENTRY_AT + i * p.step;
const nodeY = (p: Plan, i: number) => p.rowTop[i] + p.padV + p.lh / 2;

/** Folder tab on the panel's top edge: paper with the title in dark mono. */
const Tab: React.FC<{t: number; p: Plan}> = ({t, p}) => {
  const k = prog(t, 0, 0.22, ARRIVE);
  return (
    <div style={{position: 'absolute', left: PANEL_X, top: p.panelY - TAB_H, width: 310, height: TAB_H, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * TAB_H}px)`, background: C.ink, clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 100%, 0 100%)', display: 'flex', alignItems: 'center', paddingLeft: 24}}>
        <div style={{width: 10, height: 10, background: AMBER, marginRight: 14}} />
        <div style={{fontFamily: MONO, fontSize: FLOOR + 2, fontWeight: 800, letterSpacing: 5, color: C.bg, whiteSpace: 'pre'}}>{decode(TITLE, prog(t, 0.1, 0.5))}</div>
      </div>
    </div>
  );
};

const tick = (x: number, y: number, sx: number, sy: number, len = 26) => <path key={`${x}${y}`} d={`M${x} ${y + sy * len} L${x} ${y} L${x + sx * len} ${y}`} stroke={AMBER} strokeWidth={4} fill="none" />;

/** Dark glass panel, scan-opened top to bottom, with amber corner ticks and (fake stories only) the CONTOH mark. */
const Panel: React.FC<{t: number; p: Plan; contoh?: boolean}> = ({t, p, contoh}) => {
  const k = prog(t, 0, BUILD_S, ARRIVE);
  const out = 8;
  return (
    <>
      <div style={{position: 'absolute', left: PANEL_X, top: p.panelY, width: PANEL_W, height: p.panelH, boxShadow: '0 28px 64px rgba(0,0,0,0.6)', opacity: k}} />
      <div style={{position: 'absolute', left: PANEL_X, top: p.panelY, width: PANEL_W, height: p.panelH, clipPath: `inset(0 0 ${(1 - k) * 100}% 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.95), rgba(5,5,5,0.92))', border: '1.5px solid rgba(242,241,236,0.34)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(-45deg, rgba(242,241,236,0.035) 0 2px, transparent 2px 14px)'}} />
        {contoh ? <div style={{position: 'absolute', right: 24, top: 8, fontFamily: MONO, fontSize: FLOOR, letterSpacing: 4, color: SRC, opacity: 0.75 * prog(t, 0.3, 0.55)}}>CONTOH</div> : null}
      </div>
      <svg width={PANEL_W} height={p.panelH} style={{position: 'absolute', left: PANEL_X, top: p.panelY, overflow: 'visible', opacity: k}}>
        {tick(-out, -out, 1, 1)}
        {tick(PANEL_W + out, -out, -1, 1)}
        {tick(-out, p.panelH + out, 1, -1)}
        {tick(PANEL_W + out, p.panelH + out, -1, -1)}
      </svg>
      {k < 1 ? <div style={{position: 'absolute', left: PANEL_X - 20, width: PANEL_W + 40, top: p.panelY + k * p.panelH - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 24px ${AMBER}`}} /> : null}
    </>
  );
};

/** A vertical rail piece from y0 to y1 that fills downward by `k`; dashed when the time between is a jump. */
const Seg: React.FC<{x: number; y0: number; y1: number; k: number; dashed?: boolean}> = ({x, y0, y1, k, dashed}) =>
  k > 0 ? <div style={{position: 'absolute', left: x - RAIL_W / 2, top: y0, width: RAIL_W, height: (y1 - y0) * k, background: dashed ? DASH : AMBER}} /> : null;

/** The dim track under the rail plus the amber fill: solid between logged times, dashed into a live entry and on to the question. */
const Rail: React.FC<{t: number; p: Plan; d: Data}> = ({t, p, d}) => {
  const last = nodeY(p, p.n - 1);
  const end = d.ask ? p.ruleY : last;
  const k = prog(t, 0.1, 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: p.railX - RAIL_W / 2, top: nodeY(p, 0), width: RAIL_W, height: end - nodeY(p, 0), background: TRACK, opacity: 0.55 * k}} />
      {d.entries.slice(1).map((e, j) => (
        <Seg key={j} x={p.railX} y0={nodeY(p, j)} y1={nodeY(p, j + 1)} k={prog(t, entryAt(p, j + 1) - RAIL_LEAD[0], entryAt(p, j + 1) - RAIL_LEAD[1], ARRIVE)} dashed={e.live} />
      ))}
      {d.ask ? <Seg x={p.railX} y0={last} y1={p.ruleY} k={prog(t, p.dropA, p.dropB, ARRIVE)} dashed /> : null}
    </>
  );
};

/** One node: a dim hollow square until its entry lights it (pop + ring); the live entry is a circle with pulsing rings. */
const Node: React.FC<{i: number; t: number; p: Plan; live?: boolean}> = ({i, t, p, live}) => {
  const u = t - entryAt(p, i);
  const lit = u >= 0;
  const pop = prog(u, 0, 0.28, ARRIVE);
  const flash = prog(u, 0, 0.5);
  const base: React.CSSProperties = {position: 'absolute', left: p.railX - NODE / 2, top: nodeY(p, i) - NODE / 2, width: NODE, height: NODE, boxSizing: 'border-box', borderRadius: live ? '50%' : 0};
  const rings = live && lit ? [0, 0.5].map((o) => (u / PULSE_S + o) % 1) : [];
  return (
    <>
      {rings.map((ph, n) => (
        <div key={n} style={{...base, border: `3px solid ${AMBER}`, background: 'transparent', opacity: 0.8 * (1 - ph) * prog(u, 0, 0.2), transform: `scale(${1 + 1.9 * ph})`}} />
      ))}
      {lit && flash < 1 ? <div style={{...base, border: `3px solid ${AMBER}`, opacity: 0.8 * (1 - flash), transform: `scale(${1 + 1.1 * flash})`}} /> : null}
      <div
        style={{
          ...base,
          background: lit ? AMBER : C.bg,
          border: `3px solid ${lit ? AMBER : TRACK}`,
          boxShadow: lit ? `0 0 ${live ? 16 + 8 * Math.sin(u * 5.2) : 12}px ${AMBER}` : 'none',
          transform: `scale(${lit ? 1 + 0.55 * (1 - pop) : 1})`,
          opacity: prog(t, 0.2, 0.45),
        }}
      />
    </>
  );
};

/** One log line: time (mono, left of the rail) then the event (sans, 1-2 lines), both typing in after the node lights. */
const Row: React.FC<{i: number; t: number; p: Plan; time: string; live?: boolean}> = ({i, t, p, time, live}) => {
  const u = t - entryAt(p, i);
  if (u < 0) return null;
  const y = nodeY(p, i);
  const pTime = prog(u, 0, 0.2);
  const pText = prog(u, 0.08, 0.08 + TYPE_S);
  const breathe = live ? 0.88 + 0.12 * Math.sin(u * 5.2) : 1;
  const rowW = PANEL_W - 4;
  return (
    <>
      {i > 0 ? <div style={{position: 'absolute', left: PANEL_X + 24, top: p.rowTop[i], width: (PANEL_W - 48) * prog(u, 0, 0.3, ARRIVE), height: 1.5, background: 'rgba(242,241,236,0.22)'}} /> : null}
      {live ? (
        <>
          <div style={{position: 'absolute', left: PANEL_X + 2, top: p.rowTop[i] + 2, width: rowW, height: p.rowH[i] - 4, background: 'linear-gradient(90deg, rgba(255,176,0,0.2), rgba(255,176,0,0) 85%)', opacity: prog(u, 0, 0.3) * breathe}} />
          <div style={{position: 'absolute', left: PANEL_X + 2, top: p.rowTop[i] + 10, width: 5, height: p.rowH[i] - 20, background: AMBER, boxShadow: `0 0 12px ${AMBER}`, opacity: breathe}} />
        </>
      ) : null}
      <div style={{position: 'absolute', left: p.timeR - 220, width: 220, top: y - 22, height: 44, textAlign: 'right', fontFamily: MONO, fontSize: p.tPx, fontWeight: 700, letterSpacing: live ? 1 : 0, lineHeight: '44px', color: live ? AMBER : DATA, fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre', opacity: breathe}}>
        {decode(time, pTime)}
      </div>
      {typedLines(p.lines[i], pText).map((ln, j) => (
        <div key={j} style={{position: 'absolute', left: p.textX, top: y - p.lh / 2 + j * p.lh, height: p.lh, fontFamily: SANS, fontSize: p.px, fontWeight: 800, lineHeight: `${p.lh}px`, letterSpacing: -0.3, color: C.ink, whiteSpace: 'pre'}}>
          {ln.text}
          {ln.cursor ? <span style={{display: 'inline-block', width: 16, height: p.px * 0.72, marginLeft: 6, background: AMBER, verticalAlign: -3}} /> : null}
        </div>
      ))}
    </>
  );
};

/** Footer: SUMBER in the time column, the sources where the event text sits (wrapped by source, never mid-name). */
const Sources: React.FC<{t: number; p: Plan}> = ({t, p}) => {
  const at = entryAt(p, p.n - 1) + 0.45;
  const k = prog(t, at, at + 0.35);
  if (k <= 0 || !p.srcLines.length) return null;
  const line: React.CSSProperties = {position: 'absolute', height: FOOT_ROW, lineHeight: `${FOOT_ROW}px`, fontFamily: MONO, fontSize: FLOOR, letterSpacing: 1, whiteSpace: 'pre'};
  const top = p.footY + 16;
  return (
    <>
      <div style={{position: 'absolute', left: PANEL_X + 24, top: p.footY, width: (PANEL_W - 48) * prog(t, at - 0.1, at + 0.2, ARRIVE), height: 1.5, background: 'rgba(242,241,236,0.22)'}} />
      <div style={{...line, top, left: p.timeR - 220, width: 220, textAlign: 'right', letterSpacing: 3, color: SRC}}>{decode('SUMBER', k)}</div>
      {typedLines(p.srcLines, k).map((ln, j) => (
        <div key={j} style={{...line, top: top + j * FOOT_ROW, left: p.textX, color: LABEL}}>
          {ln.text.split(SRC_SEP).map((part, m) => (
            <React.Fragment key={m}>
              {m > 0 ? <span style={{color: AMBER}}>{SRC_SEP}</span> : null}
              {part}
            </React.Fragment>
          ))}
        </div>
      ))}
    </>
  );
};

/** The next, unwritten entry: a hollow node on a rule that draws out both ways, the label, then the question sliding up line by line. */
const Ask: React.FC<{t: number; p: Plan}> = ({t, p}) => {
  const rule = prog(t, p.ruleA, p.ruleB, ARRIVE);
  const left = p.railX - PANEL_X;
  const right = PANEL_X + PANEL_W - p.railX;
  const labelP = prog(t, p.askAt, p.askAt + 0.25);
  const top = p.ruleY + 30;
  const pitch = p.askLh - 4;
  const underline = prog(t, p.askAt + (p.askLines.length - 1) * ASK_STEP + 0.38, p.askAt + (p.askLines.length - 1) * ASK_STEP + 0.78, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: p.railX - left * rule, top: p.ruleY - 2, width: left * rule, height: 4, background: AMBER}} />
      <div style={{position: 'absolute', left: p.railX, top: p.ruleY - 2, width: right * rule, height: 4, background: AMBER}} />
      {rule > 0 ? <div style={{position: 'absolute', left: p.railX - NODE / 2, top: p.ruleY - NODE / 2, width: NODE, height: NODE, boxSizing: 'border-box', background: C.bg, border: `4px solid ${AMBER}`, opacity: rule}} /> : null}
      <div style={{position: 'absolute', left: PANEL_X, top, height: 32, lineHeight: '32px', fontFamily: MONO, fontSize: FLOOR + 2, fontWeight: 800, letterSpacing: 6, color: AMBER, whiteSpace: 'pre'}}>{decode('SOALAN', labelP)}</div>
      {p.askLines.map((line, i) => {
        const k = prog(t, p.askAt + i * ASK_STEP, p.askAt + i * ASK_STEP + ASK_S, ARRIVE);
        const mark = line.endsWith('?');
        return (
          <div key={i} style={{position: 'absolute', left: PANEL_X, top: top + 44 + i * pitch, height: p.askLh, width: PANEL_W, overflow: 'hidden'}}>
            <div style={{height: p.askLh, transform: `translateY(${(1 - k) * 110}%)`, opacity: Math.min(1, k * 4), fontFamily: SANS, fontSize: p.askPx, fontWeight: 800, lineHeight: `${p.askLh}px`, letterSpacing: -0.023 * p.askPx, color: C.ink, whiteSpace: 'pre'}}>
              {mark ? line.slice(0, -1) : line}
              {mark ? <span style={{color: AMBER}}>?</span> : null}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: PANEL_X, top: top + 44 + p.askLines.length * pitch + 6, width: 120 * underline, height: 6, background: AMBER}} />
    </>
  );
};

/** Summary C: the time log. `t` is seconds since the beat starts; it builds, then holds (the engine fades it out). */
export const TimeLog: React.FC<SummaryCommon & LogData> = ({t, ask, contoh, entries, sources}) => {
  const d: Data = {entries, sources, ask};
  const p = plan(d);
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', transform: drift(t)}}>
      <Tab t={t} p={p} />
      <Panel t={t} p={p} contoh={contoh} />
      <Rail t={t} p={p} d={d} />
      {entries.map((e, i) => (
        <Node key={i} i={i} t={t} p={p} live={e.live} />
      ))}
      {entries.map((e, i) => (
        <Row key={i} i={i} t={t} p={p} time={e.time} live={e.live} />
      ))}
      <Sources t={t} p={p} />
      {ask ? <Ask t={t} p={p} /> : null}
    </div>
  );
};

/** SFX for the log (story seconds): a scan as the panel opens, a keystroke per entry (a ping on the live one), a scan on the rule, one run for the question. */
export const logCues = (d: Data, from: number): Cue[] => {
  const p = plan(d);
  return [
    {at: from, sfx: 'scan', vol: 0.2},
    ...d.entries.map((e, i): Cue => ({at: from + entryAt(p, i) + 0.05, sfx: e.live ? 'ping' : 'type', vol: 0.3})),
    ...(d.ask ? [{at: from + p.ruleA, sfx: 'scan', vol: 0.22}, {at: from + p.askAt, sfx: 'type', vol: 0.3}] : []),
  ];
};

/** Seconds a log beat needs: everything on screen (entries, sources, and the question when there is one) plus a still hold. */
export const logMinS = (d: Data): number => plan(d).end + HOLD_S;
