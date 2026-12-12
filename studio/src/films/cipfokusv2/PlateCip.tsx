import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {AMBER} from '../waze/VizA';
import {GateStage} from './Gate3D';

// Backdrop for FOKUS "Skandal Nvidia dan cip Malaysia": real photos in slow continuous motion under the 2D lines, cross-fading at line
// starts. C06 carries the H100 photo blurred and very dim under the one-take 3D set (GateStage), which stays mounted as the top layer for the whole film.

type Seg = {
  from: string;
  src: string | null;
  iw: number;
  ih: number;
  f0: [number, number]; // source pixel kept at the screen focus, start and end
  f1: [number, number];
  s0: number;
  s1: number;
  sy?: number; // screen y of the focus point
  topA: number; // scrim alpha over y 0 to 380
  midA: number; // over the graphics zone y 640 to 1380
  credit?: string;
  tag?: string;
  blur?: number; // px, for backdrops that must not compete with the 3D set
  botA?: number; // scrim alpha from y 1600 down (default 0.82); higher under the 3D set, whose ground is near black
  cy?: number;
};
const JENSEN = 'FOTO: ANDERS EIDESVIK, 30 APRIL 2026 (CC BY-SA 4.0)';
const SEGS: Seg[] = [
  {from: 'C01', src: 'cipfokus/jensen_2026-04_stanford.jpg', iw: 1652, ih: 2200, f0: [826, 900], f1: [826, 880], s0: 0.66, s1: 0.72, sy: 330, topA: 0.08, midA: 0.9, credit: JENSEN, cy: 568},
  {from: 'C02', src: 'cipfokus/nvidia_hq_2018.jpg', iw: 2600, ih: 1590, f0: [1100, 800], f1: [1500, 800], s0: 1.25, s1: 1.3, topA: 0.74, midA: 0.74, credit: 'FOTO: COOLCAESAR (CC BY-SA 4.0)', cy: 1396},
  {from: 'C04', src: 'cipfokus/h100_geekerwan.jpg', iw: 2400, ih: 1350, f0: [1100, 760], f1: [1600, 760], s0: 1.5, s1: 1.5, topA: 0.72, midA: 0.72, credit: 'FOTO: GEEKERWAN (CC BY 3.0)', cy: 1396},
  {from: 'C06', src: 'cipfokus/h100_geekerwan.jpg', iw: 2400, ih: 1350, f0: [1300, 760], f1: [1700, 760], s0: 1.7, s1: 1.7, topA: 0.86, midA: 0.93, botA: 0.95, blur: 28},
  {from: 'C12', src: 'cipfokus/h100_geekerwan.jpg', iw: 2400, ih: 1350, f0: [1700, 760], f1: [1300, 760], s0: 1.5, s1: 1.5, topA: 0.8, midA: 0.8, credit: 'FOTO: GEEKERWAN (CC BY 3.0)', cy: 1396},
  {from: 'C13', src: 'cipfokus/hgx_b200_pokiiri.jpg', iw: 2365, ih: 2400, f0: [1150, 900], f1: [1150, 560], s0: 0.62, s1: 0.8, topA: 0.7, midA: 0.74, tag: 'SERVER NVIDIA HGX B200', credit: 'FOTO: POKIIRI (CC BY-SA 4.0)', cy: 1366},
  {from: 'C15', src: 'cipfokus/h100_geekerwan.jpg', iw: 2400, ih: 1350, f0: [1200, 760], f1: [1000, 760], s0: 1.7, s1: 1.8, topA: 0.8, midA: 0.88, credit: 'FOTO: GEEKERWAN (CC BY 3.0)', cy: 1396},
];
const FADE_S = 0.6;
// The H100 photo has a small logo at its top-left (source x < 240, y < 140): the focus x never goes left of 1000, so with s >= 1.5 it stays out of frame.

export const PlateCip: React.FC = () => {
  const {frame, fps, at, slots} = useBeat();
  const t = frame / fps;
  const fin = slots[slots.length - 1].end / fps;
  const starts = SEGS.map((s, i) => (i === 0 ? 0 : at(s.from) / fps));
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      {SEGS.map((s, i) => {
        if (!s.src) return null;
        const a = starts[i];
        const b = i + 1 < SEGS.length ? starts[i + 1] : fin;
        const o = (i === 0 ? 1 : prog(t, a - FADE_S / 2, a + FADE_S / 2)) * (i + 1 < SEGS.length ? 1 - prog(t, b - FADE_S / 2, b + FADE_S / 2) : 1);
        if (o <= 0) return null;
        const k = prog(t, a - FADE_S, b + FADE_S, CAMERA);
        const fx = s.f0[0] + (s.f1[0] - s.f0[0]) * k;
        const fy = s.f0[1] + (s.f1[1] - s.f0[1]) * k;
        const sc = s.s0 + (s.s1 - s.s0) * k;
        const sy = s.sy ?? 960;
        const A = (v: number) => `rgba(5,5,5,${v})`;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: o}}>
            <Img src={staticFile(s.src)} style={{position: 'absolute', left: W / 2 - fx * sc, top: sy - fy * sc, width: s.iw * sc, height: s.ih * sc, filter: 'grayscale(1) contrast(1.12) brightness(0.88)' + (s.blur ? ` blur(${s.blur}px)` : '')}} />
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, ${A(s.topA)} 0px, ${A(s.topA)} 380px, ${A(s.midA)} 640px, ${A(s.midA)} 1380px, ${A(s.botA ?? 0.82)} 1600px)`}} />
            {s.tag ? (
              <div style={{position: 'absolute', left: 72, top: (s.cy ?? 1396) - 36, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: C.bg, background: AMBER, padding: '2px 10px'}}>{s.tag}</div>
            ) : null}
            {s.credit ? <div style={{position: 'absolute', left: 72, top: s.cy ?? 1396, fontFamily: MONO, fontSize: 22, letterSpacing: 0.5, color: C.mid}}>{s.credit}</div> : null}
          </div>
        );
      })}
      <GateStage />
    </div>
  );
};
