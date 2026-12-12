import React, {useMemo} from 'react';
import {CanvasTexture, ExtrudeGeometry, SRGBColorSpace, Shape} from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {MARK} from '../../components/PaksiLogo';
import {AMBER} from '../radar/ui';

// PAKSI KUPAS category emblem: a hex insignia (gunmetal plate, gold rim) carrying the PAKSI mark in 3D, a category prop
// that combines with the mark (education: a graduation cap on the stem and an open book under it) and a gold banner
// with the category name. Same frame for every category; only `Prop` and `label` change.

const GOLD = {color: AMBER, metalness: 1, roughness: 0.3} as const;
const STEEL = {color: '#ECE9E1', metalness: 0.85, roughness: 0.22} as const;
const GUN = {color: '#1D1D1B', metalness: 0.75, roughness: 0.42} as const;

const hex = (r: number) => {
  const s = new Shape();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 3;
    const x = r * Math.cos(a);
    const y = r * Math.sin(a);
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
};

const extrude = (shape: Shape, depth: number, bevel: number) => {
  const g = new ExtrudeGeometry(shape, {depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 8});
  g.center();
  return g;
};

/** The PAKSI mark (stem + left arm in steel, right arm in gold), extruded. 1 logo unit = u scene units. */
const Mark3D: React.FC<{u: number}> = ({u}) => {
  const geos = useMemo(() => {
    const X = (x: number) => (x - MARK.w / 2) * u;
    const Y = (y: number) => (MARK.h / 2 - y) * u;
    const body = new Shape();
    const pts: [number, number][] = [[5, 0], [9, 0], [9, 18], [5, 18], [5, 7], [0, 7], [0, 4], [5, 4]];
    pts.forEach(([x, y], i) => (i ? body.lineTo(X(x), Y(y)) : body.moveTo(X(x), Y(y))));
    body.closePath();
    const arm = new Shape();
    const ap: [number, number][] = [[9, 11], [14, 11], [14, 14], [9, 14]];
    ap.forEach(([x, y], i) => (i ? arm.lineTo(X(x), Y(y)) : arm.moveTo(X(x), Y(y))));
    arm.closePath();
    const opts = {depth: 0.22, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3};
    return {body: new ExtrudeGeometry(body, opts), arm: new ExtrudeGeometry(arm, opts)};
  }, [u]);
  return (
    <group position={[0, 0, 0.18]}>
      <mesh geometry={geos.body}>
        <meshStandardMaterial {...STEEL} />
      </mesh>
      <mesh geometry={geos.arm}>
        <meshStandardMaterial {...GOLD} />
      </mesh>
    </group>
  );
};

const textTex = (text: string, w: number, h: number, color: string, bg: string | null, font: string) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (g) {
    if (bg) {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    }
    g.fillStyle = color;
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

/** Education prop: a mortarboard on the stem (gold tassel) and an open book the mark stands on. */
export const EducationProp: React.FC<{t: number}> = ({t}) => {
  const pageTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    const g = c.getContext('2d');
    if (g) {
      g.fillStyle = '#EFEADF';
      g.fillRect(0, 0, 256, 160);
      g.strokeStyle = '#B9B4A8';
      g.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.moveTo(22, 26 + i * 22);
        g.lineTo(234 - (i % 2) * 40, 26 + i * 22);
        g.stroke();
      }
    }
    const tx = new CanvasTexture(c);
    tx.colorSpace = SRGBColorSpace;
    return tx;
  }, []);
  const board = useMemo(() => new RoundedBoxGeometry(1.0, 0.06, 1.0, 2, 0.015), []);
  const swing = 0.12 * Math.sin(t * 3.2);
  return (
    <>
      {/* mortarboard: skull cap, square board tilted to the viewer, button and tassel */}
      <group position={[0.02, 0.86, 0.3]} rotation={[0.42, Math.PI / 4, -0.12]}>
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.3, 0.34, 0.2, 32]} />
          <meshStandardMaterial color="#141413" metalness={0.4} roughness={0.55} />
        </mesh>
        <mesh geometry={board}>
          <meshStandardMaterial color="#121211" metalness={0.5} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 16]} />
          <meshStandardMaterial {...GOLD} />
        </mesh>
        <group position={[0.48, 0.03, 0.48]} rotation={[swing, 0, swing * 0.6]}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.44, 8]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.03, 0.075, 0.18, 16]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
        </group>
      </group>
      {/* open book, standing like on a lectern, spine under the stem */}
      <group position={[0, -0.78, 0.45]} rotation={[1.05, 0, 0]} scale={0.72}>
        {[-1, 1].map((side) => (
          <group key={side} rotation={[0, 0, side * -0.16]}>
            <mesh position={[side * 0.47, 0.02, 0]}>
              <boxGeometry args={[0.92, 0.035, 0.62]} />
              <meshStandardMaterial color="#EFEADF" roughness={0.8} />
            </mesh>
            <mesh position={[side * 0.47, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.88, 0.58]} />
              <meshStandardMaterial map={pageTex} roughness={0.85} />
            </mesh>
            <mesh position={[side * 0.49, -0.02, 0]}>
              <boxGeometry args={[0.98, 0.03, 0.68]} />
              <meshStandardMaterial {...GOLD} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
};

/** The full insignia. k = entry 0..1 (spins in and lands), t = seconds since the title started (idle sway + glint). */
export const Emblem: React.FC<{t: number; k: number; label: string; Prop: React.FC<{t: number}>; position?: [number, number, number]; size?: number}> = ({t, k, label, Prop, position = [0, 0.8, 0], size = 0.46}) => {
  const geos = useMemo(() => {
    const ring = hex(1.78);
    ring.holes.push(hex(1.5));
    return {plate: extrude(hex(1.56), 0.16, 0.05), ring: extrude(ring, 0.3, 0.05), banner: new RoundedBoxGeometry(2.9, 0.5, 0.16, 3, 0.05)};
  }, []);
  const faceTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    if (g) {
      const r = g.createRadialGradient(256, 200, 20, 256, 256, 300);
      r.addColorStop(0, 'rgba(70,60,40,0.55)');
      r.addColorStop(1, 'rgba(10,10,9,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 512, 512);
      g.strokeStyle = 'rgba(255,176,0,0.09)';
      g.lineWidth = 1.5;
      const R = 18;
      for (let row = -1; row < 18; row++) {
        for (let col = -1; col < 18; col++) {
          const cx = col * R * 1.732 + (row % 2) * R * 0.866;
          const cy = row * R * 1.5;
          g.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = Math.PI / 6 + (i * Math.PI) / 3;
            const x = cx + R * Math.cos(a);
            const y = cy + R * Math.sin(a);
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
          }
          g.closePath();
          g.stroke();
        }
      }
    }
    const tx = new CanvasTexture(c);
    tx.colorSpace = SRGBColorSpace;
    return tx;
  }, []);
  const bannerTex = useMemo(() => textTex(label, 1024, 160, '#0A0A09', null, `900 104px "Helvetica Neue", Arial, sans-serif`), [label]);
  const spin = (1 - k) * Math.PI * 3;
  const s = size * (0.25 + 0.75 * k + 0.06 * Math.sin(Math.min(1, k) * Math.PI));
  const sway = (0.5 * Math.sin(t * 0.55) + 0.08 * Math.sin(t * 1.7)) * k; // slow turn shows the depth during the long hold
  const glintX = -4 + 8 * ((t * 0.45) % 1.4);
  return (
    <group position={position} scale={s} rotation={[0.08 + 0.04 * Math.sin(t * 0.7), spin + sway, 0]}>
      <pointLight position={[glintX, 1.5, 2.4]} intensity={18} distance={7} color="#FFF3D6" />
      <mesh geometry={geos.plate}>
        <meshStandardMaterial {...GUN} />
      </mesh>
      <mesh position={[0, 0, 0.135]}>
        <circleGeometry args={[1.52, 6, Math.PI / 2]} />
        <meshStandardMaterial map={faceTex} transparent metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh geometry={geos.ring} position={[0, 0, 0.05]}>
        <meshStandardMaterial {...GOLD} />
      </mesh>
      <Mark3D u={0.075} />
      <Prop t={t} />
      <group position={[0, -1.62, 0.32]}>
        <mesh geometry={geos.banner}>
          <meshStandardMaterial {...GOLD} />
        </mesh>
        <mesh position={[0, 0, 0.082]}>
          <planeGeometry args={[2.75, 0.43]} />
          <meshStandardMaterial map={bannerTex} transparent metalness={0.3} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};
