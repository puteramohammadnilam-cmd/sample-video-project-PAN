import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {C, H, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Env, Rig} from '../../components/three/Stage';
import {ACCENT, ease, pop} from '../../components/lab/hud';

// L04: the bank guarantee as a vault door for pilgrims' money. It swings almost shut when the guarantee is ordered
// (Jan 2026), then swings back open when MOTAC postpones it to 1 Jan 2027 (notice of 11 May 2026).
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const R = 2.4;
const STEEL = {color: '#9a9ea4', metalness: 0.92, roughness: 0.32} as const;
export const VAULT = {jan: 0.8, order: 2.2, may15: 4.0, postpone: 5.6, stamp: 6.1} as const;

const Door: React.FC<{angle: number; wheel: number}> = ({angle, wheel}) => (
  // pivot on the hinge (right edge); the door hangs to its left
  <group position={[R + 0.25, 0, 0]} rotation={[0, angle, 0]}>
    <group position={[-(R + 0.25), 0, 0.3]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[R, R, 0.6, 96]} />
        <meshStandardMaterial {...STEEL} />
      </mesh>
      {[2.05, 1.35].map((r) => (
        <mesh key={r} position={[0, 0, 0.31]}>
          <torusGeometry args={[r, 0.045, 12, 96]} />
          <meshStandardMaterial color="#6d7177" metalness={0.9} roughness={0.4} />
        </mesh>
      ))}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0.33]}>
            <sphereGeometry args={[0.07, 12, 8]} />
            <meshStandardMaterial color="#c9ccd0" metalness={0.95} roughness={0.25} />
          </mesh>
        );
      })}
      <group position={[0, 0, 0.55]} rotation={[0, 0, wheel]}>
        <mesh>
          <torusGeometry args={[0.72, 0.08, 16, 64]} />
          <meshStandardMaterial color="#d4d6da" metalness={0.95} roughness={0.2} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i / 3) * Math.PI]}>
            <boxGeometry args={[1.44, 0.09, 0.09]} />
            <meshStandardMaterial color="#d4d6da" metalness={0.95} roughness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.3, 24]} />
          <meshStandardMaterial color="#b9bcc1" metalness={0.95} roughness={0.25} />
        </mesh>
      </group>
      {/* retracted locking bolts on the open edge */}
      {[-0.9, -0.3, 0.3, 0.9].map((y) => (
        <mesh key={y} position={[-R + 0.05, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.5, 20]} />
          <meshStandardMaterial color="#c9ccd0" metalness={0.95} roughness={0.25} />
        </mesh>
      ))}
    </group>
  </group>
);

const Frame: React.FC = () => (
  <>
    <mesh position={[0, 0, -0.4]}>
      <planeGeometry args={[14, 14]} />
      <meshStandardMaterial color="#121212" metalness={0.3} roughness={0.85} />
    </mesh>
    <mesh position={[0, 0, -0.05]}>
      <torusGeometry args={[R + 0.22, 0.3, 24, 96]} />
      <meshStandardMaterial color="#5d6166" metalness={0.9} roughness={0.35} />
    </mesh>
    {/* the empty vault behind the door */}
    <mesh position={[0, 0, -0.3]}>
      <circleGeometry args={[R + 0.05, 64]} />
      <meshBasicMaterial color="#0a0806" />
    </mesh>
    <pointLight position={[0, 0, -0.1]} color="#FFB000" intensity={4} distance={4} decay={2} />
  </>
);

const ROWS: {at: number; when: string; text: string; strike?: number; hot?: boolean}[] = [
  {at: VAULT.jan, when: '7 Jan 2026', text: '36 jemaah terkandas di Madinah, RM7,600 seorang. Pulang guna derma orang ramai.'},
  {at: VAULT.order, when: '7 Jan 2026', text: 'Menteri Pelancongan: agensi pakej umrah wajib ada jaminan bank.'},
  {at: VAULT.may15, when: '15 Mei 2026', text: 'Tarikh mula dikuatkuasakan.', strike: VAULT.postpone + 0.2},
  {at: VAULT.postpone, when: '11 Mei 2026', text: 'Notis MOTAC: ditangguh ke 1 Januari 2027.', hot: true},
  {at: VAULT.stamp + 0.8, when: '1 Jan 2027', text: 'Dijadual berkuat kuasa. Sehingga itu: tiada jaminan wajib.'},
];

export const Vault: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const shut = interpolate(t, [VAULT.order, VAULT.order + 1.6], [0.85, 0.1], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const reopen = interpolate(t, [VAULT.postpone, VAULT.postpone + 0.9], [0, 0.55], {...clamp, easing: (x) => 1 - (1 - x) ** 2});
  const angle = shut + reopen;
  const wheel = interpolate(t, [VAULT.order, VAULT.order + 1.6], [0, 1.6], clamp) - interpolate(t, [VAULT.postpone, VAULT.postpone + 0.9], [0, 0.8], clamp);
  const stamp = pop(t, VAULT.stamp, VAULT.stamp + 0.25);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <color attach="background" args={['#050505']} />
        <Env />
        <Rig pose={{pos: [-3.2, 0.6, 10.5], target: [0.2, -0.1, 0], fov: 38}} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[-4, 5, 6]} intensity={2.2} color="#fff3e0" />
        <pointLight position={[4, -2, 4]} intensity={18} color="#FFB000" distance={14} decay={2} />
        <group position={[0, 0.2, 0]} scale={0.95}>
          <Frame />
          <Door angle={angle} wheel={wheel} />
        </group>
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.96), rgba(5,5,5,0.85) 26%, rgba(5,5,5,0) 38%, rgba(5,5,5,0) 58%, rgba(5,5,5,0.92) 66%, #050505 100%)'}} />
      {stamp > 0 ? (
        <div style={{position: 'absolute', left: 0, width: W, top: 880, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `rotate(-7deg) scale(${1.6 - 0.6 * stamp})`, opacity: Math.min(1, stamp * 1.5), border: `6px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: 76, padding: '4px 22px', letterSpacing: 2, background: 'rgba(5,5,5,0.55)'}}>DITANGGUH</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1230, width: W - 144}}>
        {ROWS.map((r) => {
          const k = ease(t, r.at, r.at + 0.4);
          const struck = r.strike !== undefined && t > r.strike;
          return (
            <div key={r.text} style={{display: 'flex', gap: 18, padding: '10px 0', borderTop: '1px solid #24221c', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
              <div style={{width: 150, flexShrink: 0, fontFamily: MONO, fontSize: 18, color: r.hot ? ACCENT : C.mid, textTransform: 'uppercase', paddingTop: 4}}>{r.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 24, lineHeight: 1.2, color: r.hot ? ACCENT : struck ? C.mid : C.ink, textDecoration: struck ? 'line-through' : 'none'}}>{r.text}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
