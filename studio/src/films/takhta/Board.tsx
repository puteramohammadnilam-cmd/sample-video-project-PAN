import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {INSTS, Inst, InstId, LABELS} from './data';

// The institution board: nine engraved plaques in two labelled groups. Amber only on what is active.
export type Rect = {x: number; y: number; w: number; h: number};
const ROW1_W = 309;
export const RECTS: Record<InstId, Rect> = {
  undang: {x: 64, y: 468, w: 952, h: 120},
  ydpb: {x: 64, y: 628, w: ROW1_W, h: 116},
  dku: {x: 385, y: 628, w: ROW1_W, h: 116},
  mb: {x: 706, y: 628, w: ROW1_W, h: 116},
  dun: {x: 64, y: 754, w: 470, h: 94},
  setiausaha: {x: 546, y: 754, w: 470, h: 94},
  pm: {x: 64, y: 902, w: 275, h: 140},
  ag: {x: 349, y: 902, w: 275, h: 140},
  raja: {x: 634, y: 902, w: 275, h: 140},
};
export const GROUP_Y = {negeri: 400, persekutuan: 862};
const PLAQUE_BG = '#0c0c0b';

export const Plaque: React.FC<{inst: Inst; lit: number; soft: number; alpha: number; stamp?: {text: string; k: number}}> = ({inst, lit, soft, alpha, stamp}) => {
  const r = RECTS[inst.id];
  const isUndang = inst.id === 'undang';
  const outer = `rgba(255,176,0,${lit})`;
  const names = isUndang ? inst.sub.split(', ') : [];
  return (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, opacity: alpha, transform: `scale(${1 + 0.03 * lit})`, transformOrigin: '50% 50%', background: PLAQUE_BG, boxShadow: `inset 0 0 ${46 * lit}px rgba(255,176,0,${0.2 * lit})`}}>
      <div style={{position: 'absolute', inset: 0, border: `2px solid ${soft > 0 ? `rgba(242,241,236,${0.28 + 0.4 * soft})` : C.line}`}} />
      <div style={{position: 'absolute', inset: 0, border: `2px solid ${outer}`}} />
      <div style={{position: 'absolute', inset: 8, border: `1px solid ${C.dim}`}} />
      <div style={{position: 'absolute', left: 22, right: 22, top: 12, bottom: 12, opacity: 1 - 0.7 * (stamp ? stamp.k : 0), display: 'flex', flexDirection: 'column', justifyContent: isUndang ? 'flex-start' : 'center', gap: isUndang ? 8 : 4}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: isUndang ? 34 : 30, lineHeight: isUndang ? '38px' : '34px', color: lit > 0.5 ? BRAND.accent : C.ink}}>{inst.name}</div>
        {isUndang ? (
          <div style={{display: 'flex', gap: 8}}>
            {names.map((n) => (
              <div key={n} style={{flex: 1, height: 38, border: `1px solid ${lit > 0.5 ? BRAND.accent : C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 22, color: C.mid, whiteSpace: 'nowrap'}}>{n.toUpperCase()}</div>
            ))}
          </div>
        ) : (
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '26px', color: C.mid}}>{inst.sub}</div>
        )}
      </div>
      {stamp && stamp.k > 0 ? (
        <div style={{position: 'absolute', left: 10, right: 10, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, stamp.k * 3), transform: `rotate(-4deg) scale(${2 - stamp.k})`}}>
          <span style={{background: PLAQUE_BG, border: `2px solid ${BRAND.accent}`, color: BRAND.accent, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, padding: '4px 12px', whiteSpace: 'nowrap'}}>{stamp.text}</span>
        </div>
      ) : null}
    </div>
  );
};

const GroupLabel: React.FC<{y: number; text: string; chip: React.ReactNode}> = ({y, text, chip}) => (
  <div style={{position: 'absolute', left: 64, top: y, display: 'flex', alignItems: 'center', gap: 18}}>
    {chip}
    <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>{text}</span>
    <span style={{width: 380, height: 1, background: C.dim}} />
  </div>
);

export const Board: React.FC<{alpha: number; lit: Record<InstId, number>; soft: Record<InstId, number>; plaqueAlpha: Record<InstId, number>; stamps: {on: InstId; text: string; t0: number}[]; t: number; arrow: number}> = ({alpha, lit, soft, plaqueAlpha, stamps, t, arrow}) => (
  <div style={{position: 'absolute', inset: 0, opacity: alpha}}>
    <GroupLabel y={GROUP_Y.negeri} text={LABELS.groupNegeri} chip={<Img src={staticFile('shared/assets/emblem_negeri_sembilan_pd.png')} style={{height: 64, width: 'auto'}} />} />
    <GroupLabel y={GROUP_Y.persekutuan} text={LABELS.groupPersekutuan} chip={<Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{height: 32, width: 'auto'}} />} />
    {INSTS.map((inst) => {
      const s = stamps.filter((x) => x.on === inst.id).sort((a, b) => a.t0 - b.t0)[0];
      return <Plaque key={inst.id} inst={inst} lit={lit[inst.id]} soft={soft[inst.id]} alpha={plaqueAlpha[inst.id]} stamp={s ? {text: s.text, k: prog(t, s.t0, s.t0 + 0.45, STAMP)} : undefined} />;
    })}
    {arrow > 0 ? (
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: arrow, overflow: 'visible'}}>
        <path d="M 217 590 L 217 624" stroke={BRAND.accent} strokeWidth={2} fill="none" />
        <path d="M 210 614 L 217 626 L 224 614" stroke={BRAND.accent} strokeWidth={2} fill="none" />
        <text x={236} y={616} fontFamily={MONO} fontSize={22} letterSpacing={3} fill={BRAND.accent}>{LABELS.chooses}</text>
      </svg>
    ) : null}
  </div>
);
