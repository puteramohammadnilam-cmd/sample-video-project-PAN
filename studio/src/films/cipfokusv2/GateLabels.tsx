import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import type {Box} from '../../components/three/takeRules';

// HTML labels for the v2 "dua pintu" 3D set (Gate3D). Presentational only: Gate3D projects the world points and passes pixels.
// v2 (14 Nov review): three label ranks instead of one box style (main, sign, note); the gate words are painted on the 3D plates,
// so a label never sits on the thing it names; Gate3D checks every frame that labels stay clear of the plates and of each other.
// Layout rules of the frame: everything between y 620 and 1500; below y 900 keep right of x 920 free (TikTok rail).

export type Px = {x: number; y: number; behind?: boolean};
export type Kind = 'main' | 'sign' | 'note';

const AMBER = BRAND.accent;
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const TOP = 636;
const FLOOR = 1440;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** Right limit for a box whose bottom sits at y: the TikTok rail starts at y 900. */
const rightLimit = (bottom: number) => (bottom > 900 ? 920 : 1032);

export const tagHeight = (kind: Kind, small: boolean): number => (kind === 'note' ? 44 : kind === 'sign' ? (small ? 108 : 66) : small ? 98 : 60);

/** Where a tag's box lands: at (anchor + dx, dy), above the anchor when dy < 0, kept inside the canvas and off the rail. */
export const tagBox = (at: Px, dx: number, dy: number, w: number, h: number): Box => {
  const top = clamp(dy < 0 ? at.y + dy - h : at.y + dy, TOP, FLOOR - h);
  return {left: clamp(at.x + dx - w / 2, 48, rightLimit(top + h) - w), top, w, h};
};

type TagProps = {at: Px; dx?: number; dy: number; w: number; k: number; big: string; small?: string; kind?: Kind; amber?: boolean};

/**
 * A tag that names a 3D thing: a box near the thing with a thin leader to a dot on it.
 * main = the beat's one big label (amber bar); sign = a gate's condition (big word); note = a small mono caption.
 */
export const Tag: React.FC<TagProps> = ({at, dx = 0, dy, w, k, big, small, kind = 'main', amber}) => {
  const edge = clamp(Math.min(at.x, 1080 - at.x) / 80, 0, 1); // leaves with its object at the frame edge
  if (k * edge <= 0 || at.behind) return null;
  const o = k * edge;
  const h = tagHeight(kind, Boolean(small));
  const {left, top} = tagBox(at, dx, dy, w, h);
  const ex = clamp(at.x, left + 16, left + w - 16); // leader meets the box edge above or below the dot
  const ey = dy < 0 ? top + h : top;
  const show = Math.abs(ey - at.y) > 14 && at.y >= TOP - 8 && at.y <= 1500; // no leader to a point outside the canvas
  const note = kind === 'note';
  const ink = amber ? AMBER : C.ink;
  return (
    <>
      {show ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
          <line x1={ex} y1={ey} x2={at.x} y2={at.y} stroke={note ? EDGE : LBL} strokeWidth={2} />
          <circle cx={at.x} cy={at.y} r={note ? 4 : 6} fill={amber ? AMBER : LBL} />
        </svg>
      ) : null}
      <div
        style={{
          position: 'absolute',
          left,
          top,
          width: w,
          height: h,
          opacity: o,
          transform: `translateY(${(1 - k) * 10}px)`,
          boxSizing: 'border-box',
          background: note ? 'rgba(5,5,5,0.78)' : 'rgba(5,5,5,0.92)',
          border: note ? 'none' : `2px solid ${EDGE}`,
          borderLeft: note ? 'none' : `8px solid ${kind === 'main' || amber ? AMBER : C.ink}`,
          padding: note ? '9px 12px' : '9px 16px',
        }}
      >
        {note ? (
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.2, lineHeight: 1.2, color: ink, whiteSpace: 'nowrap'}}>{big}</div>
        ) : (
          <>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: kind === 'sign' ? 40 : 30, lineHeight: 1.12, letterSpacing: -0.4, color: ink, whiteSpace: 'nowrap'}}>{big}</div>
            {small ? <div style={{fontFamily: kind === 'sign' ? MONO : SANS, fontWeight: kind === 'sign' ? 500 : 600, fontSize: kind === 'sign' ? 23 : 26, letterSpacing: kind === 'sign' ? 1.2 : 0, color: kind === 'sign' ? C.ink : LBL, marginTop: 5, whiteSpace: 'nowrap'}}>{small}</div> : null}
          </>
        )}
      </div>
    </>
  );
};

/** Words standing on the ground either side of the border, with the country's emblem when one is given. */
export const GroundWord: React.FC<{at: Px; k: number; text: string; seal?: string}> = ({at, k, text, seal}) => {
  // held inside the frame while its side is near the edge, then faded once the camera has panned away from it
  const edge = clamp(Math.min(at.x - 20, 1060 - at.x) / 80, 0, 1);
  if (k * edge <= 0 || at.behind) return null;
  return (
    <div style={{position: 'absolute', left: clamp(at.x, 190, 880), top: clamp(at.y, TOP + 30, FLOOR), transform: 'translate(-50%, -50%)', opacity: k * edge, display: 'flex', alignItems: 'center', gap: 14}}>
      {seal ? (
        <div style={{width: 70, height: 70, flexShrink: 0, borderRadius: '50%', background: 'rgba(8,8,8,0.9)', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile(`shared/assets/${seal}`)} style={{width: 46, height: 46, objectFit: 'contain', filter: 'grayscale(1) brightness(1.7) contrast(1.15)'}} />
        </div>
      ) : null}
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 5, color: C.ink, whiteSpace: 'nowrap', textShadow: '0 0 12px #050505, 0 0 5px #050505'}}>{text}</div>
    </div>
  );
};

/** Amber "?" over a rack row (C11). */
export const Ask: React.FC<{at: Px; k: number}> = ({at, k}) => {
  if (k <= 0 || at.behind) return null;
  return (
    <div style={{position: 'absolute', left: at.x, top: at.y, transform: `translate(-50%, -100%) scale(${0.7 + 0.3 * k})`, transformOrigin: '50% 100%', opacity: k, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER, textShadow: '0 0 12px #050505'}}>
      ?
    </div>
  );
};

/** A plain chip at a fixed place on the frame. */
export const Chip: React.FC<{left: number; top: number; w: number; k: number; big?: string; bigSize?: number; small?: string; mono?: string}> = ({left, top, w, k, big, bigSize = 36, small, mono}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left, top, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, boxSizing: 'border-box', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, padding: '12px 20px'}}>
      {big ? <div style={{fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: 1.15, color: C.ink, whiteSpace: 'nowrap'}}>{big}</div> : null}
      {small ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: big ? 8 : 0}}>{small}</div> : null}
      {mono ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: 1.35, letterSpacing: 1.2, color: C.ink}}>{mono}</div> : null}
    </div>
  );
};

/** A count the viewer can see: n squares that fill one by one (the last one amber: this case), then the total. */
export const Tally: React.FC<{left: number; top: number; w: number; k: number; n: number; filled: number; lead: string; total: string; totalK: number}> = ({left, top, w, k, n, filled, lead, total, totalK}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left, top, width: w, height: 68, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, boxSizing: 'border-box', background: 'rgba(5,5,5,0.92)', border: `2px solid ${EDGE}`, borderLeft: `8px solid ${AMBER}`, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.2, color: C.ink, whiteSpace: 'nowrap'}}>{lead}</div>
      <div style={{display: 'flex', gap: 8}}>
        {Array.from({length: n}, (_, i) => {
          const on = Math.max(0, Math.min(1, filled - i));
          const last = i === n - 1;
          return <div key={i} style={{width: 26, height: 26, boxSizing: 'border-box', border: `2px solid ${last ? AMBER : C.ink}`, background: last ? AMBER : C.ink, backgroundClip: 'padding-box', opacity: 0.25 + 0.75 * on, transform: `scale(${0.8 + 0.2 * on})`}} />;
        })}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, letterSpacing: -0.4, color: AMBER, whiteSpace: 'nowrap', opacity: totalK}}>{total}</div>
    </div>
  );
};

/** The standing honesty label, bottom left of the canvas. */
export const IllustrationTag: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 64, top: 1462, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'}}>
    ILUSTRASI: SUSUNAN PINTU, LORI DAN RAK IALAH LUKISAN PAKSI
  </div>
);
