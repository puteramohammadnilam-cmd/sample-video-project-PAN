import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {BgGrid, Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Barrel} from './Barrel';

// Cover card (0.5 s): the drum, the two prices a year apart and the question, inside the central 3:4 crop (y 420 to 1500).
export const TambangCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <BgGrid step={120} color="#10100f" />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 40% at 40% 60%, rgba(255,176,0,0.13), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 540, width: 940, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '92px', letterSpacing: -2.5, color: C.ink}}>
      Harga bahan api jet naik 2 kali ganda.
    </div>
    <div style={{position: 'absolute', left: 58, top: 748, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '100px', letterSpacing: -2.5, whiteSpace: 'nowrap'}}>
      <span style={{background: BRAND.accent, color: C.bg, padding: '0 14px'}}>Tambang macam mana?</span>
    </div>
    <div style={{position: 'absolute', left: 60, top: 920, transform: 'scale(0.98)', transformOrigin: '0 0'}}>
      <Barrel draw={1} fill={0.85} glow={1} />
    </div>
    <div style={{position: 'absolute', left: 470, top: 1000, width: 450}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>SETONG, OKT 2025</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: C.ink}}>US$90</div>
      <div style={{marginTop: 30, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>SETONG, OKT 2026</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1.05, color: BRAND.accent}}>US$188</div>
      <div style={{marginTop: 18, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>DATA EIA AS, PURATA BULANAN</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
