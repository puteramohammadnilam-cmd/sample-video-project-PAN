import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {BgGrid, Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// Cover card (0.5 s, at the front): the question over the portal's search screen, inside the central 3:4 crop.
export const HalalCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <BgGrid step={120} color="#10100f" />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 40% at 40% 62%, rgba(255,176,0,0.13), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 470, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: BRAND.accent}}>FOKUS HALAL</div>
    <div style={{position: 'absolute', left: 66, top: 530, fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: '110px', letterSpacing: -3, color: C.ink}}>LOGO HALAL:</div>
    <div style={{position: 'absolute', left: 66, top: 650, width: 940, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '98px', letterSpacing: -2.5, color: C.ink}}>
      MACAM MANA NAK TAHU IA{' '}
      <span style={{background: BRAND.accent, color: C.bg, padding: '0 14px'}}>SAH?</span>
    </div>
    <div style={{position: 'absolute', left: 60, top: 1010, width: 960, height: 260, overflow: 'hidden', border: `3px solid ${BRAND.accent}`, boxSizing: 'content-box'}}>
      <Img src={staticFile('fokus/halal/jakim_portal.png')} style={{position: 'absolute', left: 0, top: 0, width: 1568, height: 200, transformOrigin: '0 0', transform: 'translate(-560px, -10px) scale(1.3)', filter: 'brightness(0.7)'}} />
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
