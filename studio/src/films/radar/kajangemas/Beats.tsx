import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

// RADAR kedai emas dirompak, Bandar Teknologi Kajang (28 Nov 2026). Facts: research/radar_kajangemas_facts.md.
// Plan + advisor: research/plan_kajangemas*.md. Hero, NEW family "CCTV timecode strip": the real CCTV still (Kosmo
// screenshot, top half, no bystander) over a 30-second strip read from the CCTV per Kosmo, then the police report time.

export const BTK: [number, number] = [2.96921, 101.82338];

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 820;

export const STRIP = {cctvAt: 0.2, rollFrom: 1.2, rollTo: 4.2, reportAt: 5.6, noteAt: 7.0};
export const HERO_S = 10.4;

/** Timecode string for seconds after 2.21.00 pm. */
const tc = (s: number) => `2:21:${String(Math.min(30, Math.floor(s))).padStart(2, '0')} PTG`;

export const Strip: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.45, 0.35);
  if (k <= 0) return null;
  const img = prog(T, STRIP.cctvAt, STRIP.cctvAt + 0.5, ARRIVE);
  const roll = prog(T, STRIP.rollFrom, STRIP.rollTo, CAMERA);
  const rep = prog(T, STRIP.reportAt, STRIP.reportAt + 0.5, ARRIVE);
  const note = prog(T, STRIP.noteAt, STRIP.noteAt + 0.5, ARRIVE);
  const push = 1 + 0.05 * prog(T, 0, HERO_S, CAMERA);
  const barY = 910;
  const IMG_H = 350;
  const x30 = X + W * 0.62; // 30 s mark; the report (2 min later) sits beyond a break, not to scale
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>RAKAMAN CCTV, IKUT KOSMO</div>
      <div style={{position: 'absolute', left: X, top: 462, width: W, height: IMG_H, overflow: 'hidden', opacity: img, border: '2px solid #2A2A28', boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile('radar/kajangemas_img/cctv.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 72%', transform: `scale(${push})`, transformOrigin: '62% 60%'}} />
        <div style={{position: 'absolute', left: 14, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, background: 'rgba(5,5,5,0.72)', padding: '2px 10px'}}>{tc(roll * 30)}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 462 + IMG_H + 8, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, opacity: img}}>RAKAMAN CCTV TULAR, VIA KOSMO. PAPAN TANDA DIKABURKAN</div>
      {/* the strip */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={X} y={barY} width={x30 - X} height={18} fill="#2A2A28" />
        <rect x={X} y={barY} width={(x30 - X) * roll} height={18} fill={AMBER} />
        <line x1={X} y1={barY - 14} x2={X} y2={barY + 32} stroke={INK} strokeWidth={3} />
        <line x1={x30} y1={barY - 14} x2={x30} y2={barY + 32} stroke={INK} strokeWidth={3} opacity={roll > 0.98 ? 1 : 0.35} />
        <text x={x30 + 26} y={barY + 22} fill="#8C8C88" opacity={rep} style={{fontFamily: MONO, fontWeight: 700, fontSize: 30}}>//</text>
        <line x1={x30 + 80} y1={barY + 9} x2={X + W - 20} y2={barY + 9} stroke="#8C8C88" strokeWidth={3} strokeDasharray="10 9" opacity={rep} />
        <circle cx={X + W - 20} cy={barY + 9} r={11} fill={INK} opacity={rep} />
      </svg>
      <div style={{position: 'absolute', left: X, top: barY + 44, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>2.21 PTG<br /><span style={{color: LBL}}>MELURU MASUK</span></div>
      <div style={{position: 'absolute', left: x30 - 70, top: barY - 52, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: AMBER, opacity: roll > 0.98 ? 1 : 0.25}}>~30 SAAT</div>
      <div style={{position: 'absolute', left: x30 - 60, top: barY + 44, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: roll > 0.98 ? 1 : 0.3}}>KELUAR</div>
      <div style={{position: 'absolute', right: 1080 - (X + W) - 8, top: barY + 44, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: rep}}>2.23 PTG<br /><span style={{color: LBL}}>LAPORAN POLIS DITERIMA</span></div>
      <div style={{position: 'absolute', left: X, top: barY + 112, width: W, opacity: note}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, lineHeight: 1.3, letterSpacing: 1, color: LBL}}>MASUK, KELUAR: IKUT CCTV (KOSMO). LAPORAN: IKUT POLIS. JARAK TIDAK IKUT SKALA.</div>
      </div>
    </div>
  );
};
