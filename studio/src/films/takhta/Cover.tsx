import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {HOOK, LABELS} from './data';

// Cover card (0.5 s), everything inside the 3:4 band y 420 to 1500.
export const TakhtaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 38% at 50% 50%, rgba(255,176,0,0.10), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 64, top: 470, display: 'flex', alignItems: 'center', gap: 24}}>
      <Img src={staticFile('shared/assets/emblem_negeri_sembilan_pd.png')} style={{height: 260, width: 'auto'}} />
      <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>{HOOK.kicker}</span>
    </div>
    <div style={{position: 'absolute', left: 64, top: 800, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '102px', letterSpacing: -2.5, color: C.ink}}>
      {LABELS.coverTitle1}
      <br />
      {LABELS.coverTitle2}
    </div>
    <div style={{position: 'absolute', left: 64, top: 1100, background: BRAND.accent, color: BRAND.onAccent, fontFamily: MONO, fontWeight: 500, fontSize: 36, letterSpacing: 3, padding: '16px 26px'}}>{LABELS.coverBox}</div>
    <div style={{position: 'absolute', left: 64, top: 1210, width: 760, height: 2, background: C.line}} />
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
