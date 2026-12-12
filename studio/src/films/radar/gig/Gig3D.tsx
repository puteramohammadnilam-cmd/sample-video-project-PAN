import React, {useMemo} from 'react';
import {ExtrudeGeometry, Shape} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {CityData, InkCity} from '../../inkline/InkCity';
import {AMBER} from '../ui';
import MELAKA_JSON from '../../../../public/inkline/city/towns/bandaraya-melaka.json';

// Ink-line 3D Bandaraya Melaka for RADAR Gig Melaka (25 Okt 2026): real OSM streets and buildings (ODbL), the Kampung Jawa
// neighbourhood as a ring on the ground (the café is not named by police, so no building is picked), and Hospital Melaka
// (OSM way 768331768, its 6 mapped buildings lit amber). The dashed line from Kampung Jawa to the hospital is the trip he
// was taken on (police: "dibawa ke Hospital Melaka"); the road route is not known, so it is a straight line. Nothing moves
// in this scene but the camera, so there are no physics bodies. Scene units: 1 = 10 m (InkCity scale), x east, z south.

const CITY = MELAKA_JSON as unknown as CityData;
const [LAT0, LON0] = CITY.origin;
const toScene = (lat: number, lon: number): V3 => [((lon - LON0) * 111320 * Math.cos((LAT0 * Math.PI) / 180)) / 10, 0, (-(lat - LAT0) * 110574) / 10];

/** Kampung Jawa neighbourhood node (Nominatim) and Hospital Melaka (OSM way 768331768 centre). */
export const KJ: V3 = toScene(2.1981412, 102.2501507);
export const HOSP: V3 = toScene(2.2187528, 102.2616417);
/** Rows of bandaraya-melaka.json whose centres fall inside the hospital outline (checked 25 Okt 2026). */
const HOSP_ROWS = [1076, 1077, 3109, 3110, 3265, 3266];

export const CANVAS_TOP = 300;
export const CANVAS_H = 760;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 10%, black 80%, transparent 96%)';

const Hospital: React.FC<{k: number}> = ({k}) => {
  const geo = useMemo(() => {
    const geos = HOSP_ROWS.map((i) => {
      const row = CITY.b[i];
      const [base, top] = [row[0] as number, row[1] as number];
      const pts = row.slice(3) as number[];
      const shape = new Shape(Array.from({length: pts.length / 2}, (_, j) => ({x: pts[2 * j], y: -pts[2 * j + 1]}) as never));
      return new ExtrudeGeometry(shape, {depth: (top - base) * 1.15, bevelEnabled: false}).rotateX(-Math.PI / 2).translate(0, base, 0);
    });
    return mergeGeometries(geos, false);
  }, []);
  if (k <= 0) return null;
  return (
    <group scale={0.1}>
      <Ink geo={geo} tone={0.9} outline={3} width={2.2} color={AMBER} opacity={k} />
    </group>
  );
};

/** Ring on the ground, radius in scene units, drawn as segments. */
const ring = (c: V3, r: number, n = 72, y = 0.6) =>
  new Float32Array(Array.from({length: n}, (_, i) => {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    return [c[0] + Math.cos(a0) * r, y, c[2] + Math.sin(a0) * r, c[0] + Math.cos(a1) * r, y, c[2] + Math.sin(a1) * r];
  }).flat());

/** Dashed straight line from a to b, drawn to fraction `draw`. */
const dashes = (a: V3, b: V3, draw: number, dash = 3.2, gap = 2.4, y = 0.8) => {
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const ux = (b[0] - a[0]) / L;
  const uz = (b[2] - a[2]) / L;
  const out: number[] = [];
  for (let s = 0; s < L * draw; s += dash + gap) {
    const e = Math.min(s + dash, L * draw);
    out.push(a[0] + ux * s, y, a[2] + uz * s, a[0] + ux * e, y, a[2] + uz * e);
  }
  return new Float32Array(out);
};

export type GigState = {t: number; pose: CamPose; ring: number; trip: number; hosp: number};

const Scene: React.FC<GigState> = ({t, pose, ring: rk, trip, hosp}) => {
  const pulse = 10 + 3 * Math.sin(t * 3.2);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkCity data={CITY} />
      {rk > 0 ? <InkLines segs={ring(KJ, 9 * rk)} color={AMBER} width={4} fog={false} /> : null}
      {rk > 0 ? <InkLines segs={ring(KJ, pulse * rk)} color={AMBER} width={2} opacity={0.45} fog={false} /> : null}
      {trip > 0 ? <InkLines segs={dashes(KJ, HOSP, trip)} color={AMBER} width={4} fog={false} /> : null}
      <Hospital k={hosp} />
    </>
  );
};

export const GigCanvas: React.FC<GigState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.5, far: 4000}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const gigProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** Camera: close over Kampung Jawa (k = 0), pulled back south-west so both places fit (k = 1). */
export const gigPose = (k: number, turn = 0): CamPose => {
  const mid = mix(KJ, HOSP, 0.5);
  const target = mix(KJ, mid, k);
  const dist = 70 + 250 * k;
  const ang = -2.45 + 0.25 * turn; // from the south-west, looking north-east
  return {pos: [target[0] + Math.cos(ang) * dist, 42 + 230 * k, target[2] - Math.sin(ang) * dist], target, fov: 42};
};
