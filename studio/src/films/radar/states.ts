// Whole-state openings and seamless dive pyramids built by tools/state_tex.py.
import STATES from './states.json';
import {CamPose, Patch} from './globe';
import type {Relief} from './Radar';

export type StateName = keyof typeof STATES;
/** A ground grid in metres: row-major north→south, west→east, sampled at pixel centres of `box` (lon0, lat0, lon1, lat1). */
export type GroundGrid = {box: number[]; w: number; h: number; m: number[]};
/** A parsed public/radar/<slug>/dive.json: nested patches from the whole state down to the target. With relief: `reliefKm` is
 * the lift (km) at height 1.0 (true scale), each patch's `height` its 16-bit RG height map, and `ground` one grid per patch
 * (same order and box). All optional: a dive.json without them draws flat. */
export type DiveSpec = {state: string; target: [number, number]; reliefKm?: number; patches: {tex: string; box: number[]; maskA?: string; height?: string; shade?: string; lights?: string}[]; ground?: GroundGrid[]};

const box4 = (tex: string, box: number[]): Patch['box'] => {
  if (box.length !== 4) throw new Error(`${tex}: box needs 4 numbers (lon0, lat0, lon1, lat1), got ${box.length}`);
  return [box[0], box[1], box[2], box[3]];
};

/** Top-down opening pose over a whole state, north up. */
export const stateView = (name: StateName): CamPose => ({...STATES[name].view, tilt: 0, head: 0});
/** The state's own texture, cut to its outline by its mask. */
export const statePatch = (name: StateName): Patch => {
  const {tex, box, mask} = STATES[name];
  return {tex, box: box4(tex, box), maskA: mask};
};
/** The dive's patches in drawing order (coarse to fine), box typed as the 4-tuple. Each one but the last has the next one's
 * box as its hole, so nested relief layers only overlap in the finer one's feather band. */
export const divePatches = (d: DiveSpec): Patch[] =>
  d.patches.map((p, i, all) => ({
    ...p,
    box: box4(p.tex, p.box),
    ...(p.height ? {reliefKm: d.reliefKm} : {}),
    ...(all[i + 1] ? {hole: box4(all[i + 1].tex, all[i + 1].box)} : {}),
  }));
/** One hl entry per patch maskA, all driven by `fn`, so a dive's nested levels light the state together. */
export const maskHl = (patches: Patch[], fn: (t: number) => number): Record<string, (t: number) => number> =>
  Object.fromEntries(patches.flatMap((p) => (p.maskA ? [[p.maskA, fn]] : [])));

/** Hillshade strength for dives with relief (Story `shade`; DEFAULT for new RADARs since 13 Dec 2026, user-approved): 0.6 gives
 * the slopes form; 1.0 blacks out the shadow side of a summit. The dive.json needs shade maps (tools/state_tex.py). */
export const DIVE_SHADE = 0.6;
/** Aerial-perspective haze for dives (Story `haze`; DEFAULT for new RADARs since 13 Dec 2026, user-approved after the Fable
 * review): far ground on tilted views fades to warm dark grey, the target stays crisp, the top-down open is unchanged. */
export const DIVE_HAZE = 1.0;
/** Relief mesh for dives (Story `mesh`; DEFAULT for new RADARs since 13 Dec 2026, user-approved): square cells, ~650k vertices a
 * relief patch, so ridges follow the height map (old 360 x 300: 135 x 232 m cells on a 24 m height map at dive2). */
export const DIVE_MESH = 'dense' as const;

/** The camera target follows the coarsest grid with cells this small (km), so it glides over ridges. */
const LIFT_CELL_KM = 2.5;
const KM_PER_DEG = 111.32;
const holds = ({box: [lo0, la0, lo1, la1]}: GroundGrid, lat: number, lon: number) => lon >= lo0 && lon <= lo1 && lat >= la0 && lat <= la1;
const cellKm = ({box: [lo0, la0, lo1, la1], w, h}: GroundGrid) => Math.max(((lo1 - lo0) / w) * KM_PER_DEG * Math.cos((((la0 + la1) / 2) * Math.PI) / 180), ((la1 - la0) / h) * KM_PER_DEG);
/** Bilinear sample (km) between pixel centres; the outer half pixel holds the edge value. */
const sample = ({box: [lo0, la0, lo1, la1], w, h, m}: GroundGrid, lat: number, lon: number) => {
  const fx = Math.min(w - 1, Math.max(0, ((lon - lo0) / (lo1 - lo0)) * w - 0.5));
  const fy = Math.min(h - 1, Math.max(0, ((la1 - lat) / (la1 - la0)) * h - 0.5));
  const [x0, y0] = [Math.floor(fx), Math.floor(fy)];
  const [x1, y1] = [Math.min(w - 1, x0 + 1), Math.min(h - 1, y0 + 1)];
  const [kx, ky] = [fx - x0, fy - y0];
  const row = (y: number) => m[y * w + x0] * (1 - kx) + m[y * w + x1] * kx;
  return (row(y0) * (1 - ky) + row(y1) * ky) / 1000;
};
const checkGround = (d: DiveSpec, g: GroundGrid[]) => {
  if (g.length !== d.patches.length) throw new Error(`dive.json: ${g.length} ground grids for ${d.patches.length} patches (one per patch, same order)`);
  g.forEach((gr, i) => {
    if (gr.box.length !== 4 || gr.box.some((v, j) => Math.abs(v - d.patches[i].box[j]) > 1e-6)) throw new Error(`dive.json: ground[${i}] box ${gr.box.join(', ')} differs from ${d.patches[i].tex} box ${d.patches[i].box.join(', ')}`);
    if (!(gr.w >= 1 && gr.h >= 1) || gr.m.length !== gr.w * gr.h) throw new Error(`dive.json: ground[${i}] has ${gr.m.length} heights for ${gr.w} x ${gr.h}`);
  });
};
/** Story.relief for a dive: ground = the finest grid holding the point (0 outside all); lift = the coarsest grid with cells of
 * LIFT_CELL_KM or less (for Kinabalu the second patch, ~2 km; the finest if none is), else the next finer one holding the
 * point, else the finest coarser one (no jump where the camera crosses into the smooth grid), else 0. No grids: flat. */
export const diveRelief = (d: DiveSpec): Relief => {
  const g = d.ground ?? [];
  if (d.ground) checkGround(d, g);
  const fine = [...g].reverse();
  const first = g.findIndex((gr) => cellKm(gr) <= LIFT_CELL_KM + 1e-9);
  const k = first < 0 ? g.length - 1 : first; // none that fine: the finest
  const smooth = [...g.slice(k), ...g.slice(0, k).reverse()];
  const at = (grids: GroundGrid[], lat: number, lon: number) => {
    const gr = grids.find((x) => holds(x, lat, lon));
    return gr ? sample(gr, lat, lon) : 0;
  };
  return {ground: (lat, lon) => at(fine, lat, lon), lift: (lat, lon) => at(smooth, lat, lon)};
};
