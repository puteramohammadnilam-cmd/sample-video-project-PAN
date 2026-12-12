import React from 'react';
import {C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {Portrait} from '../pa/ui';

/** Source chip: mono 22 px, ink on a dark plate. */
export const Chip: React.FC<{text: string; top: number; o: number; left?: number; maxW?: number}> = ({text, top, o, left = 64, maxW = 850}) => (
  <div style={{position: 'absolute', left, top, maxWidth: maxW, opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '30px', letterSpacing: 1.4, color: C.ink, background: 'rgba(18,18,17,0.94)', border: `2px solid ${C.mid}`, padding: '4px 12px'}}>{text}</span>
  </div>
);

export const ZAHID = {file: 'shared/assets/zahid_2026-02_commons.jpg', iw: 2004, ih: 2530, fx: 0.5, fy: 0.39, z: 1.0};
export const ANWAR = {file: 'shared/assets/anwar_2025-10_asean_ccby.jpg', iw: 532, ih: 725, fx: 0.46, fy: 0.34, z: 1.0};
export const PORTRAIT_W = 410;
export const PORTRAIT_H = 340;

/** Both politicians go through this one function: same size, same greyscale grade, same scrim. */
export const GradedPortrait: React.FC<{who: typeof ZAHID; left: number; top: number; o: number; drift?: number}> = ({who, left, top, o, drift = 0}) => (
  <div style={{position: 'absolute', left, top, width: PORTRAIT_W + 4, height: PORTRAIT_H + 4, opacity: o, transform: `translateY(${(1 - o) * 24}px)`}}>
    <div style={{position: 'absolute', inset: 0, filter: 'grayscale(1) contrast(1.06) brightness(0.92)'}}>
      <Portrait file={who.file} iw={who.iw} ih={who.ih} w={PORTRAIT_W} h={PORTRAIT_H} fx={who.fx} fy={who.fy} z={who.z} left={0} top={0} drift={drift} />
    </div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 55%, rgba(5,5,5,0.55) 100%)', pointerEvents: 'none'}} />
  </div>
);
