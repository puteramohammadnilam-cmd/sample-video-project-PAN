import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';
import {hatchStyle} from './Hatch';

// Cover (0.5 s, at the front), inside the 3:4 crop (y 240 to 1680). The hatched RM900 juta block is the topic; the solid strip is what already arrived.
export const Sabah900Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 72, top: 520, width: 936, height: 380, ...hatchStyle(0)}} />
    <div style={{position: 'absolute', left: 72, top: 900, width: 374, height: 92, background: BRAND.accent}} />
    <div style={{position: 'absolute', left: 72, top: 1020, width: 936, fontFamily: SANS, fontWeight: 800, fontSize: 118, lineHeight: '122px', letterSpacing: -4, color: C.ink}}>
      <span style={{color: BRAND.accent}}>{COVER.title[0]}</span>
      <br />
      {COVER.title[1]}
    </div>
    <div style={{position: 'absolute', left: 72, top: 1330, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 50, lineHeight: '60px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1450, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
