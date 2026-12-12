import React, {useMemo} from 'react';
import {Color, MeshBasicMaterial, Quaternion, Vector3} from 'three';
import {AMBER} from '../ui';
import {KM, R, flat, ll} from '../globe';

// Real three.js bar towers standing on the globe (Story.scene3d): one tower per year beside Parliament, stacked by offence.
// Units: 1 = 63.71 km (globe.tsx); towers are built in km and scaled. Static structures that grow from the ground (no moving
// bodies, so feedback-3d-physics has nothing to collide).

export type Year = {year: string; dadah: number; sprm: number; samun: number};
// Home Minister's written reply to Lim Lip Eng (PH-Kepong), Dewan Rakyat 27 Okt 2026; 2026 = January to August only.
export const YEARS: Year[] = [
  {year: '2021', dadah: 357, sprm: 77, samun: 10},
  {year: '2022', dadah: 248, sprm: 86, samun: 10},
  {year: '2023', dadah: 245, sprm: 129, samun: 11},
  {year: '2024', dadah: 310, sprm: 53, samun: 13},
  {year: '2025', dadah: 256, sprm: 87, samun: 10},
  {year: '2026', dadah: 135, sprm: 50, samun: 10},
];
export const totalOf = (y: Year) => y.dadah + y.sprm + y.samun;

export const COL = {dadah: AMBER, sprm: '#F2F1EC', samun: '#D9481F'};
export const KM_PER = 0.016; // tower height per arrest: 444 arrests = 7.1 km
const WIDTH_KM = 2.2;
export const ROW: {lat: number; lon0: number; step: number} = {lat: 3.17, lon0: 101.60, step: 0.031}; // west to east, just north of Parliament
export const towerLL = (i: number): [number, number] => [ROW.lat, ROW.lon0 + i * ROW.step];

const UP = new Vector3(0, 1, 0);

// Face shading by hand (the globe scene has no lights): box groups are +x, -x, +y, -y, +z, -z.
const SHADE = [0.62, 0.62, 1.0, 0.5, 0.82, 0.82];
const shade = (hex: string, f: number) => {
  const c = new Color(hex);
  return '#' + c.multiplyScalar(f).getHexString();
};

const Segment: React.FC<{y0: number; h: number; color: string; k: number}> = ({y0, h, color, k}) => {
  const mats = useMemo(() => SHADE.map((f) => new MeshBasicMaterial({color: flat(shade(color, f)), toneMapped: false, transparent: true})), [color]);
  if (h <= 0.01) return null;
  mats.forEach((m) => (m.opacity = k));
  const s = WIDTH_KM * KM;
  return (
    <mesh position={[0, (y0 + h / 2) * KM, 0]} renderOrder={20} material={mats}>
      <boxGeometry args={[s, h * KM, s]} />
    </mesh>
  );
};

const Edge: React.FC<{h: number; k: number}> = ({h, k}) => {
  // a thin dark line where two stacked blocks meet, so the colours read as separate blocks
  const s = WIDTH_KM * KM * 1.02;
  return (
    <mesh position={[0, h * KM, 0]} renderOrder={21}>
      <boxGeometry args={[s, 0.006, s]} />
      <meshBasicMaterial color={flat('#050505')} toneMapped={false} transparent opacity={0.8 * k} />
    </mesh>
  );
};

/** grow[i] in 0..1 is how far tower i has risen; k fades the whole set. */
export const Towers3D: React.FC<{grow: number[]; k: number}> = ({grow, k}) => {
  const bases = useMemo(
    () =>
      YEARS.map((_, i) => {
        const [lat, lon] = towerLL(i);
        const p = ll(lat, lon, R + 0.3 * KM);
        return {p, q: new Quaternion().setFromUnitVectors(UP, p.clone().normalize())};
      }),
    [],
  );
  if (k <= 0.01) return null;
  return (
    <>
      {YEARS.map((y, i) => {
        const g = Math.max(0, Math.min(1, grow[i] ?? 0));
        if (g <= 0) return null;
        const d = y.dadah * KM_PER * g;
        const m = y.sprm * KM_PER * g;
        const r = y.samun * KM_PER * g;
        return (
          <group key={y.year} position={bases[i].p} quaternion={bases[i].q}>
            <Segment y0={0} h={d} color={COL.dadah} k={k} />
            <Edge h={d} k={k} />
            <Segment y0={d} h={m} color={COL.sprm} k={k} />
            <Edge h={d + m} k={k} />
            <Segment y0={d + m} h={r} color={COL.samun} k={k} />
          </group>
        );
      })}
    </>
  );
};
