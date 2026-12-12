import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Color, InstancedMesh, Object3D} from 'three';
import {H, W} from '../../lib/theme';
import {Rig} from '../../components/three/Stage';

// A long court-records corridor: steel shelving both sides, thousands of case boxes, warm lamps overhead.
const DEPTH = 60;
const BAY = 2; // shelf bay length (world units)
const LEVELS = [0.25, 0.95, 1.65, 2.35, 3.05];
const SIDE_X = 2.3;

type Box = {x: number; y: number; z: number; w: number; h: number; d: number; tag: boolean};
const boxes: Box[] = (() => {
  const out: Box[] = [];
  for (const side of [-1, 1]) {
    for (let z = 4; z > -DEPTH; z -= 0.42) {
      LEVELS.forEach((y, li) => {
        const seed = `${side}-${z.toFixed(2)}-${li}`;
        if (random(`gap-${seed}`) < 0.08) return; // a few empty slots
        const h = 0.42 + 0.12 * random(`h-${seed}`);
        out.push({x: side * (SIDE_X + 0.05 * random(`x-${seed}`)), y: y + h / 2, z, w: 0.34, h, d: 0.55, tag: random(`t-${seed}`) < 0.12});
      });
    }
  }
  return out;
})();

const Boxes: React.FC = () => {
  const ref = useRef<InstancedMesh>(null);
  const tags = useRef<InstancedMesh>(null);
  const tagged = useMemo(() => boxes.filter((b) => b.tag), []);
  useLayoutEffect(() => {
    const o = new Object3D();
    const c = new Color();
    boxes.forEach((b, i) => {
      o.position.set(b.x, b.y, b.z);
      o.scale.set(b.w, b.h, b.d);
      o.rotation.set(0, Math.sign(b.x) * Math.PI / 2, 0);
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
      ref.current!.setColorAt(i, c.setHSL(0.09, 0.18, 0.1 + 0.06 * random(`c-${i}`)));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
    tagged.forEach((b, i) => {
      // amber case label on the aisle-facing end of the box
      o.position.set(b.x - Math.sign(b.x) * (b.d / 2 + 0.005), b.y + 0.05, b.z);
      o.scale.set(0.2, 0.08, 1);
      o.rotation.set(0, -Math.sign(b.x) * Math.PI / 2, 0);
      o.updateMatrix();
      tags.current!.setMatrixAt(i, o.matrix);
    });
    tags.current!.instanceMatrix.needsUpdate = true;
  }, [tagged]);
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, boxes.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.9} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={tags} args={[undefined, undefined, tagged.length]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#FFB000" emissive="#FFB000" emissiveIntensity={0.35} />
      </instancedMesh>
    </>
  );
};

const Shelving: React.FC = () => (
  <>
    {[-1, 1].map((side) =>
      LEVELS.map((y) => (
        <mesh key={`${side}-${y}`} position={[side * SIDE_X, y - 0.02, -DEPTH / 2 + 4]}>
          <boxGeometry args={[0.8, 0.04, DEPTH]} />
          <meshStandardMaterial color="#2a2c2e" metalness={0.7} roughness={0.4} />
        </mesh>
      )),
    )}
    {Array.from({length: DEPTH / BAY}, (_, i) =>
      [-1, 1].map((side) => (
        <mesh key={`p${i}${side}`} position={[side * (SIDE_X - 0.38), 1.7, 4 - i * BAY]}>
          <boxGeometry args={[0.04, 3.4, 0.04]} />
          <meshStandardMaterial color="#3a3c3e" metalness={0.8} roughness={0.35} />
        </mesh>
      )),
    )}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -DEPTH / 2 + 4]}>
      <planeGeometry args={[8, DEPTH]} />
      <meshStandardMaterial color="#0b0b0a" metalness={0.5} roughness={0.45} />
    </mesh>
  </>
);

const Lamps: React.FC = () => (
  <>
    {Array.from({length: 7}, (_, i) => (
      <group key={i} position={[0, 3.6, 2 - i * 8]}>
        <pointLight color="#FFC24D" intensity={14} distance={11} decay={2} />
        <mesh>
          <boxGeometry args={[0.9, 0.03, 0.12]} />
          <meshStandardMaterial color="#3a2f18" emissive="#FFB000" emissiveIntensity={0.5} />
        </mesh>
      </group>
    ))}
  </>
);

/** Full-frame backdrop: the camera drifts slowly down the aisle for the whole film. */
export const Archive: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const z = 5 - 0.22 * t;
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 4, 30]} />
        <Rig pose={{pos: [0.15 * Math.sin(t * 0.07), 1.75, z], target: [0, 1.55, z - 10], fov: 62}} />
        <ambientLight intensity={0.45} />
        <Lamps />
        <Shelving />
        <Boxes />
      </ThreeCanvas>
      {/* keep it a mood, not a picture: darken the centre where text sits */}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.85), rgba(5,5,5,0.55) 22%, rgba(5,5,5,0.6) 70%, rgba(5,5,5,0.35))'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 65% at 50% 45%, transparent 45%, rgba(5,5,5,0.75) 100%)'}} />
    </AbsoluteFill>
  );
};
