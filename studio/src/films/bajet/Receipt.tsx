import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease, pop} from '../../components/lab/hud';
import budget from './budget.json';

const PAPER = '#F1EEE4';
const INKP = '#1A1916';
const PRINTER = {y: 640, w: 700, h: 74};
const P = {w: 580, pad: 30, lineH: 42, head: 140, foot: 100};
export const PRINT_AT = 0.7; // paper starts feeding
export const ITEM_AT = (i: number) => 1.5 + i * 0.5;
export const TOTAL_AT = ITEM_AT(budget.receipt.length) + 0.25;
export const TEAR_AT = TOTAL_AT + 0.9;
export const DEBT_MARK_AT = TEAR_AT + 0.9;
const rm = (n: number) => `RM${n.toLocaleString('en-US')}`;
const paperH = P.head + budget.receipt.length * P.lineH + 70 + P.foot;

/** One receipt line: label, dotted leader, amount. */
const Row: React.FC<{label: string; amount: string; bold?: boolean; size?: number}> = ({label, amount, bold, size = 23}) => (
  <div style={{display: 'flex', alignItems: 'baseline', gap: 8, fontFamily: MONO, fontWeight: bold ? 500 : 400, fontSize: size, color: INKP, height: P.lineH}}>
    <span style={{whiteSpace: 'nowrap'}}>{label}</span>
    <span style={{flex: 1, borderBottom: `2px dotted rgba(26,25,22,0.35)`, transform: 'translateY(-6px)'}} />
    <span style={{whiteSpace: 'nowrap'}}>{amount}</span>
  </div>
);

/** L03: a thermal printer prints "Resit Rakyat 2027" — the per-person split of RM461.84 bilion. */
export const Receipt: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const dev = ease(t, 0.1, 0.5);
  // paper length grows with what has been printed so far (with a little feed jitter)
  const printed = budget.receipt.filter((_, i) => t >= ITEM_AT(i)).length;
  const target = t < PRINT_AT ? 0 : t < TOTAL_AT ? P.head + printed * P.lineH + 10 : paperH;
  const feed = interpolate(t, [PRINT_AT, PRINT_AT + 0.5], [0, 1], clamp);
  const shown = Math.min(paperH, target * feed + (t < TEAR_AT ? 2 * Math.sin(t * 40) : 0));
  const total = pop(t, TOTAL_AT, TOTAL_AT + 0.3);
  const tear = ease(t, TEAR_AT, TEAR_AT + 0.4);
  const debtMark = interpolate(t, [DEBT_MARK_AT, DEBT_MARK_AT + 0.35], [0, 1], clamp);
  const x = (W - P.w) / 2;
  const top = PRINTER.y + PRINTER.h - 18;
  return (
    <AbsoluteFill>
      {/* paper (drawn first so it comes out from under the printer lip) */}
      <div style={{position: 'absolute', left: x, top, width: P.w, height: shown, overflow: 'hidden', transform: `translateY(${tear * 26}px) rotate(${tear * -1.5}deg)`, transformOrigin: '50% 0'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: P.w, height: paperH, background: `linear-gradient(to bottom, #d9d5c9, ${PAPER} 40px)`, padding: `26px ${P.pad}px 0`, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{textAlign: 'center', fontFamily: MONO, color: INKP}}>
            <div style={{fontWeight: 500, fontSize: 28, letterSpacing: 4}}>RESIT RAKYAT 2027</div>
            <div style={{fontSize: 17, marginTop: 6, opacity: 0.75}}>RM461.84 BILION ÷ 34.4 JUTA PENDUDUK</div>
            <div style={{fontSize: 17, marginTop: 2, opacity: 0.75}}>SETAHUN · SEORANG · DIBUNDARKAN</div>
            <div style={{borderBottom: `2px dashed ${INKP}`, margin: '14px 0 10px', opacity: 0.6}} />
          </div>
          {budget.receipt.map((r, i) => (
            <div key={r.label} style={{position: 'relative', opacity: t >= ITEM_AT(i) ? 1 : 0}}>
              {r.code === 'T.13' && debtMark > 0 ? <div style={{position: 'absolute', left: -12, right: -12, top: 2, height: P.lineH - 6, border: `3px solid ${ACCENT}`, transform: `scaleX(${debtMark})`, transformOrigin: '0 50%'}} /> : null}
              <Row label={r.label} amount={rm(r.pp)} />
            </div>
          ))}
          <div style={{borderBottom: `2px dashed ${INKP}`, margin: '6px 0 8px', opacity: 0.6}} />
          <div style={{position: 'relative', opacity: total > 0 ? 1 : 0, transform: `scale(${0.9 + 0.1 * total})`, transformOrigin: '50% 50%'}}>
            <div style={{position: 'absolute', left: -14, right: -14, top: -4, bottom: 0, background: ACCENT}} />
            <div style={{position: 'relative'}}>
              <Row label="JUMLAH" amount={rm(budget.perPerson)} bold size={30} />
            </div>
          </div>
          <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 15, color: INKP, opacity: 0.7, marginTop: 22, lineHeight: 1.5}}>
            KIRAAN PAKSI · SUMBER: MOF, DOSM
            <br />
            ||| ||||| || ||| |||| | ||||| ||
          </div>
        </div>
      </div>
      {/* printer body */}
      <div style={{position: 'absolute', left: (W - PRINTER.w) / 2, top: PRINTER.y, width: PRINTER.w, height: PRINTER.h, borderRadius: 18, background: 'linear-gradient(#26241f, #0d0d0c)', border: '1px solid rgba(255,176,0,0.3)', boxShadow: '0 20px 50px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)', opacity: dev, transform: `translateY(${(1 - dev) * -40}px)`}}>
        <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: C.mid}}>PAKSI · TERMINAL RESIT</div>
        <div style={{position: 'absolute', right: 26, top: 20, width: 14, height: 14, borderRadius: 7, background: t > PRINT_AT && t < TEAR_AT ? ACCENT : C.dim, boxShadow: t > PRINT_AT && t < TEAR_AT && Math.floor(t * 6) % 2 ? '0 0 16px rgba(255,176,0,0.9)' : 'none'}} />
        <div style={{position: 'absolute', left: (PRINTER.w - P.w - 30) / 2, bottom: 12, width: P.w + 30, height: 8, borderRadius: 4, background: '#000'}} />
      </div>
    </AbsoluteFill>
  );
};
