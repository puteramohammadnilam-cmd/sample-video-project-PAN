import type {V3} from './Stage';

// "A bit of real physics" for PAKSI 3D scenes (user, 24 Oct 2026): scripted motion, but it must obey three rules, checked
// over the scene's whole time span before a frame renders, like the RADAR slow-camera rule:
//   1. solid: two bodies never pass through each other (boxes turned by their yaw, with a clearance gap);
//   2. grounded: a vehicle's base sits on its surface (road, deck, sea), never floats or sinks;
//   3. mass: nothing starts, stops or swerves faster than a real vehicle can (no teleports, no instant turns).
// Contact that is the story (a crash, a boarding) goes in `contacts`; cargo that rides on a body is part of that body.
// Things that are let go use fall(), not a pop-in.

export type Body = {
  name: string;
  /** Length (local x), height (y), width (z) in metres, before yaw. */
  size: V3;
  /** Where the body's origin is and its yaw (rad about +y, same as the group's rotation) at story time t. */
  at: (t: number) => {p: V3; yaw?: number};
  /** Box centre relative to the origin, before yaw (default [0, size y / 2, 0]: origin at the middle of the base). */
  centre?: V3;
  /** Surface height under (x, z): the base (centre y - size y / 2) must stay within GROUND_TOL of it. */
  ground?: (x: number, z: number) => number;
  /** Largest acceleration in m/s², default MAX_ACCEL. Infinity for a body that is meant to jump (an explosion, a cut). */
  maxAccel?: number;
};

export type PhysicsOpts = {fps?: number; clearance?: number; contacts?: [string, string][]};

const MAX_ACCEL = 8; // m/s²: a car's hard brake; ships and trains are far gentler
const GROUND_TOL = 0.3; // m
const CLEARANCE = 0.5; // m: closest two hulls may pass

type Box = {cx: number; cz: number; y0: number; y1: number; ux: number; uz: number; hx: number; hz: number};

const boxAt = (b: Body, t: number): Box => {
  const {p, yaw = 0} = b.at(t);
  const [ox, oy, oz] = b.centre ?? [0, b.size[1] / 2, 0];
  const ux = Math.cos(yaw);
  const uz = -Math.sin(yaw); // three.js: local +x turns to (cos, 0, -sin) under rotation.y
  return {cx: p[0] + ox * ux + oz * Math.sin(yaw), cz: p[2] + ox * uz + oz * Math.cos(yaw), y0: p[1] + oy - b.size[1] / 2, y1: p[1] + oy + b.size[1] / 2, ux, uz, hx: b.size[0] / 2, hz: b.size[2] / 2};
};

/** Separating-axis test for two yawed boxes, grown by `gap`. */
const overlaps = (a: Box, b: Box, gap: number): boolean => {
  if (a.y1 <= b.y0 || b.y1 <= a.y0) return false;
  const dx = b.cx - a.cx;
  const dz = b.cz - a.cz;
  const half = (s: Box, nx: number, nz: number) => s.hx * Math.abs(s.ux * nx + s.uz * nz) + s.hz * Math.abs(-s.uz * nx + s.ux * nz);
  return [[a.ux, a.uz], [-a.uz, a.ux], [b.ux, b.uz], [-b.uz, b.ux]].every(([nx, nz]) => Math.abs(dx * nx + dz * nz) < half(a, nx, nz) + half(b, nx, nz) + gap);
};

/** Every broken rule over [t0, t1], first frame of each, as readable lines. */
export const physicsErrors = (bodies: Body[], [t0, t1]: [number, number], opts: PhysicsOpts = {}): string[] => {
  const fps = opts.fps ?? 30;
  const gap = opts.clearance ?? CLEARANCE;
  const allowed = new Set((opts.contacts ?? []).flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
  const errs = new Map<string, string>();
  const note = (key: string, msg: string) => errs.has(key) || errs.set(key, msg);
  const n = Math.ceil((t1 - t0) * fps);
  const ts = Array.from({length: n + 1}, (_, i) => t0 + i / fps);
  const boxes = bodies.map((b) => ts.map((t) => boxAt(b, t)));
  ts.forEach((t, i) => {
    const at = `${t.toFixed(2)} s`;
    bodies.forEach((a, ai) => {
      const A = boxes[ai][i];
      for (let bi = ai + 1; bi < bodies.length; bi++) {
        if (!allowed.has(`${a.name}|${bodies[bi].name}`) && overlaps(A, boxes[bi][i], gap)) note(`hit ${ai} ${bi}`, `${a.name} goes through ${bodies[bi].name} at ${at}`);
      }
      if (a.ground) {
        const off = A.y0 - a.ground(A.cx, A.cz);
        if (Math.abs(off) > GROUND_TOL) note(`ground ${ai}`, `${a.name} ${off > 0 ? 'floats' : 'sinks'} ${Math.abs(off).toFixed(1)} m at ${at}`);
      }
      if (i >= 2) {
        const [p0, p1, p2] = [boxes[ai][i - 2], boxes[ai][i - 1], A];
        const acc = Math.hypot(p2.cx - 2 * p1.cx + p0.cx, p2.y0 - 2 * p1.y0 + p0.y0, p2.cz - 2 * p1.cz + p0.cz) * fps * fps;
        const max = a.maxAccel ?? MAX_ACCEL;
        if (acc > max) note(`acc ${ai}`, `${a.name} jerks at ${acc.toFixed(0)} m/s² (max ${max}) at ${at}`);
      }
    });
  });
  return [...errs.values()];
};

const checked = new Map<string, string[]>();
/** Call inside the scene's render: throws (once computed, cached per scene) so a broken take never renders. */
export const assertPhysics = (scene: string, bodies: Body[], span: [number, number], opts?: PhysicsOpts): void => {
  if (!checked.has(scene)) checked.set(scene, physicsErrors(bodies, span, opts));
  const errs = checked.get(scene) ?? [];
  if (errs.length) throw new Error(`${scene}, 3D physics rule: ${errs.slice(0, 4).join('; ')}. Move a path, keep more clearance, or list a story contact.`);
};

/** Height above its rest for something let go at t0 from h metres: real gravity, then one small bounce (restitution e). */
export const fall = (t: number, t0: number, h: number, e = 0.3, g = 9.81): number => {
  const dt = t - t0;
  if (dt <= 0) return h;
  const tDrop = Math.sqrt((2 * h) / g);
  if (dt < tDrop) return h - 0.5 * g * dt * dt;
  const v = e * g * tDrop;
  const u = dt - tDrop;
  return u < (2 * v) / g ? v * u - 0.5 * g * u * u : 0;
};
