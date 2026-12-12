import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import type {Proj} from '../Radar';
import DUN from './dun.json';

// The 82 Sarawak state seats (DOSM open data, electoral_1_dun.geojson, post-2018 boundaries; credit "DOSM Open Data"), drawn
// on the globe through the story's projector so they ride every camera move. Outlines are coarse (Kota Laksamana has 15
// vertices): fine from state height, never under a close dive.

type Ring = [number, number][];
type Geo = {type: 'Polygon'; coordinates: Ring[]} | {type: 'MultiPolygon'; coordinates: Ring[][]};
type Feature = {properties: {code: string; name: string}; geometry: Geo};
export type Seat = {code: string; name: string; rings: Ring[]};
export type SeatPaint = {fill: string; alpha: number};

export const SEATS: Seat[] = (DUN.features as unknown as Feature[]).map((f) => ({
  code: f.properties.code,
  name: f.properties.name,
  rings: f.geometry.type === 'Polygon' ? f.geometry.coordinates : f.geometry.coordinates.flat(),
}));

const pathOf = (rings: Ring[], proj: Proj) =>
  rings
    .map((r) => r.map(([lon, lat], i) => {
      const p = proj(lat, lon);
      return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    }).join('') + 'Z')
    .join('');

/** win: whole layer in/out. reveal: seats fill one by one in `order` (default N01..N28) across this window.
 * paint(code): the seat's fill once revealed. focus: seats outlined in amber from focusAt. */
export const SeatMap: React.FC<{
  t: number;
  proj: Proj;
  cover: number;
  win: [number, number];
  reveal: [number, number];
  paint: (code: string) => SeatPaint;
  order?: string[];
  focus?: {codes: string[]; at: number};
  line?: string;
}> = ({t, proj, cover, win, reveal, paint, order, focus, line = '#F2F0E8'}) => {
  const k = prog(t, win[0], win[0] + 0.5, ARRIVE) * (1 - prog(t, win[1] - 0.4, win[1], LEAVE)) * (1 - cover);
  if (k <= 0) return null;
  const seq = order ?? SEATS.map((s) => s.code);
  const step = (reveal[1] - reveal[0]) / seq.length;
  const fillK = (code: string) => prog(t, reveal[0] + seq.indexOf(code) * step, reveal[0] + seq.indexOf(code) * step + 0.35, ARRIVE);
  const fk = focus ? prog(t, focus.at, focus.at + 0.4, ARRIVE) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, overflow: 'visible'}}>
      {SEATS.map((s) => {
        const d = pathOf(s.rings, proj);
        const p = paint(s.code);
        return <path key={s.code} d={d} fill={p.fill} fillOpacity={p.alpha * fillK(s.code)} stroke={line} strokeOpacity={0.55} strokeWidth={1.6} strokeLinejoin="round" />;
      })}
      {focus && fk > 0
        ? SEATS.filter((s) => focus.codes.includes(s.code)).map((s) => (
            <path key={`f${s.code}`} d={pathOf(s.rings, proj)} fill="none" stroke="#FFB000" strokeWidth={5} strokeOpacity={fk} strokeLinejoin="round" />
          ))
        : null}
    </svg>
  );
};
