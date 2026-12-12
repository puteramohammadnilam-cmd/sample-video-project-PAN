import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {CamPose, Env, Rig, V3, projector} from '../../components/three/Stage';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {Ship, useShipParts} from './ShipModel';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
const FADE = 'linear-gradient(to bottom, transparent, black 7%, black 90%, transparent)';
const ClipOn: React.FC = () => {
  const gl = useThree((s) => s.gl);
  gl.localClippingEnabled = true;
  return null;
};
const Water: React.FC<{size: number}> = ({size}) => (
  <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color="#05080b" metalness={0.6} roughness={0.35} />
    </mesh>
    <gridHelper args={[size, size * 2, '#3a2a08', '#17130a']} position={[0, -0.11, 0]} />
  </>
);

// ---------- fleet: 6 ships in 2014, the sixth dropped in 2023 ----------
const SLOTS: V3[] = [-3.4, 0, 3.4].flatMap((z) => [-1.9, 1.9].map((x) => [x, 0, z] as V3));
const SCALE = 0.32;
const FLEET_CAM: CamPose = {pos: [0, 8.2, 10.5], target: [0, 0, 0.3], fov: 38};
const FLEET = {w: W, h: 760, top: 640};

/** mode 'contract': six ships rise in turn; mode 'cut': the sixth dissolves while the price counts up. */
export const FLEET_AT = SLOTS.map((_, i) => 0.4 + i * 0.35);
export const CUT_AT = 2.0;
export const PRICE = {from: 2.4, to: 4.2};
const FleetScene: React.FC<{t: number; mode: 'contract' | 'cut'}> = ({t, mode}) => {
  const parts = useShipParts();
  const yaw = -0.18 + 0.02 * t;
  return (
    <>
      <Env />
      <Rig pose={{...FLEET_CAM, pos: [FLEET_CAM.pos[0] + 2 * Math.sin(yaw), FLEET_CAM.pos[1], FLEET_CAM.pos[2]]}} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 9, 6]} intensity={1.5} />
      <Water size={22} />
      {SLOTS.map((p, i) => {
        const rise = mode === 'contract' ? ease(t, FLEET_AT[i], FLEET_AT[i] + 0.5) : 1;
        const gone = mode === 'cut' && i === 5 ? smooth(t, CUT_AT, CUT_AT + 1.2) : 0;
        if (rise <= 0) return null;
        return (
          <group key={i} position={[p[0], -0.6 * (1 - rise), p[2]]} scale={SCALE * (1 - 0.15 * gone)} rotation={[0, -0.25, 0]}>
            <Ship parts={parts} solid={rise * (1 - gone)} ghost={0.3 + 0.5 * gone} edgeColor={gone > 0 ? '#FF6A00' : '#FFB000'} />
          </group>
        );
      })}
    </>
  );
};

const Counter: React.FC<{label: string; value: string; amber?: boolean; k: number}> = ({label, value, amber, k}) => (
  <div style={{opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
    <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', letterSpacing: 1.5}}>{label}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1.05, color: amber ? ACCENT : C.ink, letterSpacing: -2}}>{value}</div>
  </div>
);

export const Fleet: React.FC<{id: string; mode: 'contract' | 'cut'}> = ({id, mode}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = projector(FLEET_CAM, FLEET.w, FLEET.h, FLEET.top);
  const price = mode === 'cut' ? 9.13 + (11.22 - 9.13) * smooth(t, PRICE.from, PRICE.to) : 9.13;
  const ships = mode === 'cut' && t > CUT_AT + 0.6 ? 5 : 6;
  const stamp = pop(t, PRICE.to + 0.2, PRICE.to + 0.5);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={FLEET.w} height={FLEET.h} style={{position: 'absolute', left: 0, top: FLEET.top, maskImage: FADE, WebkitMaskImage: FADE}}>
        <ClipOn />
        <FleetScene t={t} mode={mode} />
      </ThreeCanvas>
      {SLOTS.map((p, i) => {
        const k = mode === 'contract' ? ease(t, FLEET_AT[i] + 0.3, FLEET_AT[i] + 0.6) : 1 - smooth(t, CUT_AT, CUT_AT + 0.8) * (i === 5 ? 1 : 0);
        if (k <= 0) return null;
        const s = P([p[0], 1.3, p[2]]);
        return <div key={i} style={{position: 'absolute', left: s.x, top: s.y, transform: 'translate(-50%, -100%)', opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 18, color: i === 5 && mode === 'cut' ? '#FF6A00' : C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 8px'}}>LCS {i + 1}</div>;
      })}
      <div style={{position: 'absolute', left: 72, top: FLEET.top + 30, display: 'flex', gap: 60}}>
        <Counter label="Kapal" value={`${ships}`} k={ease(t, 0.2, 0.6)} amber={mode === 'cut' && ships === 5} />
        <Counter label="Kos kontrak" value={`RM${price.toFixed(2)}b`} k={ease(t, 0.2, 0.6)} amber={mode === 'cut'} />
      </div>
      {stamp > 0 ? (
        <div style={{position: 'absolute', right: 72, top: FLEET.top + 50, transform: `scale(${1.5 - 0.5 * stamp}) rotate(-3deg)`, opacity: Math.min(1, stamp * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '4px 14px', boxShadow: '0 0 50px rgba(255,176,0,0.5)', whiteSpace: 'nowrap'}}>−1 kapal · +RM2.09b</div>
      ) : null}
      {mode === 'cut' ? (
        <div style={{position: 'absolute', right: 72, top: 1300, opacity: ease(t, 4.6, 5.0)}}>
          <Img src={staticFile('shared/assets/fmt_lcs_rm112bil_2023-05-26.jpg')} style={{width: 470, display: 'block', border: `2px solid ${C.ink}`}} />
          <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>{lic['fmt_lcs_rm112bil_2023-05-26.jpg'].credit}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- build progress: 78.1% done against an 85.21% plan (31 May 2026) ----------
const LEN = {min: -5.0, max: 5.3};
const xAt = (p: number) => LEN.min + (LEN.max - LEN.min) * p;
export const BUILD = {from: 0.6, to: 3.6, done: 0.781, plan: 0.8521};
const BUILD_C = {w: W, h: 640, top: 620};
const buildPose = (t: number): CamPose => {
  const a = 0.62 - 0.05 * t;
  return {pos: [13 * Math.sin(a), 4.6, 13 * Math.cos(a)], target: [0, 0.9, 0], fov: 40};
};
const BuildScene: React.FC<{t: number}> = ({t}) => {
  const parts = useShipParts();
  const p = BUILD.done * smooth(t, BUILD.from, BUILD.to);
  const cut = xAt(p);
  const plan = ease(t, BUILD.to, BUILD.to + 0.6);
  return (
    <>
      <Env />
      <Rig pose={buildPose(t)} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[6, 9, 6]} intensity={1.6} />
      <pointLight position={[cut, 1.2, 1.4]} intensity={t < BUILD.to + 0.2 ? 8 : 0} color="#FFB000" />
      <Water size={30} />
      <Ship parts={parts} cut={cut} ghost={0.45} />
      {/* welding front */}
      <mesh position={[cut, 0.9, 0]}>
        <boxGeometry args={[0.03, 3.6, 2.0]} />
        <meshBasicMaterial color="#FFB000" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {plan > 0 ? (
        <mesh position={[xAt(BUILD.plan), 0.9, 0]}>
          <boxGeometry args={[0.03, 3.6 * plan, 2.0]} />
          <meshBasicMaterial color="#F2F1EC" transparent opacity={0.35} toneMapped={false} />
        </mesh>
      ) : null}
    </>
  );
};

export const Build: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = projector(buildPose(t), BUILD_C.w, BUILD_C.h, BUILD_C.top);
  const p = BUILD.done * smooth(t, BUILD.from, BUILD.to);
  const plan = ease(t, BUILD.to, BUILD.to + 0.6);
  const planTag = P([xAt(BUILD.plan), 2.9, 0]);
  const doneTag = P([xAt(p), 2.9, 0]);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={BUILD_C.w} height={BUILD_C.h} style={{position: 'absolute', left: 0, top: BUILD_C.top, maskImage: FADE, WebkitMaskImage: FADE}}>
        <ClipOn />
        <BuildScene t={t} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: doneTag.x, top: doneTag.y, transform: 'translate(-50%, -100%)', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '2px 12px', whiteSpace: 'nowrap'}}>{(p * 100).toFixed(1)}%</div>
      {plan > 0 ? <div style={{position: 'absolute', left: planTag.x, top: planTag.y - 52, transform: 'translate(-50%, -100%)', opacity: plan, ...GLASS, color: C.ink, fontFamily: MONO, fontSize: 18, padding: '3px 10px', whiteSpace: 'nowrap'}}>Sasaran 85.21%</div> : null}
      <div style={{position: 'absolute', left: 72, top: 1262, width: W - 144, opacity: ease(t, 4.4, 4.9)}}>
        <Img src={staticFile('shared/assets/rtm_lcs_781_2026-07-08.jpg')} style={{width: W - 144, display: 'block', border: `2px solid ${C.ink}`}} />
        <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>{lic['rtm_lcs_781_2026-07-08.jpg'].credit} · keseluruhan 5 kapal</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1228, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', letterSpacing: 1, opacity: ease(t, 0.3, 0.7)}}>Model ilustrasi · kemajuan fizikal keseluruhan projek, 31 Mei 2026</div>
    </AbsoluteFill>
  );
};
