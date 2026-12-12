// RADAR depoh minyak Bukit Mertajam (15 Nov 2026), the two story scenes. Somber, calm: no weapon drawn, no victim picture.
// 1. Photo: the real scene photo Bernama ran (credit "Ihsan Orang Awam"): police working under floodlights beside the
//    storage tanks after the shooting. The police vehicle's plate is blurred by PAKSI. A slow push-in toward the tanks.
// 2. Board: what a witness says (Kosmo, Utusan) against what the police say (Bernama), each with its own source chip, the
//    police row last and in amber. The quarrel line is the witness's, never the police's.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DARK = '#050505';
const W = 856; // content width from X0
const at = (s: number, a: number, d = 0.35) => prog(s, a, a + d, ARRIVE);

// ---------- 1. the real photo ----------
const PH = {w: W, h: Math.round((W * 694) / 1110), top: 452}; // 856 x 535, ends y 987
export const PHOTO_AT = {line: 0.3, push: 0};
export const Photo: React.FC<{s: number; dur: number}> = ({s, dur}) => {
  const push = 1 + 0.06 * prog(s, 0, dur, (x) => x);
  return (
    <>
      {/* the kicker stays short: right of x 840 above y 480 belongs to the series tag chip */}
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, opacity: at(s, 0)}}>LOKASI KEJADIAN</div>
      <div style={{position: 'absolute', left: X0, top: PH.top, width: PH.w, height: PH.h, overflow: 'hidden', border: `2px solid ${INK}`, ...rise(at(s, 0, 0.4), 18)}}>
        <Img src={staticFile('radar/depot/scene.jpg')} style={{width: PH.w, height: PH.h, objectFit: 'cover', transformOrigin: '35% 40%', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', left: 12, bottom: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0, color: INK, background: 'rgba(5,5,5,0.78)', padding: '5px 10px'}}>FOTO: IHSAN ORANG AWAM VIA BERNAMA. PLAT DIKABURKAN PAKSI</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: PH.top + PH.h + 16, width: W, ...said(42), ...rise(at(s, PHOTO_AT.line))}}>Polis di depoh ini selepas kejadian.</div>
    </>
  );
};

// ---------- 2. witness against police ----------
export const BOARD_AT = {saksi: 0.2, note: 1.6, polis: 3.7, law: 5.2};
const Chip: React.FC<{text: string; amber?: boolean}> = ({text, amber}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 4, padding: '6px 16px 4px', marginRight: 16, color: amber ? DARK : INK, background: amber ? AMBER : 'transparent', border: `2px solid ${amber ? AMBER : INK}`}}>{text}</span>
);
const Row: React.FC<{top: number; k: number; chip: React.ReactNode; who: string; children: React.ReactNode}> = ({top, k, chip, who, children}) => (
  <div style={{position: 'absolute', left: X0, top, width: W, ...rise(k, 16)}}>
    <div style={{display: 'flex', alignItems: 'center'}}>
      {chip}
      <span style={{...kick, fontSize: 24}}>{who}</span>
    </div>
    {children}
  </div>
);
export const Board: React.FC<{s: number}> = ({s}) => {
  const rule = at(s, BOARD_AT.polis - 0.25);
  return (
    <>
      {/* rows start below y 480 so the long source kickers clear the series tag chip */}
      <Row top={492} k={at(s, BOARD_AT.saksi)} chip={<Chip text="SAKSI" />} who="RAKAN SEKERJA, KEPADA KOSMO DAN UTUSAN">
        <div style={{...said(52), marginTop: 18}}>Suspek beritahu dia ada bergaduh dengan mangsa.</div>
        <div style={{...said(36), color: LBL, marginTop: 14, ...rise(at(s, BOARD_AT.note), 10)}}>Kali pertama mereka bergaduh, kata saksi.</div>
      </Row>
      <div style={{position: 'absolute', left: X0, top: 782, width: W * rule, height: 2, background: LBL}} />
      <Row top={812} k={at(s, BOARD_AT.polis)} chip={<Chip text="POLIS" amber />} who="KETUA POLIS PULAU PINANG, KEPADA BERNAMA">
        <div style={{...said(52), color: AMBER, marginTop: 18}}>Polis giat kesan suspek.</div>
        <div style={{...said(36), marginTop: 14, ...rise(at(s, BOARD_AT.law), 10)}}>Disiasat bawah Seksyen 302, iaitu bunuh.</div>
      </Row>
    </>
  );
};
