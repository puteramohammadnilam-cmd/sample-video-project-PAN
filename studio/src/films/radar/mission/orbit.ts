import {CamKey, CamPose} from '../globe';

// Slow-camera limits of the engine (camRule in Radar.tsx): any camera move takes 2 s or more. A turn of 4 s or more also counts
// as a still camera for the calm-intro check, so that is the length to aim for.
const MIN_ORBIT_S = 2;
const MAX_DEG_PER_S = 9; // gentle: 36° over 4 s is the ceiling (20-35° is the sweet spot)
const CLEAR_KM = 0.5; // keep this far above the target ground, the same figure as the engine's relief check

const DEG = Math.PI / 180;

/** Drone orbit after a dive lands: the camera circles the target by `deg` over [t0, t1] while tilting to `tilt`.
 *
 * Returns the keys to append after the landing key, which must sit at t0 with `pose` (a duplicate time breaks camAt). It is one
 * key at t1: camAt eases heading and tilt together on one sine curve, so the move is a single smooth arc with no stop-and-go
 * inside it. Positive `deg` swings the camera counter-clockwise seen from above, negative clockwise. The target (lat, lon, alt)
 * does not move, so the orbit never counts as a big pan or dive.
 *
 * Throws when [t0, t1] is shorter than 2 s. Heading is capped at 9°/s of the duration, and the end tilt is lowered when the
 * camera would end up less than 0.5 km above the ground at the target (only the target ground is known from the pose; the
 * ground under the offset camera is guarded by the relief clearance check in mapRule). */
export const orbit = (pose: CamPose, t0: number, t1: number, deg: number, tilt = 42): CamKey[] => {
  const dur = t1 - t0;
  if (!(dur >= MIN_ORBIT_S)) throw new RangeError(`orbit: ${dur.toFixed(2)} s is too short, a camera move takes ${MIN_ORBIT_S} s or more (use 4 s or more)`);
  const from = pose.tilt ?? 0;
  const head = pose.head ?? 0;
  const turn = Math.sign(deg) * Math.min(Math.abs(deg), MAX_DEG_PER_S * dur);
  const safe = pose.alt > CLEAR_KM ? Math.acos(CLEAR_KM / pose.alt) / DEG : 0; // tilt at which the camera is CLEAR_KM above the target
  const end = Math.min(tilt, Math.max(safe, from));
  return [{t: t1, lat: pose.lat, lon: pose.lon, alt: pose.alt, tilt: end, head: head + turn}];
};
