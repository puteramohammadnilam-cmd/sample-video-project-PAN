import type {Pose} from './Figure';

// Gait for the mannequin (v7, 20 Okt 2026). The v6 walk swung both hips on one sine: no ankle, no pelvis drop, so the
// lowest foot point wandered from 1 cm under the floor to 3 cm over it (the run, 7 under to 13 over) and the foot only
// ran at a steady speed for an instant, so no walking speed could keep it planted. Now each foot is placed first and
// the legs follow by two-bone IK: a planted foot is fixed in the world (in figure space it runs back at the speed the
// figure moves), the pelvis bobs on a sine just deep enough to reach the next step (lowest in double support, highest
// at mid-stance), and arms, spine and head ride on the same phase (arms against legs, shoulders against hips, head
// takes the twist back out so it stays on the road).
// Phase u is in cycles: 0 = left heel strike, 0.5 = right. Drive it by time (walk, run) or by distance (walkBy, runBy).
// To keep the feet planted the figure must travel `stride` metres per cycle (two steps), i.e. exactly as far as the phase says.

const T = 0.44; // thigh and shin length (Figure)
const HIP = 0.92; // hip joint height
const FLOOR = -0.035; // standing soles sit 3.5 cm into the floor (see feet() in Figure); planted soles stay on that line
const R = 0.045; // foot capsule radius
const HEEL = {y: -0.03, z: -0.02}; // foot capsule end centres, relative to the ankle (Figure parts().foot)
const TOE = {y: -0.03, z: 0.12};
const U0 = 0.75; // phase at t = 0 / distance 0: left leg in swing, right planted, heel strike a quarter step away (walk(t) keeps its old footfall times)

const sm = (x: number) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};
const wrap = (x: number) => x - Math.floor(x);

type Foot = {z: number; y: number; a: number}; // ankle in figure space (z forward, y up) and foot pitch (toes down positive)
type Gait = {
  beta: number; // stance share of the cycle
  flat: number; // heel rocker ends here, as a share of stance
  heel: number; // heel comes off here, as a share of stance
  aHs: number; // foot pitch at heel strike (toes up is negative) and at toe-off
  aTo: number;
  lift: number; // swing clearance of the ankle, m
  liftAt: number; // where in the swing the clearance peaks
  liftW: number; // how narrow the clearance bump is (higher = narrower)
  mid: number; // ankle z at mid-stance (behind the hip puts the foot centre under it)
  kMin: number; // straightest knee at full reach, rad
};
const WALK: Gait = {beta: 0.6, flat: 0.2, heel: 0.62, aHs: -0.2, aTo: 0.42, lift: 0.03, liftAt: 0.4, liftW: 6, mid: -0.065, kMin: 0.12};
const RUN: Gait = {beta: 0.34, flat: 0.25, heel: 0.55, aHs: -0.1, aTo: 0.6, lift: 0.3, liftAt: 0.45, liftW: 3, mid: -0.1, kMin: 0.2};

/** Metres of travel per cycle (two steps) the legs are built for. Half of it is the step length. */
export const WALK_STRIDE = 1.05;
export const RUN_STRIDE = 1.7;

/** Foot rolling on a pivot (heel or toe sphere) that is fixed on the floor at figure-space z `zc`. */
const pivot = (zc: number, p: {y: number; z: number}, a: number): Foot => ({
  z: zc - (p.y * Math.sin(a) + p.z * Math.cos(a)),
  y: FLOOR + R - (p.y * Math.cos(a) - p.z * Math.sin(a)),
  a,
});
/** Planted: heel rocker, flat foot, toe rocker. The foot is fixed in the world, so in figure space it runs back at L per cycle. */
const stance = (g: Gait, L: number, q: number): Foot => {
  const f = g.flat * g.beta;
  const h = g.heel * g.beta;
  const zf = g.mid - (q - g.beta / 2) * L; // ankle while the foot is flat
  if (q <= f) return pivot(zf + HEEL.z, HEEL, g.aHs * (1 - sm(q / f)));
  if (q < h) return pivot(zf + HEEL.z, HEEL, 0);
  return pivot(zf + TOE.z, TOE, g.aTo * sm((q - h) / (g.beta - h)));
};
/** Clearance bump with zero slope at both ends, peak at `at`, narrower for larger w (w * at and w * (1 - at) stay above 1). */
const bump = (s: number, at: number, w: number) => {
  const p = at * w;
  const r = w - p;
  return (s ** p * (1 - s) ** r) / (at ** p * (1 - at) ** r);
};
/** Swing: Hermite from the toe-off pose to the next heel strike, tangents matching the planted foot's speed (no jump at lift-off or touch-down). */
const swing = (g: Gait, L: number, q: number): Foot => {
  const s = (q - g.beta) / (1 - g.beta);
  const a = stance(g, L, g.beta);
  const b = stance(g, L, 0);
  const m = -L * (1 - g.beta);
  const s2 = s * s;
  const s3 = s2 * s;
  return {
    z: a.z + (b.z - a.z) * (3 * s2 - 2 * s3) + m * (2 * s3 - 3 * s2 + s),
    y: a.y + (b.y - a.y) * (3 * s2 - 2 * s3) + g.lift * bump(s, g.liftAt, g.liftW),
    a: a.a * (1 - sm(s / 0.55)) + b.a * sm((s - 0.35) / 0.65),
  };
};
const foot = (g: Gait, L: number, q: number): Foot => {
  const w = wrap(q);
  return w < g.beta ? stance(g, L, w) : swing(g, L, w);
};

/** Two-bone IK in the side plane: ankle to hip and knee angles (+ ankle pitch so the foot lands at pitch a). A reach beyond
 * the straightest allowed knee (kMin) is eased into the limit, not clamped: a hard stop makes the knee snap at toe-off. */
const solve = (g: Gait, f: Foot, drop: number) => {
  const dy = HIP - drop - f.y;
  const raw = Math.hypot(f.z, dy);
  const lo = 2 * T * Math.cos(g.kMin / 2);
  const cap = 2 * T * Math.cos(0.03);
  const len = raw <= lo ? raw : lo + (cap - lo) * Math.tanh((raw - lo) / (cap - lo));
  const kn = 2 * Math.acos(len / (2 * T));
  const hip = Math.atan2(-f.z, dy) - kn / 2;
  return {hip, kn, ank: f.a - hip - kn};
};
/** How far the pelvis must drop for a foot to be reachable with the knee no straighter than kMin. */
const need = (g: Gait, f: Foot) => {
  const lMax = 2 * T * Math.cos(g.kMin / 2);
  return Math.max(0, HIP - f.y - Math.sqrt(Math.max(0, lMax * lMax - f.z * f.z)));
};

type Style = {arm: number; elbow: number; elbowFwd: number; twist: number; lean: number; leanSway: number; nod: number};
const WALK_STYLE: Style = {arm: 0.32, elbow: 0.22, elbowFwd: 0.25, twist: 0.1, lean: 0.045, leanSway: 0.01, nod: 0.03};
const RUN_STYLE: Style = {arm: 0.75, elbow: 1.35, elbowFwd: 0.25, twist: 0.2, lean: 0.14, leanSway: 0.02, nod: -0.1};

/** Pose at phase u (cycles). dropOf gets both feet and returns the pelvis drop. */
const gaitPose = (g: Gait, st: Style, L: number, u: number, dropOf: (u: number, L: number) => number): Pose => {
  const fl = foot(g, L, u);
  const fr = foot(g, L, u + 0.5);
  const drop = dropOf(u, L);
  const l = solve(g, fl, drop);
  const r = solve(g, fr, drop);
  const c = Math.cos(2 * Math.PI * (u - 0.02)); // arms and shoulders trail the legs a little; +1 = left leg forward, left arm back
  const arm = st.arm * c;
  const fwd = (a: number) => Math.max(0, -a / st.arm); // 0..1, how far forward this arm is: the elbow closes as it comes forward
  const twist = -st.twist * c; // shoulders turn against the hips; the head takes most of it back so it stays on the road
  return {
    sh: [arm, -arm],
    el: [-(st.elbow + st.elbowFwd * fwd(arm)), -(st.elbow + st.elbowFwd * fwd(-arm))],
    hip: [l.hip, r.hip],
    kn: [l.kn, r.kn],
    ank: [l.ank, r.ank],
    head: [st.nod, -0.75 * twist],
    spine: [st.lean + st.leanSway * Math.cos(4 * Math.PI * u), twist],
    drop,
  };
};

/** Pelvis drop needed to keep the planted feet, and the foot that is just lifting off, reachable at phase u. */
const needAt = (g: Gait, L: number, u: number) => {
  let n = 0;
  for (const o of [0, 0.5]) {
    const q = wrap(u + o);
    if (q < g.beta) n = Math.max(n, need(g, stance(g, L, q)));
    else if (q < g.beta + 0.12) n = Math.max(n, need(g, swing(g, L, q)));
  }
  return n;
};
/** Walking: a smooth bounce at twice the step rate, highest at mid-stance and lowest in double support, just deep enough
 * that the planted feet are reachable (about 4 cm at the default stride). */
const walkDrop = (u: number, L: number) => {
  const g = WALK;
  const shape = (x: number) => 0.5 + 0.5 * Math.cos(4 * Math.PI * (x - 0.05)); // double support is centred a little after heel strike
  const top = needAt(g, L, g.beta / 2);
  let amp = 0;
  for (let k = 0; k < 32; k++) amp = Math.max(amp, (needAt(g, L, k / 32) - top) / Math.max(shape(k / 32), 0.15));
  return top + amp * shape(u);
};
/** Running: lowest at mid-stance, rising through the flight. */
const runDrop = (u: number, L: number) => {
  const g = RUN;
  const td = Math.max(need(g, stance(g, L, 0)), need(g, stance(g, L, g.beta))) + 0.01;
  const w = wrap(u * 2) / 2; // each half cycle: one stance, one flight
  if (w < g.beta) return td + 0.03 * Math.sin((Math.PI * w) / g.beta) ** 2;
  const top = Math.max(0, td - 0.025); // about what a flight of this length gives (g t^2 / 8)
  return top + (td - top) * (0.5 + 0.5 * Math.cos((2 * Math.PI * (w - g.beta)) / (0.5 - g.beta)));
};

/** Walk by distance travelled (metres): the planted foot stays put on the floor. The figure must move exactly as far as `distance`.
 * Starts on phase 0.75 (swing foot passing); use fitStride so a move of known length ends in the same pose. */
export const walkBy = (distance: number, stride = WALK_STRIDE): Pose => gaitPose(WALK, WALK_STYLE, stride, U0 + distance / stride, walkDrop);
/** Run by distance travelled (metres). */
export const runBy = (distance: number, stride = RUN_STRIDE): Pose => gaitPose(RUN, RUN_STYLE, stride, U0 + distance / stride, runDrop);
/** Walk cycle at `steps` per second (phase t in seconds). Feet are placed for WALK_STRIDE, so they only hold at steps * WALK_STRIDE / 2 m/s (0.89 m/s at the default). */
export const walk = (t: number, steps = 1.7): Pose => gaitPose(WALK, WALK_STYLE, WALK_STRIDE, U0 + (t * steps) / 2, walkDrop);
/** Run cycle at `steps` per second: feet hold at steps * RUN_STRIDE / 2 m/s (2.4 m/s at the default). */
export const run = (t: number, steps = 2.8): Pose => gaitPose(RUN, RUN_STYLE, RUN_STRIDE, U0 + (t * steps) / 2, runDrop);
/** The stride nearest to `stride` for which `total` metres is a whole number of steps, so a walk of that length ends mid-pass (feet level) and can settle into STAND. */
export const fitStride = (total: number, stride = WALK_STRIDE): number => (2 * total) / Math.max(1, Math.round((2 * total) / stride));
