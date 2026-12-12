import type {Body} from './physics';
import type {CamPose, V3} from './Stage';

// Rules for a one-take 3D set (default for new PAKSI 3D sets since 14 Nov 2026, from the review of FOKUS "Skandal Nvidia"):
//   camera: keys in order, a move of more than 1 m lasts at least 2.4 s, and the camera never comes within 2 m of a body
//           (v1 flew 0.6 m past a lorry's tail and filled the frame with blank rack sides);
//   labels: no shown label covers a painted sign plate, a fixed chip or another label (v1 put tags on the signs they named).
// Same pattern as assertPhysics: checked over the whole take, cached, and thrown from the scene's render so a broken take never renders.

/** A camera key at story second T. `via` bends the move that arrives at this key round an obstacle (quadratic Bezier). */
export type TakeKey = CamPose & {T: number; via?: V3; name?: string};

const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const span3 = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Camera pose at story second T: sine-eased between keys, held before the first and after the last. */
export const poseAt = (T: number, keys: TakeKey[]): CamPose => {
  const n = keys.findIndex((k) => k.T > T);
  const i = n < 0 ? keys.length - 1 : Math.max(0, n - 1);
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.T > a.T ? sine(Math.max(0, Math.min(1, (T - a.T) / (b.T - a.T)))) : 0;
  const pos = b.via ? mix(mix(a.pos, b.via, k), mix(b.via, b.pos, k), k) : mix(a.pos, b.pos, k);
  return {pos, target: mix(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};

export const CAM_CLEAR = 2; // m
export const MOVE_MIN_S = 2.4;
/** Changes whenever the take's timing does; use it as the label rule's stamp. */
export const takeStamp = (keys: TakeKey[]): string => keys.map((k) => k.T.toFixed(3)).join(',');
const nameOf = (k: TakeKey) => k.name ?? `at ${k.T.toFixed(1)} s`;

const cameraError = (keys: TakeKey[], bodies: Body[], [t0, t1]: [number, number]): string | null => {
  const late = keys.slice(1).find((k, i) => k.T <= keys[i].T);
  if (late) return `key "${nameOf(late)}" does not come after the key before it (a line got shorter?)`;
  const rush = keys.slice(1).find((k, i) => span3(k.pos, keys[i].pos) > 1 && k.T - keys[i].T < MOVE_MIN_S - 1e-6);
  if (rush) return `the move to key "${nameOf(rush)}" is shorter than ${MOVE_MIN_S} s`;
  for (let T = t0; T <= t1; T += 0.1) {
    const p = poseAt(T, keys).pos;
    for (const b of bodies) {
      const {p: o, yaw = 0} = b.at(T);
      const c = b.centre ?? [0, b.size[1] / 2, 0];
      const [dx, dz] = [p[0] - o[0], p[2] - o[2]];
      const local = [dx * Math.cos(yaw) - dz * Math.sin(yaw), p[1] - o[1], dx * Math.sin(yaw) + dz * Math.cos(yaw)]; // camera in the body's own frame
      const d = Math.hypot(...[0, 1, 2].map((j) => Math.max(0, Math.abs(local[j] - c[j]) - b.size[j] / 2)));
      if (d < CAM_CLEAR) return `camera is ${d.toFixed(1)} m from ${b.name} at ${T.toFixed(1)} s (min ${CAM_CLEAR} m)`;
    }
  }
  return null;
};

const camChecked = new Map<string, string | null>();
/** Call inside the scene's render. Bodies are the same list given to assertPhysics (size them from the drawn geometry). */
export const assertCamera = (scene: string, keys: TakeKey[], bodies: Body[], span: [number, number]): void => {
  const id = `${scene}|${takeStamp(keys)}`;
  if (!camChecked.has(id)) camChecked.set(id, cameraError(keys, bodies, span));
  const err = camChecked.get(id);
  if (err) throw new Error(`${scene}, camera rule: ${err}. Bend the move with a "via" point, end it further away or give it more time.`);
};

// ---------- labels ----------
export type Box = {left: number; top: number; w: number; h: number};
export type Pt = {x: number; y: number};

/** Share of the smaller box that the two boxes share (0 = clear of each other). */
export const overlap = (a: Box, b: Box): number => {
  const ix = Math.min(a.left + a.w, b.left + b.w) - Math.max(a.left, b.left);
  const iy = Math.min(a.top + a.h, b.top + b.h) - Math.max(a.top, b.top);
  return ix <= 0 || iy <= 0 ? 0 : (ix * iy) / Math.min(a.w * a.h, b.w * b.h);
};

/** Share of a box (sampled on a 9 x 5 grid) that lies inside a convex quad given corner by corner. */
export const cover = (b: Box, q: Pt[]): number => {
  let n = 0;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 5; j++) {
      const [x, y] = [b.left + (b.w * (i + 0.5)) / 9, b.top + (b.h * (j + 0.5)) / 5];
      const side = q.map((p, e) => (q[(e + 1) % q.length].x - p.x) * (y - p.y) - (q[(e + 1) % q.length].y - p.y) * (x - p.x));
      if (side.every((v) => v >= 0) || side.every((v) => v <= 0)) n++;
    }
  }
  return n / 45;
};

/** What is on screen at one moment: labels that move with the 3D, chips at fixed places, and sign plates (null = off screen). */
export type LabelSample = {tags: {id: string; box: Box}[]; chips: {id: string; box: Box}[]; plates: {id: string; quad: Pt[] | null}[]};

const PLATE_MAX = 0.08; // share of a label allowed over a plate
const LABEL_MAX = 0.05; // share of the smaller box two labels may share

const labelErrors = ([t0, t1]: [number, number], sample: (T: number) => LabelSample): string | null => {
  const found = new Map<string, number>(); // "a covers b" -> first second it happens
  for (let T = t0; T <= t1; T += 0.1) {
    const {tags, chips, plates} = sample(T);
    tags.forEach((a, i) => {
      const onPlate = plates.filter((p) => p.quad && cover(a.box, p.quad) > PLATE_MAX).map((p) => p.id);
      const onLabel = [...tags.slice(i + 1), ...chips].filter((b) => overlap(a.box, b.box) > LABEL_MAX).map((b) => `label "${b.id}"`);
      [...onPlate, ...onLabel].forEach((h) => found.has(`label "${a.id}" covers ${h}`) || found.set(`label "${a.id}" covers ${h}`, T));
    });
  }
  return found.size ? [...found].map(([m, T]) => `${m} from ${T.toFixed(1)} s`).join('; ') : null;
};

const labelChecked = new Map<string, string | null>();
/** Call inside the scene's render. `stamp` changes when the timing does (the camera keys' seconds), so a stale result is never reused. */
export const assertLabels = (scene: string, stamp: string, span: [number, number], sample: (T: number) => LabelSample): void => {
  const id = `${scene}|${stamp}`;
  if (!labelChecked.has(id)) labelChecked.set(id, labelErrors(span, sample));
  const err = labelChecked.get(id);
  if (err) throw new Error(`${scene}, label rule: ${err}. Move the label or the camera.`);
};
