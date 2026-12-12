import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, blurFor, prog, speedOf} from '../../lib/motion';
import {DirBlur} from '../../components/motion/DirBlur';
import {PAGE_H, PAGE_W} from './Plate';
import {Q6} from './data';

// Hero artifact: Act 730 p29 above p30 stitched into ONE tall paper, read by one slow scroll (p30 s.29(2)(A)(B) up to p29 s.28(3)(a)(b)).
// Crop x 250..1300 of the 1549 px pages, shown 850 px wide. Underline boxes are in stitched source pixels (measured from the PNGs).
export const FRAME_W = 850;
export const FRAME_H = 550;
const CROP_X = 250;
const CROP_W = 1050;
const K = FRAME_W / CROP_W;
const P30 = PAGE_H; // p30 starts here in the stitched paper
export const TOP_A = P30 + 1272; // view top while reading s.29(2)
export const TOP_B = 950; // view top while reading s.28(3)

type Mark = {x0: number; x1: number; y0: number; y1: number};
const M = {
  corp30: {x0: 668, x1: 985, y0: P30 + 1589, y1: P30 + 1622}, // dua ratus ribu ringgit
  person30: {x0: 836, x1: 1193, y0: P30 + 1796, y1: P30 + 1829}, // satu ratus ribu ringgit
  years30: {x0: 1128, x1: 1278, y0: P30 + 1838, y1: P30 + 1871}, // tiga tahun
  corp29: {x0: 666, x1: 900, y0: 1093, y1: 1126}, // lima juta ringgit (para a)
  person29: {x0: 788, x1: 1012, y0: 1300, y1: 1333}, // satu juta ringgit
  years29: {x0: 929, x1: 1081, y0: 1342, y1: 1375}, // tiga tahun (para b)
};

const Under: React.FC<{m: Mark; k: number}> = ({m, k}) => (
  <>
    <div style={{position: 'absolute', left: m.x0 - 6, top: m.y0 - 2, width: (m.x1 - m.x0 + 12) * k, height: m.y1 - m.y0 + 4, background: BRAND.accent, mixBlendMode: 'multiply', opacity: 0.4}} />
    <div style={{position: 'absolute', left: m.x0 - 6, top: m.y1 + 1, width: (m.x1 - m.x0 + 12) * k, height: 7, background: BRAND.accent}} />
  </>
);

/** Where the view is (stitched source px) at time t; scroll runs s0..s1 (seconds). */
export const viewTop = (t: number, s0: number, s1: number): number => TOP_A + (TOP_B - TOP_A) * prog(t, s0, s1, CAMERA);

export const Paper: React.FC<{t: number; top: number; o: number; scroll: {s0: number; s1: number}; marks: number[]; fps: number}> = ({t, top, o, scroll, marks, fps}) => {
  const vt = viewTop(t, scroll.s0, scroll.s1);
  const blur = blurFor(speedOf((x) => viewTop(x, scroll.s0, scroll.s1) * K, t, fps), fps);
  const mk = (i: number) => prog(t, marks[i], marks[i] + 0.7);
  return (
    <div style={{position: 'absolute', left: 64, top, width: FRAME_W, opacity: o, transform: `translateY(${(1 - o) * 40}px)`}}>
      <div style={{position: 'relative', width: FRAME_W, height: FRAME_H, background: '#fff', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <DirBlur y={blur} style={{position: 'absolute', left: 0, top: 0}}>
          <div style={{position: 'relative', width: PAGE_W, height: PAGE_H * 2, transformOrigin: '0 0', transform: `translate(${-CROP_X * K}px, ${-vt * K}px) scale(${K})`}}>
            <Img src={staticFile('fokus/halal/akta730_p29.png')} style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: PAGE_H}} />
            <Img src={staticFile('fokus/halal/akta730_p30.png')} style={{position: 'absolute', left: 0, top: P30, width: PAGE_W, height: PAGE_H}} />
            {/* (B) runs onto the next page: fade the cut line into the paper */}
            <div style={{position: 'absolute', left: 0, top: P30 + 1872, width: PAGE_W, height: PAGE_H - 1872, background: 'linear-gradient(rgba(255,255,255,0) 0, #fff 12%)'}} />
            <Under m={M.corp30} k={mk(0)} />
            <Under m={M.person30} k={mk(1)} />
            <Under m={M.years30} k={mk(2)} />
            <Under m={M.corp29} k={mk(3)} />
            <Under m={M.person29} k={mk(4)} />
            <Under m={M.years29} k={mk(5)} />
          </div>
        </DirBlur>
        <div style={{position: 'absolute', left: 0, top: 0, width: FRAME_W, height: 46, background: 'linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0))'}} />
      </div>
    </div>
  );
};

const fmt = (v: number, done: boolean): string => {
  if (v < 1e6) return `RM${Math.round(v / 1000) * 1000 >= 1e6 ? '1.0 juta' : (Math.round(v / 1000) * 1000).toLocaleString('en-US')}`;
  return done ? `RM${Math.round(v / 1e6)} juta` : `RM${(v / 1e6).toFixed(1)} juta`;
};

/** The current corporate ceiling, pinned left of the scrolling paper and rolling with it. */
export const Rolling: React.FC<{t: number; top: number; o: number; scroll: {s0: number; s1: number}}> = ({t, top, o, scroll}) => {
  // Only the two ceilings in the law are ever shown: RM200,000 swaps to RM5 juta mid-scroll (a fade, never in-between amounts).
  const s = prog(t, scroll.s0, scroll.s1, CAMERA);
  const second = s >= 0.5;
  const v = second ? 5000000 : 200000;
  const swap = second ? prog(s, 0.5, 0.65) : 1 - prog(s, 0.35, 0.5);
  return (
    <div style={{position: 'absolute', left: 64, top, opacity: o, display: 'flex', alignItems: 'center', gap: 24}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.mid, width: 200}}>{Q6.rollLabel}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -2.5, color: BRAND.accent, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', opacity: swap}}>{fmt(v, second)}</div>
    </div>
  );
};
