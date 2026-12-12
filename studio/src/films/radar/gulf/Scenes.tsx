// RADAR Dunia, 15 Nov 2026: Iran-Bahrain claim, Houthi missiles at Riyadh, and what Wisma Putra said on 12 Nov.
// Scenes: (1) two ILLUSTRATIVE tracks with stamps, drawn as dashed arcs (never exact launch points); (2) the consular card:
// a paper "kad daftar" whose 2,334 dots fill while the number rolls, then the plan, the action row and the helpline.
// Claim table: research/radar_gulf_claims.md.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {LL, Stamp, gcPoint} from '../fxBold';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DARK = '#050505';
const PAPER = '#EDE6D3';
const RED = '#CE1126';
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const arrive = (t: number, a: number, d = 0.35) => prog(t, a, a + d, ARRIVE);

// ---------- beat 1: the two lines of text and the two tracks ----------
export const LineText: React.FC<{kicker: string; k: number; top: number; children: React.ReactNode}> = ({kicker, k, top, children}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: X0 - 16, top, width: 860, opacity: k}}>
      <div style={{...kick, background: 'rgba(5,5,5,0.78)', display: 'inline-block', padding: '2px 16px'}}>{kicker}</div>
      <div style={{...said(42), background: 'rgba(5,5,5,0.72)', padding: '8px 16px 10px', marginTop: 4, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
    </div>
  );

/** Dashed great-circle arc, drawn from a to b; ILUSTRASI note at its middle. */
export const Track: React.FC<{proj: Proj; a: LL; b: LL; draw: number; k: number; note?: string; startLabel?: string}> = ({proj, a, b, draw, k, note = 'ILUSTRASI', startLabel}) => {
  if (draw <= 0 || k <= 0) return null;
  const N = 48;
  const n = Math.max(2, Math.round(N * draw));
  const pts = Array.from({length: n + 1}, (_, i) => {
    const [la, lo] = gcPoint(a, b, (i / n) * draw);
    return proj(la, lo, 0);
  });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const mid = (() => {
    const [la, lo] = gcPoint(a, b, 0.5);
    return proj(la, lo, 0);
  })();
  const head = pts[pts.length - 1];
  const s0 = pts[0];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
        <path d={d} stroke="rgba(5,5,5,0.85)" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={d} stroke={AMBER} strokeWidth={6} fill="none" strokeDasharray="16 14" strokeLinecap="round" />
        <circle cx={s0.x} cy={s0.y} r={10} fill={DARK} stroke={AMBER} strokeWidth={4} />
        <circle cx={head.x} cy={head.y} r={11} fill={AMBER} />
      </svg>
      {draw > 0.45 ? (
        <div style={{position: 'absolute', left: mid.x, top: mid.y - 44, transform: 'translateX(-50%)', opacity: k, ...mono(22, AMBER, 700), background: 'rgba(5,5,5,0.85)', padding: '2px 10px'}}>{note}</div>
      ) : null}
      {startLabel ? (
        <div style={{position: 'absolute', left: s0.x + 16, top: s0.y - 16, opacity: k, ...mono(24, INK, 800), background: 'rgba(5,5,5,0.85)', padding: '2px 10px'}}>{startLabel}</div>
      ) : null}
    </>
  );
};

/** A stamp beside a point, with who says it underneath. */
export const Verdict: React.FC<{x: number; y: number; text: string; who: string; k: number; rot?: number}> = ({x, y, text, who, k, rot = -8}) =>
  k <= 0 ? null : (
    <>
      <Stamp text={text} k={k} size={40} rot={rot} style={{left: x, top: y}} />
      <div style={{position: 'absolute', left: x, top: y + 50, transform: 'translateX(-50%)', opacity: Math.min(1, k * 3), ...mono(22, INK, 700), background: 'rgba(5,5,5,0.85)', padding: '2px 10px'}}>{who}</div>
    </>
  );

/** Bahrain's flag as a round chip (white hoist band with five points, red field). Drawn here: no Bahrain seal in the emblem set. */
export const BahrainChip: React.FC<{x: number; y: number; k: number; size?: number}> = ({x, y, k, size = 84}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${AMBER}`, background: DARK, opacity: k, boxShadow: '0 6px 16px rgba(0,0,0,0.6)'}}>
      <svg width={size} height={size} viewBox="0 0 60 60" preserveAspectRatio="none">
        <rect width={60} height={60} fill={RED} />
        <polygon points="0,0 16,0 24,6 16,12 24,18 16,24 24,30 16,36 24,42 16,48 24,54 16,60 0,60" fill="#fff" />
      </svg>
    </div>
  );

// ---------- beat 2: the consular card ----------
const CARD = {x: 64, y: 460, w: 900, h: 638};
const PAD = 36;
const COLS = 146;
const PITCH = 5.6;
const DOTS = 2334; // Wisma Putra, written answer: registered with the missions in Saudi Arabia
export const CARD_AT = {num: 0.45, count: [0.6, 2.6] as [number, number], stamp: 2.75, plan: 3.5, act: 5.0, help: 7.4};

const withCommas = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const ConsularCard: React.FC<{s: number}> = ({s}) => {
  const card = arrive(s, 0, 0.45);
  const fill = prog(s, CARD_AT.count[0], CARD_AT.count[1], CAMERA);
  const n = Math.round(DOTS * fill);
  const rows = Math.ceil(DOTS / COLS);
  const st = prog(s, CARD_AT.stamp, CARD_AT.stamp + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', left: CARD.x, top: CARD.y + (1 - card) * 40, width: CARD.w, height: CARD.h, opacity: card, background: PAPER, border: `3px solid ${DARK}`, boxShadow: '0 24px 60px rgba(0,0,0,0.65)', color: DARK, overflow: 'hidden'}}>
      <div style={{height: 50, background: DARK, display: 'flex', alignItems: 'center', padding: `0 ${PAD}px`, ...mono(25, AMBER, 800), letterSpacing: 2}}>WISMA PUTRA, DEWAN RAKYAT 12 NOV</div>
      <div style={{position: 'absolute', left: PAD, top: 60, fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 1, letterSpacing: -4, ...rise(arrive(s, CARD_AT.num), 10)}}>
        {withCommas(n)}
      </div>
      <div style={{position: 'absolute', left: PAD, top: 200, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, ...rise(arrive(s, CARD_AT.num + 0.2), 10)}}>rakyat Malaysia berdaftar di Arab Saudi.</div>
      <svg width={COLS * PITCH} height={rows * PITCH} style={{position: 'absolute', left: PAD, top: 262, opacity: arrive(s, CARD_AT.num + 0.1)}}>
        {Array.from({length: DOTS}, (_, i) => (
          <circle key={i} cx={(i % COLS) * PITCH + 2.4} cy={Math.floor(i / COLS) * PITCH + 2.4} r={2.1} fill={i < n ? DARK : '#CFC4A4'} />
        ))}
      </svg>
      {st > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: CARD.w}}>
          <Stamp text="BERDAFTAR" k={st} color={DARK} bg="rgba(237,230,211,0.9)" size={44} rot={-7} style={{left: 700, top: 312}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: PAD, top: 376, width: CARD.w - 2 * PAD, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, ...rise(arrive(s, CARD_AT.plan), 10)}}>
        <svg width={34} height={34} viewBox="0 0 34 34" style={{marginRight: 14, verticalAlign: -4}}><rect width={34} height={34} fill={DARK} /><path d="M8 18 L15 25 L27 9" stroke={AMBER} strokeWidth={4.5} fill="none" /></svg>
        Pelan kontingensi aktif di semua kedutaan.
      </div>
      <div style={{position: 'absolute', left: PAD, top: 436, width: CARD.w - 2 * PAD, boxSizing: 'border-box', background: DARK, color: INK, padding: '10px 22px 12px', fontFamily: SANS, fontWeight: 800, fontSize: 35, lineHeight: 1.13, ...rise(arrive(s, CARD_AT.act), 10)}}>
        Ada keluarga di sana? Daftar <span style={{color: AMBER}}>e-Konsular</span> atau aplikasi <span style={{color: AMBER}}>MyWorldAlert</span>.
      </div>
      <div style={{position: 'absolute', left: PAD, top: 530, width: CARD.w - 2 * PAD, boxSizing: 'border-box', background: AMBER, padding: '8px 22px 10px', ...rise(arrive(s, CARD_AT.help), 10)}}>
        <div style={mono(22, DARK, 800)}>TALIAN WISMA PUTRA (LUAR WAKTU PEJABAT)</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.05, letterSpacing: -1, color: DARK}}>+603 8887 4570</div>
      </div>
    </div>
  );
};
export const CARD_LBL = LBL;
