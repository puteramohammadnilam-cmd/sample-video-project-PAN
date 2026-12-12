import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover card (0.5 s, at the front): the hall under a dark lower half, inside the central 3:4 crop (y 240 to 1680).
export const KlscahCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Img src={staticFile('fokus/klscah/hall2.jpg')} style={{position: 'absolute', left: -1300, top: 0, width: 3900, height: 1920, objectFit: 'cover', filter: 'brightness(0.9)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.5) 0%, rgba(5,5,5,0) 22%, rgba(5,5,5,0.15) 40%, rgba(5,5,5,0.85) 56%, rgba(5,5,5,0.97) 72%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 860, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 64, top: 920, fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: '210px', letterSpacing: -7, color: BRAND.accent}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 72, top: 1180, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '56px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
