import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {BgGrid, Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {MedCard} from './Card';
import {CARD} from './data';

// Cover card (0.5 s, at the front): the card, the price range and the question, inside the central 3:4 crop (y 420 to 1500).
export const MediasasCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <BgGrid step={120} color="#10100f" />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 40% at 40% 62%, rgba(255,176,0,0.13), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 470, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: C.mid}}>MEDIASAS, JANUARI 2027</div>
    <div style={{position: 'absolute', left: 66, top: 520, fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '108px', letterSpacing: -3, color: BRAND.accent, whiteSpace: 'nowrap'}}>RM60 hingga RM550</div>
    <div style={{position: 'absolute', left: 72, top: 640, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '72px', letterSpacing: -1.5, color: C.ink}}>sebulan.</div>
    <div style={{position: 'absolute', left: 58, top: 742, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '100px', letterSpacing: -2.5, whiteSpace: 'nowrap'}}>
      <span style={{background: BRAND.accent, color: C.bg, padding: '0 14px'}}>Apa yang dilindungi?</span>
    </div>
    <MedCard flip={0} age60={0} rowK={[0, 0, 0]} left={120} top={930} scale={0.86} tilt={-4} small />
    <div style={{position: 'absolute', left: 72, top: 1440, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>{CARD.honesty}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
