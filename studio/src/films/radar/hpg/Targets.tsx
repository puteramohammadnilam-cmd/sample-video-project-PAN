// RADAR Hospital Pasir Gudang: what the Health Minister's 14 Aug 2026 statement targeted (Bernama via FMT) against what the
// Johor Menteri Besar reported on 13 Nov (Sinar Harian, Bernama). TargetBar: staff fill rate, 48% in August, 66% targeted for
// September, 56% as of 6 Nov. TargetRail: full operation with all 304 beds, December 2026 targeted, March 2027 on the
// operating schedule now. Both bars are to scale; s = seconds since the panel started.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';

export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
const DARK = '#050505';
export const X0 = 112;
const W = 800;

export const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
export const said = (size: number): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.012, color: INK, textWrap: 'balance'});
export const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const src: React.CSSProperties = {...mono(22, LBL), whiteSpace: 'normal', lineHeight: 1.35};

const AUG = 48; // % of posts filled, Health Minister's statement 14 Aug
const TARGET = 66; // % targeted "menjelang September ini", same statement
const NOW = 56; // % as of 6 Nov, Johor Menteri Besar
const BAR_Y = 706;
const BAR_H = 56;

export const TargetBar: React.FC<{s: number; k: number}> = ({s, k}) => {
  if (k <= 0) return null;
  const x = (pct: number) => X0 + (W * pct) / 100;
  const fill = AUG + (NOW - AUG) * prog(s, 1.5, 2.7, CAMERA);
  const flag = prog(s, 0.7, 1.05, ARRIVE);
  const gap = prog(s, 2.8, 3.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick}}>SASARAN KKM, OGOS LALU</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 760, ...said(52), ...rise(prog(s, 0.15, 0.5, ARRIVE))}}>
        <span style={{color: AMBER}}>66%</span> jawatan diisi menjelang September.
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="hpgGap" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={5} height={12} fill={AMBER} />
          </pattern>
        </defs>
        <rect x={X0} y={BAR_Y} width={W} height={BAR_H} fill="rgba(5,5,5,0.6)" stroke="#3A3A37" strokeWidth={2} />
        <rect x={X0} y={BAR_Y} width={x(fill) - X0} height={BAR_H} fill={INK} />
        <rect x={x(NOW)} y={BAR_Y} width={x(TARGET) - x(NOW)} height={BAR_H} fill="url(#hpgGap)" opacity={0.75 * gap} />
        <line x1={x(AUG)} y1={BAR_Y - 14} x2={x(AUG)} y2={BAR_Y + BAR_H} stroke={DARK} strokeWidth={3} />
        <line x1={x(TARGET)} y1={BAR_Y - 74 * flag} x2={x(TARGET)} y2={BAR_Y + BAR_H + 10} stroke={AMBER} strokeWidth={4} opacity={flag} />
      </svg>
      <div style={{position: 'absolute', left: x(TARGET) + 12, top: BAR_Y - 82, opacity: flag, ...mono(26, AMBER, 800)}}>
        SASARAN
        <br />
        SEPTEMBER: 66%
      </div>
      <div style={{position: 'absolute', left: x(AUG) - 220, width: 208, textAlign: 'right', top: BAR_Y - 48, opacity: prog(s, 0.9, 1.2, ARRIVE), ...mono(24, LBL)}}>OGOS: 48%</div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y + BAR_H + 10, ...mono(22, LBL)}}>0%</div>
      <div style={{position: 'absolute', left: X0 + W - 70, width: 70, textAlign: 'right', top: BAR_Y + BAR_H + 10, ...mono(22, LBL)}}>100%</div>
      <div style={{position: 'absolute', left: x(NOW) - 150, width: 300, textAlign: 'center', top: BAR_Y + BAR_H + 16, ...mono(34, INK, 800), ...rise(prog(s, 2.6, 2.95, ARRIVE), 8)}}>6 NOV: {Math.round(fill)}%</div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y + BAR_H + 96, width: 800, opacity: prog(s, 1.2, 1.6, ARRIVE), ...src}}>SASARAN: KENYATAAN MENTERI KESIHATAN, 14 OGOS. 56%: MENTERI BESAR JOHOR.</div>
    </div>
  );
};

const MONTHS = ['OGOS', 'SEP', 'OKT', 'NOV', 'DIS', 'JAN', 'FEB', 'MAC'];
const DIS = 4;
const MAC = 7;
const RAIL_Y = 700;

export const TargetRail: React.FC<{s: number; k: number}> = ({s, k}) => {
  if (k <= 0) return null;
  const x = (i: number) => X0 + 24 + ((W - 48) * i) / (MONTHS.length - 1);
  const first = prog(s, 0.5, 0.85, ARRIVE);
  const slide = prog(s, 1.9, 3.1, CAMERA); // the flag travels from December to March: a timeline slide, one object, no jump
  const fx = x(DIS) + (x(MAC) - x(DIS)) * slide;
  const second = prog(s, 1.7, 1.95, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick}}>BILA SEMUA 304 KATIL BEROPERASI?</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={X0} y1={RAIL_Y} x2={X0 + W} y2={RAIL_Y} stroke={INK} strokeWidth={3} />
        {MONTHS.map((m, i) => (
          <circle key={m} cx={x(i)} cy={RAIL_Y} r={7} fill={DARK} stroke={INK} strokeWidth={3} />
        ))}
        {/* the August target stays where it was set, greyed once the schedule flag leaves it */}
        <line x1={x(DIS)} y1={RAIL_Y - 150 * first} x2={x(DIS)} y2={RAIL_Y} stroke={slide > 0.05 ? LBL : INK} strokeWidth={4} opacity={first} strokeDasharray={slide > 0.05 ? '8 7' : undefined} />
        <path d={`M ${x(DIS)} ${RAIL_Y + 56} L ${x(DIS)} ${RAIL_Y + 92} L ${fx} ${RAIL_Y + 92} L ${fx} ${RAIL_Y + 150}`} fill="none" stroke={AMBER} strokeWidth={4} opacity={second} />
        <circle cx={fx} cy={RAIL_Y} r={10} fill={AMBER} opacity={second} />
      </svg>
      {MONTHS.map((m, i) => (
        <div key={m} style={{position: 'absolute', left: x(i) - 50, width: 100, textAlign: 'center', top: RAIL_Y + 18, lineHeight: 1.2, ...mono(22, i === MAC && slide > 0.95 ? AMBER : i === 0 || i === 5 ? INK : LBL)}}>
          {m}
          {i === 0 ? (
            <>
              <br />
              2026
            </>
          ) : i === 5 ? (
            <>
              <br />
              2027
            </>
          ) : null}
        </div>
      ))}
      <div style={{position: 'absolute', left: x(DIS) - 330, width: 316, textAlign: 'right', top: RAIL_Y - 158, ...rise(first, 8)}}>
        <div style={mono(24, LBL)}>SASARAN KKM</div>
        <div style={{...said(44), color: slide > 0.05 ? LBL : INK}}>Disember 2026</div>
      </div>
      <div style={{position: 'absolute', left: x(DIS) + 14, top: RAIL_Y + 100, opacity: prog(s, 3.0, 3.3, ARRIVE), ...mono(22, AMBER)}}>3 BULAN KEMUDIAN</div>
      <div style={{position: 'absolute', left: X0 + W - 420, width: 420, textAlign: 'right', top: RAIL_Y + 164, ...rise(prog(s, 3.0, 3.35, ARRIVE), 8)}}>
        <div style={mono(24, AMBER, 800)}>JADUAL SEKARANG</div>
        <div style={{...said(52), color: AMBER}}>Mac 2027</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 275, width: 800, opacity: prog(s, 1.0, 1.4, ARRIVE), ...src}}>SASARAN: KENYATAAN MENTERI KESIHATAN, 14 OGOS. JADUAL: KATA MENTERI BESAR JOHOR, 13 NOV.</div>
    </div>
  );
};
