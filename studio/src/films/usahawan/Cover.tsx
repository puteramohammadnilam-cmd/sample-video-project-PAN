import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {COVER} from './data';

// Cover card (0.5 s, at the front), inside the central 3:4 crop (y 240 to 1680). MB face = left half of the clip end frame, cropped above y 860
// (nameplate out); slide 93 text band blurred behind.
const WIN = {left: 64, top: 500, w: 640};
const CROP = {x0: 100, y0: 30, x1: 540, y1: 500};
export const UsahawanCover: React.FC = () => {
  const s = WIN.w / (CROP.x1 - CROP.x0);
  const h = Math.round((CROP.y1 - CROP.y0) * s);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Img src={staticFile('usahawan/slide093.png')} style={{position: 'absolute', left: -900, top: -1400, width: 3000, height: 3000, filter: 'blur(26px) brightness(0.42)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(rgba(5,5,5,0.2) 0%, rgba(5,5,5,0.1) 40%, rgba(5,5,5,0.92) 62%, rgba(5,5,5,1) 70%)'}} />
      <div style={{position: 'absolute', left: WIN.left, top: WIN.top, width: WIN.w, height: h, overflow: 'hidden', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('usahawan/clip_end.jpg')} style={{position: 'absolute', left: -CROP.x0 * s, top: -CROP.y0 * s, width: 1920 * s, height: 1080 * s}} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 268}}>
        <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1215, display: 'flex', alignItems: 'center', gap: 16}}>
        <Img src={staticFile('shared/assets/emblem_johor_pd.png')} style={{height: 64}} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.ink}}>{COVER.kicker}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1295, width: 960, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: "64px", letterSpacing: -1.8, color: C.ink}}>
        {COVER.title[0]}
        <br />
        <span style={{color: BRAND.accent}}>{COVER.title[1]}</span>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1450, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '56px', letterSpacing: -0.8, color: C.ink}}>{COVER.sub}</div>
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
