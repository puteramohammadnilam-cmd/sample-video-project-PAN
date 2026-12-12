// On-screen layers for RADAR "AS Senarai Hitam 3 Syarikat Beralamat di Malaysia" (Tue 24 Nov 2026).
// Hero family DOCUMENT ZOOM: the real BIS rule (public-inspection PDF, FR Doc 2026-23999) in a window that pans from the
// Malaysia names to the reason and the licence policy, amber highlight bars sweeping the exact words. Then the address
// dots on Johor, and the Eko Galleria complex boxed with the real table rows beside it (unit numbers only on the document,
// never as company tags on the satellite: advisor fix 8). Strings in timeline.ts.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {OverlayProps} from '../Radar';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life} from '../sbpkk/Beats';
import * as T from './timeline';

const LINE = '#8C9690';
const COL = 1080 - 2 * X0; // 856
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const chip: React.CSSProperties = {display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 0.5, padding: '4px 10px', background: 'rgba(5,5,5,0.86)', border: `2px solid ${LINE}`, color: INK};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- the document window (crop of rule page 2, 1210 x 662 px at 2.5x) ----------
const DOC_W = 1210;
const DOC_H = 662;
const VIEW_TOP = 668;
const VIEW_H = 220;
const UNDER = VIEW_TOP + VIEW_H + 42; // names, then C2: must end by y ~1060 (tall-stage band)
const FIT = COL / DOC_W; // 0.7074: whole width in the window
type Box = [number, number, number, number]; // crop px: x0, y0, x1, y1
type Mark = {box: Box; at: number};
// boxes from pdfium text positions (research/blacklist_src/boxes.json, minus the crop origin 160, 1050)
const B_MARKS: Mark[] = [
  {box: [624, 82, 730, 103], at: 0.6}, // "7 entities"
  {box: [958, 82, 1142, 103], at: 2.0}, // "MSFusion Sdn."
  {box: [21, 151, 762, 178], at: 2.3}, // "Bhd., PT Megaspeed International, and Speedmatrix Sdn Bhd"
  {box: [777, 151, 1178, 178], at: 2.6}, // "under the destination of Malaysia"
];
const C_MARKS: Mark[] = [
  {box: [637, 427, 1036, 454], at: 0.5}, // "diversion of advanced computing"
  {box: [21, 496, 631, 517], at: 0.8}, // "commodities to unauthorized end uses or end users"
  {box: [1072, 496, 1154, 517], at: 4.6}, // "license"
  {box: [20, 565, 553, 592], at: 4.8}, // "requirement for all items subject to the EAR"
  {box: [1017, 565, 1167, 592], at: 5.6}, // "presumption"
  {box: [21, 634, 131, 655], at: 5.8}, // "of denial."
];
const C_SCROLL = 330; // crop px at the window top once the window has panned for beat C

const DocWindow: React.FC<{s: number; scroll: number; marks: {box: Box; k: number}[]}> = ({s, scroll, marks}) => (
  <div style={{position: 'absolute', left: X0, top: VIEW_TOP, width: COL, height: VIEW_H, overflow: 'hidden', background: '#FFFFFF', border: `3px solid ${LINE}`, boxSizing: 'border-box', ...rise(on(s, 0.15), 18)}}>
    <div style={{position: 'absolute', left: 0, top: -scroll * FIT, width: DOC_W * FIT, height: DOC_H * FIT}}>
      <Img src={staticFile('radar/entitylist/doc_p2.png')} style={{width: '100%', height: '100%', display: 'block'}} />
      {marks.map(({box, k}, i) =>
        k > 0 ? (
          <div key={i} style={{position: 'absolute', left: (box[0] - 4) * FIT, top: (box[1] - 3) * FIT, width: (box[2] - box[0] + 8) * FIT * k, height: (box[3] - box[1] + 6) * FIT, background: AMBER, mixBlendMode: 'multiply', opacity: 0.85}} />
        ) : null,
      )}
    </div>
  </div>
);
const sweep = (s: number, at: number) => prog(s, at, at + 0.45, ARRIVE);

type BeatProps = {t: number; from: number; to: number};

/** B: the names (page 2, top) and C: why + what it does (same window, panned down). One component so the window never cuts. */
export const DocBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, T.DOC_FROM, T.MAP_FROM, 0.35, 0.35);
  if (k <= 0) return null;
  const s = t - T.DOC_FROM;
  const c = s - T.B_S; // seconds into beat C (negative during B)
  const scroll = C_SCROLL * prog(c, -0.2, 0.6, ARRIVE);
  const marks = [...B_MARKS.map((m) => ({box: m.box, k: sweep(s, m.at)})), ...C_MARKS.map((m) => ({box: m.box, k: sweep(c, m.at)}))];
  const bK = life(s, 0, T.B_S + 0.1, 0.01, 0.3);
  const c1K = life(c, 0.1, 8.6, 0.4, 0.3);
  const c3K = on(c, 8.7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 470, ...kick}}>{T.DOC_KICK}</div>
      {/* B line + its tag, then C1, then C3 in the same slot */}
      <div style={{position: 'absolute', left: X0, top: 510, width: COL, opacity: bK}}>
        <div style={{...said, ...rise(on(s, 0.2))}}>
          {T.B1A}
          {amber(T.B1HIT)}
          {T.B1B}
        </div>
        <div style={{marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap', ...rise(on(s, 1.0), 8)}}>
          <span style={chip}>{T.B1_TAG}</span>
        </div>
      </div>
      {c1K > 0 ? <div style={{position: 'absolute', left: X0, top: 510, width: COL, ...said, fontSize: 40, opacity: c1K, transform: `translateY(${(1 - Math.min(1, on(c, 0.1))) * 14}px)`}}>{T.C1}</div> : null}
      {c3K > 0 ? <div style={{position: 'absolute', left: X0, top: 540, width: COL, ...said, fontSize: 48, color: AMBER, ...rise(c3K)}}>{T.C3}</div> : null}
      <DocWindow s={s} scroll={scroll} marks={marks} />
      <div style={{position: 'absolute', left: X0, top: VIEW_TOP + VIEW_H + 8, ...kick, fontSize: 22, opacity: on(s, 0.6)}}>{T.DOC_TAG}</div>
      {/* B: the three names under the window */}
      <div style={{position: 'absolute', left: X0, top: UNDER, width: COL, opacity: bK}}>
        {T.NAMES.map((n, i) => (
          <div key={n} style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.18, color: INK, ...rise(on(s, 2.0 + i * 0.3), 10)}}>
            <span style={{color: AMBER, fontFamily: MONO, fontSize: 28, marginRight: 14}}>{i + 1}</span>
            {n}
          </div>
        ))}
      </div>
      {/* C2 under the window */}
      <div style={{position: 'absolute', left: X0, top: UNDER, width: COL, ...said, fontSize: 38, ...rise(on(c, 4.4))}}>
        {T.C2A}
        {amber(T.C2HIT)}
        {T.C2B}
      </div>
    </div>
  );
};

/** Map layer: the Johor address dots and the "two more" chip on the still whole-Johor opening. */
export const JohorDots: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, 0.6, T.DOC_FROM + 0.3, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {T.JOHOR_ADDR.map(([la, lo], i) => {
          const p = proj(la, lo);
          const v = prog(t, 0.7 + i * 0.15, 1.0 + i * 0.15, ARRIVE);
          return p.visible && v > 0 ? (
            <g key={i} opacity={v}>
              <circle cx={p.x} cy={p.y} r={13 * v} fill="rgba(5,5,5,0.85)" />
              <circle cx={p.x} cy={p.y} r={8 * v} fill={AMBER} />
            </g>
          ) : null;
        })}
      </svg>
      <div style={{position: 'absolute', left: X0, top: 404, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8}}>
        <span style={{...chip, borderColor: AMBER, ...rise(on(t, 0.8), 8)}}>{T.SEAL_TAG}</span>
        <span style={{...chip, ...rise(on(t, 0.8), 8)}}>{T.SEAL_TAG2}</span>
      </div>
    </div>
  );
};

/** Top layer after the landing: D2, then the real table rows under the boxed complex (unit numbers live on the document only). */
const ROW_W = 360;
const ROW_H = [99, 87, 103]; // row_ms 372x102, row_pt 372x90, row_sp 372x106 at ROW_W
export const EkoRows: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const line = on(s, 0.2);
  const slot = (i: number) => (i === 0 ? {left: X0, top: 852} : {left: X0 + ROW_W + 16, top: i === 1 ? 852 : 852 + ROW_H[1] + 8});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0 - 16, top: 462, width: COL + 32, padding: '8px 16px', background: 'rgba(5,5,5,0.78)', boxSizing: 'border-box', ...rise(line)}}>
        <div style={{...said, fontSize: 36}}>{T.D2}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 816, ...kick, fontSize: 22, background: 'rgba(5,5,5,0.82)', padding: '2px 6px', opacity: on(s, 0.8)}}>{T.ROWS_TAG}</div>
      {T.ROWS.map((src, i) => (
        <div key={src} style={{position: 'absolute', ...slot(i), width: ROW_W, border: `3px solid ${i === 0 ? LINE : AMBER}`, boxSizing: 'border-box', background: '#FFFFFF', ...rise(on(s, 1.0 + i * 0.35), 10)}}>
          <Img src={staticFile(src)} style={{width: '100%', display: 'block'}} />
        </div>
      ))}
    </div>
  );
};

/** E: who Speedmatrix is. MSFusion stays out of this card (advisor fix 11). */
export const WhoCard: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 430, ...kick, ...rise(on(s, 0.1))}}>{T.E_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 476, width: COL, ...said, fontSize: 50, ...rise(on(s, 0.2))}}>
        {T.E1A}
        {amber(T.E1HIT)}
        {T.E1B}
      </div>
      {/* MSFusion in its own block under a rule: nothing on screen ties it to Megaspeed (advisor fix 11) */}
      <div style={{position: 'absolute', left: X0, top: 812, width: COL, height: 3, background: LINE, opacity: on(s, T.E2_AT - 0.2)}} />
      <div style={{position: 'absolute', left: X0, top: 836, ...kick, ...rise(on(s, T.E2_AT - 0.1))}}>{T.E2_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 880, width: COL, ...said, fontSize: 46, ...rise(on(s, T.E2_AT))}}>
        {T.E2A}
        {amber(T.E2HIT)}
        {T.E2B}
      </div>
    </div>
  );
};
