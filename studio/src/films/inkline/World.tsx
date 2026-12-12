import React from 'react';
import {BoxGeometry, BufferGeometry, ConeGeometry, ExtrudeGeometry, Shape} from 'three';
import {BRAND} from '../../lib/theme';
import {Ink, InkLines} from './Ink';

// RTS Link world for the ink-line style test. Illustrative layout, not to scale (the real line runs beside the Causeway).
// 1 unit is roughly 120 m; the strait spans x -8..8, JB on the left, Singapore on the right.
// v5: flat tones with surface texture, contours on key objects, a textured water surface with fewer streaks.
// v4 detail: train doors, bogies and headlights; deck parapets, rails and pier caps; Causeway lamps; station fins
// and roof ribs; shore trees; pier reflections; an engraved sun low behind JB.

export const AMBER = BRAND.accent;
export const L = 17; // stations at x = -L (Bukit Chagar) and x = +L (Woodlands North)
export const DECK_Y = 3.2;
export const VZ = -3; // RTS viaduct line
export const CZ = 4; // Causeway line, in front
export const LAND = 0.5;
export const SET: [number, number, number] = [-60, 0, 0]; // station interior set, built away from the bridge

export const rnd = (n: number) => {
  const s = Math.sin(n * 91.345) * 47453.5453;
  return s - Math.floor(s);
};
const box = (w: number, h: number, d: number, y0 = 0) => new BoxGeometry(w, h, d).translate(0, h / 2 + y0, 0);
const extrude = (pts: [number, number][], depth: number, arc?: number) => {
  const s = new Shape();
  s.moveTo(...pts[0]);
  pts.slice(1).forEach((p) => s.lineTo(...p));
  if (arc) s.absarc(0, 0, arc, 0, Math.PI, false);
  s.closePath();
  return new ExtrudeGeometry(s, {depth, bevelEnabled: false, curveSegments: 18}).translate(0, 0, -depth / 2);
};
/** Thin arch ring (a roof rib), radius r, standing in the XY plane. */
const rib = (r: number) => {
  const s = new Shape();
  s.absarc(0, 0, r + 0.06, 0, Math.PI, false); // outer edge, right to left over the top
  s.absarc(0, 0, r, Math.PI, 0, true); // inner edge, back left to right
  s.closePath();
  return new ExtrudeGeometry(s, {depth: 0.08, bevelEnabled: false, curveSegments: 18}).translate(0, 0, -0.04);
};

type Geos = Record<string, BufferGeometry>;
let cache: Geos | null = null;
/** One shared set of geometries for every shot (built on first use). */
export const geos = (): Geos =>
  (cache ??= {
    land: box(26, LAND, 28),
    causeway: box(18, LAND, 1.8),
    deck: box(2 * L, 0.28, 0.9, DECK_Y - 0.14),
    parapet: box(2 * L, 0.2, 0.07),
    rail: box(2 * L, 0.05, 0.06),
    pier: box(0.24, DECK_Y, 0.5),
    pierCap: box(0.42, 0.22, 1.15),
    jbHall: box(3.8, 3.4, 2.8),
    jbRoof: box(4.8, 0.3, 3.4),
    fin: box(0.07, 2.9, 0.18),
    sgHall: box(3.6, 2.6, 2.8),
    sgRoof: extrude([[-1.8, 0], [1.8, 0]], 3.0, 1.8),
    rib: rib(1.8),
    carBody: box(0.55, 0.2, 0.3),
    carCab: box(0.3, 0.15, 0.27),
    lampPole: box(0.05, 1.1, 0.05),
    lampHead: box(0.34, 0.05, 0.08),
    tree: new ConeGeometry(0.55, 1.15, 16).translate(0, 0.57 + 0.25, 0),
    water: box(16, 0.02, 40, -0.04),
    trunk: box(0.08, 0.28, 0.08),
    nose: extrude([[-0.8, 0], [0.55, 0], [0.8, 0.22], [0.72, 0.45], [0.5, 0.6], [-0.8, 0.6]], 0.62),
    mid: box(1.6, 0.6, 0.62),
    win: box(1.2, 0.2, 0.64),
    door: box(0.22, 0.42, 0.635),
    bogie: box(0.5, 0.1, 0.5, -0.1),
    lamp: box(0.04, 0.07, 0.12),
    tower: box(1, 1, 1),
    // station interior set
    floor: box(12, 0.3, 7, -0.3),
    backWall: box(12, 3.6, 0.2),
    sideWall: box(0.2, 3.6, 7),
    post: box(0.18, 0.9, 0.7),
    edge: box(0.4, 0.3, 7),
  });

const PIERS = Array.from({length: 9}, (_, i) => -14.4 + i * 3.6); // wide spacing so piers do not strobe
const LAMPS = [-7.2, -3.6, 0, 3.6, 7.2];
const SKY = [
  ...Array.from({length: 9}, (_, i) => ({x: -28 + i * 2.1, z: -11 - 4 * rnd(i), w: 1.2 + 0.6 * rnd(i + 20), h: 2.5 + 4 * rnd(i + 40), d: 1.2})), // JB towers
  ...Array.from({length: 7}, (_, i) => ({x: 11.5 + i * 2.5, z: -11 - 3 * rnd(i + 60), w: 2.2, h: 2 + 2 * rnd(i + 80), d: 0.8})), // Singapore HDB slabs
];
const TREES = [-1, 1].flatMap((side) =>
  Array.from({length: 7}, (_, i) => ({x: side * (9.3 + 1.6 * rnd(i + side * 40 + 80)), z: -9 + i * 1.7 + 0.6 * rnd(i + 90), s: 0.75 + 0.5 * rnd(i + side * 7 + 100)})).filter((tr) => Math.abs(tr.z - VZ) > 0.9 && Math.abs(tr.z - CZ) > 1.3),
);
const JAM = Array.from({length: 32}, (_, i) => -13 + i * 0.68); // towards Singapore, nose to tail
const FLOW = [9, 5.5, 1.5, -3]; // towards JB, moving
const seg = (x: number, z: number, len: number) => [x, 0.01, z, x + len, 0.01, z];
// still water streaks; any that fall under the land boxes are hidden by the land fill
const STREAKS = new Float32Array(Array.from({length: 100}, (_, i) => seg(-8 + 16 * rnd(i), -14 + 23 * rnd(i + 300), 0.3 + rnd(i + 600))).flat());
// broken reflections under each pier over the water, stretching towards the viewer
const REFLECT = new Float32Array(
  PIERS.filter((x) => Math.abs(x) < 7.6)
    .flatMap((x, i) => Array.from({length: 5}, (_, k) => seg(x - 0.12 - 0.05 * k, VZ + 0.55 + 0.38 * k, 0.24 + 0.1 * k + 0.06 * rnd(i * 5 + k))))
    .flat(),
);
const GLOW = Array.from({length: 14}, (_, i) => ({dx: -3.3 + 6.6 * rnd(i + 700), z: VZ + 0.6 + 1.8 * rnd(i + 900), len: 0.3 + 0.7 * rnd(i + 50)}));
// engraved sun: outline plus horizontal strokes that thin out towards the bottom, standing far behind JB
const SUN = {x: -9, y: 7.6, z: -38, r: 3.4};
const SUN_SEGS = new Float32Array(
  [
    ...Array.from({length: 72}, (_, i) => {
      const a0 = (i / 72) * Math.PI * 2;
      const a1 = ((i + 1) / 72) * Math.PI * 2;
      return [SUN.x + SUN.r * Math.cos(a0), SUN.y + SUN.r * Math.sin(a0), SUN.z, SUN.x + SUN.r * Math.cos(a1), SUN.y + SUN.r * Math.sin(a1), SUN.z];
    }),
    ...Array.from({length: 12}, (_, k) => {
      const y = SUN.r - 0.45 - k * 0.52;
      const half = Math.sqrt(Math.max(0, SUN.r * SUN.r - y * y)) * (0.92 - 0.04 * k);
      return k > 9 ? [] : [SUN.x - half, SUN.y + y, SUN.z, SUN.x + half, SUN.y + y, SUN.z];
    }),
  ].flat(),
);

/** Four-car shuttle, centred on its origin, running along +x. */
export const Train: React.FC<{draw?: number}> = ({draw = 1}) => {
  const g = geos();
  const ink = {color: AMBER, draw, tone: 0.45};
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const nose = i === 0 || i === 3;
        return (
          <group key={i} position={[(i - 1.5) * 1.66, 0, 0]} rotation={[0, i === 0 ? Math.PI : 0, 0]}>
            <Ink geo={nose ? g.nose : g.mid} width={3} outline={3.5} {...ink} />
            <Ink geo={g.win} pos={[nose ? -0.2 : 0, 0.28, 0]} scale={nose ? [0.8, 1, 1] : 1} width={2.5} {...ink} tone={0} />
            {(nose ? [-0.68] : [-0.68, 0.68]).map((dx) => (
              <Ink key={dx} geo={g.door} pos={[dx, 0.06, 0]} width={2} {...ink} tone={0} />
            ))}
            {[-0.48, 0.48].map((dx) => (
              <Ink key={`b${dx}`} geo={g.bogie} pos={[dx, 0, 0]} width={2} {...ink} tone={0} />
            ))}
            {nose ? [-0.18, 0.18].map((dz) => <Ink key={`h${dz}`} geo={g.lamp} pos={[0.73, 0.16, dz]} width={2} {...ink} tone={1} />) : null}
          </group>
        );
      })}
    </>
  );
};

type BridgeProps = {t: number; trainX: number; draw: (x: number) => number; glow: number; cars: number; sun: number};

/** Strait, Causeway with its jam, the RTS viaduct, both stations, skylines, trees and the train. */
export const Bridge: React.FC<BridgeProps> = ({t, trainX, draw: d, glow, cars, sun}) => {
  const g = geos();
  const glowSegs = new Float32Array(GLOW.flatMap((s) => [trainX + s.dx, 0.02, s.z, trainX + s.dx + s.len, 0.02, s.z]));
  const water = 0.28 * Math.min(1, t / 1.2);
  return (
    <>
      {sun > 0 ? <InkLines segs={SUN_SEGS} width={2.5} opacity={0.5 * sun} fog={false} /> : null}
      <Ink geo={g.water} pos={[0, 0, -8]} edges={false} tone={0.12 * Math.min(1, t / 1.2)} />
      <InkLines segs={STREAKS} width={2} opacity={water} />
      <InkLines segs={REFLECT} width={2} opacity={water * 1.4} />
      {glow > 0 ? <InkLines segs={glowSegs} color={AMBER} width={2.5} opacity={0.6 * glow} /> : null}
      <Ink geo={g.land} pos={[-21, 0, -8]} draw={d(-21)} tone={0.4} />
      <Ink geo={g.land} pos={[21, 0, -8]} draw={d(21)} tone={0.4} />
      {SKY.map((b, i) => (
        <Ink key={i} geo={g.tower} pos={[b.x, LAND, b.z]} scale={[b.w, b.h, b.d]} width={2.5} opacity={0.45} draw={d(b.x)} tone={0.7} />
      ))}
      {TREES.map((tr, i) => (
        <group key={`t${i}`} position={[tr.x, LAND, tr.z]} scale={tr.s}>
          <Ink geo={g.trunk} width={2} draw={d(tr.x)} tone={0} />
          <Ink geo={g.tree} edges={false} outline={2.5} draw={d(tr.x)} tone={0.7} />
        </group>
      ))}
      <Ink geo={g.causeway} pos={[0, 0, CZ]} draw={d(0)} tone={0.35} outline={2.5} />
      {LAMPS.map((x) => (
        <group key={`l${x}`} position={[x, LAND, CZ]}>
          <Ink geo={g.lampPole} width={2} draw={d(x)} tone={0} />
          <Ink geo={g.lampHead} pos={[0, 1.1, 0]} width={2} draw={d(x)} tone={0} />
        </group>
      ))}
      {JAM.map((x0, i) => {
        const x = x0 + 0.1 * t;
        return (
          <group key={`j${i}`} position={[x, LAND, CZ - 0.45]}>
            <Ink geo={g.carBody} width={2.5} opacity={cars} draw={d(x)} tone={0.4} />
            <Ink geo={g.carCab} pos={[-0.05, 0.2, 0]} width={2.5} opacity={cars} draw={d(x)} tone={0} />
          </group>
        );
      })}
      {FLOW.map((x0, i) => {
        const x = x0 - 0.6 * t;
        return (
          <group key={`f${i}`} position={[x, LAND, CZ + 0.45]}>
            <Ink geo={g.carBody} width={2.5} opacity={0.7 * cars} draw={d(x)} tone={0.4} />
            <Ink geo={g.carCab} pos={[0.05, 0.2, 0]} width={2.5} opacity={0.7 * cars} draw={d(x)} tone={0} />
          </group>
        );
      })}
      {PIERS.map((x, i) => (
        <group key={`p${i}`} position={[x, 0, VZ]}>
          <Ink geo={g.pier} width={2.5} draw={d(x)} tone={0.55} />
          <Ink geo={g.pierCap} pos={[0, DECK_Y - 0.36, 0]} width={2.5} draw={d(x)} tone={0.5} />
        </group>
      ))}
      <Ink geo={g.deck} pos={[0, 0, VZ]} draw={d(0)} tone={0.5} outline={2.5} />
      {[-0.42, 0.42].map((dz) => (
        <Ink key={`pa${dz}`} geo={g.parapet} pos={[0, DECK_Y + 0.14, VZ + dz]} width={2} draw={d(0)} tone={0} />
      ))}
      {[-0.16, 0.16].map((dz) => (
        <Ink key={`ra${dz}`} geo={g.rail} pos={[0, DECK_Y + 0.14, VZ + dz]} width={1.5} opacity={0.7} draw={d(0)} tone={0} />
      ))}
      <Ink geo={g.jbHall} pos={[-L - 0.4, LAND, VZ]} draw={d(-L)} tone={0.55} outline={3} />
      <Ink geo={g.jbRoof} pos={[-L - 0.4, LAND + 3.4, VZ]} draw={d(-L)} tone={0.5} outline={3} />
      {Array.from({length: 9}, (_, i) => -L - 0.4 - 1.6 + i * 0.4).map((x) => (
        <Ink key={`fin${x}`} geo={g.fin} pos={[x, LAND + 0.25, VZ + 1.48]} width={2} draw={d(-L)} tone={0} />
      ))}
      <Ink geo={g.sgHall} pos={[L + 0.4, LAND, VZ]} draw={d(L)} tone={0.55} outline={3} />
      <Ink geo={g.sgRoof} pos={[L + 0.4, LAND + 2.6, VZ]} draw={d(L)} tone={0.6} outline={3} />
      {[-0.75, 0, 0.75].map((dz) => (
        <Ink key={`rib${dz}`} geo={g.rib} pos={[L + 0.4, LAND + 2.6, VZ + dz]} width={2} draw={d(L)} tone={0} />
      ))}
      <group position={[trainX, DECK_Y + 0.24, VZ]}>
        <Train draw={d(trainX)} />
      </group>
    </>
  );
};

// ---------- station interior (cutaway: front wall and roof removed) ----------
export const GATE_A = -2.2; // Malaysia exit e-gates
export const GATE_B = 1.0; // Singapore entry e-gates
export const LANES = [-1.8, -0.6, 0.6, 1.8];
const POSTS = [-2.4, -1.2, 0, 1.2, 2.4];

export const Concourse: React.FC = () => {
  const g = geos();
  return (
    <group position={SET}>
      <Ink geo={g.floor} tone={0.18} />
      <Ink geo={g.backWall} pos={[0, 0, -3.5]} width={2.5} tone={0.5} />
      <Ink geo={g.sideWall} pos={[-6, 0, 0]} width={2.5} tone={0.5} />
      {[GATE_A, GATE_B].map((x) =>
        POSTS.map((z) => <Ink key={`${x}${z}`} geo={g.post} pos={[x, 0, z]} width={2.5} tone={0.5} />),
      )}
      <Ink geo={g.edge} pos={[3.4, 0, 0]} width={2.5} tone={0.4} />
      <group position={[4.6, 0.25, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <Train />
      </group>
    </group>
  );
};

/** Passenger walking through both gate lines to the platform (world position; null before start or after boarding). */
export const walker = (i: number, t: number, start: number): [number, number, number] | null => {
  const lane = LANES[i % LANES.length];
  const z0 = -2.8 + 5.6 * rnd(i + 1200);
  const pts: [number, number][] = [[-5.4, z0], [GATE_A - 0.5, lane], [GATE_B + 0.5, lane], [4.0, lane + 0.35 * (rnd(i + 1300) - 0.5)]];
  let d = (t - start - i * 0.16) * 1.9;
  if (d < 0) return null;
  for (let k = 1; k < pts.length; k++) {
    const [ax, az] = pts[k - 1];
    const [bx, bz] = pts[k];
    const len = Math.hypot(bx - ax, bz - az);
    if (d <= len) return [SET[0] + ax + ((bx - ax) * d) / len, 0.35, az + ((bz - az) * d) / len];
    d -= len;
  }
  return null;
};
