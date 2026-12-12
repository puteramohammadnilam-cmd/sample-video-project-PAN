import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';
import {Ballot} from './Paper';

// Cover (0.5 s, at the front), inside the 3:4 crop (y 240 to 1680). Three paper ballots; the MAJLIS one is lifted and tilted away. No politician.
export const PbtCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 350, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 40, top: 520, width: 1000, height: 450, background: 'linear-gradient(180deg, #1c1a16, #12110e)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.06)'}} />
    <div style={{position: 'absolute', left: 70, top: 600, transform: 'scale(0.8)', transformOrigin: '0 0'}}><Ballot word="PARLIMEN" tilt={-3} dim /></div>
    <div style={{position: 'absolute', left: 300, top: 590, transform: 'scale(0.8)', transformOrigin: '0 0'}}><Ballot word="DUN" tilt={1.5} dim /></div>
    <div style={{position: 'absolute', left: 560, top: 540, transform: 'scale(1.5)', transformOrigin: '0 0', outline: `5px solid ${BRAND.accent}`, outlineOffset: 0}}><Ballot word="MAJLIS" tilt={0} lift={1} /></div>
    <div style={{position: 'absolute', left: 72, top: 990, width: 936, fontFamily: SANS, fontWeight: 800, fontSize: 112, lineHeight: '116px', letterSpacing: -4, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent}}>{COVER.title[1]}</span>
      <br />
      {COVER.title[2]}
    </div>
    <div style={{position: 'absolute', left: 72, top: 1360, width: 880, fontFamily: SANS, fontWeight: 600, fontSize: 50, lineHeight: '60px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1490, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
