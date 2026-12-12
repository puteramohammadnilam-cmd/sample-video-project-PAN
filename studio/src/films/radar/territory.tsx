import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, Seal, decode, ramp} from './ui';
import type {Emblem, Rings} from './emblems';
import type {Proj} from './Radar';

// Territory designs (user, 25 Oct 2026: "fully covered on the region they represent", @insidegeopolitics): the place's own land
// is covered, outlined and carries its emblem sized to the biggest circle inside it. Drawn in 2D over the globe with the same
// projector as the pins, so the outline sits on the relief.
//   fill  : IG look. Land tinted in its flag colour (relief shows through), glowing border, big silver emblem in a thin ring.
//   drape : the flag laid over the land, clipped to its border, emblem seal on top.
//   stamp : PAKSI stamp language. Dashed amber border, emblem slammed down as an amber rubber stamp.
//   holo  : scan look. Hatched land, border drawing on, a scan bar crossing it, emblem with a turning tick ring.
//   seal  : the ring badge alone (small places, or when the land is already lit).
//   orbit : ORBIT "Mapped" look (user's reference, 6 Nov 2026). Land filled flat in its flag colour with a crisp light border,
//           the emblem bare on top (no ring), and a label chip under it: small flag, white name box, yellow note (`tag`).

export type TerritoryStyle = 'fill' | 'drape' | 'stamp' | 'holo' | 'orbit';
type Pt = {x: number; y: number};

const easeOut = (x: number) => 1 - (1 - x) ** 3;
const lighten = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) + (255 - ((n >> s) & 255)) * k);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

export const Territory: React.FC<{
  style: TerritoryStyle; k: number; t: number; frame: number; e: Emblem; rings: Rings; proj: Proj; name: string;
  /** keeps the emblem clear of the frame chrome (Radar's sealAt) */
  place: (x: number, y: number, size: number) => Pt;
  /** orbit: the yellow note under the name */
  tag?: string;
  /** orbit: nudge the label chip (px) away from under the emblem; unset = unchanged */
  chipDx?: number;
  chipDy?: number;
}> = ({style, k, t, frame, e, rings, proj, name, place, tag, chipDx = 0, chipDy = 0}) => {
  if (k <= 0) return null;
  const pts = rings.map((r) => r.map(([la, lo]) => proj(la, lo)));
  const d = pts.filter((r) => r.some((p) => p.visible)).map((r) => `M${r.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}Z`).join('');
  const all = pts.flat();
  const box = {x0: Math.min(...all.map((p) => p.x)), y0: Math.min(...all.map((p) => p.y)), x1: Math.max(...all.map((p) => p.x)), y1: Math.max(...all.map((p) => p.y))};
  const c = proj(e.lat, e.lon);
  const n = proj(e.lat + e.fitKm / 111.2, e.lon);
  const D = Math.min(560, Math.max(220, 2 * Math.hypot(n.x - c.x, n.y - c.y) * 1.3)); // emblem covers the land's biggest circle, a little over
  const at = place(c.x, c.y, D);
  const id = `ter-${name.replace(/\W/g, '')}`;
  const draw = easeOut(ramp(k, 0, 0.6));
  const tint = ramp(k, 0.15, 0.7);
  const [c1, c2] = e.ring;

  const land = (fill: React.ReactNode, stroke: React.SVGProps<SVGPathElement>, blend?: React.CSSProperties['mixBlendMode']) => (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, mixBlendMode: blend}}>{fill}</svg>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={d} fill="none" pathLength={1} strokeDasharray={`${draw} 1`} strokeLinejoin="round" {...stroke} />
      </svg>
    </>
  );

  if (style === 'fill') {
    return (
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k * 2.5)}}>
        {land(<path d={d} fill={c1} opacity={0.9 * tint} />, {stroke: lighten(c1, 0.55), strokeWidth: 3.5, style: {filter: `drop-shadow(0 0 6px ${c1}) drop-shadow(0 0 14px ${c1})`}}, 'color')}
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><path d={d} fill={c1} opacity={0.16 * tint} /></svg>
        <Seal x={at.x} y={at.y} k={ramp(k, 0.2, 1)} frame={frame} src={e.silver} name={name} ring={e.ring} flag={e.kind === 'flag'} size={D} emblemK={0.74} halo={false} />
      </div>
    );
  }

  if (style === 'orbit') {
    const E = Math.min(D * 0.66, 190);
    const em = easeOut(ramp(k, 0.25, 0.7));
    const chip = (a: number) => {
      const p = easeOut(ramp(k, a, a + 0.25));
      return {opacity: p, transform: `translateY(${(1 - p) * 10}px)`};
    };
    // the chip hangs under the emblem, so the clamp keeps emblem plus chip clear of the text block
    const o = place(c.x, c.y, E + 300);
    const top = o.y + E * 0.5 + 12 + chipDy;
    return (
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k * 2.5)}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <path d={d} fill={c1} opacity={0.82 * tint} />
          <path d={d} fill="none" stroke={lighten(c1, 0.7)} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))'}} />
        </svg>
        <Img src={staticFile(`shared/assets/${e.silver}`)} style={{position: 'absolute', left: o.x - E / 2, top: o.y - E / 2, width: E, height: E, objectFit: 'contain', opacity: em, transform: `scale(${1.12 - 0.12 * em})`, filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.75))'}} />
        <div style={{position: 'absolute', left: o.x - 300 + chipDx, width: 600, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
          {e.flagFile ? <Img src={staticFile(`shared/assets/${e.flagFile}`)} style={{height: 30, border: '2px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,0.6)', ...chip(0.45)}} /> : null}
          <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, padding: '6px 18px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)', ...chip(0.55)}}>{name.toUpperCase()}</div>
          {tag ? <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, padding: '4px 12px', ...chip(0.7)}}>{tag}</div> : null}
        </div>
      </div>
    );
  }

  if (style === 'drape' && e.flagFile) {
    const wipe = easeOut(ramp(k, 0.1, 0.7));
    return (
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k * 2.5)}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs>
            <clipPath id={id}><path d={d} /></clipPath>
            <clipPath id={`${id}-w`}><rect x={box.x0 - 4} y={box.y0 - 4} width={(box.x1 - box.x0 + 8) * wipe} height={box.y1 - box.y0 + 8} /></clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            <image href={staticFile(`shared/assets/${e.flagFile}`)} x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} preserveAspectRatio="xMidYMid slice" opacity={0.62} clipPath={`url(#${id}-w)`} />
          </g>
          <path d={d} fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))'}} />
        </svg>
        <Seal x={at.x} y={at.y} k={ramp(k, 0.35, 1)} frame={frame} src={e.silver} name={name} ring={e.ring} size={Math.min(D, 320)} />
      </div>
    );
  }

  if (style === 'stamp') {
    const slam = easeOut(ramp(k, 0.15, 0.4));
    const S = Math.min(D * 1.15, 420);
    return (
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k * 2.5)}}>
        {land(<path d={d} fill={AMBER} opacity={0.14 * tint} />, {stroke: AMBER, strokeWidth: 3, strokeDasharray: undefined, style: {strokeDasharray: '0.012 0.008'}})}
        <div style={{position: 'absolute', left: at.x - S / 2, top: at.y - S / 2, width: S, height: S, opacity: slam, transform: `rotate(-8deg) scale(${1.6 - 0.6 * slam})`}}>
          <svg width={S} height={S} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <defs>
              <filter id={`${id}-ink`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={3} /><feDisplacementMap in="SourceGraphic" scale="3" /></filter>
              <path id={`${id}-top`} d={`M ${S * 0.14} ${S / 2} A ${S * 0.36} ${S * 0.36} 0 0 1 ${S * 0.86} ${S / 2}`} />
            </defs>
            <g filter={`url(#${id}-ink)`} stroke={AMBER} fill="none">
              <circle cx={S / 2} cy={S / 2} r={S / 2 - 4} strokeWidth={6} />
              <circle cx={S / 2} cy={S / 2} r={S / 2 - 16} strokeWidth={2} />
              <text fill={AMBER} stroke="none" fontFamily={MONO} fontWeight={800} fontSize={S * 0.09} letterSpacing={S * 0.025} textAnchor="middle">
                <textPath href={`#${id}-top`} startOffset="50%">{name.toUpperCase()}</textPath>
              </text>
            </g>
          </svg>
          <div style={{position: 'absolute', left: S * 0.22, top: S * 0.25, width: S * 0.56, height: S * 0.56, background: AMBER,
            WebkitMaskImage: `url(${staticFile(`shared/assets/${e.silver}`)})`, maskImage: `url(${staticFile(`shared/assets/${e.silver}`)})`,
            WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', filter: `url(#${id}-ink)`} as React.CSSProperties} />
        </div>
      </div>
    );
  }

  // holo (and drape without a flag file)
  const scan = box.x0 + ((t * 0.45) % 1) * (box.x1 - box.x0);
  const tick = (t * 24) % 360;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k * 2.5)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <pattern id={`${id}-h`} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1={0} y1={0} x2={0} y2={12} stroke={lighten(c1, 0.4)} strokeWidth={2} />
          </pattern>
          <clipPath id={id}><path d={d} /></clipPath>
          <linearGradient id={`${id}-s`} x1="0" x2="1"><stop offset="0" stopColor={c1} stopOpacity={0} /><stop offset="0.8" stopColor={lighten(c1, 0.5)} stopOpacity={0.55} /><stop offset="1" stopColor="#fff" stopOpacity={0.8} /></linearGradient>
        </defs>
        <path d={d} fill={`url(#${id}-h)`} opacity={0.55 * tint} />
        <g clipPath={`url(#${id})`} opacity={tint}><rect x={scan - 90} y={box.y0} width={90} height={box.y1 - box.y0} fill={`url(#${id}-s)`} /></g>
        <path d={d} fill="none" stroke={lighten(c1, 0.5)} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: `drop-shadow(0 0 8px ${c1})`}} />
        <g transform={`translate(${at.x} ${at.y})`} opacity={ramp(k, 0.3, 0.8)}>
          <circle r={D * 0.5} fill="rgba(5,5,5,0.35)" stroke={lighten(c1, 0.5)} strokeWidth={1.5} strokeDasharray="2 10" transform={`rotate(${tick})`} />
          <circle r={D * 0.43} fill="none" stroke={c2} strokeWidth={2} strokeOpacity={0.8} pathLength={1} strokeDasharray={`${0.3 * draw} 0.2`} transform={`rotate(${-tick * 1.5})`} />
        </g>
      </svg>
      <Img src={staticFile(`shared/assets/${e.silver}`)} style={{position: 'absolute', left: at.x - D * 0.3, top: at.y - D * 0.32, width: D * 0.6, height: D * 0.6, objectFit: 'contain', opacity: ramp(k, 0.35, 0.85), filter: `drop-shadow(0 0 10px ${c1}) drop-shadow(0 0 2px #fff)`}} />
      <div style={{position: 'absolute', left: at.x - 200, width: 400, top: at.y + D * 0.5 + 10, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.ink, textShadow: `0 0 10px ${c1}`}}>
        [ {decode(name.toUpperCase(), ramp(k, 0.4, 1), frame, 41)} ]
      </div>
    </div>
  );
};
