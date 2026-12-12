import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';
import {PriceTag} from './SceneHook';

// Cover card (0.5 s, at the front), inside the central 3:4 crop (y 240 to 1680). Photo: Codex key plate with the RM5,000 price tag (ilustrasi, AI).
export const PkjCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 64, top: 330, width: 952, height: 600, overflow: 'hidden'}}>
      <Img src={staticFile('pkj/gen/key.png')} style={{position: 'absolute', left: 0, top: -930, width: 952, height: 1692, filter: 'brightness(0.95)'}} />
      <div style={{position: 'absolute', left: 120, top: 150}}>
        <PriceTag s={1.1} swing={-9} />
      </div>
    </div>
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.5) 0%, rgba(5,5,5,0) 16%, rgba(5,5,5,0) 45%, rgba(5,5,5,0.9) 58%, rgba(5,5,5,1) 66%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 960, display: 'flex', alignItems: 'center', gap: 16}}>
      <Img src={staticFile('shared/assets/emblem_johor_pd.png')} style={{height: 64}} />
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    </div>
    <div style={{position: 'absolute', left: 64, top: 1050, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '92px', letterSpacing: -2.8, color: C.ink}}>
      {COVER.title[0]}
      <br />
      <span style={{color: BRAND.accent}}>{COVER.title[1]}</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1290, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1420, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
