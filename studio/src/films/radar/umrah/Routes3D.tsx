import React, {useMemo} from 'react';
import {CatmullRomCurve3, DoubleSide, Matrix4, Quaternion, TubeGeometry, Vector3} from 'three';
import {AMBER} from '../ui';
import {gcPoint, LL} from '../fxBold';
import {KM, R, flat, ll} from '../globe';

// Real three.js routes inside the globe (Story.scene3d): umrah transit legs via KLIA and Changi as paper tubes, the direct
// Jakarta to Jeddah leg as an amber tube, pilgrims as beads riding the tubes, and a low-poly airliner on the direct leg.
// Units: 1 = 63.71 km (globe.tsx). Sizes are set for the wide pose (~8 km per pixel).

export const CGK: LL = [-6.1256, 106.6559]; // Soekarno-Hatta
export const KUL: LL = [2.7456, 101.7099]; // KLIA
export const SIN: LL = [1.3644, 103.9915]; // Changi
export const JED: LL = [21.6796, 39.1565]; // King Abdulaziz, Jeddah

const PAPER = '#F2F1EC';
const GREY = '#8F8E88';
const TUBE_KM = 34;
const BEAD_KM = 72;

/** Great-circle arc lifted by hKm at its middle, as points. */
const arc = (a: LL, b: LL, hKm: number, n = 64): Vector3[] =>
  Array.from({length: n + 1}, (_, i) => {
    const s = i / n;
    const [la, lo] = gcPoint(a, b, s);
    return ll(la, lo, R + (4 + hKm * Math.sin(Math.PI * s)) * KM);
  });

/** Polyline helpers: cumulative length and the point at fraction s of the whole length. */
const lengths = (pts: Vector3[]) => pts.reduce<number[]>((acc, p, i) => [...acc, i ? acc[i - 1] + p.distanceTo(pts[i - 1]) : 0], []);
const pointAt = (pts: Vector3[], cum: number[], s: number): Vector3 => {
  const d = Math.min(1, Math.max(0, s)) * cum[cum.length - 1];
  const i = Math.max(1, cum.findIndex((c) => c >= d));
  const f = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
  return pts[i - 1].clone().lerp(pts[i], f);
};

type Route = {pts: Vector3[]; cum: number[]};
const route = (legs: Vector3[][]): Route => {
  const pts = legs.flatMap((l, i) => (i ? l.slice(1) : l));
  return {pts, cum: lengths(pts)};
};

/** The tube drawn from the start up to `draw` (0..1 of its length). */
const Tube: React.FC<{r: Route; draw: number; color: string; opacity: number}> = ({r, draw, color, opacity}) => {
  const q = Math.round(draw * 80) / 80; // rebuild the geometry only when the drawn length changes visibly
  const geo = useMemo(() => {
    if (q <= 0.01) return null;
    const n = Math.max(4, Math.round(140 * q));
    const pts = Array.from({length: n + 1}, (_, i) => pointAt(r.pts, r.cum, (i / n) * q));
    return new TubeGeometry(new CatmullRomCurve3(pts), n * 2, TUBE_KM * KM, 10, false);
  }, [r, q]);
  if (!geo || opacity <= 0.01) return null;
  return (
    <mesh geometry={geo} renderOrder={20}>
      <meshBasicMaterial color={flat(color)} toneMapped={false} transparent opacity={opacity} />
    </mesh>
  );
};

/** Beads riding a route: n evenly spaced, moving at `speed` route-lengths per second, only on the drawn part. */
const Beads: React.FC<{r: Route; t: number; draw: number; n: number; speed: number; color: string; opacity: number; seed?: number}> = ({r, t, draw, n, speed, color, opacity, seed = 0}) => {
  if (opacity <= 0.01) return null;
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const s = (i / n + t * speed + seed) % 1;
        if (s > draw) return null;
        const edge = Math.min(1, s / 0.04, (1 - s) / 0.04); // fade in at take-off, out at landing
        return (
          <mesh key={i} position={pointAt(r.pts, r.cum, s)} renderOrder={21}>
            <sphereGeometry args={[BEAD_KM * KM, 12, 10]} />
            <meshBasicMaterial color={flat(color)} toneMapped={false} transparent opacity={opacity * edge} />
          </mesh>
        );
      })}
    </>
  );
};

/** Low-poly airliner, nose along -z, built in km and scaled to globe units. */
const Airliner: React.FC<{at: Vector3; ahead: Vector3; k: number}> = ({at, ahead, k}) => {
  const quat = useMemo(() => new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(at, ahead, at.clone().normalize())), [at, ahead]);
  const u = KM * 2.6;
  const mat = <meshBasicMaterial color={flat(PAPER)} toneMapped={false} transparent opacity={k} side={DoubleSide} />;
  return (
    <group position={at} quaternion={quat} scale={[u, u, u]} renderOrder={22}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[26, 26, 380, 14]} />
        {mat}
      </mesh>
      <mesh position={[0, 0, -205]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[26, 60, 14]} />
        {mat}
      </mesh>
      <mesh position={[0, -6, -10]}>
        <boxGeometry args={[400, 8, 70]} />
        {mat}
      </mesh>
      <mesh position={[0, 0, 165]}>
        <boxGeometry args={[150, 6, 40]} />
        {mat}
      </mesh>
      <mesh position={[0, 50, 170]}>
        <boxGeometry args={[6, 90, 46]} />
        <meshBasicMaterial color={flat(AMBER)} toneMapped={false} transparent opacity={k} />
      </mesh>
    </group>
  );
};

export type RoutesState = {
  transitDraw: number; // 0..1 both transit routes drawn
  transitK: number; // 1 = lit paper, 0 = gone
  cut: number; // 0..1 transit routes go grey and their beads stop
  directDraw: number;
  directK: number;
  plane?: number; // 0..1 along the direct route, undefined = no plane
  planeK?: number; // plane opacity
};

export const Routes3D: React.FC<{t: number; st: RoutesState}> = ({t, st}) => {
  // different apex heights keep the three tubes apart in depth (they never touch)
  const viaKul = useMemo(() => route([arc(CGK, KUL, 220), arc(KUL, JED, 1150)]), []);
  const viaSin = useMemo(() => route([arc(CGK, SIN, 180), arc(SIN, JED, 1500)]), []);
  const direct = useMemo(() => route([arc(CGK, JED, 2100, 96)]), []);
  const tCol = st.cut > 0.5 ? GREY : PAPER;
  const tK = st.transitK * (1 - 0.35 * st.cut);
  const beadK = st.transitK * (1 - st.cut);
  const plane = st.plane !== undefined && st.plane > 0 && st.plane < 1 ? st.plane : null;
  // Physics by construction (feedback-3d-physics): the plane flies 220 km above the tube centre; its lowest point (fuselage
  // radius 26 x 2.6 = 68 km) stays 80 km clear of the beads riding the tube (radius 72 km). Its motion is eased by the story.
  const lift = (p: Vector3) => p.clone().setLength(p.length() + 220 * KM);
  return (
    <>
      <Tube r={viaKul} draw={st.transitDraw} color={tCol} opacity={tK} />
      <Tube r={viaSin} draw={st.transitDraw} color={tCol} opacity={tK} />
      <Beads r={viaKul} t={t} draw={st.transitDraw} n={16} speed={0.09} color={PAPER} opacity={beadK} />
      <Beads r={viaSin} t={t} draw={st.transitDraw} n={16} speed={0.09} color={PAPER} opacity={beadK} seed={0.031} />
      <Tube r={direct} draw={st.directDraw} color={AMBER} opacity={st.directK} />
      <Beads r={direct} t={t} draw={st.directDraw} n={22} speed={0.09} color="#FFF3CF" opacity={st.directK} />
      {plane !== null ? <Airliner at={lift(pointAt(direct.pts, direct.cum, plane))} ahead={lift(pointAt(direct.pts, direct.cum, Math.min(1, plane + 0.01)))} k={st.directK * (st.planeK ?? 1)} /> : null}
    </>
  );
};
