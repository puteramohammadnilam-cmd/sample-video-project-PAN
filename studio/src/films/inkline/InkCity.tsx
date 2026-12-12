import React, {useMemo} from 'react';
import {BufferGeometry, ExtrudeGeometry, PlaneGeometry, Shape, ShapeGeometry} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {BRAND, C} from '../../lib/theme';
import {Ink, InkLines} from './Ink';

// Real city in the ink-line look, from OSM via tools/build_ink_city.py (17 Okt 2026).
// Data is metres from the hero's centre (x east, z south); the scene uses 1 unit = 10 m (CITY_SCALE).
// Each building class is one merged mesh plus one batch of edges, so 14k buildings render like a single object.
// Line budget, so a dense city does not turn into a mess of lines: low-rise get faint roof outlines only, mid-rise
// add corners, towers get full edges, landmarks and the hero (amber) also get a contour.
// Attribution on screen whenever this is used: "© OpenStreetMap contributors (ODbL)".

export const CITY_SCALE = 0.1;
export type CityData = {
  origin: [number, number];
  hero: number;
  labels: Record<string, [number, number, number]>;
  b: (number | string)[][]; // [base_m, top_m, cls, x0, z0, x1, z1, ...]; cls h hero, l landmark, t tower, m mid, w low
  roads: number[][]; // [weight 0..3, x0, z0, ...]
  rail: number[][];
  rivers: number[][];
  water: number[][];
  parks: number[][];
};

type Cls = 'h' | 'l' | 't' | 'm' | 'w';
const pairs = (flat: number[]) => Array.from({length: flat.length / 2}, (_, i) => [flat[2 * i], flat[2 * i + 1]] as [number, number]);

/** Extruded mesh and edge segments for one class (edge detail depends on the class). */
const buildClass = (rows: (number | string)[][], cls: Cls) => {
  const geos: BufferGeometry[] = [];
  const segs: number[] = [];
  for (const row of rows) {
    if (row[2] !== cls) continue;
    const base = row[0] as number;
    const top = row[1] as number;
    const pts = pairs(row.slice(3) as number[]);
    const shape = new Shape(pts.map(([x, z]) => ({x, y: -z}) as never));
    geos.push(new ExtrudeGeometry(shape, {depth: top - base, bevelEnabled: false}).rotateX(-Math.PI / 2).translate(0, base, 0));
    pts.forEach(([x, z], i) => {
      const [nx, nz] = pts[(i + 1) % pts.length];
      segs.push(x, top, z, nx, top, nz); // roof outline
      if (cls !== 'w') segs.push(x, base, z, x, top, z); // corners
      if (cls !== 'w' && base > 0) segs.push(x, base, z, nx, base, nz); // underside of raised tiers
    });
  }
  return {geo: geos.length ? mergeGeometries(geos, false) : null, segs: new Float32Array(segs)};
};

const lineSegs = (lines: number[][], y: number) => {
  const out: number[] = [];
  for (const flat of lines) for (let i = 0; i + 3 < flat.length; i += 2) out.push(flat[i], y, flat[i + 1], flat[i + 2], y, flat[i + 3]);
  return new Float32Array(out);
};
const flatShapes = (polys: number[][], y: number) => {
  const geos = polys.filter((p) => p.length >= 6).map((p) => new ShapeGeometry(new Shape(pairs(p).map(([x, z]) => ({x, y: -z}) as never))).rotateX(-Math.PI / 2).translate(0, y, 0));
  return geos.length ? mergeGeometries(geos, false) : null;
};

const STYLE: Record<Cls, {tone: number; width: number; opacity: number; outline: number; color?: string}> = {
  h: {tone: 0.8, width: 2.5, opacity: 1, outline: 3.5, color: BRAND.accent},
  l: {tone: 0.6, width: 2.2, opacity: 1, outline: 3},
  t: {tone: 0.55, width: 1.6, opacity: 0.9, outline: 0},
  m: {tone: 0.45, width: 1.2, opacity: 0.6, outline: 0},
  w: {tone: 0.35, width: 1, opacity: 0.35, outline: 0},
};

export const InkCity: React.FC<{data: CityData; reveal?: number}> = ({data, reveal = 1}) => {
  const built = useMemo(() => {
    const classes = (['w', 'm', 't', 'l', 'h'] as Cls[]).map((c) => ({c, ...buildClass(data.b, c)}));
    const roads = [0, 1, 2, 3].map((w) => lineSegs(data.roads.filter((r) => r[0] === w).map((r) => r.slice(1)), 0.3));
    return {
      classes,
      roads,
      rail: lineSegs(data.rail, 0.4),
      rivers: lineSegs(data.rivers, 0.2),
      water: flatShapes(data.water, 0.1),
      parks: flatShapes(data.parks, 0.05),
      ground: new PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2),
    };
  }, [data]);
  return (
    <group scale={CITY_SCALE}>
      <Ink geo={built.ground} edges={false} tone={0.22} />
      {built.parks ? <Ink geo={built.parks} edges={false} tone={0.42} /> : null}
      {built.water ? <Ink geo={built.water} edges={false} tone={0} /> : null}
      <InkLines segs={built.rivers} width={3.5} opacity={0.25} />
      {built.roads.map((segs, w) => (
        <InkLines key={w} segs={segs} width={[1, 1.4, 2, 2.6][w]} opacity={[0.22, 0.35, 0.45, 0.55][w]} />
      ))}
      <InkLines segs={built.rail} width={1.6} opacity={0.5} dash={14} />
      {built.classes.map(({c, geo, segs}) =>
        geo ? <Ink key={c} geo={geo} segs={segs} tone={STYLE[c].tone} width={STYLE[c].width} opacity={STYLE[c].opacity * reveal} outline={STYLE[c].outline} color={STYLE[c].color ?? C.ink} /> : null,
      )}
    </group>
  );
};
