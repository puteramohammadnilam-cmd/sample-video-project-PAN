import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover (0.5 s, at the front), inside the central 3:4 crop (y 240 to 1680). Topic photo: real Esri imagery with the true-scale 79,400 acre square.
const S = 0.66; // screen px per texture px (19.07 m each)
const SQ = {x: 30 * S, y: 20 * S, n: 940 * S};
const SPLIT = SQ.n * (40800 / 79400);
export const BPahangCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 700, overflow: 'hidden'}}>
      <Img src={staticFile('bpahang/kuantan.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1887 * S, height: 1899 * S, filter: 'brightness(0.9) contrast(1.05)'}} />
      <div style={{position: 'absolute', left: SQ.x, top: SQ.y, width: SPLIT, height: SQ.n, background: 'rgba(255,176,0,0.3)'}} />
      <div style={{position: 'absolute', left: SQ.x + SPLIT, top: SQ.y, width: SQ.n - SPLIT, height: SQ.n, background: 'rgba(255,176,0,0.22)'}} />
      <div style={{position: 'absolute', left: SQ.x, top: SQ.y, width: SQ.n, height: SQ.n, boxSizing: 'border-box', border: `5px solid ${BRAND.accent}`}} />
      <div style={{position: 'absolute', left: SQ.x + SPLIT - 2, top: SQ.y, width: 4, height: SQ.n, background: BRAND.accent}} />
      <div style={{position: 'absolute', right: 24, bottom: 20, padding: '8px 16px', background: BRAND.accent, color: BRAND.onAccent, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3}}>{COVER.badge}</div>
    </div>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 12, background: BRAND.accent}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.55) 0%, rgba(5,5,5,0) 14%, rgba(5,5,5,0) 70%, rgba(5,5,5,0.95) 77%, rgba(5,5,5,1) 80%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1062, display: 'flex', alignItems: 'center', gap: 16}}>
      <Img src={staticFile('shared/assets/emblem_pahang_pd.png')} style={{height: 64}} />
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    </div>
    <div style={{position: 'absolute', left: 64, top: 1146, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: '140px', letterSpacing: -5, color: BRAND.accent}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 64, top: 1290, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: '78px', letterSpacing: -2, color: C.ink}}>{COVER.second}</div>
    <div style={{position: 'absolute', left: 72, top: 1392, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '56px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1480, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
