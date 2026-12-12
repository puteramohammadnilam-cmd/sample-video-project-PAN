import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {IDS, RAIL, type Item, type LineId} from './data';
import {SRC} from './ui';

// Life rail: SEKOLAH, SPM, UNIVERSITI. A student with a backpack walks to the stage of the current chapter (0.8 s at each line start).
// Hidden on H, visible SK to Q, fades before CR. Lives at y 312 to 400, clear of the kicker (262) and the PAKSI logo (top right).
const XS = [150, 470, 790];
const LINE_Y = 376;
const WALK = 0.8;

const Student: React.FC<{moving: number; t: number}> = ({moving, t}) => {
  const bob = moving > 0 && moving < 1 ? -Math.abs(Math.sin(t * 11)) * 6 : 0;
  return (
    <svg width={56} height={56} viewBox="0 0 56 56" style={{position: 'absolute', left: -28, top: -28 + bob}}>
      <circle cx={28} cy={28} r={26} fill={BRAND.accent} stroke="#050505" strokeWidth={4} />
      <rect x={14} y={22} width={14} height={20} rx={4} fill="#050505" />
      <circle cx={33} cy={17} r={5.5} fill="#050505" />
      <path d="M31 24 L38 24 L40 38 L35 38 L34 32 L33 38 L28 38 Z" fill="#050505" />
    </svg>
  );
};

export const RailScene: React.FC<{t: number; at: Record<LineId, number>}> = ({t, at}) => {
  const o = prog(t, at.SK - 0.2, at.SK + 0.5) * (1 - prog(t, at.CR - 0.4, at.CR));
  if (o <= 0) return null;
  const seq = IDS.filter((id) => (RAIL.at[id] ?? -1) >= 0);
  let pos = 0;
  let cur = 0;
  seq.forEach((id, i) => {
    if (t < at[id]) return;
    const to = RAIL.at[id];
    const from = i === 0 ? to : RAIL.at[seq[i - 1]];
    const k = CAMERA(prog(t, at[id], at[id] + WALK));
    pos = from + (to - from) * k;
    cur = to;
  });
  const x = XS[0] + (XS[2] - XS[0]) * (pos / 2);
  const moving = Math.abs(pos - cur) > 0.001 ? 0.5 : 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${(1 - o) * -14}px)`}}>
      <div style={{position: 'absolute', left: XS[0], top: LINE_Y - 2, width: XS[2] - XS[0], height: 4, background: C.dim}} />
      <div style={{position: 'absolute', left: XS[0], top: LINE_Y - 2, width: x - XS[0], height: 4, background: BRAND.accent}} />
      {RAIL.stages.map((s, i) => {
        const passed = pos >= i - 0.01;
        const here = Math.abs(pos - i) < 0.5;
        return (
          <React.Fragment key={s}>
            <div style={{position: 'absolute', left: XS[i] - 13, top: LINE_Y - 13, width: 26, height: 26, borderRadius: '50%', boxSizing: 'border-box', background: passed ? BRAND.accent : '#050505', border: `4px solid ${passed ? BRAND.accent : C.mid}`}} />
            <div style={{position: 'absolute', left: XS[i] - 110, top: LINE_Y - 70, width: 220, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 4, color: here ? C.ink : SRC}}>{s}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: x, top: LINE_Y}}>
        <Student moving={moving} t={t} />
      </div>
    </div>
  );
};

/** Equal-weight aid card shared by the scenes: name, big figure (amber), who, optional detail. */
export const ItemCard: React.FC<{item: Item; left: number; top: number; w: number; o: number; bigSize?: number; hideBig?: boolean}> = ({item, left, top, w, o, bigSize = 64, hideBig}) => (
  <div style={{position: 'absolute', left, top, width: w, boxSizing: 'border-box', padding: '12px 22px 14px', background: 'rgba(14,14,13,0.95)', borderLeft: `8px solid ${BRAND.accent}`, opacity: o, transform: `translateY(${(1 - o) * 26}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: C.ink}}>{item.name}</div>
    {hideBig ? null : <div style={{fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: `${Math.round(bigSize * 1.18)}px`, letterSpacing: -1, color: BRAND.accent, whiteSpace: 'nowrap'}}>{item.big}</div>}
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '36px', color: C.ink}}>{item.who}</div>
    {item.detail ? <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, lineHeight: '34px', color: SRC}}>{item.detail}</div> : null}
  </div>
);
