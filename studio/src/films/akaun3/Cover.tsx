import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover C (typographic, 0.5 s, front). The claim is a question with a DAKWAAN TULAR tag (Fable MUST 1).
// Everything below y 570 so the series luggage tag (top right, y ~340-560) never covers a word.
export const Akaun3Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 360, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    <div style={{position: 'absolute', left: 72, top: 600, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: BRAND.accent, border: `2px solid ${BRAND.accent}`, padding: '6px 14px'}}>{COVER.tag}</div>
    <div style={{position: 'absolute', left: 56, top: 680, fontFamily: SANS, fontWeight: 800, fontSize: 196, lineHeight: '206px', letterSpacing: -9, color: BRAND.accent, whiteSpace: 'nowrap'}}>{COVER.big}</div>
    <div style={{position: 'absolute', left: 72, top: 910, fontFamily: SANS, fontWeight: 800, fontSize: 74, lineHeight: '84px', letterSpacing: -2.4, color: C.ink, whiteSpace: 'nowrap'}}>{COVER.line1}</div>
    <div style={{position: 'absolute', left: 72, top: 994, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 74, lineHeight: '84px', letterSpacing: -2.4, color: C.ink}}>{COVER.line2}</div>
    <div style={{position: 'absolute', left: 72, top: 1190, width: 860, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 72, top: 1316, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{COVER.credit}</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
