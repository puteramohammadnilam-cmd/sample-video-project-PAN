import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// HTML labels for the "dua pintu" 3D set (Gate3D). Presentational only: Gate3D projects the world points and passes pixels.
// Layout rules of the frame: everything between y 620 and 1500; below y 900 keep right of x 920 free (TikTok rail).

export type Px = {x: number; y: number; behind?: boolean};

const AMBER = BRAND.accent;
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const TOP = 636;
const FLOOR = 1380;
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, boxSizing: 'border-box'};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** Right limit for a box whose bottom sits at y: the TikTok rail starts at y 900. */
const rightLimit = (bottom: number) => (bottom > 900 ? 920 : 1032);

/**
 * A tag that names a 3D thing: a box at (anchor + dx, dy), a thin leader down to a dot on the thing.
 * The box hangs above the attach point when dy < 0, below it when dy > 0.
 */
export const Tag: React.FC<{
  at: Px;
  dx?: number;
  dy: number;
  w: number;
  k: number;
  big: string;
  small?: string;
  sign?: boolean; // gate sign: 40 px amber word
}> = ({at, dx = 0, dy, w, k, big, small, sign}) => {
  const edge = Math.max(0, Math.min(1, Math.min(at.x, 1080 - at.x) / 80)); // leaves with its object at the frame edge
  if (k * edge <= 0 || at.behind) return null;
  k *= edge;
  const h = sign ? (small ? 104 : 62) : small ? 86 : 52;
  const ax = at.x + dx;
  const ay = at.y + dy;
  const top0 = dy < 0 ? ay - h : ay;
  const top = clamp(top0, TOP, FLOOR - h);
  const left = clamp(ax - w / 2, 48, rightLimit(top + h) - w);
  const ex = clamp(at.x, left + 16, left + w - 16); // leader meets the box edge above or below the dot
  const ey = dy < 0 ? top + h : top;
  const show = Math.abs(ey - at.y) > 14 && at.y >= TOP - 8 && at.y <= 1500; // no leader to a point outside the canvas (it would cross the sentence)
  return (
    <>
      {show ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
          <line x1={ex} y1={ey} x2={at.x} y2={at.y} stroke={LBL} strokeWidth={2} />
          <circle cx={at.x} cy={at.y} r={6} fill={LBL} />
        </svg>
      ) : null}
      <div style={{position: 'absolute', left, top, width: w, height: h, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: sign ? '8px 16px' : '8px 14px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: sign ? 40 : 28, lineHeight: 1.12, color: sign ? AMBER : C.ink, whiteSpace: 'nowrap'}}>{big}</div>
        {small ? <div style={{fontFamily: sign ? MONO : SANS, fontWeight: sign ? 500 : 600, fontSize: sign ? 23 : 26, letterSpacing: sign ? 1.2 : 0, color: sign ? C.ink : LBL, marginTop: 4, whiteSpace: 'nowrap'}}>{small}</div> : null}
      </div>
    </>
  );
};

/** Words painted on the ground either side of the border (no box). */
export const GroundWord: React.FC<{at: Px; k: number; text: string}> = ({at, k, text}) => {
  // held inside the frame while its side is near the edge, then faded once the camera has panned away from it
  const edge = clamp(Math.min(at.x - 20, 1060 - at.x) / 80, 0, 1);
  if (k * edge <= 0 || at.behind) return null;
  return (
    <div style={{position: 'absolute', left: clamp(at.x, 160, 900), top: at.y, transform: 'translate(-50%, -50%)', opacity: k * edge, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: LBL, whiteSpace: 'nowrap', textShadow: '0 0 10px #050505, 0 0 4px #050505'}}>
      {text}
    </div>
  );
};

/** Amber "?" over a rack row (C11). */
export const Ask: React.FC<{at: Px; k: number}> = ({at, k}) => {
  if (k <= 0 || at.behind) return null;
  return (
    <div style={{position: 'absolute', left: at.x, top: at.y, transform: `translate(-50%, -100%) scale(${0.7 + 0.3 * k})`, transformOrigin: '50% 100%', opacity: k, fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1, color: AMBER, textShadow: '0 0 12px #050505'}}>
      ?
    </div>
  );
};

/** A plain chip at a fixed place on the frame. */
export const Chip: React.FC<{left: number; top: number; w: number; k: number; big?: string; bigSize?: number; small?: string; mono?: string}> = ({left, top, w, k, big, bigSize = 36, small, mono}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left, top, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '12px 20px'}}>
      {big ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: 1.15, color: C.ink, whiteSpace: 'nowrap'}}>{big}</div> : null}
      {small ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: 8}}>{small}</div> : null}
      {mono ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: 1.35, letterSpacing: 1.2, color: C.ink}}>{mono}</div> : null}
    </div>
  );
};

/** The standing honesty label, bottom left of the canvas. */
export const IllustrationTag: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 64, top: 1452, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'}}>
    ILUSTRASI: SUSUNAN PINTU, LORI DAN RAK IALAH LUKISAN PAKSI
  </div>
);
