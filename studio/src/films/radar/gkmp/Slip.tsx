import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';

// The GKMP allowance as an illustrated payslip (ILUSTRASI): only what KPM said (3 Nov). School regraded A to B from 11 Jan 2026,
// the RM120 a month stops from November 2026, the amount each teacher repays was never given ("RM ?"). No salary, no names,
// no real slip layout copied.

export const SLIP_W = 780;
const PAPER = '#F1EDE2';
const TEXT = '#2B2924';
const FADED = '#7E786A';
const rule: React.CSSProperties = {borderTop: `2px dashed ${FADED}`, margin: '14px 0'};
const lbl: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: FADED};
const row: React.CSSProperties = {position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 74};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** Every prop is 0..1 progress. r1..r3: rows printed. stamp: GRED B slams over GRED A. strike: line through RM120.
 * stop: the DIHENTIKAN note. mark: amber wipe on the repay row. unknown: the "jumlah belum diumum" note. */
export type SlipState = {r1: number; stamp: number; r2: number; strike: number; stop: number; r3: number; mark: number; unknown: number};
export const SLIP_DONE: SlipState = {r1: 1, stamp: 1, r2: 1, strike: 1, stop: 1, r3: 1, mark: 1, unknown: 1};

export const Slip: React.FC<SlipState> = ({r1, stamp, r2, strike, stop, r3, mark, unknown}) => {
  const slam = clamp(stamp);
  return (
    <div style={{position: 'relative', width: SLIP_W, background: PAPER, padding: '24px 36px 28px', boxSizing: 'border-box', color: TEXT, boxShadow: '0 24px 48px rgba(0,0,0,0.65)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2}}>SLIP GAJI GURU KANAN</span>
        <span style={lbl}>ILUSTRASI</span>
      </div>
      <div style={rule} />
      {/* row 1: the school's grade */}
      <div style={{...row, opacity: r1}}>
        <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 34}}>Gred sekolah</span>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 44, opacity: 1 - 0.5 * slam}}>
            GRED A
            <span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 5, background: TEXT, transformOrigin: 'left', transform: `scaleX(${slam})`}} />
          </span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, opacity: slam}}>→</span>
          <span style={{padding: '2px 14px', border: `5px solid ${AMBER}`, color: '#B97F00', background: 'rgba(255,176,0,0.12)', fontFamily: MONO, fontWeight: 800, fontSize: 46, letterSpacing: 2, transform: `rotate(-6deg) scale(${1 + 0.9 * (1 - slam)})`, opacity: slam}}>GRED B</span>
        </div>
      </div>
      <div style={{...lbl, textAlign: 'right', marginTop: 12, opacity: slam}}>MULAI 11 JAN 2026</div>
      <div style={rule} />
      {/* row 2: the RM120 allowance, struck through */}
      <div style={{...row, opacity: r2}}>
        <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 34}}>Elaun guru kanan, sebulan</span>
        <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 48, opacity: 1 - 0.45 * clamp(strike)}}>
          RM120
          <span style={{position: 'absolute', left: -8, right: -8, top: '52%', height: 6, background: TEXT, transformOrigin: 'left', transform: `scaleX(${clamp(strike)})`}} />
        </span>
      </div>
      <div style={{display: 'flex', justifyContent: 'flex-end', opacity: stop, transform: `translateY(${(1 - stop) * 8}px)`}}>
        <span style={{background: TEXT, color: PAPER, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, padding: '4px 12px'}}>DIHENTIKAN MULAI NOV 2026</span>
      </div>
      <div style={rule} />
      {/* row 3: the repayment, amount never announced */}
      <div style={{...row, opacity: r3}}>
        <div style={{position: 'absolute', left: -16, right: -16, top: 2, bottom: 2, background: AMBER, opacity: 0.9, transformOrigin: 'left', transform: `scaleX(${clamp(mark)})`}} />
        <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 36}}>Bayaran balik elaun</span>
        <span style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 52}}>RM ?</span>
      </div>
      <div style={{...lbl, color: TEXT, textAlign: 'right', marginTop: 8, opacity: unknown}}>JUMLAH BELUM DIUMUM</div>
    </div>
  );
};

/** Cover hero (render to public/radar/gkmp/cover_slip.png): the finished slip, tilted. */
export const GkmpSlipStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, justifyContent: 'center', alignItems: 'center'}}>
    <div style={{transform: 'rotate(-3deg)'}}>
      <Slip {...SLIP_DONE} />
    </div>
  </AbsoluteFill>
);
