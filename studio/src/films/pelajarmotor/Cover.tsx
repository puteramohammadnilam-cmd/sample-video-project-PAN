import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover (0.5 s, at the front), inside the 3:4 crop. No photo (minors): the number is the picture.
export const PelajarCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 60, top: 440, fontFamily: SANS, fontWeight: 800, fontSize: 380, lineHeight: '380px', letterSpacing: -16, color: BRAND.accent}}>304</div>
    <div style={{position: 'absolute', left: 72, top: 880, width: 936, fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '86px', letterSpacing: -2.5, color: C.ink, whiteSpace: 'nowrap'}}>
      {COVER.title[0]}
      <br />
      {COVER.title[1]}
      <br />
      <span style={{color: BRAND.accent}}>{COVER.hotWord}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1180, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 42, lineHeight: '52px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1450, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
