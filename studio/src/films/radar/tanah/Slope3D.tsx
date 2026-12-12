import React, {useMemo} from 'react';
import {BufferGeometry, ExtrudeGeometry, PlaneGeometry, Shape} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {AMBER} from '../ui';
import SLOPE_JSON from './slope.json';

// Ink-line 3D of the real hillside at Lebuh Rambai 13, Taman Seri Rambai, Paya Terubong, for the landslide RADAR (25 Okt 2026).
// Built by tools/build_slope.py: AWS terrarium z15 heights (SRTM-based, about 30 m real detail, so the slope is an estimate)
// on a 10 m grid over 1.4 km, 10 m contours, and the OSM buildings of public/inkline/city/towns/ayer-itam.json (ODbL) each
// standing on the lowest ground under it. The street is amber; which house was hit is not shown (the slide hit the back of
// one house on this street). The dashed line is where the cross-section is taken (steepest way up from the street, SE).
// Nothing moves but the camera, so no physics bodies. Scene units: 1 = 10 m, x east, z south, true vertical scale.

type SlopeData = {half: number; cell: number; n: number; h: number[][]; b: (number | string)[][]; roads: number[][]; street: number[][]; profile: number[][]; contours: number[]};
export const SLOPE = SLOPE_JSON as unknown as SlopeData;
const U = 0.1; // metres to scene units

export const CANVAS_TOP = 300;
export const CANVAS_H = 760;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 10%, black 82%, transparent 97%)';

const terrainGeo = () => {
  const {n, half, h} = SLOPE;
  const g = new PlaneGeometry(2 * half * U, 2 * half * U, n - 1, n - 1).rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, h[Math.floor(i / n)][i % n] * U);
  g.computeVertexNormals();
  return g;
};

const buildingsGeo = () => {
  const geos: BufferGeometry[] = [];
  const segs: number[] = [];
  for (const row of SLOPE.b) {
    const [g, ht] = [row[0] as number, row[1] as number];
    const pts = row.slice(3) as number[];
    const ring = Array.from({length: pts.length / 2}, (_, j) => [pts[2 * j] * U, pts[2 * j + 1] * U]);
    const base = g * U;
    const top = (g + ht) * U;
    geos.push(new ExtrudeGeometry(new Shape(ring.map(([x, z]) => ({x, y: -z}) as never)), {depth: top - base, bevelEnabled: false}).rotateX(-Math.PI / 2).translate(0, base, 0));
    ring.forEach(([x, z], i) => {
      const [nx, nz] = ring[(i + 1) % ring.length];
      segs.push(x, top, z, nx, top, nz, x, base, z, x, top, z);
    });
  }
  return {geo: mergeGeometries(geos, false), segs: new Float32Array(segs)};
};

const polySegs = (pts: number[][], lift = 0) => new Float32Array(pts.slice(1).flatMap((p, i) => [pts[i][0] * U, (pts[i][2] + lift) * U, pts[i][1] * U, p[0] * U, (p[2] + lift) * U, p[1] * U]));

/** Profile line on the ground, dashed, drawn to fraction `draw`. */
const profileSegs = (draw: number) => {
  const p = SLOPE.profile;
  const upto = Math.max(1, Math.floor(draw * (p.length - 1)));
  const out: number[] = [];
  for (let i = 0; i < upto; i += 2) {
    const [a, b] = [p[i], p[Math.min(i + 1, p.length - 1)]];
    out.push(a[2] * U, (a[1] + 3) * U, a[3] * U, b[2] * U, (b[1] + 3) * U, b[3] * U);
  }
  return new Float32Array(out);
};

export type SlopeState = {pose: CamPose; street: number; prof: number};

const Scene: React.FC<SlopeState> = ({pose, street, prof}) => {
  const built = useMemo(
    () => ({
      terrain: terrainGeo(),
      contours: new Float32Array(SLOPE.contours.map((v, i) => v * U + (i % 3 === 1 ? 0.15 : 0))),
      bld: buildingsGeo(),
      roads: new Float32Array(SLOPE.roads.flatMap((r) => Array.from(polySegs(Array.from({length: (r.length - 1) / 3}, (_, j) => [r[1 + 3 * j], r[2 + 3 * j], r[3 + 3 * j]]))))),
      street: polySegs(SLOPE.street, 1.5),
    }),
    [],
  );
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={built.terrain} tone={0.95} edges={false} />
      <InkLines segs={built.contours} width={1.5} opacity={0.55} />
      <InkLines segs={built.roads} width={1.4} opacity={0.45} />
      <Ink geo={built.bld.geo} segs={built.bld.segs} tone={0.5} width={1.1} opacity={0.75} />
      {street > 0 ? <InkLines segs={built.street} color={AMBER} width={6} opacity={street} fog={false} /> : null}
      {prof > 0 ? <InkLines segs={profileSegs(prof)} color={AMBER} width={4} fog={false} /> : null}
    </>
  );
};

export const SlopeCanvas: React.FC<SlopeState & {top?: number; h?: number}> = ({top = CANVAS_TOP, h = CANVAS_H, ...s}) => (
  <ThreeCanvas width={1080} height={h} dpr={2} camera={{near: 0.5, far: 3000}} style={{position: 'absolute', left: 0, top, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const slopeProj = (pose: CamPose, top = CANVAS_TOP, h = CANVAS_H) => projector(pose, 1080, h, top);

/** Street middle (scene units) and the top of the profile line. */
const mid = SLOPE.street[Math.floor(SLOPE.street.length / 2)];
export const STREET_MID: V3 = [mid[0] * U, mid[2] * U, mid[1] * U];
const pe = SLOPE.profile[SLOPE.profile.length - 1];
export const PROFILE_TOP: V3 = [pe[2] * U, pe[1] * U, pe[3] * U];

/** Camera from the north-west looking south-east up the slope; k 0..1 swings it a little and comes closer. */
export const slopePose = (k: number): CamPose => {
  const target: V3 = [4 + 8 * k, 7, 4 + 8 * k];
  const ang = Math.PI - 0.75 - 0.3 * k; // from the north-west, low, looking south-east up the slope (the profile climbs mid-frame)
  const dist = 64 - 10 * k;
  return {pos: [target[0] + Math.cos(ang) * dist, 20 - 4 * k, target[2] - Math.sin(ang) * dist], target, fov: 42};
};
