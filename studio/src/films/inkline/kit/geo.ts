import {BoxGeometry, BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Geometry helpers for the ink-line starter kit. Units are metres; models stand on y = 0 and face +x (vehicles) or
// +z (buildings, people). Shapes are kept simple: the Ink renderer adds tone, contour and creases.

export type P2 = [number, number];

/** Box of w x h x d with its base at y0, centred on (x, z). */
export const box = (w: number, h: number, d: number, y0 = 0, x = 0, z = 0) => new BoxGeometry(w, h, d).translate(x, h / 2 + y0, z);
/** Upright cylinder, base at y0. */
export const cyl = (r: number, h: number, y0 = 0, x = 0, z = 0, seg = 18, rTop = r) => new CylinderGeometry(rTop, r, h, seg).translate(x, h / 2 + y0, z);
/** Wheel lying across the vehicle (axis along z). `seg` 20 is the kit default; Smooth3D.round scenes pass ROUND_SEG. */
export const wheel = (r: number, w: number, seg = 20) => new CylinderGeometry(r, r, w, seg).rotateX(Math.PI / 2);
/** Facets for round parts that come close to the camera (tyres, hubs) in Smooth3D.round scenes: a 20-gon tyre showed its corners. */
export const ROUND_SEG = 48;
/** Side profile in the XY plane (x along the length, y up) extruded across z, centred. */
export const profile = (pts: P2[], depth: number) => new ExtrudeGeometry(new Shape(pts.map(([x, y]) => ({x, y}) as never)), {depth, bevelEnabled: false, curveSegments: 12}).translate(0, 0, -depth / 2);
/** Gable roof running along x: span across z, ridge height h, base at y0. */
export const gable = (length: number, span: number, h: number, y0: number) =>
  profile([[-span / 2, 0], [span / 2, 0], [0, h]], length).rotateY(Math.PI / 2).translate(0, y0, 0);
/** Flat planform (plan view, x and z) with a thickness, base at y0. Points are [x, z]. */
export const plan = (pts: P2[], thick: number, y0 = 0) =>
  new ExtrudeGeometry(new Shape(pts.map(([x, z]) => ({x, y: -z}) as never)), {depth: thick, bevelEnabled: false}).rotateX(-Math.PI / 2).translate(0, y0, 0);
/** Many parts as one mesh (one draw, one batch of creases). */
export const merge = (geos: BufferGeometry[]) => mergeGeometries(geos.map((g) => (g.index ? g.toNonIndexed() : g)), false);
