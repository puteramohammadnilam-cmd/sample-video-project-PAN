import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CatmullRomCurve3, TubeGeometry, Vector3} from 'three';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {CamPose, Env, Rig, V3, projector} from '../../components/three/Stage';
import {ACCENT, ease, pop} from '../../components/lab/hud';
import budget from './budget.json';

const CW = W;
const CH = 700;
const TOP = 690;
const BASE = -1.75;
const MAX_H = 2.5;
const SRC: V3 = [0, 2.25, 0];
const STREAMS = budget.components.map((c, i) => {
  const x = (i - 1) * 1.95;
  const h = (c.rm / budget.components[0].rm) * MAX_H;
  const top: V3 = [x, BASE + h + 0.3, 0];
  const y0 = SRC[1] - 0.35;
  const yAt = (u: number) => y0 + (top[1] - y0) * u; // always descending: no humps
  const curve = new CatmullRomCurve3([new Vector3(0, y0, 0), new Vector3(x * 0.5, yAt(0.35), 0.35), new Vector3(x * 0.92, yAt(0.8), 0.15), new Vector3(...top)]);
  return {...c, x, h, curve, n: Math.round((c.rm / budget.components[0].rm) * 46), r: 0.035 + 0.05 * Math.sqrt(c.rm / budget.components[0].rm)};
});
const FADE = 'linear-gradient(to bottom, transparent, black 6%, black 90%, transparent)';
export const SOURCE_AT = 0.25;
export const FLOW_AT = 0.9;
export const FILL = {from: 1.3, to: 5.0};
export const LABEL_AT = STREAMS.map((_, i) => 5.0 + i * 0.3);
const pose = (t: number): CamPose => {
  const a = -0.2 + 0.035 * t;
  return {pos: [8.6 * Math.sin(a), 0.85, 8.6 * Math.cos(a)], target: [0, 0.25, 0], fov: 37};
};

const Scene: React.FC<{t: number}> = ({t}) => {
  const tubes = useMemo(() => STREAMS.map((s) => new TubeGeometry(s.curve, 80, s.r, 10)), []);
  const src = ease(t, SOURCE_AT, SOURCE_AT + 0.5);
  const fill = ease(t, FILL.from, FILL.to);
  return (
    <>
      <Env />
      <Rig pose={pose(t)} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 6, 5]} intensity={1.2} />
      <pointLight position={[0, 2.3, 1.2]} intensity={6 * src} color="#FFB000" />
      <mesh position={SRC} scale={0.55 * src} rotation={[0.5, t * 0.5, 0.3]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#2a1c00" emissive="#FFB000" emissiveIntensity={1.4} metalness={0.3} roughness={0.25} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, BASE, 0]}>
        <circleGeometry args={[3.4, 96]} />
        <meshStandardMaterial color="#020202" metalness={0} roughness={1} envMapIntensity={0} />
      </mesh>
      {STREAMS.map((s, i) => {
        const on = ease(t, FLOW_AT + i * 0.15, FLOW_AT + i * 0.15 + 0.6);
        return (
          <group key={s.label}>
            <mesh geometry={tubes[i]}>
              <meshStandardMaterial color="#FFB000" emissive="#FFB000" emissiveIntensity={0.25} transparent opacity={0.16 * on} depthWrite={false} />
            </mesh>
            {on > 0
              ? Array.from({length: s.n}, (_, k) => {
                  const u = (t * 0.42 + k / s.n) % 1;
                  const p = s.curve.getPointAt(u);
                  return (
                    <mesh key={k} position={p} scale={on}>
                      <sphereGeometry args={[s.r * 0.9, 10, 10]} />
                      <meshBasicMaterial color="#FFD27A" toneMapped={false} />
                    </mesh>
                  );
                })
              : null}
            {/* glass pillar + amber fill */}
            <mesh position={[s.x, BASE + s.h / 2, 0]}>
              <cylinderGeometry args={[0.46, 0.46, s.h, 48, 1, true]} />
              <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.05} transparent opacity={0.2} depthWrite={false} />
            </mesh>
            {fill > 0 ? (
              <mesh position={[s.x, BASE + (s.h * fill) / 2, 0]}>
                <cylinderGeometry args={[0.42, 0.42, Math.max(0.001, s.h * fill), 48]} />
                <meshStandardMaterial color="#FFB000" emissive="#8a5a00" emissiveIntensity={0.35} metalness={0.85} roughness={0.22} />
              </mesh>
            ) : null}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[s.x, BASE + 0.003, 0]}>
              <ringGeometry args={[0.5, 0.53, 64]} />
              <meshBasicMaterial color="#FFB000" toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </>
  );
};

/** L04: RM461.84 bilion splits into three glowing streams that fill Bekalan / Tanggungan / Pembangunan. */
export const River: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = projector(pose(t), CW, CH, TOP);
  const srcK = pop(t, SOURCE_AT + 0.2, SOURCE_AT + 0.5);
  const s0 = P([SRC[0], SRC[1] + 0.55, SRC[2]]);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={CW} height={CH} style={{position: 'absolute', left: 0, top: TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene t={t} />
      </ThreeCanvas>
      {srcK > 0 ? (
        <div style={{position: 'absolute', left: s0.x, top: s0.y, transform: `translate(-50%, -100%) scale(${srcK})`, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '2px 14px', whiteSpace: 'nowrap'}}>RM461.84 bilion</div>
      ) : null}
      {STREAMS.map((s, i) => {
        const k = pop(t, LABEL_AT[i], LABEL_AT[i] + 0.3);
        if (k <= 0) return null;
        const p = P([s.x, BASE - 0.12, 0.5]);
        return (
          <div key={s.label} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, 0) scale(${k})`, textAlign: 'center', width: 300}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: -0.5}}>{s.label}</div>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, color: ACCENT}}>RM{(s.rm / 1e9).toFixed(1)}b · {s.pct}%</div>
            <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', marginTop: 2}}>{s.sub}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
