import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover (0.5 s, at the front), inside the 3:4 crop (y 240 to 1680). Photo: the real totals of Bersama's own Johor statement.
export const BersamaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 600, overflow: 'hidden', background: '#ece6d8'}}>
      <Img src={staticFile('bersama/johor_p5.png')} style={{position: 'absolute', left: -10, top: -850, width: 1100, height: 1556}} />
    </div>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 12, background: BRAND.accent}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.5) 0%, rgba(5,5,5,0) 14%, rgba(5,5,5,0) 50%, rgba(5,5,5,0.95) 61%, rgba(5,5,5,1) 66%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1000, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 64, top: 1070, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: '96px', letterSpacing: -3, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent, fontSize: 108, lineHeight: '116px', letterSpacing: -4}}>{COVER.title[1]}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1340, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 52, lineHeight: '62px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1450, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
