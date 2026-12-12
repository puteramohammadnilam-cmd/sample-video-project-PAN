import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {AMBER, MONO} from '../ui';

// The RM394 as an illustrated till receipt: items from FMT (2 Nov), no per-item prices (never reported), total only.
// Never a copy of the store's real receipt: no store logo, no till numbers.

export const ITEMS: [string, string][] = [
  ['SUSU FORMULA BAYI', '12 PEKET'],
  ['MILO', '9 PEKET'],
  ['MINUMAN RINGAN', ''],
  ['MAKANAN RINGAN', ''],
  ['PEMBUKA TIN', '1'],
];
export const RECEIPT_W = 560;
const PAPER = '#F1EDE2';
const TEXT = '#2B2924';
const FADED = '#8C8676';
const ROW_H = 46;
const TOP_H = 112;
export const RECEIPT_H = TOP_H + ITEMS.length * ROW_H + 150;
const zig = (w: number, h: number, n = 22) =>
  `polygon(0 0, ${w}px 0, ${Array.from({length: n + 1}, (_, i) => `${(w * (n - i)) / n}px ${h - (i % 2 ? 0 : 12)}px`).join(', ')})`;
const line: React.CSSProperties = {borderTop: `2px dashed ${FADED}`, margin: '10px 0'};

/** rows: how many item rows are printed (0 to 5); hl: the formula row's amber mark; total: the RM394 line. */
export const Receipt: React.FC<{rows: number; hl: number; total: number}> = ({rows, hl, total}) => (
  <div style={{position: 'relative', width: RECEIPT_W, height: RECEIPT_H, background: PAPER, clipPath: zig(RECEIPT_W, RECEIPT_H), padding: '22px 30px', boxSizing: 'border-box', fontFamily: MONO, color: TEXT, boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
    <div style={{fontWeight: 800, fontSize: 26, letterSpacing: 2, textAlign: 'center'}}>PASAR RAYA, PASIR TUMBOH</div>
    <div style={{fontWeight: 700, fontSize: 20, letterSpacing: 2, textAlign: 'center', color: FADED, marginTop: 6}}>11 OKT 2026, ILUSTRASI</div>
    <div style={line} />
    {ITEMS.map(([name, qty], i) => {
      const on = Math.max(0, Math.min(1, rows - i));
      const mark = i === 0 ? hl : 0;
      return (
        <div key={name} style={{position: 'relative', height: ROW_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700, fontSize: 28, opacity: on}}>
          <div style={{position: 'absolute', left: -12, right: -12, top: 4, bottom: 4, background: AMBER, opacity: 0.85 * mark, transformOrigin: 'left', transform: `scaleX(${mark})`}} />
          <span style={{position: 'relative'}}>{name}</span>
          <span style={{position: 'relative'}}>{qty}</span>
        </div>
      );
    })}
    <div style={{...line, opacity: total}} />
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, opacity: total, transform: `scale(${1.15 - 0.15 * total})`, transformOrigin: 'left'}}>
      <span style={{fontSize: 30, letterSpacing: 2}}>JUMLAH</span>
      <span style={{fontSize: 52}}>RM394</span>
    </div>
    <div style={{fontWeight: 700, fontSize: 18, letterSpacing: 1, color: FADED, marginTop: 10, opacity: total}}>HARGA SETIAP BARANG TAK DIDEDAHKAN</div>
  </div>
);

/** Cover hero (render to public/radar/susubayi/cover_receipt.png). */
export const SusuReceiptStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, justifyContent: 'center', paddingLeft: 110}}>
    <div style={{transform: 'rotate(-4deg)'}}>
      <Receipt rows={ITEMS.length} hl={1} total={1} />
    </div>
  </AbsoluteFill>
);
