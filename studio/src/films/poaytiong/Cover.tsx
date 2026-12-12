import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';
import {Dial} from './Dial';

// Cover (0.5 s, at the front), inside the 3:4 crop (y 240 to 1680): the Friday dial with the closed window filled, then the question. No person.
export const PoayTiongCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, #151514 0px, #151514 26px, #0a0a09 26px, #0a0a09 32px)', opacity: 0.9}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 120, top: 530, width: 440}}>
      <Dial size={440} k={1} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1000, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 64, top: 1060, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '104px', letterSpacing: -3, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent, fontSize: 124, lineHeight: '132px', letterSpacing: -4}}>{COVER.title[1]}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1370, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
