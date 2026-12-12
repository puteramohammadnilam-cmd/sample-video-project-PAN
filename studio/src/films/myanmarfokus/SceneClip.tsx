import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {ClipBox, Karaoke} from './ClipBox';
import {ClipSpec} from './data';
import {Kicker, Src, env, rise} from '../pa/ui';

// The PM's own words: the clip (FMT's cut of the Dewan feed, cropped above its subtitle bar and logo), the karaoke
// at full size under it, then a real artifact from 1.5 s so the lower half is never empty.
const BOX_TOP = 340;
const W = 850;
type Plate = {file: string; ratio: number; w: number; cap: string; credit?: string};
export const ClipScene: React.FC<{t: number; a: number; b: number; clip: ClipSpec; src: string; plate: Plate}> = ({t, a, b, clip, src, plate}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const boxH = Math.round(((clip.crop.y1 - clip.crop.y0) / (clip.crop.x1 - clip.crop.x0)) * W);
  const kTop = BOX_TOP + boxH + 28;
  const lines = Math.ceil(clip.words.map((x) => x.w).join(' ').length / 40);
  const plateTop = kTop + lines * 53 + 30;
  const pk = rise(t, a + 1.5, 0.5);
  const ph = Math.round(plate.w / plate.ratio);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={clip.label} t={t} s={a} />
      <ClipBox file={clip.file} endImg={clip.endImg} crop={clip.crop} srcW={clip.src.w} srcH={clip.src.h} t={t} a={a + 0.2} len={clip.len} top={BOX_TOP} w={W} words={[]} lt={lt - 0.2} />
      <div style={{position: 'absolute', left: 64, top: kTop, width: W, opacity: rise(t, a + 0.2)}}>
        <Karaoke words={clip.words} end={clip.len} lt={lt - 0.2} size={42} />
      </div>
      <div style={{position: 'absolute', left: 64, top: plateTop, width: plate.w, height: ph, overflow: 'hidden', background: '#111', border: `2px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: pk, transform: `translateY(${(1 - pk) * 24}px)`}}>
        <Img src={staticFile(plate.file)} style={{width: plate.w, height: ph, objectFit: 'cover', objectPosition: '50% 0%', transformOrigin: '50% 30%', transform: `scale(${1.02 + 0.05 * prog(lt, 1.5, b - a, CAMERA)})`}} />
      </div>
      <div style={{position: 'absolute', left: 64 + plate.w + 24, top: plateTop + 6, width: W - plate.w - 24, opacity: pk, fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 1.5, color: C.ink}}>
        {plate.cap}
        {plate.credit ? <div style={{marginTop: 10, fontSize: 22, color: C.mid}}>{plate.credit}</div> : null}
      </div>
      <Src text={src} top={1478} o={rise(t, a + 0.6)} />
    </div>
  );
};
