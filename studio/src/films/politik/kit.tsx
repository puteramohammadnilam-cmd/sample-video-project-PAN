import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';

// Shared atoms for the FOKUS POLITIK room (films/politik): one portrait treatment, one row style, one stamp per kind.

export const AMB = BRAND.accent;
export const INK = C.ink;
/** Screen size in room units; at the hold distance one unit is one frame pixel. */
export const PW = 880;
export const PH = 1200;
export const PAD = 44;
export const INNER = PW - PAD * 2;

/** The film's one sorting rule: BERLAKU = something happened, CAKAP = somebody said something. */
export type Kind = 'BERLAKU' | 'CAKAP';

/** 0..1 arrival of an element at screen time `a` (seconds after the camera lands). */
export const inAt = (u: number, a: number, d = 0.45): number => prog(u, a, a + d, ARRIVE);
export const rise = (k: number, px = 16): React.CSSProperties => ({opacity: k, transform: `translateY(${((1 - k) * px).toFixed(1)}px)`});

export type Photo = {src: string; w: number; h: number; face: [number, number]; fh: number; credit: string};
/** face: centre of the face as a fraction of the image; fh: face height (hairline to chin) as a fraction of image height. */
export const PHOTOS = {
  anwar: {src: 'shared/assets/anwar_2025-10_asean_ccby.jpg', w: 532, h: 725, face: [0.49, 0.37], fh: 0.5, credit: 'Anwar: Wikimedia Commons, CC BY'},
  najib: {src: 'shared/assets/najib_thestar_2026-10.jpg', w: 1240, h: 824, face: [0.7, 0.31], fh: 0.5, credit: 'Najib: The Star'},
  ong: {src: 'politik24/ong.jpg', w: 1200, h: 800, face: [0.45, 0.33], fh: 0.49, credit: 'Ong: The Edge Malaysia'},
  hisham: {src: 'politik24/hisham.jpg', w: 1233, h: 1556, face: [0.5, 0.33], fh: 0.51, credit: 'Hishammuddin: Kedutaan AS, 2018, domain awam'},
  abangjo: {src: 'politik24/abangjo.jpg', w: 1060, h: 1397, face: [0.52, 0.43], fh: 0.6, credit: 'Abang Johari: UNIMAS, 2022, CC BY 2.0'},
  chong: {src: 'shared/assets/chong_dayakdaily_2026-10.jpg', w: 800, h: 533, face: [0.61, 0.27], fh: 0.28, credit: 'Chong: Dayak Daily'},
  zahidi: {src: 'politik24/zahidi.jpg', w: 830, h: 556, face: [0.51, 0.33], fh: 0.62, credit: 'Zahidi: mStar'},
} satisfies Record<string, Photo>;

const SILVER = 'grayscale(1) contrast(1.12) brightness(1.02)';

/** Round portrait, face centred, silver like every other asset in the film. */
export const Face: React.FC<{p: Photo; size: number; ring?: string}> = ({p, size, ring = INK}) => {
  const s = (0.6 * size) / (p.fh * p.h);
  return (
    <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', position: 'relative', border: `4px solid ${ring}`, background: '#111', flexShrink: 0, boxShadow: '0 14px 30px rgba(0,0,0,0.6)'}}>
      <Img src={staticFile(p.src)} style={{position: 'absolute', width: p.w * s, height: p.h * s, left: size / 2 - p.face[0] * p.w * s, top: size * 0.47 - p.face[1] * p.h * s, filter: SILVER}} />
    </div>
  );
};

/** The same photo as a wide plate behind a poster or a memorial card; the face sits at (fx, fy) of the box. */
export const Plate: React.FC<{p: Photo; w: number; h: number; faceH: number; fx?: number; fy?: number; dim?: number}> = ({p, w, h, faceH, fx = 0.5, fy = 0.42, dim = 0.55}) => {
  const s = Math.max(faceH / (p.fh * p.h), w / p.w, h / p.h); // never smaller than the box
  const left = Math.min(0, Math.max(w - p.w * s, w * fx - p.face[0] * p.w * s));
  const top = Math.min(0, Math.max(h - p.h * s, h * fy - p.face[1] * p.h * s));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'hidden', background: '#0b0b0b'}}>
      <Img src={staticFile(p.src)} style={{position: 'absolute', width: p.w * s, height: p.h * s, left, top, filter: SILVER}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(5,5,5,${dim * 0.5}) 0%, rgba(5,5,5,0) 30%, rgba(5,5,5,${dim}) 72%, rgba(5,5,5,0.96) 100%)`}} />
    </div>
  );
};

/** State emblem chip (silver on dark, amber ring), 72 px so it reads as a seal and not as a bullet. */
export const SealChip: React.FC<{file: string; size?: number}> = ({file, size = 72}) => (
  <div style={{width: size, height: size, flexShrink: 0, borderRadius: '50%', background: 'rgba(8,8,8,0.9)', border: `2px solid ${AMB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
    <Img src={staticFile(`shared/assets/${file}`)} style={{width: size * 0.7, height: size * 0.7, objectFit: 'contain', filter: 'grayscale(1) brightness(1.7) contrast(1.15)'}} />
  </div>
);

/** Top row of a screen: seal (when a state is named), story number, and the story's arena. */
export const Head: React.FC<{n: number; arena: string; seal?: string}> = ({n, arena, seal}) => (
  <div style={{position: 'absolute', left: PAD, top: 30, height: 76, display: 'flex', alignItems: 'center', gap: 16}}>
    {seal ? <SealChip file={seal} /> : null}
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 46, color: AMB, lineHeight: 1}}>
      {n}
    </div>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: INK, borderLeft: `3px solid ${C.dim}`, paddingLeft: 16, textTransform: 'uppercase'}}>{arena}</div>
  </div>
);

export const Title: React.FC<{top?: number; size?: number; children: React.ReactNode}> = ({top = 128, size = 58, children}) => (
  <div style={{position: 'absolute', left: PAD, top, width: INNER, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: -1.2, color: INK, textWrap: 'balance'}}>{children}</div>
);

/** One full sentence with an amber tick; arrives at `a`. */
export const Row: React.FC<{u: number; a: number; top: number; size?: number; left?: number; width?: number; children: React.ReactNode}> = ({u, a, top, size = 36, left = PAD, width = INNER, children}) => (
  <div style={{position: 'absolute', left, top, width, display: 'flex', gap: 16, ...rise(inAt(u, a))}}>
    <div style={{width: 10, height: size * 0.62, marginTop: size * 0.3, background: AMB, flexShrink: 0}} />
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: size, lineHeight: 1.22, color: INK, textWrap: 'pretty'}}>{children}</div>
  </div>
);

export const Src: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: PAD, top: PH - 62, width: INNER, fontFamily: MONO, fontSize: 22, letterSpacing: 0.6, color: C.mid, textTransform: 'uppercase'}}>Sumber: {children}</div>
);

export const Label: React.FC<{left: number; top: number; children: React.ReactNode; solid?: boolean; k?: number}> = ({left, top, children, solid, k = 1}) => (
  <div style={{position: 'absolute', left, top, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, padding: '5px 12px', whiteSpace: 'nowrap', textTransform: 'uppercase', color: solid ? C.bg : AMB, background: solid ? AMB : 'rgba(5,5,5,0.9)', border: `2px solid ${AMB}`, ...rise(k, 8)}}>{children}</div>
);

/** Name and role next to a portrait. */
export const Who: React.FC<{p: Photo; name: string; role: string; left?: number; top: number; size?: number; k?: number}> = ({p, name, role, left = PAD, top, size = 150, k = 1}) => (
  <div style={{position: 'absolute', left, top, display: 'flex', alignItems: 'center', gap: 22, ...rise(k)}}>
    <Face p={p} size={size} />
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.1}}>{name}</div>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: C.mid, marginTop: 8, textTransform: 'uppercase'}}>{role}</div>
    </div>
  </div>
);

export const STAMP_STYLE: Record<Kind, React.CSSProperties> = {
  BERLAKU: {background: AMB, color: C.bg, border: `5px solid ${AMB}`},
  CAKAP: {background: 'rgba(5,5,5,0.92)', color: INK, border: `5px solid ${INK}`},
};
