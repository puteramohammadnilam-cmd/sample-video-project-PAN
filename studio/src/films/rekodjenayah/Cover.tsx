import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover B (0.5 s, at the front), inside the 3:4 crop: bill title page blurred behind, "2 TAHUN" is the picture.
export const RekodCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Img src={staticFile('rekodjenayah/bill_p1.png')} style={{position: 'absolute', left: 120, top: 180, width: 1000, height: 1415, transform: 'rotate(4deg)', filter: 'blur(6px) brightness(0.32)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 960, padding: '4px 14px', border: `3px solid ${BRAND.accent}`, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: BRAND.accent}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 56, top: 500, whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 228, lineHeight: '236px', letterSpacing: -9, color: BRAND.accent}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 72, top: 770, width: 936, whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: '76px', letterSpacing: -2, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent}}>{COVER.title[1]}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1450, width: 880, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
