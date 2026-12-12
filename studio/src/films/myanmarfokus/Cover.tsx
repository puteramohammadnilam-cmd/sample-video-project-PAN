import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover (0.5 s, at the front), inside the 3:4 crop (y 240 to 1680). Topic photo: the PM in the Dewan, 24 Nov.
export const MyanmarCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 72, top: 430, width: 936, height: 520, overflow: 'hidden', border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
      <Img src={staticFile(COVER.photo)} style={{width: 936, height: 520, objectFit: 'cover', objectPosition: '50% 35%'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 55%, rgba(5,5,5,0.7) 100%)'}} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 982, width: 936, fontFamily: SANS, fontWeight: 800, fontSize: 86, lineHeight: '94px', letterSpacing: -3, color: C.ink, whiteSpace: 'nowrap'}}>
      {COVER.title[0]}
      <br />
      {COVER.title[1]}
      <br />
      <span style={{color: BRAND.accent}}>{COVER.hotWord}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1290, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: '54px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1450, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
