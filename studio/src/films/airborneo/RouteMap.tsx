import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {shapeOf} from '../radar/emblems';
import {AIRPORTS, ROUTES} from './data';

// Flight map of Sarawak's air routes: equirectangular fit of the repo's own Sarawak/Sabah outlines (films/radar/emblem_shapes.json).
export const MAP_W = 952;
export const MAP_H = 650;
const WIDE = {lon: 112.75, lat: 2.95, k: 138};
const NEAR = {lon: 114.75, lat: 4.0, k: 300};
const LEG_N = 2 * (AIRPORTS.length - 1);
const lerp = (x: number, y: number, k: number): number => x + (y - x) * k;

type View = {lon: number; lat: number; k: number};
/** Wide on the hubs, then pushes in on the rural strips of the north-east, then pulls back out on the whole network. */
const viewAt = (fly: number): View => {
  const zin = CAMERA(prog(fly, 1.1, 2.3));
  const zout = CAMERA(prog(fly, LEG_N * ROUTES.legS + 0.3, LEG_N * ROUTES.legS + 1.5));
  const z = zin * (1 - zout);
  return {lon: lerp(WIDE.lon, NEAR.lon, z), lat: lerp(WIDE.lat, NEAR.lat, z), k: lerp(WIDE.k, NEAR.k, z)};
};
const proj = (v: View, lon: number, lat: number): [number, number] => [MAP_W / 2 + (lon - v.lon) * v.k, MAP_H / 2 - (lat - v.lat) * v.k];
const ring = (place: string, v: View): string =>
  shapeOf(place)
    .map((r) => 'M' + r.map(([la, lo]) => proj(v, lo, la).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z')
    .join('');

/** Top-down twin-engine high-wing turboprop (Twin Otter style), nose to +x. 60 units long. */
export const Plane: React.FC<{size?: number}> = ({size = 1}) => (
  <g transform={`scale(${size})`} stroke={C.bg} strokeWidth={1.4} strokeLinejoin="round" fill={C.ink}>
    <path d="M30 0 C29 -3 24 -4.6 16 -4.8 L-18 -2.6 L-31 -1.8 L-31 1.8 L-18 2.6 L16 4.8 C24 4.6 29 3 30 0Z" />
    <path d="M9 -35 L-5 -35 L-5 35 L9 35Z" />
    <path d="M13 -16 L13 -8 L-9 -8 L-9 -16Z" />
    <path d="M13 8 L13 16 L-9 16 L-9 8Z" />
    <path d="M-22 -13 L-31 -13 L-31 13 L-22 13Z" />
    <path d="M16 -20 L16 -4 M16 4 L16 20" stroke={C.ink} strokeWidth={2.2} opacity={0.55} />
  </g>
);

type Leg = {from: number; to: number; ang: number};
const heading = (a: number, b: number): number => (Math.atan2(-(AIRPORTS[b].lat - AIRPORTS[a].lat), AIRPORTS[b].lon - AIRPORTS[a].lon) * 180) / Math.PI;
/** Every route is a spoke from the Miri hub (index 0), flown out and back; heading from lon/lat, independent of zoom. */
const LEGS: Leg[] = AIRPORTS.slice(1).flatMap((_, k) => [
  {from: 0, to: k + 1, ang: heading(0, k + 1)},
  {from: k + 1, to: 0, ang: heading(k + 1, 0)},
]);

const turn = (a: number, b: number, k: number): number => {
  const d = ((((b - a) % 360) + 540) % 360) - 180;
  return a + d * k;
};

/** t: seconds since the map beat started. */
export const RouteMap: React.FC<{t: number}> = ({t}) => {
  const fly = t - ROUTES.introS;
  const v = viewAt(fly);
  const P = (i: number): [number, number] => proj(v, AIRPORTS[i].lon, AIRPORTS[i].lat);
  const legIdx = Math.max(0, Math.min(LEGS.length - 1, Math.floor(fly / ROUTES.legS)));
  const u = prog(fly, legIdx * ROUTES.legS, (legIdx + 1) * ROUTES.legS, CAMERA);
  const L = LEGS[legIdx];
  const [ax, ay] = P(L.from);
  const [bx, by] = P(L.to);
  const x = lerp(ax, bx, u);
  const y = lerp(ay, by, u);
  const prev = legIdx > 0 ? LEGS[legIdx - 1].ang : L.ang;
  const ang = turn(prev, L.ang, CAMERA(prog(fly - legIdx * ROUTES.legS, 0, 0.3)));
  const flying = fly > 0;
  const done = fly >= LEGS.length * ROUTES.legS;
  const visited = (i: number): number => (i === 0 ? prog(fly, -0.2, 0.2) : prog(fly, 2 * (i - 1) * ROUTES.legS + ROUTES.legS * 0.75, (2 * (i - 1) + 1) * ROUTES.legS));
  const ruralO = prog(v.k, 200, 270);
  const lonLines = [109, 110, 111, 112, 113, 114, 115, 116, 117];
  const latLines = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={{display: 'block', overflow: 'hidden'}}>
      <rect width={MAP_W} height={MAP_H} fill="#0a0a09" />
      {lonLines.map((g) => (
        <line key={g} x1={proj(v, g, 0)[0]} y1={0} x2={proj(v, g, 0)[0]} y2={MAP_H} stroke="#1b1b19" strokeWidth={1} />
      ))}
      {latLines.map((g) => (
        <line key={g} x1={0} y1={proj(v, 0, g)[1]} x2={MAP_W} y2={proj(v, 0, g)[1]} stroke="#1b1b19" strokeWidth={1} />
      ))}
      <path d={ring('Sabah', v)} fill="#12120f" stroke="#33332f" strokeWidth={1.5} />
      <path d={ring('Sarawak', v)} fill="#1b1b18" stroke="#6a6a63" strokeWidth={2} strokeLinejoin="round" />
      {LEGS.map((l, i) => {
        if (l.from !== 0) return null;
        const k = i < legIdx || done ? 1 : i === legIdx && flying ? u : 0;
        if (k <= 0) return null;
        const [x1, y1] = P(l.from);
        const [x2, y2] = P(l.to);
        return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={BRAND.accent} strokeWidth={3} strokeDasharray="10 8" strokeLinecap="round" />;
      })}
      {AIRPORTS.map((a, i) => {
        const vis = visited(i);
        const [cx, cy] = P(i);
        const lo = a.hub ? 1 : ruralO;
        return (
          <g key={a.id} opacity={0.5 + 0.5 * vis}>
            <circle cx={cx} cy={cy} r={a.hub ? 11 : 9} fill={vis > 0.5 ? BRAND.accent : C.bg} stroke={vis > 0.5 ? C.bg : C.ink} strokeWidth={2.5} />
            <text x={cx + a.lab[0]} y={cy + a.lab[1]} textAnchor={a.lab[2]} opacity={lo} fontFamily={MONO} fontWeight={500} fontSize={a.hub ? 28 : 26} fill={vis > 0.5 ? C.ink : '#b8b8b2'} stroke={C.bg} strokeWidth={6} paintOrder="stroke">
              {a.name}
            </text>
          </g>
        );
      })}
      {flying && !done ? (
        <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={prog(fly, 0, 0.25)}>
          <ellipse cx={0} cy={0} rx={56} ry={56} fill="rgba(255,176,0,0.10)" />
          <Plane size={1.3} />
        </g>
      ) : null}
    </svg>
  );
};

export const legLabel = (t: number): {idx: number; from: string; to: string; total: number} | null => {
  const fly = t - ROUTES.introS;
  if (fly < 0) return null;
  const leg = Math.min(LEGS.length - 1, Math.floor(fly / ROUTES.legS));
  const dest = AIRPORTS[Math.floor(leg / 2) + 1].name;
  return {idx: Math.floor(leg / 2), from: AIRPORTS[0].name, to: dest, total: AIRPORTS.length - 1};
};
