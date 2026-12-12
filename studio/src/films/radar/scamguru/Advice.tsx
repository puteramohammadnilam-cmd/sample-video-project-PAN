import React from 'react';
import {Img, staticFile} from 'remotion';
import {AMBER, MONO} from '../ui';
import {ARRIVE, prog} from '../../../lib/motion';
import {INK, LBL, W0, X0, kick, life, rise, said} from './shared';

// Advice beat: the police advice (the only line "NASIHAT POLIS" covers), then a separate "LANGKAH UMUM": the real Semak Mule
// account field and SEMAK button (screenshot taken 18 Nov, cropped, shown large in a phone frame) and two plain chips.
const PW = W0; // phone width: full column
const SW = PW - 36;
const SH = Math.round((209 / 1040) * SW); // semakmule_crop.png is 1040 x 209
const PT = 646;
const chip = (bg: string): React.CSSProperties => ({display: 'inline-block', background: bg, color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: 1.25, padding: '10px 14px'});

export const AdviceScene: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, 6.0, 0.4, 0.35);
  if (k <= 0) return null;
  const phone = prog(T, 1.2, 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, ...rise(prog(T, 0.15, 0.5, ARRIVE), 8)}}>NASIHAT POLIS</div>
      <div style={{position: 'absolute', left: X0, top: 450, width: 900, ...said(42), ...rise(prog(T, 0.2, 0.7, ARRIVE), 10)}}>Jangan percaya panggilan yang mengaku pegawai kerajaan tanpa semak dulu.</div>
      <div style={{position: 'absolute', left: X0, top: PT - 46, ...kick, ...rise(prog(T, 1.0, 1.4, ARRIVE), 8)}}>LANGKAH UMUM</div>
      <div style={{position: 'absolute', left: X0, top: PT, width: PW, borderRadius: 40, background: '#0B0B0A', border: '4px solid rgba(255,255,255,0.3)', padding: '34px 14px 18px', boxSizing: 'border-box', boxShadow: '0 20px 40px rgba(0,0,0,0.55)', ...rise(phone, 20)}}>
        <div style={{position: 'absolute', left: PW / 2 - 50, top: 10, width: 100, height: 14, borderRadius: 7, background: '#26241F'}} />
        <Img src={staticFile('radar/scamguru/semakmule_crop.png')} style={{width: SW, height: SH, display: 'block', borderRadius: 8}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: PT + SH + 62, ...rise(prog(T, 1.8, 2.2, ARRIVE), 12)}}>
        <span style={chip(AMBER)}>Semak nombor akaun di semakmule.rmp.gov.my</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: PT + SH + 136, ...rise(prog(T, 3.2, 3.6, ARRIVE), 12)}}>
        <span style={chip(INK)}>TALIAN NSRC 997</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: PT + SH + 206, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(T, 1.6, 2.0)}}>TANGKAPAN SKRIN SEMAKMULE.RMP.GOV.MY, 18 NOV</div>
    </div>
  );
};
