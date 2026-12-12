import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, drift, prog} from '../../../lib/motion';
import {AMBER, MONO, clamp01, decode} from '../ui';

// Mission dossier (Nov 2026): a briefing-file card for the WHO/WHAT of a story, an organisation, project or site, never a
// private person's face. Dark intel glass with a paper folder tab, a greyscale print on the left, rows that type in one by
// one (digits scramble into place), then a stamp that slams once. Look and helpers follow KupasIntro's IntelPanel (corner
// ticks, scan-line reveal, digit scramble) so KUPAS and RADAR read as one family. Dim greys are the intel greys from there.

export type DossierRow = {k: string; v: string; src?: string}; // label, value, source (shown small)
export type DossierProps = {
  t: number; // story seconds
  from: number; // enters here
  to: number; // gone here
  kind: string; // folder tab, e.g. 'SYARIKAT', 'PROJEK', 'TAPAK'
  title: string;
  img?: {src: string; credit: string; crop?: [number, number]}; // staticFile path; crop = focus point (0..1 of the image)
  rows: DossierRow[]; // 3-4 rows
  stamp?: string; // e.g. 'TIADA LESEN'; slams in after the last row
};

// Card box in the 1080 x 1920 frame: the map stage band, tab on top.
const X = 64;
const Y = 448;
const W = 952;
const H = 452;
const TAB_H = 44;
const PAD = 24;
const HEAD_H = 60; // title strip
const IMG = 300; // print is a square
const BODY_Y = 80; // first row / print top, from the card top
const ROWS_H = 340; // rows share this height; the stamp hangs over the bottom edge, right of the short row text
const COL_X = PAD + IMG + 28;
const COL_W = W - COL_X - PAD;
const MAX_ROW_H = 108;
const VALUE_PX = 36;
const INLINE_SRC_AFTER = 3; // more rows than this: the source sits on the label line instead of under the value

// Greys from the KUPAS intel panels; the type floor is 22 px.
const LABEL = '#BDBCB6';
const SRC = '#8C8C88';
const FLOOR = 22;
const TICK_OUT = 8; // corner ticks sit this far outside the card

// Timeline, seconds after `from`.
const BUILD_S = 0.55; // card scans open
const ROW_AT = 0.62; // first row starts
const ROW_STEP = 0.46; // one row after another
const ROW_TYPE_S = 0.3; // label + value type in
const ROW_LOCK_S = 0.5; // digits scramble until here
const STAMP_GAP = 0.32; // stamp slams this long after the last row has locked
const SLAM_S = 0.16; // stamp scale-down
const HOLD_S = 1.1; // stay up after the stamp (or the last row)
const LEAVE_S = 0.45;

const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Digits at or after the lock point flicker as random digits; everything else is already real (same idea as KupasIntro). */
const scramble = (v: string, p: number, frame: number, seed: number) =>
  v.split('').map((ch, i) => (/[0-9]/.test(ch) && p < (i + 1) / v.length ? String(Math.floor(rnd(i + seed, Math.floor(frame / 2)) * 10)) : ch)).join('');

/** Seconds after `from` that row i starts, and when the stamp lands (undefined without a stamp). */
export const dossierTimes = (rowCount: number, stamp?: string) => {
  const rowAt = Array.from({length: rowCount}, (_, i) => ROW_AT + i * ROW_STEP);
  const last = (rowAt[rowCount - 1] ?? ROW_AT) + ROW_LOCK_S;
  const stampAt = stamp ? last + STAMP_GAP : undefined;
  return {rowAt, stampAt, land: stampAt === undefined ? undefined : stampAt + SLAM_S, minS: (stampAt === undefined ? last : stampAt + SLAM_S) + HOLD_S + LEAVE_S};
};

/** Shortest `to - from` that shows every beat and then leaves. */
export const dossierMinS = (rowCount: number, stamp?: string) => dossierTimes(rowCount, stamp).minS;

/** SFX for the dossier (story seconds): typing per row, one impact when the stamp lands. */
export const dossierCues = (p: Pick<DossierProps, 'from' | 'rows' | 'stamp'>): {at: number; sfx: string; vol: number}[] => {
  const d = dossierTimes(p.rows.length, p.stamp);
  return [...d.rowAt.map((a) => ({at: p.from + a, sfx: 'type', vol: 0.3})), ...(d.land === undefined ? [] : [{at: p.from + d.land - 0.02, sfx: 'impact', vol: 0.6}])];
};

/** Shift (fractions of the box) that centres the focus point of a scaled cover image without showing outside it. */
const focusShift = (o: number, s: number) => Math.min(o * (s - 1), Math.max(-(s - 1) * (1 - o), 0.5 - o));

const tick = (x: number, y: number, sx: number, sy: number, len = 26) => <path key={`${x}${y}`} d={`M${x} ${y + sy * len} L${x} ${y} L${x + sx * len} ${y}`} stroke={AMBER} strokeWidth={4} fill="none" />;

/** The greyscale print: slow push-in on the focus point, scan reveal, amber brackets, credit under it. */
const Print: React.FC<{img: NonNullable<DossierProps['img']>; u: number; life: number}> = ({img, u, life}) => {
  const [fx, fy] = img.crop ?? [0.5, 0.5];
  const s = 1.35 + 0.25 * life;
  const k = prog(u, 0.12, BUILD_S + 0.1, ARRIVE);
  return (
    <div style={{position: 'absolute', left: PAD, top: BODY_Y - 4, width: IMG, opacity: clamp01(k * 3)}}>
      <div style={{position: 'relative', width: IMG, height: IMG, overflow: 'hidden', background: '#0A0A09', border: '2px solid rgba(242,241,236,0.5)', boxSizing: 'border-box', clipPath: `inset(0 0 ${(1 - k) * 100}% 0)`}}>
        <Img
          src={staticFile(img.src)}
          style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${fx * 100}% ${fy * 100}%`, transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `translate(${focusShift(fx, s) * 100}%, ${focusShift(fy, s) * 100}%) scale(${s})`, filter: 'grayscale(1) contrast(1.35) brightness(0.92)'}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 4px)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(5,5,5,0) 55%, rgba(5,5,5,0.6) 100%)'}} />
        <svg width={IMG} height={IMG} style={{position: 'absolute', inset: 0}}>
          {tick(10, 10, 1, 1, 22)}
          {tick(IMG - 10, 10, -1, 1, 22)}
          {tick(10, IMG - 10, 1, -1, 22)}
          {tick(IMG - 10, IMG - 10, -1, -1, 22)}
          <line x1={IMG / 2 - 14} y1={IMG / 2} x2={IMG / 2 + 14} y2={IMG / 2} stroke={C.ink} strokeWidth={2} opacity={0.8} />
          <line x1={IMG / 2} y1={IMG / 2 - 14} x2={IMG / 2} y2={IMG / 2 + 14} stroke={C.ink} strokeWidth={2} opacity={0.8} />
        </svg>
      </div>
      <div style={{marginTop: 6, fontFamily: MONO, fontSize: FLOOR, lineHeight: 1.05, color: SRC, opacity: prog(u, BUILD_S, BUILD_S + 0.3)}}>{img.credit}</div>
    </div>
  );
};

/** One row: rule draws in, label types, value types with digits scrambling, source fades in under (or beside) it. */
const Row: React.FC<{row: DossierRow; i: number; n: number; u: number; at: number; frame: number}> = ({row, i, n, u, at, frame}) => {
  const r = u - at;
  if (r < 0) return null;
  const h = Math.min(MAX_ROW_H, ROWS_H / n);
  const inline = n > INLINE_SRC_AFTER;
  const type = prog(r, 0, ROW_TYPE_S);
  const lock = prog(r, 0.1, ROW_LOCK_S);
  const live = 1 - prog(r, ROW_LOCK_S, ROW_LOCK_S + 0.35); // amber bar on the row being read
  const src = row.src ? (
    <div style={{fontFamily: MONO, fontSize: FLOOR, letterSpacing: 1, lineHeight: 1.05, color: SRC, opacity: prog(r, 0.3, 0.55), whiteSpace: 'nowrap'}}>{row.src}</div>
  ) : null;
  return (
    <div style={{position: 'absolute', left: COL_X, top: BODY_Y + i * h, width: COL_W, height: h, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      {i > 0 ? <div style={{position: 'absolute', left: 0, top: 0, height: 1.5, width: `${prog(r, 0, 0.25, ARRIVE) * 100}%`, background: 'rgba(242,241,236,0.22)'}} /> : null}
      <div style={{position: 'absolute', left: -14, top: 10, width: 4, height: h - 20, background: AMBER, opacity: live, boxShadow: `0 0 12px ${AMBER}`}} />
      {inline ? null : <div style={{position: 'absolute', right: 0, top: i > 0 ? 10 : 6, fontFamily: MONO, fontSize: FLOOR, letterSpacing: 2, color: SRC, opacity: 0.6 * prog(r, 0, 0.3)}}>{String(i + 1).padStart(2, '0')}</div>}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: MONO, fontSize: FLOOR, fontWeight: 500, letterSpacing: 3, lineHeight: 1.05, color: LABEL}}>
        <span>{decode(row.k, type, frame, i)}</span>
        {inline ? src : null}
      </div>
      <div style={{marginTop: 4, fontFamily: SANS, fontSize: VALUE_PX, fontWeight: 800, lineHeight: 1.08, letterSpacing: -0.2, color: C.ink, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>
        {decode(scramble(row.v, lock, frame, i * 7 + 3), clamp01((type - 0.15) / 0.85), frame, i)}
      </div>
      {inline ? null : <div style={{marginTop: 3}}>{src}</div>}
    </div>
  );
};

/** Folder tab on the card's top edge, paper white with the kind in dark mono. */
const Tab: React.FC<{kind: string; u: number; frame: number}> = ({kind, u, frame}) => {
  const k = prog(u, 0, 0.22, ARRIVE);
  const w = Math.max(250, kind.length * 22 + 100);
  return (
    <div style={{position: 'absolute', left: 0, top: -TAB_H, width: w, height: TAB_H, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * TAB_H}px)`, background: C.ink, clipPath: 'polygon(0 0, calc(100% - 26px) 0, 100% 100%, 0 100%)', display: 'flex', alignItems: 'center', paddingLeft: PAD}}>
        <div style={{width: 10, height: 10, background: AMBER, marginRight: 14}} />
        <div style={{fontFamily: MONO, fontSize: FLOOR + 2, fontWeight: 800, letterSpacing: 5, color: C.bg}}>{decode(kind, prog(u, 0.1, 0.5), frame, 5)}</div>
      </div>
    </div>
  );
};

/** Stamp slams once: scale down from 2x with ARRIVE, ink-dark fill so it reads over the rows, one amber ring. */
const StampMark: React.FC<{text: string; u: number}> = ({text, u}) => {
  const k = prog(u, 0, SLAM_S, ARRIVE);
  const ring = prog(u, SLAM_S, SLAM_S + 0.35, ARRIVE);
  const size = 52;
  if (u < 0) return null;
  const box: React.CSSProperties = {position: 'absolute', left: W - PAD - 232, top: H - 4, transform: 'translate(-50%, -50%) rotate(-7deg)'};
  return (
    <>
      <div style={{...box, opacity: clamp01(k * 5), transform: `${box.transform} scale(${1 + 0.7 * (1 - k)})`}}>
        <div style={{border: `${Math.round(size / 8)}px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', color: AMBER, fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 4, lineHeight: 1.2, padding: `0 ${Math.round(size / 3)}px`, whiteSpace: 'nowrap', boxShadow: '0 10px 26px rgba(0,0,0,0.55)'}}>{text}</div>
        {ring > 0 && ring < 1 ? <div style={{position: 'absolute', inset: -8, border: `3px solid ${AMBER}`, opacity: 0.7 * (1 - ring), transform: `scale(${1 + 0.3 * ring})`}} /> : null}
      </div>
    </>
  );
};

/** Briefing-file card in the map band. Enter at `from`, leave at `to` (LEAVE easing). */
export const Dossier: React.FC<DossierProps> = ({t, from, to, kind, title, img, rows, stamp}) => {
  const frame = useCurrentFrame();
  const u = t - from;
  if (u < 0 || t >= to) return null;
  const times = dossierTimes(rows.length, stamp);
  const build = prog(u, 0, BUILD_S, ARRIVE);
  const out = prog(t, to - LEAVE_S, to, LEAVE);
  const du = times.land === undefined ? -1 : u - times.land;
  const jolt = du >= 0 ? 6 * Math.exp(-du * 16) * Math.cos(du * 70) : 0; // one shove when the stamp hits
  const life = prog(u, 0, to - from);
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 1 - out}}>
      <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, transform: `${drift(t)} translateY(${(1 - build) * 36 + out * 90 + jolt}px)`}}>
        <Tab kind={kind} u={u} frame={frame} />
        <div style={{position: 'absolute', inset: 0, boxShadow: '0 28px 64px rgba(0,0,0,0.6)', opacity: build}} />
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - build) * 100}% 0)`}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,14,13,0.94), rgba(5,5,5,0.9))', border: '1.5px solid rgba(242,241,236,0.34)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(-45deg, rgba(242,241,236,0.035) 0 2px, transparent 2px 14px)'}} />
          <div style={{position: 'absolute', left: PAD, right: PAD, top: 0, height: HEAD_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontFamily: SANS, fontSize: 38, fontWeight: 800, letterSpacing: 0, color: C.ink, whiteSpace: 'nowrap'}}>{decode(title, prog(u, 0.15, 0.6), frame, 2)}</div>
            <div style={{fontFamily: MONO, fontSize: FLOOR, letterSpacing: 4, color: SRC, opacity: prog(u, 0.3, 0.5)}}>FAIL PAKSI</div>
          </div>
          <div style={{position: 'absolute', left: PAD, right: PAD, top: HEAD_H, height: 1.5, background: 'rgba(242,241,236,0.28)'}} />
          <div style={{position: 'absolute', left: PAD, top: HEAD_H - 2, width: 96 * prog(u, 0.2, 0.55, ARRIVE), height: 5, background: AMBER}} />
          {img ? <Print img={img} u={u} life={life} /> : null}
          {rows.map((row, i) => (
            <Row key={row.k} row={row} i={i} n={rows.length} u={u} at={times.rowAt[i]} frame={frame} />
          ))}
        </div>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: build}}>
          {tick(-TICK_OUT, -TICK_OUT, 1, 1)}
          {tick(W + TICK_OUT, -TICK_OUT, -1, 1)}
          {tick(-TICK_OUT, H + TICK_OUT, 1, -1)}
          {tick(W + TICK_OUT, H + TICK_OUT, -1, -1)}
        </svg>
        {build < 1 ? <div style={{position: 'absolute', left: -20, right: -20, top: build * H - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 24px ${AMBER}`}} /> : null}
        {stamp && times.stampAt !== undefined ? <StampMark text={stamp} u={u - times.stampAt} /> : null}
      </div>
    </div>
  );
};
