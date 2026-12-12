import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

type PhotoCardProps = {
  src: string; // path under public/, e.g. shared/assets/anwar_2023-02_dfat.jpg
  credit: string; // licence credit, always shown (see public/shared/assets/licenses.json)
  name: string;
  role: string;
  tag: string; // small amber label above the name
  k: number; // 0..1 reveal
  x: number;
  y: number;
  w: number;
  ratio: number; // height / width of the source image
};

/** Greyscale portrait with amber corner brackets, name tag and on-screen credit. */
export const PhotoCard: React.FC<PhotoCardProps> = ({src, credit, name, role, tag, k, x, y, w, ratio}) => {
  if (k <= 0) return null;
  const h = w * ratio;
  const corner = (pos: React.CSSProperties) => (
    <div style={{position: 'absolute', width: 34, height: 34, borderColor: BRAND.accent, borderStyle: 'solid', borderWidth: 0, ...pos}} />
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      <div style={{position: 'relative', width: w, height: h, clipPath: `inset(${(1 - k) * 100}% 0 0 0)`}}>
        <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', filter: 'grayscale(1) contrast(1.15) brightness(0.92)', transform: `scale(${1.08 - 0.08 * k})`}} />
        {corner({left: -6, top: -6, borderLeftWidth: 5, borderTopWidth: 5})}
        {corner({right: -6, bottom: -6, borderRightWidth: 5, borderBottomWidth: 5})}
      </div>
      <div style={{fontFamily: MONO, fontSize: 14, letterSpacing: 0.5, color: C.mid, marginTop: 10, opacity: k}}>{credit}</div>
      <div style={{position: 'absolute', left: w + 32, top: h * 0.35, width: 880 - x - w - 32, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
        <div style={{display: 'inline-block', background: BRAND.accent, color: BRAND.onAccent, fontFamily: MONO, fontWeight: 500, fontSize: 18, letterSpacing: 1.5, padding: '4px 10px', textTransform: 'uppercase'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.05, color: C.ink, marginTop: 14, letterSpacing: -1}}>{name}</div>
        <div style={{fontFamily: MONO, fontSize: 21, lineHeight: 1.4, color: C.mid, marginTop: 10, textTransform: 'uppercase'}}>{role}</div>
      </div>
    </div>
  );
};

type ClipCardProps = {outlet: string; when: string; headline: string; highlight?: string; k: number; x: number; y: number; w: number};

/** Newspaper-clipping style card in house palette: exact headline text + outlet/date label (no outlet branding copied). */
export const ClipCard: React.FC<ClipCardProps> = ({outlet, when, headline, highlight, k, x, y, w}) => {
  if (k <= 0) return null;
  const [before, after] = highlight && headline.includes(highlight) ? headline.split(highlight) : [headline, ''];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, background: C.ink, padding: '22px 28px 26px', boxSizing: 'border-box', transform: `translateY(${(1 - k) * 220}px) rotate(${-2.5 + (1 - k) * 4}deg)`, opacity: Math.min(1, k * 1.6), boxShadow: '0 24px 60px rgba(0,0,0,0.65)'}}>
      <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 1.5, color: '#55554F', textTransform: 'uppercase'}}>
        {outlet} · {when}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: C.bg, marginTop: 10, letterSpacing: -0.5}}>
        {before}
        {highlight && after !== undefined && headline.includes(highlight) ? <span style={{background: BRAND.accent, padding: '0 4px'}}>{highlight}</span> : null}
        {after}
      </div>
    </div>
  );
};

type ScreenshotCardProps = {src: string; credit: string; k: number; x: number; y: number; w: number; ratio: number; rotate?: number};

/** A real screenshot in a thin frame with an amber tab and on-screen credit; slides up and settles at a slight angle. */
export const ScreenshotCard: React.FC<ScreenshotCardProps> = ({src, credit, k, x, y, w, ratio, rotate = -1.5}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - k) * 200}px) rotate(${rotate * k}deg)`, opacity: Math.min(1, k * 1.6)}}>
      <div style={{position: 'absolute', left: 0, top: -14, width: 90, height: 14, background: BRAND.accent}} />
      <Img src={staticFile(src)} style={{display: 'block', width: w, height: w * ratio, objectFit: 'cover', border: `2px solid ${C.ink}`, boxShadow: '0 24px 60px rgba(0,0,0,0.7)'}} />
      <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 0.5, color: C.mid, marginTop: 10, textTransform: 'uppercase'}}>{credit}</div>
    </div>
  );
};

type LogoBadgeProps = {src: string; k: number; x: number; y: number; h: number; ratio: number; label?: string};

/** Official logo in its original colours on a dark plate (never recolour agency marks). */
export const LogoBadge: React.FC<LogoBadgeProps> = ({src, k, x, y, h, ratio, label}) => {
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 16px', background: 'rgba(5,5,5,0.85)', border: `1px solid ${C.line}`, transform: `translateY(${(1 - k) * 24}px)`, opacity: k}}>
      <Img src={staticFile(src)} style={{height: h, width: h * ratio, objectFit: 'contain'}} />
      {label ? <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', maxWidth: 170, lineHeight: 1.35}}>{label}</div> : null}
    </div>
  );
};
