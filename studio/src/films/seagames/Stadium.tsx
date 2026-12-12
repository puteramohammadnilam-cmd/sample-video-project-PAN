import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CanvasTexture, Path, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace} from 'three';
import {H, W} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {CamPose, Rig, V3} from '../../components/three/Stage';

// A generic athletics stadium at night (not a model of any real venue): pitch, 8-lane track, two seating tiers,
// an open rim (no roof, so nothing hides the pitch from the high camera) with floodlights that switch on in the cold open. 1 unit = 10 m.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const A = 4.22; // half-length of the straights (84.4 m)
const R0 = 3.65; // inner track radius (36.5 m)
const TRACK = 0.98; // 8 lanes x 1.22 m

/** Stadium outline (two straights + two semicircles) in the XY plane, offset outward by `off`. */
const outline = (off: number, P: typeof Shape | typeof Path = Shape) => {
  const r = R0 + off;
  const s = new P();
  s.moveTo(-A, -r);
  s.lineTo(A, -r);
  s.absarc(A, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-A, r);
  s.absarc(-A, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  return s;
};
const ring = (inner: number, outer: number) => {
  const s = outline(outer) as Shape;
  s.holes.push(outline(inner, Path) as Path);
  const g = new ShapeGeometry(s, 24);
  g.rotateX(-Math.PI / 2);
  return g;
};

// seating: rows step outward and upward; lower tier, concourse gap, steeper upper tier
type Row = {inner: number; y: number; shade: number};
const ROWS: Row[] = (() => {
  const out: Row[] = [];
  let off = TRACK + 0.35;
  let y = 0.12;
  for (let i = 0; i < 26; i++, off += 0.13, y += 0.075) out.push({inner: off, y, shade: i % 2});
  off += 0.35;
  y += 0.55;
  for (let i = 0; i < 30; i++, off += 0.12, y += 0.105) out.push({inner: off, y, shade: i % 2});
  return out;
})();
const TOP = ROWS[ROWS.length - 1];

const pitchTexture = () => {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const x = c.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    x.fillStyle = i % 2 ? '#1d4a24' : '#22552a';
    x.fillRect((i * 512) / 16, 0, 512 / 16 + 1, 512);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
};

const Bowl: React.FC<{lit: number}> = ({lit}) => {
  const geo = useMemo(
    () => ({
      track: ring(0, TRACK),
      infield: (() => {
        const g = new ShapeGeometry(outline(0) as Shape, 24);
        g.rotateX(-Math.PI / 2);
        return g;
      })(),
      lanes: Array.from({length: 7}, (_, i) => ring(((i + 1) * TRACK) / 8 - 0.006, ((i + 1) * TRACK) / 8 + 0.006)),
      rows: ROWS.map((r, i) => ring(r.inner, (ROWS[i + 1]?.inner ?? r.inner + 0.12) + 0.002)),
      edges: ROWS.filter((_, i) => i % 3 === 0).map((r) => ring(r.inner - 0.012, r.inner + 0.012)),
      pitch: pitchTexture(),
    }),
    [],
  );
  const k = 0.25 + 0.75 * lit;
  return (
    <group>
      <mesh geometry={geo.infield} position={[0, 0.002, 0]}>
        <meshStandardMaterial color="#1f3a22" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <planeGeometry args={[10.5, 6.8]} />
        <meshStandardMaterial map={geo.pitch} roughness={0.9} />
      </mesh>
      <mesh geometry={geo.track} position={[0, 0.004, 0]}>
        <meshStandardMaterial color="#7a3324" roughness={0.85} />
      </mesh>
      {geo.lanes.map((g, i) => (
        <mesh key={i} geometry={g} position={[0, 0.008, 0]}>
          <meshBasicMaterial color="#d9d4c8" transparent opacity={0.55 * k} />
        </mesh>
      ))}
      {geo.rows.map((g, i) => (
        <mesh key={i} geometry={g} position={[0, ROWS[i].y, 0]}>
          <meshStandardMaterial color={ROWS[i].shade ? '#3a404a' : '#454c57'} roughness={0.75} metalness={0.1} />
        </mesh>
      ))}
      {geo.edges.map((g, i) => (
        <mesh key={`e${i}`} geometry={g} position={[0, ROWS[i * 3].y + 0.004, 0]}>
          <meshBasicMaterial color="#8c8c88" transparent opacity={0.18 + 0.3 * lit} />
        </mesh>
      ))}
    </group>
  );
};

const LAMPS = 18;
/** Only the lamps on the far rim are drawn: with an open rim, near-side lamps would float across the pitch in the high shot. */
const Floodlights: React.FC<{lit: number; cam: V3}> = ({lit, cam}) => {
  const pts = useMemo(() => {
    const r = R0 + TOP.inner - 0.3;
    const per = 2 * A * 2 + 2 * Math.PI * r;
    return Array.from({length: LAMPS}, (_, i) => {
      // even spacing along the outline perimeter
      let d = (i / LAMPS) * per;
      if (d < 2 * A) return [-A + d, -r] as const;
      d -= 2 * A;
      if (d < Math.PI * r) return [A + r * Math.sin(d / r), -r * Math.cos(d / r)] as const;
      d -= Math.PI * r;
      if (d < 2 * A) return [A - d, r] as const;
      d -= 2 * A;
      return [-A - r * Math.sin(d / r), r * Math.cos(d / r)] as const;
    });
  }, []);
  return (
    <>
      {pts.map(([x, z], i) => {
        if (x * cam[0] + z * cam[2] > 0) return null;
        const on = interpolate(lit, [i / LAMPS / 1.4, i / LAMPS / 1.4 + 0.25], [0, 1], clamp); // lamps come on in a sweep
        return (
          <mesh key={i} position={[x, TOP.y + 1.24, z]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color={on > 0.5 ? '#fff4d6' : '#3a3428'} transparent opacity={0.4 + 0.6 * on} />
          </mesh>
        );
      })}
    </>
  );
};

/** Camera: from high outside the rim, sweeping down into the bowl as the lights come on; afterwards a slow orbit. */
export const poseAt = (s: number, coldEnd: number): CamPose => {
  const k = interpolate(s, [0, coldEnd], [0, 1], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const ang = 0.6 - 0.5 * k + 0.012 * Math.max(0, s - coldEnd);
  const r = 38 - 12 * k;
  const y = 30 - 13 * k;
  const target: V3 = [0, 0, 0];
  return {pos: [r * Math.sin(ang), y, r * Math.cos(ang)], target, fov: 46};
};

export const LIGHTS_ON = 0.8; // seconds into L01
export const Stadium: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {at, end} = useBeat();
  const s = f / fps;
  const coldEnd = (end('L01') - at('L01')) / fps;
  const lit = interpolate(s, [LIGHTS_ON, LIGHTS_ON + 1.4], [0, 1], clamp);
  const pose = poseAt(s, coldEnd);
  const o = interpolate(f, [end('L01') - 0.4 * fps, end('L01') + 0.3 * fps, at('L09', -0.5), at('L09', 0.5)], [1, 0.22, 0.22, 0.4], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 30, 80]} />
        <Rig pose={pose} />
        <hemisphereLight args={['#9fb0c8', '#0a0a0a', 0.15 + 0.5 * lit]} />
        <directionalLight position={[3, 12, 4]} intensity={0.2 + 1.6 * lit} color="#fff2dc" />
        <pointLight position={[0, 9, 0]} intensity={30 * lit} distance={30} decay={1.6} color="#ffe9c2" />
        <Bowl lit={lit} />
        <Floodlights lit={lit} cam={pose.pos} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.92), rgba(5,5,5,0.7) 30%, rgba(5,5,5,0) 46%, rgba(5,5,5,0) 74%, rgba(5,5,5,0.85))'}} />
    </AbsoluteFill>
  );
};
