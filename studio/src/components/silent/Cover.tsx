import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C, LABEL_PX, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../PaksiLogo';
import {Grain} from '../fx';

/** Box in source-image pixels. */
type Box = {x: number; y: number; w: number; h: number};
export type CoverProps = {
  photo: {src: string; credit: string; focusX: number; scale: number; top: number; face?: Box; faceTag?: string};
  kicker: string;
  pre: string; // line above the headline (the topic)
  lines: string[]; // headline; the last line gets the amber box
  overlay?: React.ReactNode; // optional graphic between the photo and the headline
  floor?: boolean; // new films from 7 Nov 2026: face tag and credit at the 22 px label floor. Unset = the original sizes.
};

/**
 * Static title card for the first ~0.5 s, so the platform's cover frame is designed rather than random.
 * Layout keeps everything inside the 3:4 centre crop used by the TikTok/Instagram profile grid (y 240–1680)
 * and above the bottom ~370 px where the caption overlays the player.
 */
export const Cover: React.FC<CoverProps> = ({photo, kicker, pre, lines, overlay, floor}) => {
  const left = W / 2 - photo.focusX * photo.scale;
  const f = photo.face;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Img src={staticFile(photo.src)} style={{position: 'absolute', left, top: photo.top, transformOrigin: '0 0', transform: `scale(${photo.scale})`, filter: 'grayscale(1) contrast(1.18) brightness(0.82)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 45% at 50% 30%, transparent 35%, rgba(5,5,5,0.75) 100%)'}} />
      <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, ${C.bg} 9%, rgba(5,5,5,0) 20%, rgba(5,5,5,0) 44%, rgba(5,5,5,0.85) 56%, ${C.bg} 64%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(255,176,0,0.16), transparent 55%)', mixBlendMode: 'screen'}} />
      {f ? (
        <div style={{position: 'absolute', left: left + f.x * photo.scale, top: photo.top + f.y * photo.scale, width: f.w * photo.scale, height: f.h * photo.scale, border: `3px solid ${BRAND.accent}`, boxShadow: '0 0 40px rgba(255,176,0,0.35)'}}>
          {photo.faceTag ? <div style={{position: 'absolute', left: -3, bottom: '100%', marginBottom: 6, background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: floor ? LABEL_PX : 20, letterSpacing: 1.5, padding: '3px 10px', whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{photo.faceTag}</div> : null}
        </div>
      ) : null}
      {overlay}
      <div style={{position: 'absolute', left: 72, top: 268}}>
        <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144}}>
        <div style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px', textTransform: 'uppercase'}}>{kicker}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -3, color: C.ink, marginTop: 22}}>{pre}</div>
        {lines.map((l, i) => {
          const last = i === lines.length - 1;
          return (
            <div key={l} style={{marginTop: 10}}>
              <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: Math.min(150, Math.floor((W - 144) / (l.length * 0.62))), lineHeight: 1, letterSpacing: -6, color: last ? C.bg : BRAND.accent, background: last ? BRAND.accent : 'transparent', padding: last ? '0 18px 8px' : 0, marginLeft: last ? -18 : 0}}>{l}</span>
            </div>
          );
        })}
        <div style={{fontFamily: MONO, fontSize: floor ? LABEL_PX : 15, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 22}}>{photo.credit}</div>
      </div>
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
