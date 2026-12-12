import React, {useMemo} from 'react';
import {BoxGeometry, ConeGeometry, CylinderGeometry, EdgesGeometry, ExtrudeGeometry, Plane, Shape, Vector3} from 'three';

// Stylised frigate (not a replica): hull side profile extruded across the beam, bow tapered, then a hangar, bridge,
// the pyramid mast typical of the class, and a bow gun. Ship length about 10.4 units along +X (bow at +X).
const BEAM = 1.5;
const hullGeometry = () => {
  const s = new Shape();
  s.moveTo(-5.0, 0.95);
  s.lineTo(3.6, 0.95);
  s.lineTo(5.3, 1.25);
  s.lineTo(4.95, 0.35);
  s.lineTo(4.0, -0.25);
  s.lineTo(-4.7, -0.25);
  s.lineTo(-5.0, 0.15);
  s.closePath();
  const g = new ExtrudeGeometry(s, {depth: BEAM, bevelEnabled: false, steps: 1});
  g.translate(0, 0, -BEAM / 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const taper = x > 2.4 ? Math.max(0.04, 1 - Math.pow((x - 2.4) / 2.9, 1.4)) : x < -4.4 ? 0.9 : 1;
    pos.setZ(i, pos.getZ(i) * taper);
  }
  g.computeVertexNormals();
  return g;
};

export type Part = {geo: BoxGeometry | ConeGeometry | CylinderGeometry | ExtrudeGeometry; pos: [number, number, number]; rot?: [number, number, number]; tone: 'hull' | 'top' | 'dark'};
export const useShipParts = (): Part[] =>
  useMemo(
    () => [
      {geo: hullGeometry(), pos: [0, 0, 0], tone: 'hull'},
      {geo: new BoxGeometry(2.5, 0.7, 1.2), pos: [-2.15, 1.3, 0], tone: 'top'},
      {geo: new BoxGeometry(2.3, 1.0, 1.1), pos: [0.25, 1.45, 0], tone: 'top'},
      {geo: new BoxGeometry(0.6, 0.45, 0.7), pos: [-0.7, 2.15, 0], tone: 'dark'},
      {geo: new ConeGeometry(0.62, 2.0, 4), pos: [0.25, 2.95, 0], rot: [0, Math.PI / 4, 0], tone: 'top'},
      {geo: new CylinderGeometry(0.24, 0.3, 0.28, 24), pos: [2.6, 1.1, 0], tone: 'dark'},
      {geo: new BoxGeometry(0.9, 0.08, 0.08), pos: [3.1, 1.16, 0], tone: 'dark'},
    ],
    [],
  );

const TONES = {hull: '#2c3034', top: '#3b4045', dark: '#1d2023'};

/** One ship. `cut` (world x) clips everything forward of it — the unbuilt part shows only as amber wire. */
export const Ship: React.FC<{parts: Part[]; cut?: number; ghost?: number; solid?: number; edgeColor?: string}> = ({parts, cut, ghost = 0.35, solid = 1, edgeColor = '#FFB000'}) => {
  const clip = useMemo(() => (cut === undefined ? undefined : [new Plane(new Vector3(-1, 0, 0), cut)]), [cut]);
  const edges = useMemo(() => parts.map((p) => new EdgesGeometry(p.geo, 25)), [parts]);
  return (
    <group>
      {parts.map((p, i) => (
        <group key={i} position={p.pos} rotation={p.rot ?? [0, 0, 0]}>
          {solid > 0 ? (
            <mesh geometry={p.geo}>
              <meshStandardMaterial color={TONES[p.tone]} metalness={0.55} roughness={0.45} clippingPlanes={clip} transparent={solid < 1} opacity={solid} />
            </mesh>
          ) : null}
          {ghost > 0 ? (
            <lineSegments geometry={edges[i]}>
              <lineBasicMaterial color={edgeColor} transparent opacity={ghost} toneMapped={false} />
            </lineSegments>
          ) : null}
        </group>
      ))}
    </group>
  );
};

