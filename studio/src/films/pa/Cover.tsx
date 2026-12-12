import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover card (0.5 s, at the front), inside the central 3:4 crop (y 240 to 1680). Photo: the real MB clip frame (wide, full width), amber figure big.
const CREDIT = 'FOTO: SIARAN LANGSUNG BELANJAWAN JOHOR 2027';
export const PaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 640, overflow: 'hidden'}}>
      <Img src={staticFile('pa/cover_mb.jpg')} style={{position: 'absolute', left: -150, top: -60, width: 1380, height: 714, filter: 'brightness(0.92) contrast(1.05)'}} />
    </div>
    <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 12, background: BRAND.accent}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.55) 0%, rgba(5,5,5,0) 14%, rgba(5,5,5,0) 48%, rgba(5,5,5,0.95) 61%, rgba(5,5,5,1) 66%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 990, display: 'flex', alignItems: 'center', gap: 16}}>
      <Img src={staticFile('shared/assets/emblem_johor_pd.png')} style={{height: 64}} />
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    </div>
    <div style={{position: 'absolute', left: 64, top: 1080, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: '88px', letterSpacing: -2.6, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent, fontSize: 112, lineHeight: '120px', letterSpacing: -4}}>{COVER.title[1]}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1350, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1440, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{CREDIT}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
