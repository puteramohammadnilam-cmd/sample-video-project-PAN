import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BlenderShot, useShotAnchor} from '../../components/blender/BlenderShot';
import {ARRIVE, prog} from '../../lib/motion';
import {MONO, SANS} from '../../lib/fonts';
import {BRAND, C} from '../../lib/theme';
import kl118 from '../../../public/blender/kl118/anchors.json';

// Pilot for the Blender bridge (16 Oct 2026, test only, not for posting). Real KL from OpenStreetMap: tagged heights,
// Merdeka 118 in its mapped tiers, rendered by tools/blender/city.py with mode shot:kl118. Pins ride Blender anchors.
// Heights: Merdeka 118 678.9 m, Petronas Towers 451.9 m (CTBUH; OSM tags 678.9 and 452). 678.9 - 451.9 = 227.0 m.
//   Blender -b --factory-startup -P tools/blender/city.py -- research/geo/blender/kl118_osm.json \
//     research/geo/blender/_frames/kl118 shot:kl118 645604854 cam=-200,-1600,250,-100,-1400,150 look=300,400,330 \
//     m118_452:645604854:451.9 petronas:137396373          (env PAKSI_SECONDS=9)

export const BLENDER_PILOT_S = 9;
const AMBER = BRAND.accent;
const T = {petronas: [2.0, 2.7], level: [3.6, 4.6], bracket: [4.9, 5.8], gap: [5.6, 6.3]} as const;

const Headline: React.FC = () => (
  <div style={{position: 'absolute', left: 64, top: 150, right: 64, color: C.ink}}>
    <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.mid}}>KUALA LUMPUR</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 60, lineHeight: 1.1, marginTop: 18}}>Merdeka 118 lebih tinggi</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 128, lineHeight: 1, color: AMBER, letterSpacing: -2}}>227 meter</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: 1.15, marginTop: 6}}>daripada Menara Berkembar Petronas</div>
  </div>
);

const Dot: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <div style={{position: 'absolute', left: x - 10, top: y - 10, width: 20, height: 20, borderRadius: '50%', background: AMBER, boxShadow: `0 0 22px ${AMBER}`, transform: `scale(${k})`}} />
);

/** Pin locked to a Blender anchor: dot on the point, leader out (up or right), label at the leader's end. */
const Pin: React.FC<{anchor: string; name: string; value: string; k: number; side: 'up' | 'right'; dx?: number}> = ({anchor, name, value, k, side, dx = 0}) => {
  const a = useShotAnchor(anchor);
  if (!a.visible || k <= 0) return null;
  const lead = 80 * k;
  const up = side === 'up';
  return (
    <>
      <Dot x={a.x} y={a.y} k={k} />
      <div style={up ? {position: 'absolute', left: a.x - 1.5, top: a.y - 14 - lead, width: 3, height: lead, background: C.ink} : {position: 'absolute', left: a.x + 14, top: a.y - 1.5, width: lead, height: 3, background: C.ink}} />
      <div style={{position: 'absolute', left: up ? a.x + dx : a.x + 104, top: up ? a.y - 214 : a.y - 52, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 500, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.72)', padding: '2px 10px', display: 'inline-block'}}>{name}</div>
        <div style={{fontFamily: SANS, fontSize: 56, fontWeight: 800, color: AMBER, lineHeight: 1.1, padding: '0 10px'}}>{value}</div>
      </div>
    </>
  );
};

/** Dashed line at Petronas' height, carried from its tip to the same height on Merdeka 118 (drawn tip first). */
const LevelLine: React.FC<{p: number}> = ({p}) => {
  const from = useShotAnchor('petronas');
  const to = useShotAnchor('m118_452');
  if (p <= 0) return null;
  const x = from.x + (to.x - from.x) * p;
  const y = from.y + (to.y - from.y) * p;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <line x1={from.x} y1={from.y} x2={x} y2={y} stroke={C.ink} strokeWidth={3} strokeDasharray="12 10" />
      {p >= 1 ? <line x1={to.x - 26} y1={to.y} x2={to.x + 26} y2={to.y} stroke={AMBER} strokeWidth={5} /> : null}
    </svg>
  );
};

/** Bracket beside Merdeka 118 from Petronas' height up to its tip, then the gap figure. */
const Gap: React.FC<{p: number; k: number}> = ({p, k}) => {
  const low = useShotAnchor('m118_452');
  const top = useShotAnchor('hero_top');
  if (p <= 0) return null;
  const x = Math.min(low.x, top.x) - 62;
  const yTop = low.y + (top.y - low.y) * p;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${x + 18} ${low.y} H ${x} V ${yTop}${p >= 1 ? ` H ${x + 18}` : ''}`} fill="none" stroke={AMBER} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', right: 1080 - x + 18, top: (low.y + top.y) / 2 - 50, textAlign: 'right', opacity: k, transform: `translateX(${(1 - k) * -16}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>LEBIH TINGGI</div>
        <div style={{fontFamily: SANS, fontSize: 64, fontWeight: 800, color: AMBER, lineHeight: 1}}>227 m</div>
      </div>
    </>
  );
};

const Overlay: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 520, background: 'linear-gradient(to bottom, rgba(5,5,5,0), rgba(5,5,5,0.85))'}} />
      <Headline />
      <LevelLine p={prog(t, ...T.level, ARRIVE)} />
      <Gap p={prog(t, ...T.bracket, ARRIVE)} k={prog(t, ...T.gap, ARRIVE)} />
      <Pin anchor="hero_top" name="MERDEKA 118" value="678.9 m" k={1} side="right" />
      <Pin anchor="petronas" name="MENARA PETRONAS" value="451.9 m" k={prog(t, ...T.petronas, ARRIVE)} side="up" dx={-200} />
      <div style={{position: 'absolute', left: 52, top: 1630, padding: '8px 12px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontSize: 18, letterSpacing: 1, lineHeight: 1.6, color: C.mid}}>
        <span style={{color: C.bg, background: C.mid, padding: '1px 8px', marginRight: 12}}>ILUSTRASI 3D</span>
        BANGUNAN DARIPADA DATA OPENSTREETMAP
        <br />
        KETINGGIAN: CTBUH
      </div>
    </AbsoluteFill>
  );
};

export const BlenderPilot: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <BlenderShot shot="kl118" data={kl118}>
      <Overlay />
    </BlenderShot>
  </AbsoluteFill>
);
