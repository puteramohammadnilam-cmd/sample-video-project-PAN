import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader} from '@react-three/fiber';
import {AdditiveBlending, CatmullRomCurve3, PlaneGeometry, SRGBColorSpace, TextureLoader, TubeGeometry, Vector3} from 'three';
import {H, W} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import T from './terrain.json';

// Real relief of the Rasuwa border area (AWS Terrain Tiles / SRTM, zoom 12, 51 x 51 km), baked hillshade texture,
// and the flash-flood path traced along the valley floor from the ice-rock detachment (ERCC/DG ECHO map, 2 Sep 2026)
// past Rasuwagadhi and Syabrubesi. 1 world unit = 1 km; heights exaggerated a little so the gorge reads on a phone.
const N = T.n;
const EXAG = 1.3;
const hY = (m: number) => ((m - T.min) / 1000) * EXAG;
const heightAt = (u: number, v: number) => {
  const fx = Math.min(N - 1.001, Math.max(0, u * (N - 1)));
  const fy = Math.min(N - 1.001, Math.max(0, v * (N - 1)));
  const j = Math.floor(fx);
  const i = Math.floor(fy);
  const a = fx - j;
  const b = fy - i;
  const h = (ii: number, jj: number) => T.h[ii * N + jj];
  return hY((h(i, j) * (1 - a) + h(i, j + 1) * a) * (1 - b) + (h(i + 1, j) * (1 - a) + h(i + 1, j + 1) * a) * b);
};
export const world = (u: number, v: number, lift = 0): V3 => [(u - 0.5) * T.wKm, heightAt(u, v) + lift, (v - 0.5) * T.hKm];
export const MARK = T.marks as Record<'avalanche' | 'rasuwagadhi' | 'timure' | 'syabrubesi', [number, number]>;
export const ALONG = T.along as Record<keyof typeof MARK, number>;

// ---------- the flood front during the cold open (seconds into L01) ----------
export const FLOOD = {crack: 0.6, start: 1.0, keys: [1.0, 3.2, 3.6, 5.6, 7.0]} as const;
const P_KEYS = [0, ALONG.rasuwagadhi, ALONG.timure, ALONG.syabrubesi, 1];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const frontP = (t: number) => interpolate(t, [...FLOOD.keys], P_KEYS, clamp);
/** Minutes after 08:37 for the front position, from the ERCC arrival times (Rasuwagadhi 08:44, Timure 08:53, Syabrubesi 08:50–09:00). */
export const clockMin = (p: number) => interpolate(p, [0, ALONG.rasuwagadhi, ALONG.timure, ALONG.syabrubesi], [0, 7, 16, 23], clamp);

/** Camera: from the south-west, so the flood runs toward the viewer; a slow push during the cold open, then a slow orbit for the rest of the film. */
const START: CamPose = {pos: [-38, 46, 46], target: [-1, 0, -4], fov: 38};
const END: CamPose = {pos: [-31, 37, 39], target: [-2.5, 0.5, -1.5], fov: 38};
export const poseAt = (s: number, coldEnd: number): CamPose => {
  const k = interpolate(s, [0, coldEnd], [0, 1], {...clamp, easing: (x) => 1 - (1 - x) ** 2});
  const mix = (a: V3, b: V3): V3 => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k) as V3;
  const pos = mix(START.pos, END.pos);
  const target = mix(START.target, END.target);
  const ang = 0.005 * Math.max(0, s - coldEnd); // orbit around the target after the cold open
  const dx = pos[0] - target[0];
  const dz = pos[2] - target[2];
  return {pos: [target[0] + dx * Math.cos(ang) - dz * Math.sin(ang), pos[1], target[2] + dx * Math.sin(ang) + dz * Math.cos(ang)], target, fov: START.fov};
};

const TUB = 900;
const RAD = 8;
const Flood: React.FC<{p: number; glow: number}> = ({p, glow}) => {
  const {core, halo, curve} = useMemo(() => {
    const c = new CatmullRomCurve3(T.river.map(([u, v]) => new Vector3(...world(u, v, 0.1))));
    return {curve: c, core: new TubeGeometry(c, TUB, 0.12, RAD, false), halo: new TubeGeometry(c, TUB, 0.4, RAD, false)};
  }, []);
  const n = Math.floor(p * TUB) * RAD * 6;
  core.setDrawRange(0, n);
  halo.setDrawRange(0, n);
  const head = curve.getPointAt(Math.min(1, Math.max(0, p)));
  return (
    <>
      <mesh geometry={core} renderOrder={3}>
        <meshBasicMaterial color="#FFB000" fog={false} depthTest={false} toneMapped={false} />
      </mesh>
      <mesh geometry={halo} renderOrder={2}>
        <meshBasicMaterial color="#FFB000" transparent opacity={0.14 * glow} blending={AdditiveBlending} depthWrite={false} depthTest={false} fog={false} toneMapped={false} />
      </mesh>
      {p > 0 && p < 1 ? (
        <mesh position={head} renderOrder={4}>
          <sphereGeometry args={[0.5, 16, 12]} />
          <meshBasicMaterial color="#FFD27A" transparent opacity={0.9} blending={AdditiveBlending} depthWrite={false} depthTest={false} fog={false} toneMapped={false} />
        </mesh>
      ) : null}
    </>
  );
};

/** Loaded with useLoader: ThreeCanvas suspends (delayRender) until the texture is in. */
const Ground: React.FC = () => {
  const tex = useLoader(TextureLoader, staticFile('nepal/terrain_shade.jpg'));
  useMemo(() => {
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  const geo = useMemo(() => {
    const g = new PlaneGeometry(T.wKm, T.hKm, N - 1, N - 1);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let k = 0; k < pos.count; k++) pos.setY(k, hY(T.h[k]));
    pos.needsUpdate = true;
    g.computeBoundingSphere();
    return g;
  }, []);
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
};

/** Whole-film backdrop: full strength for the cold open, then a dim, slowly drifting presence behind the story. */
export const Terrain: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {at, end} = useBeat();
  const s = f / fps;
  const coldEnd = (end('L01') - at('L01')) / fps;
  const pose = poseAt(s, coldEnd);
  const p = frontP(s);
  // dim after the cold open; lifts again under the closing question
  const o = interpolate(f, [end('L01') - 0.4 * fps, end('L01') + 0.3 * fps, at('L03'), at('L03', 1), at('L12', -0.5), at('L12', 0.5)], [1, 0.42, 0.42, 0.2, 0.2, 0.38], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 70, 160]} />
        <Rig pose={pose} />
        <Ground />
        <Flood p={p} glow={interpolate(s, [FLOOD.start, FLOOD.start + 0.5], [0, 1], clamp)} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.95), rgba(5,5,5,0.8) 30%, rgba(5,5,5,0) 44%, rgba(5,5,5,0) 72%, rgba(5,5,5,0.85))'}} />
    </AbsoluteFill>
  );
};

/** Pixel position of a map mark for the current frame (for HTML labels over the canvas). */
export const useMarkPx = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {at, end} = useBeat();
  const pose = poseAt(f / fps, (end('L01') - at('L01')) / fps);
  const proj = projector(pose, W, H, 0);
  // labels sit on the drawn line (the river point at that town's share of the path), not on the town's own coordinate
  return (k: keyof typeof MARK) => {
    const [u, v] = k === 'avalanche' ? MARK[k] : T.river[Math.round(ALONG[k] * (T.river.length - 1))];
    return proj(world(u, v, 0.15));
  };
};
