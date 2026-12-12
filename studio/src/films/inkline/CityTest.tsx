import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {Grain} from '../../components/fx';
import {PaksiLockup} from '../../components/PaksiLogo';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {FogRig} from './Ink';
import {CITY_SCALE, CityData, InkCity} from './InkCity';
import KL from './city/kl118.json';

// TEST ONLY (17 Okt 2026, not for posting): OSM ink-city generator on KL, Merdeka 118 in amber.
// Data: research/geo/blender/kl118_osm.json (buildings) + research/geo/kl118_lines_osm.json (roads, rail, water),
// converted by: python3 -I tools/build_ink_city.py <buildings> <lines> studio/src/films/inkline/city/kl118.json
// 645604854 petronas:279944536 exchange106:503451214
// Heights: Merdeka 118 678.9 m (OSM height tag, matches PNB); Petronas 452 m (OSM); Exchange 106 453.6 m (OSM).

export const CITY_TEST_S = 12;
const AMBER = BRAND.accent;
const CANVAS_H = 1180;
const FADE = 'linear-gradient(to bottom, black 72%, transparent 92%)';
const DATA = KL as unknown as CityData;
const CUT = 6;

const at = (p: [number, number, number]): V3 => [p[0] * CITY_SCALE, p[1] * CITY_SCALE, p[2] * CITY_SCALE];
const mixV = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const push = (t: number, t0: number, t1: number, a: CamPose, b: CamPose): CamPose => {
  const k = prog(t, t0, t1, CAMERA);
  return {pos: mixV(a.pos, b.pos, k), target: mixV(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
const poseAt = (t: number): CamPose =>
  t < CUT
    ? push(t, 0, CUT, {pos: [220, 90, 330], target: [60, 35, -80], fov: 40}, {pos: [205, 85, 310], target: [60, 35, -80], fov: 40}) // wide, from the SE: Merdeka 118 left, Petronas right
    : push(t, CUT, CITY_TEST_S, {pos: [-66, 9, 76], target: [0, 32, 0], fov: 42}, {pos: [-70, 9, 68], target: [0, 33, 0], fov: 42}); // low, looking up the tower

type Pt = {x: number; y: number};
const Label: React.FC<{p: Pt; k: number; title: string; value: string; color?: string}> = ({p, k, title, value, color = C.ink}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: p.x, top: p.y - 128, opacity: k, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color, whiteSpace: 'nowrap'}}>{title}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color, whiteSpace: 'nowrap'}}>{value}</div>
      <div style={{width: 2, height: 50 * k, background: color, marginTop: 6}} />
    </div>
  ) : null;

export const CityTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pose = poseAt(t);
  const P = projector(pose, W, CANVAS_H, 0);
  const shotA = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, CUT - 0.2, CUT, LEAVE));
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={CANVAS_H} dpr={2} style={{position: 'absolute', left: 0, top: 0, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Rig pose={pose} />
        <FogRig pose={pose} />
        <InkCity data={DATA} />
      </ThreeCanvas>
      <Label p={P(at(DATA.labels.hero))} k={shotA(0.8)} title="MERDEKA 118" value="678.9 m" color={AMBER} />
      <Label p={P(at(DATA.labels.petronas))} k={shotA(1.4)} title="PETRONAS" value="452 m" />
      <div style={{position: 'absolute', left: 112, top: 222}}>
        <PaksiLockup height={40} color={C.ink} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 226, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>UJIAN PETA</div>
      <div style={{position: 'absolute', left: 112, width: 856, top: 1100}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink, marginBottom: 16}}>
          <span style={{width: 8, height: 28, background: AMBER}} />
          KUALA LUMPUR
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.04, letterSpacing: -2.5, color: C.ink}}>
          {t < CUT ? '14,000 bangunan,' : 'Merdeka 118,'}
          <br />
          {t < CUT ? 'tinggi sebenar.' : <span style={{color: AMBER}}>678.9 m.</span>}
        </div>
      </div>
      <div style={{position: 'absolute', left: 112, width: 856, top: 1560, fontFamily: MONO, fontSize: 20, lineHeight: 1.4, color: '#A9A8A2'}}>
        UJIAN, BUKAN UNTUK SIARAN. DATA BANGUNAN DAN JALAN: © OPENSTREETMAP CONTRIBUTORS (ODBL).
      </div>
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};
