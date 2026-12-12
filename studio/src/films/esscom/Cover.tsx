import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER, PHOTO} from './data';

// Cover card (0.5 s, at the front), v2: full-bleed court photo (no letterbox), the combined suit figure big, the attributed
// claim as a plain sentence with "kata" (no quote marks around a paraphrase), and where and when. Inside the 3:4 crop
// (y 240 to 1680) and above y 1550.
export const EsscomCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Img src={staticFile(PHOTO.file)} style={{position: 'absolute', left: -760, top: 0, width: 2600, height: 1733, objectFit: 'cover', filter: 'brightness(0.85)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.05) 16%, rgba(5,5,5,0.1) 30%, rgba(5,5,5,0.88) 44%, rgba(5,5,5,0.97) 58%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 790, fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
    {COVER.big.map((line, i) => (
      <div key={line} style={{position: 'absolute', left: 64, top: 840 + i * 110, fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: '110px', letterSpacing: -3.2, color: BRAND.accent, whiteSpace: 'nowrap'}}>{line}</div>
    ))}
    <div style={{position: 'absolute', left: 64, top: 1080, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '74px', letterSpacing: -1.8, color: C.ink}}>{COVER.line}</div>
    <div style={{position: 'absolute', left: 68, top: 1320, width: 860, fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '50px', color: '#D9D6CE'}}>{COVER.sub}</div>
    <div style={{position: 'absolute', left: 68, top: 1452, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>FOTO: CEPHOTO, UWE ARANAS, WIKIMEDIA COMMONS</div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
