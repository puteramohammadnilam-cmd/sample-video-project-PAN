import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry, ExtrudeGeometry, Shape} from 'three';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Grain} from '../../components/fx';
import {PaksiLockup} from '../../components/PaksiLogo';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {FogRig, Ink} from './Ink';
import {ARMS_CROSSED, Figure, POINT, Pawn, STAND, fitStride, mixPose, walkBy} from './Figure';

// STYLE STUDY ONLY (17 Okt 2026, not for posting): how people and investigation scenes are built in the ink-line series.
// A generic room, no real case. Shows the faceless mannequin (posed, walking), pawns for crowds, numbered evidence
// markers, and the status grammar: solid contour and tone confirmed, broken contour alleged, faint unknown.

export const FIGURE_STUDY_S = 7;
const AMBER = BRAND.accent;
const CANVAS_H = 1180;
const FADE = 'linear-gradient(to bottom, black 72%, transparent 92%)';

const box = (w: number, h: number, d: number, y0 = 0) => new BoxGeometry(w, h, d).translate(0, h / 2 + y0, 0);
const tent = () => {
  const s = new Shape();
  s.moveTo(-0.12, 0);
  s.lineTo(0.12, 0);
  s.lineTo(0, 0.2);
  s.closePath();
  return new ExtrudeGeometry(s, {depth: 0.14, bevelEnabled: false}).translate(0, 0, -0.07);
};
const G = {
  floor: box(9, 0.2, 7, -0.2),
  backWall: box(9, 3, 0.15),
  sideWall: box(0.15, 3, 7),
  door: box(1.1, 2.1, 0.17),
  top: box(1.6, 0.06, 0.8, 0.72),
  leg: box(0.06, 0.72, 0.06),
  doc: box(0.24, 0.012, 0.32),
  tent: tent(),
};
const MARKERS: V3[] = [[-0.2, 0, 1.4], [1.3, 0, 1.9], [-2.4, 0, 1.5]];
const CROWD: V3[] = Array.from({length: 12}, (_, i) => [1.7 + (i % 6) * 0.38, 0, 2.65 + Math.floor(i / 6) * 0.45]);

const poseAt = (t: number): CamPose => {
  const k = prog(t, 0, FIGURE_STUDY_S, CAMERA);
  return {pos: [-6.6 + 0.6 * k, 7.6 - 0.5 * k, 10.4 - 0.9 * k], target: [0.5, 0.7, 0.2], fov: 38};
};
// the witness walks in from the right, slows, and stops. v7 (20 Okt): the legs are driven by the distance walked
// (walkBy), so the planted foot stays put on the floor while the speed eases; WITNESS_M is a whole number of steps.
const WITNESS_M = 1.5;
const WITNESS_STRIDE = fitStride(WITNESS_M);
const witnessD = (t: number) => WITNESS_M * prog(t, 0.3, 4.3, CAMERA);
const witnessX = (t: number) => 3.9 - witnessD(t);
// stand until the first step, walk, and settle into a stand over the last 15 cm (the swing foot comes down beside the planted one)
const witnessPose = (t: number) => {
  const d = witnessD(t);
  return mixPose(walkBy(d, WITNESS_STRIDE), STAND, 1 - Math.min(prog(d, 0, 0.12, CAMERA), 1 - prog(d, WITNESS_M - 0.15, WITNESS_M, CAMERA)));
};

const Scene: React.FC<{t: number; pose: CamPose}> = ({t, pose}) => {
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={G.floor} tone={0.1} />
      <Ink geo={G.backWall} pos={[0, 0, -3.5]} width={2.5} tone={0.45} />
      <Ink geo={G.sideWall} pos={[-4.5, 0, 0]} width={2.5} tone={0.45} />
      <Ink geo={G.door} pos={[2.6, 0, -3.5]} width={2} tone={0} />
      <group position={[0.4, 0, -0.3]}>
        <Ink geo={G.top} width={2.5} tone={0.5} outline={2.5} />
        {[-0.72, 0.72].flatMap((x) => [-0.34, 0.34].map((z) => <Ink key={`${x}${z}`} geo={G.leg} pos={[x, 0, z]} width={2} tone={0} />))}
        <Ink geo={G.doc} pos={[-0.35, 0.78, 0.05]} rot={[0, 0.2, 0]} width={2} tone={0} />
        <Ink geo={G.doc} pos={[0.05, 0.78, -0.05]} rot={[0, -0.1, 0]} width={2} tone={0} color={AMBER} />
        <Ink geo={G.doc} pos={[0.45, 0.78, 0.1]} rot={[0, 0.35, 0]} width={2} tone={0} />
      </group>
      {MARKERS.map((p, i) => (
        <Ink key={`m${i}`} geo={G.tent} pos={p} rot={[0, 0.5, 0]} color={AMBER} width={2} tone={0.8} outline={2.5} />
      ))}
      {/* v7 (20 Okt): a crowd, not a count, so each pawn varies */}
      {CROWD.map((p, i) => (
        <Pawn key={`c${i}`} pos={p} opacity={0.8} vary={1} />
      ))}
      <Figure pose={POINT} pos={[-1.0, 0, -0.2]} yaw={Math.PI / 2} color={AMBER} />
      <Figure pose={witnessPose(t)} pos={[witnessX(t), 0, 0.9]} yaw={-Math.PI / 2} />
      <Figure pose={ARMS_CROSSED} pos={[2.6, 0, -2.6]} yaw={-0.5} status="alleged" />
      <Figure pose={STAND} pos={[-2.4, 0, -2.6]} yaw={0.4} status="unknown" />
    </>
  );
};

type Pt = {x: number; y: number};
const Tag: React.FC<{p: Pt; k: number; text: string; color?: string; lift?: number}> = ({p, k, text, color = C.ink, lift = 70}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: p.x, top: p.y - lift - 34, opacity: k, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color, whiteSpace: 'nowrap'}}>{text}</div>
      <div style={{width: 2, height: lift * k, background: color, marginTop: 6}} />
    </div>
  ) : null;

const Key: React.FC<{k: number}> = ({k}) => {
  const row = (sample: React.ReactNode, label: string) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <svg width={64} height={30}>{sample}</svg>
      <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink}}>{label}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 112, top: 1350, display: 'flex', flexDirection: 'column', gap: 12, opacity: k}}>
      {row(<rect x={3} y={3} width={58} height={24} fill="none" stroke={C.ink} strokeWidth={3} />, 'Garisan penuh: disahkan')}
      {row(<rect x={3} y={3} width={58} height={24} fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray="8 6" />, 'Garisan putus: dakwaan')}
      {row(<rect x={3} y={3} width={58} height={24} fill="none" stroke={C.ink} strokeWidth={2} opacity={0.35} />, 'Pudar: belum pasti')}
    </div>
  );
};

export const FigureStudy: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pose = poseAt(t);
  const P = projector(pose, W, CANVAS_H, 0);
  const tag = (a: number) => prog(t, a, a + 0.4, ARRIVE);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={CANVAS_H} dpr={2} style={{position: 'absolute', left: 0, top: 0, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene t={t} pose={pose} />
      </ThreeCanvas>
      <Tag p={P([-1.0, 1.85, -0.2])} k={tag(0.6)} text="SUBJEK" color={AMBER} />
      <Tag p={P([witnessX(t), 1.85, 0.9])} k={tag(0.9)} text="SAKSI" />
      <Tag p={P([2.6, 1.85, -2.6])} k={tag(1.2)} text="DIDAKWA HADIR" />
      <Tag p={P([-2.4, 1.85, -2.6])} k={tag(1.5)} text="?" />
      <Tag p={P([2.1, 0.85, 2.9])} k={tag(1.8)} text="ORANG RAMAI" lift={40} />
      {MARKERS.map((m, i) => {
        const p = P([m[0], 0.22, m[2]]);
        const k = tag(2.1 + i * 0.2);
        return (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y - 64, transform: `translateX(-50%) scale(${k})`, opacity: k, width: 40, height: 40, borderRadius: 20, background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {i + 1}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 112, top: 222}}>
        <PaksiLockup height={40} color={C.ink} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 226, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>KAJIAN FIGURA</div>
      <div style={{position: 'absolute', left: 112, width: 856, top: 1100}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink, marginBottom: 16}}>
          <span style={{width: 8, height: 28, background: AMBER}} />
          SIASATAN DALAM 3D
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.04, letterSpacing: -2.5, color: C.ink}}>Orang tanpa wajah.</div>
      </div>
      <Key k={prog(t, 0.4, 0.9, ARRIVE)} />
      <div style={{position: 'absolute', left: 112, width: 856, top: 1600, fontFamily: MONO, fontSize: 20, lineHeight: 1.4, color: '#A9A8A2'}}>
        KAJIAN GAYA, BUKAN UNTUK SIARAN. BILIK REKAAN, BUKAN KES SEBENAR.
      </div>
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};
