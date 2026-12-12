import React, {useLayoutEffect, useRef} from 'react';
import {C} from '../lib/theme';
import {MONO} from '../lib/fonts';

export type GeoData = {
  proj: {lon0: number; lat1: number; k: number; width: number; height: number};
  countries: Record<string, string>;
  johor: string;
  fires: {satellite: string; time_range_utc: string[]; points: [number, number, string, string][]};
};

export type View = {x: number; y: number; s: number}; // map-space centre + zoom
export type FireMix = {h: number; n: number; l: number}; // opacity per FIRMS confidence class

type Props = {
  geo: GeoData;
  view: View;
  top: number;
  height: number;
  outline: number;
  johor: number;
  fires: FireMix;
  accent: string;
  pins?: {lon: number; lat: number; label: string; o: number}[];
};

const VIEW_W = 1080;

/** Map in map-space pixels (equirectangular, see tools/build_geo.py), rendered through a camera. */
export const MapView: React.FC<Props> = ({geo, view, top, height, outline, johor, fires, accent, pins = []}) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tx = VIEW_W / 2 - view.x * view.s;
  const ty = height / 2 - view.y * view.s;
  const toScreen = (lon: number, lat: number) => [
    ((lon - geo.proj.lon0) * geo.proj.k) * view.s + tx,
    ((geo.proj.lat1 - lat) * geo.proj.k) * view.s + ty,
  ];

  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const dpr = 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, VIEW_W, height);
    ctx.fillStyle = accent;
    const r = Math.max(1.1, 1.3 * Math.sqrt(view.s));
    for (const [x, y, conf] of geo.fires.points) {
      const o = conf === 'h' ? fires.h : conf === 'n' ? fires.n : fires.l;
      if (o <= 0.01) continue;
      const sx = x * view.s + tx;
      const sy = y * view.s + ty;
      if (sx < -4 || sx > VIEW_W + 4 || sy < -4 || sy > height + 4) continue;
      ctx.globalAlpha = o * (conf === 'h' ? 1 : 0.75);
      ctx.beginPath();
      ctx.arc(sx, sy, conf === 'h' ? r * 1.6 : r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, [geo, view.s, tx, ty, height, fires.h, fires.n, fires.l, accent]);

  return (
    <div style={{position: 'absolute', top, left: 0, width: VIEW_W, height}}>
      <svg width={VIEW_W} height={height} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${tx} ${ty}) scale(${view.s})`} fill="none" strokeLinejoin="round">
          {Object.entries(geo.countries).map(([name, d]) => (
            <path key={name} d={d} stroke={C.mid} strokeWidth={1.1 / view.s} opacity={outline * 0.75} fill={C.faint} fillOpacity={outline * 0.6} />
          ))}
          <path d={geo.johor} stroke={C.ink} strokeWidth={1.8 / view.s} opacity={johor} />
        </g>
      </svg>
      <canvas ref={canvas} width={VIEW_W * 2} height={height * 2} style={{position: 'absolute', inset: 0, width: VIEW_W, height}} />
      {pins.map((p) => {
        if (p.o <= 0) return null;
        const [x, y] = toScreen(p.lon, p.lat);
        return (
          <div key={p.label} style={{position: 'absolute', left: x, top: y, opacity: p.o}}>
            <div style={{position: 'absolute', left: -5, top: -5, width: 10, height: 10, borderRadius: 5, background: C.ink}} />
            <div style={{position: 'absolute', left: 14, top: -11, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 19, color: C.ink}}>{p.label}</div>
          </div>
        );
      })}
    </div>
  );
};
