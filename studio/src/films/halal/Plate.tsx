import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

// The two law pages (p29 above p30) as a dim, blurred, drifting plate behind every beat: the film reads as one document.
export const PAGE_W = 1549;
export const PAGE_H = 2186;

export const Plate: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: -380 + Math.sin(t * 0.12) * 40, top: -620 - t * 7, width: PAGE_W, height: PAGE_H * 2, transform: 'scale(1.0)', transformOrigin: '0 0', filter: 'blur(14px) brightness(0.5)', opacity: 0.7}}>
      <Img src={staticFile('fokus/halal/akta730_p29.png')} style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: PAGE_H}} />
      <Img src={staticFile('fokus/halal/akta730_p30.png')} style={{position: 'absolute', left: 0, top: PAGE_H, width: PAGE_W, height: PAGE_H}} />
    </div>
    <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
  </AbsoluteFill>
);
