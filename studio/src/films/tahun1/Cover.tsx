import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover (0.5 s, front), typographic, inside the 3:4 crop. No children's photos: the year is the picture.
// Everything below y 570 so the series luggage tag (top right, y ~340-560) never covers a word.
export const Tahun1Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 72, top: 950, fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: '92px', letterSpacing: -2.6, color: C.ink, whiteSpace: 'nowrap'}}>{COVER.top}</div>
    <div style={{position: 'absolute', left: 58, top: 570, fontFamily: SANS, fontWeight: 800, fontSize: 340, lineHeight: '350px', letterSpacing: -14, color: BRAND.accent}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 72, top: 1062, fontFamily: SANS, fontWeight: 800, fontSize: 86, lineHeight: '96px', letterSpacing: -2.6, color: C.ink, whiteSpace: 'nowrap'}}>{COVER.line}</div>
    <div style={{position: 'absolute', left: 72, top: 1196, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1340, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
