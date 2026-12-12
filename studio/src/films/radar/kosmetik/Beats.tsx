// On-screen layers for RADAR "2 Kosmetik Dilarang Dijual, Lelaki Didenda RM10,000" (Mon 23 Nov 2026).
// Hero family LABEL: two plain type plates (product name + what KKM found, tagged ILUSTRASI, no packaging, no ingredient list),
// stamped DILARANG DIJUAL left then right; then the Ipoh court card (real Star headline crop), the year tiles and the action card.
// Drug-topic flag rules: no pen, vial, needle, body, price, where to buy or how to use.
// Strings in timeline.ts; every one traces to research/radar_kosmetik_facts.md and the two Fable notes.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {FPS} from '../../../lib/theme';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life} from '../sbpkk/Beats';
import * as T from './timeline';

const SOFT = '#D6D4CB';
const LINE = '#8C9690';
const W = 790;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

type BeatProps = {t: number; from: number; to: number};

// ---------- A: the two plates, then the stamps ----------
const PLATE_W = 375;
const PLATE_H = 300;
const PLATE_TOP = 452;

const Plate: React.FC<{x: number; s: number; at: number; name: string; tag: string; stamp: number}> = ({x, s, at, name, tag, stamp}) => {
  const v = on(s, at);
  const tg = on(s, at + 0.7);
  const sc = 1 + 0.35 * (1 - stamp);
  return (
    <div style={{position: 'absolute', left: x, top: PLATE_TOP, width: PLATE_W, height: PLATE_H, background: 'rgba(14,14,11,0.96)', border: `3px solid ${LINE}`, boxSizing: 'border-box', ...rise(v)}}>
      <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>ILUSTRASI</div>
      <div style={{position: 'absolute', left: 18, top: 50, width: PLATE_W - 36, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.08, letterSpacing: -0.4, color: INK}}>{name}</div>
      <div style={{position: 'absolute', left: 18, bottom: 18, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 0.5, padding: '4px 10px', background: AMBER, color: '#050505', ...rise(tg, 8)}}>{tag}</div>
      {stamp > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 146, textAlign: 'center', opacity: stamp, transform: `rotate(-5deg) scale(${sc})`}}>
          <span style={{display: 'inline-block', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 36, letterSpacing: 0.5, color: AMBER, border: `5px solid ${AMBER}`, padding: '4px 10px', background: 'rgba(5,5,5,0.8)'}}>{T.STAMP}</span>
        </div>
      ) : null}
    </div>
  );
};

export const BeatPlates: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const stampS = T.A1_S;
  const lines = life(s, 0, stampS + 0.25, 0.01, 0.3); // the plate lines step aside for the stop-using line once stamped
  const at = [0.25, 1.35];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick}}>{T.A_KICK}</div>
      {T.PLATES.map((p, i) => (
        <React.Fragment key={p.name}>
          <Plate x={X0 + i * (PLATE_W + 40)} s={s} at={at[i]} name={p.name} tag={p.tag} stamp={prog(s, stampS + i * T.STAMP_GAP, stampS + i * T.STAMP_GAP + 0.18, ARRIVE)} />
          <div style={{position: 'absolute', left: X0 + i * (PLATE_W + 40), top: PLATE_TOP + PLATE_H + 22, width: PLATE_W, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.14, color: SOFT, opacity: lines * on(s, at[i] + 0.9), transform: `translateY(${(1 - on(s, at[i] + 0.9)) * 10}px)`}}>
            {p.line}
          </div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: X0, top: PLATE_TOP + PLATE_H + 30, width: W, ...said, fontSize: 46, color: AMBER, ...rise(on(s, stampS + 0.4))}}>{T.A_ACT}</div>
      {[0, 1].map((i) => (
        <Sequence key={i} from={Math.round((stampS + i * T.STAMP_GAP) * FPS)} layout="none">
          <Audio src={staticFile(T.STAMP_SFX)} volume={i === 0 ? 0.3 : 0.22} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- C: the Ipoh court card with the real Star headline ----------
export const BeatCourt: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const CROP_W = 640;
  const cropH = Math.round((356 * CROP_W) / 1040);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick, color: AMBER}}>{T.C_BRIDGE}</div>
      <div style={{position: 'absolute', left: X0, top: 440, ...kick, opacity: on(s, 0.3)}}>{T.C_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 486, width: W, ...said, fontSize: 44, ...rise(on(s, 0.4))}}>{T.C_LINE_1}</div>
      <div style={{position: 'absolute', left: X0, top: 648, width: W, ...said, fontSize: 44, ...rise(on(s, 2.4))}}>
        {T.C_LINE_2A}
        {amber(T.C_LINE_2HIT)}
        {T.C_LINE_2B}
      </div>
      <div style={{position: 'absolute', left: X0, top: 760, width: CROP_W, height: cropH, ...rise(on(s, 1.0), 10)}}>
        <Img src={staticFile('radar/kosmetik/star_head.png')} style={{width: '100%', height: '100%', display: 'block', border: `3px solid ${LINE}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: cropH + 8, ...kick, fontSize: 22}}>{T.C_CREDIT}</div>
      </div>
    </div>
  );
};

// ---------- D: year tiles and the line ----------
const TILE_W = 182;
const TILE_GAP = 21;
const TILE_TOP = 476; // clear of the RADAR tag (bottom about y 445, x 830 to 903)

export const BeatRecord: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const tileAt = [0.2, 0.5, 0.8, 1.2];
  const tiles = [...T.D_TILES.map((y) => ({label: y, now: false})), {label: T.D_TILE_NOW, now: true}];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, width: W, ...kick}}>
        {amber(T.D_KICK_HIT)}
        {T.D_KICK}
      </div>
      {tiles.map((tile, i) => {
        const v = on(s, tileAt[i]);
        return (
          <div key={tile.label} style={{position: 'absolute', left: X0 + i * (TILE_W + TILE_GAP), top: TILE_TOP, width: TILE_W, height: 110, boxSizing: 'border-box', border: `3px solid ${tile.now ? AMBER : LBL}`, background: tile.now ? AMBER : 'rgba(14,14,11,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: v, transform: `scale(${1 + 0.12 * (1 - v)})`}}>
            <span style={{fontFamily: tile.now ? MONO : SANS, fontWeight: 800, fontSize: tile.now ? 34 : 54, letterSpacing: tile.now ? 1 : -1, color: tile.now ? '#050505' : INK}}>{tile.label}</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: TILE_TOP + 138, width: W, ...said, fontSize: 44, ...rise(on(s, T.D_LINE_AT))}}>{T.D_LINE}</div>
    </div>
  );
};

// ---------- F: what the viewer can do ----------
export const BeatAction: React.FC<BeatProps> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, ...rise(on(s, 0.1))}}>{T.F_KICK_1}</div>
      <div style={{position: 'absolute', left: X0, top: 456, width: W, ...said, fontSize: 52, ...rise(on(s, 0.2))}}>
        {T.F_LINE_1A}
        {amber(T.F_LINE_1HIT)}
      </div>
      <div style={{position: 'absolute', left: X0, top: 660, width: W, ...kick, ...rise(on(s, T.F_LINE2_AT - 0.1))}}>{T.F_KICK_2}</div>
      <div style={{position: 'absolute', left: X0, top: 706, width: W, ...said, fontSize: 52, ...rise(on(s, T.F_LINE2_AT))}}>{T.F_LINE_2}</div>
    </div>
  );
};
