import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {CamPose, Env, Rig, V3, projector} from '../../components/three/Stage';
import {ACCENT, ease, pop, smooth} from '../../components/lab/hud';
import {Seg7, pad} from './Seg7';

// Kiraan Paksi: 300 L at an assumed 7 L/100 km (stated on screen).
const QUOTA = 300;
const L_PER_100 = 7;
const KM = (QUOTA / L_PER_100) * 100; // 4,285.7 km
const PER_DAY = KM / 30;
export const DRIVE = {from: 1.0, to: 6.5};
export const DAY_AT = 7.0;
const CW = W;
const CH = 670;
const TOP = 590;
const ARC = (115 * Math.PI) / 180; // needle swing each side of vertical: F on the right, E on the left
const TICKS = 25;
const R = 2;
const pose = (t: number): CamPose => ({pos: [0.4 - 0.05 * t, -1.0 + 0.05 * t, 7.6 - 0.12 * t], target: [0, 0.05, 0], fov: 34});

const Scene: React.FC<{t: number}> = ({t}) => {
  const used = smooth(t, DRIVE.from, DRIVE.to); // 0 = full, 1 = empty
  const needle = ARC - 2 * ARC * used; // radians from vertical (positive = right = F)
  const on = ease(t, 0, 0.6);
  return (
    <>
      <Env />
      <Rig pose={pose(t)} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[-3, 4, 6]} intensity={1.4} />
      <pointLight position={[0, 0, 2.5]} intensity={4} color="#FFB000" />
      <group scale={0.9 + 0.1 * on}>
        {/* face */}
        <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[R, R, 0.1, 96]} />
          <meshStandardMaterial color="#0a0a09" metalness={0.5} roughness={0.55} />
        </mesh>
        {/* chrome bezel */}
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[R + 0.06, 0.13, 32, 128]} />
          <meshStandardMaterial color="#d8d6d0" metalness={1} roughness={0.14} />
        </mesh>
        {/* ticks: big every 6th */}
        {Array.from({length: TICKS}, (_, i) => {
          const a = -ARC + (2 * ARC * i) / (TICKS - 1);
          const big = i % 6 === 0;
          const len = big ? 0.32 : 0.16;
          const r = R - 0.22 - len / 2;
          const lit = a <= needle + 0.001; // fuel still in the tank
          return (
            <mesh key={i} position={[Math.sin(a) * r, Math.cos(a) * r, 0.02]} rotation={[0, 0, -a]}>
              <boxGeometry args={[big ? 0.06 : 0.035, len, 0.02]} />
              <meshBasicMaterial color={lit ? '#FFB000' : '#3a3220'} toneMapped={false} />
            </mesh>
          );
        })}
        {/* needle */}
        <group rotation={[0, 0, -needle]} position={[0, 0, 0.08]}>
          <mesh position={[0, 0.8, 0]}>
            <boxGeometry args={[0.07, 1.65, 0.03]} />
            <meshBasicMaterial color="#FF6A00" toneMapped={false} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 48]} />
          <meshStandardMaterial color="#c9c6be" metalness={1} roughness={0.2} />
        </mesh>
      </group>
    </>
  );
};

/** L07: 300 litres burned down on a 3D fuel gauge while the odometer counts the distance (assumption on screen). */
export const Gauge: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = projector(pose(t), CW, CH, TOP);
  const used = smooth(t, DRIVE.from, DRIVE.to);
  const km = KM * used;
  const litres = QUOTA * (1 - used);
  const fLab = P([Math.sin(ARC) * (R - 0.75), Math.cos(ARC) * (R - 0.75), 0] as V3);
  const eLab = P([-Math.sin(ARC) * (R - 0.75), Math.cos(ARC) * (R - 0.75), 0] as V3);
  const centre = P([0, -0.85, 0.1]);
  const day = pop(t, DAY_AT, DAY_AT + 0.3);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={CW} height={CH} style={{position: 'absolute', left: 0, top: TOP}}>
        <Scene t={t} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: fLab.x, top: fLab.y, transform: 'translate(-50%, -50%)', fontFamily: SANS, fontWeight: 800, fontSize: 36, color: ACCENT}}>F</div>
      <div style={{position: 'absolute', left: eLab.x, top: eLab.y, transform: 'translate(-50%, -50%)', fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink}}>E</div>
      <div style={{position: 'absolute', left: centre.x, top: centre.y, transform: 'translate(-50%, 0)', textAlign: 'center'}}>
        <Seg7 text={pad(litres, 0, 3)} h={40} />
        <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, marginTop: 4}}>LITER</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1272, width: W - 144, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, background: '#050505', border: '1px solid #2a2720', borderRadius: 10, padding: '10px 16px'}}>
          <Seg7 text={pad(km, 0, 4)} h={64} />
          <div style={{fontFamily: MONO, fontSize: 20, color: C.mid}}>KM</div>
        </div>
        {day > 0 ? (
          <div style={{transform: `scale(${1.4 - 0.4 * day})`, opacity: Math.min(1, day * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 38, padding: '6px 16px', whiteSpace: 'nowrap'}}>≈ {Math.round(PER_DAY)} km sehari</div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1370, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 0.5, 1)}}>Kiraan Paksi · andaian {L_PER_100} liter / 100 km · 30 hari</div>
    </AbsoluteFill>
  );
};
