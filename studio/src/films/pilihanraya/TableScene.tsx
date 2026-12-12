import React, {useMemo} from 'react';
import {interpolate, staticFile} from 'remotion';
import {useLoader} from '@react-three/fiber';
import {BoxGeometry, CylinderGeometry, EdgesGeometry, ExtrudeGeometry, Shape, SRGBColorSpace, Texture, TextureLoader, TubeGeometry} from 'three';
import {CamPose, Env, Rig, V3} from '../../components/three/Stage';
import {Body, assertPhysics, fall} from '../../components/three/physics';
import {ACCENT, clamp, ease, smooth} from '../../components/lab/hud';
import {BR_STORY, DEM_SPOT, FALL_H, FALL_S, HOP_H, OFF_TABLE, PARTIES, PD, PH, PT_SPOT, PW, PartyId, RS_SPOT, TX0, TX1, TZ, Times, US_LABEL, US_PATH} from './layout';
import {KNESSET_R, Knesset} from './Knesset';
import {PIECES, piecePos} from './pieces';

const TILT = Math.atan((PD - 0.12) / PH); // the face leans back so it looks up at the camera
const FACE_W = PW - 0.06;
const FACE_H = Math.hypot(PD - 0.12, PH) - 0.08;
const FACE_ASPECT = FACE_W / FACE_H;
const CX = (TX0 + TX1) / 2;
const HATCH = {x: 2.05, z: 1.98}; // half sizes, centred on x = 0
const MIRROR_MAX_Y = 0.8; // a falling plate gets its reflection only as it nears the glass

const plateGeo = () => {
  const s = new Shape();
  s.moveTo(-PD / 2, 0);
  s.lineTo(PD / 2, 0);
  s.lineTo(-PD / 2 + 0.12, PH);
  s.lineTo(-PD / 2, PH);
  s.closePath();
  const g = new ExtrudeGeometry(s, {depth: PW, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2});
  g.rotateY(-Math.PI / 2);
  g.translate(PW / 2, 0, 0);
  return g;
};

/** Crops a mark to the plate face the way CSS object-fit: cover does. zoom: small marks on wide flags. */
const coverFit = (tex: Texture, zoom = 1) => {
  const t = tex.clone();
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 16;
  const a = t.image.width / t.image.height;
  if (a > FACE_ASPECT) t.repeat.set(FACE_ASPECT / a / zoom, 1 / zoom);
  else t.repeat.set(1 / zoom, a / FACE_ASPECT / zoom);
  t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
  t.needsUpdate = true;
  return t;
};

const SIDE_COLOR = {ph: '#E5484D', pn: '#7FA6C9', bn: '#D9D8D2'} as const;

const Plate: React.FC<{geo: ExtrudeGeometry; tex: Texture; pos: V3; hero?: boolean; shadow?: boolean; faceOpacity?: number; side?: keyof typeof SIDE_COLOR}> = ({geo, tex, pos, hero, shadow, faceOpacity = 1, side}) => (
  <group position={pos}>
    {side ? (
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[PW + 0.16, PD + 0.16]} />
        <meshBasicMaterial color={SIDE_COLOR[side]} toneMapped={false} />
      </mesh>
    ) : null}
    <mesh geometry={geo} castShadow={shadow}>
      <meshStandardMaterial color={hero ? '#231803' : '#17171a'} metalness={0.75} roughness={0.32} emissive={hero ? ACCENT : '#000'} emissiveIntensity={hero ? 0.35 : 0} transparent={faceOpacity < 1} opacity={faceOpacity} />
    </mesh>
    <mesh position={[0, PH / 2 + Math.sin(TILT) * 0.018, 0.06 + Math.cos(TILT) * 0.018]} rotation={[-TILT, 0, 0]}>
      <planeGeometry args={[FACE_W, FACE_H]} />
      <meshBasicMaterial map={tex} toneMapped={false} transparent={faceOpacity < 1} opacity={faceOpacity} />
    </mesh>
  </group>
);

const LOGO_IDS = ['pas', 'bersatu', 'amanah', 'bn', 'pkr', 'dap', 'ph_plate', 'dem_plate', 'pt_plate'] as const;
const LOGO_ZOOM: Record<string, number> = {dap: 1.9, amanah: 1.6};
const HERO_FILES = ['elsayed_plate.jpg', 'crowd_plate.jpg', 'lula_plate.jpg'];

/** A Malaysian plate over time: lands at the start, slides to its nearest edge for Isra*el, and drops once its centre is past the edge. */
const partyAt = (p: (typeof PARTIES)[number], i: number, t: number, tm: Times): V3 => {
  const [a, b] = tm.il.clear;
  const off = OFF_TABLE[p.id as PartyId];
  const xz = (u: number): [number, number] => {
    const s = smooth(u, a, b);
    return [p.x + (off[0] - p.x) * s, p.z + (off[2] - p.z) * s];
  };
  const past = ([x, z]: [number, number]) => x < TX0 || x > TX1 || Math.abs(z) > TZ;
  const steps = Array.from({length: 121}, (_, k) => a + ((b - a) * k) / 120);
  const cross = steps.find((u) => past(xz(u))) ?? b;
  const y = t < tm.land[i] + 1 ? fall(t, tm.land[i] - FALL_S, FALL_H, 0.24) : t > cross ? -0.5 * 9.81 * (t - cross) ** 2 : 0;
  const [x, z] = xz(t);
  return [x, y, z];
};

/** How far along his flight El-Sayed is, 0 to 1. */
const usFlight = (t: number, tm: Times) => smooth(t, tm.us.hop[0] + 0.9, tm.us.hop[1] - 0.9);

/** The plate that lands for each country. Amerika: falls, is lifted clear of every plate, set down at the policy spot. */
const heroAt = (country: 'us' | 'br', t: number, tm: Times): V3 => {
  if (country === 'br') return [BR_STORY[0], fall(t, tm.br.land - FALL_S, FALL_H, 0.22), BR_STORY[2]];
  const [a, b] = tm.us.hop;
  const p = US_PATH.getPointAt(usFlight(t, tm));
  const y = t < a ? fall(t, tm.us.land - FALL_S, FALL_H, 0.22) : HOP_H * smooth(t, a, a + 1.3) * (1 - smooth(t, b - 1.3, b));
  return [p.x, y, p.z];
};
export {heroAt};

export const Scene: React.FC<{t: number; tm: Times; pose: CamPose}> = ({t, tm, pose}) => {
  const raw = useLoader(TextureLoader, [...LOGO_IDS.map((id) => staticFile(`pilihanraya/logos/${id}.png`)), ...HERO_FILES.map((f) => staticFile(`pilihanraya/${f}`))]);
  const geo = useMemo(plateGeo, []);
  const tex = useMemo(() => raw.map((r, i) => coverFit(r, LOGO_ZOOM[LOGO_IDS[i]])), [raw]);
  const texOf = (id: string) => tex[LOGO_IDS.indexOf(id as (typeof LOGO_IDS)[number])];
  const [heroUs, heroRs, heroBr] = tex.slice(LOGO_IDS.length);
  const trail = useMemo(() => new TubeGeometry(US_PATH, 160, 0.022, 6), []);
  const ghostEdges = useMemo(() => new EdgesGeometry(geo, 30), [geo]);
  const piece = useMemo(() => new BoxGeometry(0.1, 0.1, 0.1), []);
  const disc = useMemo(() => new CylinderGeometry(KNESSET_R, KNESSET_R, 0.14, 96), []);

  // 3D physics rule: straight checks on the moves that cross the table.
  const plateBody = (name: string, x: number, z: number): Body => ({name, size: [PW, PH, PD], at: () => ({p: [x, 0, z] as V3})});
  const stills = PARTIES.map((p) => plateBody(p.id, p.x, p.z));
  assertPhysics('table-amerika', [...stills, {name: 'el-sayed', size: [PW, PH, PD], at: (u) => ({p: heroAt('us', u, tm)})}], [tm.us.hop[0] - 0.05, tm.us.hop[1] + 0.1], {clearance: 0.04});
  assertPhysics('table-clear', PARTIES.map((p) => ({name: p.id, size: [PW, PH, PD] as V3, at: (u: number) => {
    const s = smooth(u, tm.il.clear[0], tm.il.clear[1]);
    const off = OFF_TABLE[p.id as PartyId];
    return {p: [p.x + (off[0] - p.x) * s, 0, p.z + (off[2] - p.z) * s] as V3};
  }})), [tm.il.clear[0], tm.il.clear[1]], {clearance: 0.05});

  const usOn = t >= tm.us.land - FALL_S && t < tm.us.gone;
  const brOn = t >= tm.br.land - FALL_S && t < tm.br.gone;
  const demOn = t >= tm.us.dem - FALL_S && t < tm.us.gone;
  const ptOn = t >= tm.br.pt - FALL_S && t < tm.br.gone;
  const demY = fall(t, tm.us.dem - FALL_S, FALL_H, 0.22);
  const ptY = fall(t, tm.br.pt - FALL_S, FALL_H, 0.22);
  const rsOn = t >= tm.rs.land - FALL_S && t < tm.rs.gone;
  const rsPlateK = interpolate(t, tm.rs.plate, [0, 1], clamp);

  const plates = (real: boolean) => (
    <>
      {PARTIES.map((p, i) => {
        const pos = partyAt(p, i, t, tm);
        if (t < tm.land[i] - FALL_S || pos[1] < -7) return null;
        if (!real && (pos[1] < 0 || pos[1] > MIRROR_MAX_Y)) return null;
        return <Plate key={p.id} geo={geo} tex={texOf(p.id)} pos={pos} shadow={real} side={real ? p.side : undefined} />;
      })}
      {usOn && (real || heroAt('us', t, tm)[1] < MIRROR_MAX_Y) ? <Plate geo={geo} tex={heroUs} pos={heroAt('us', t, tm)} hero shadow={real} /> : null}
      {brOn && (real || heroAt('br', t, tm)[1] < MIRROR_MAX_Y) ? <Plate geo={geo} tex={heroBr} pos={heroAt('br', t, tm)} hero shadow={real} /> : null}
      {demOn && (real || demY < MIRROR_MAX_Y) ? <Plate geo={geo} tex={texOf('dem_plate')} pos={[DEM_SPOT[0], demY, DEM_SPOT[2]]} shadow={real} /> : null}
      {ptOn && (real || ptY < MIRROR_MAX_Y) ? <Plate geo={geo} tex={texOf('pt_plate')} pos={[PT_SPOT[0], ptY, PT_SPOT[2]]} shadow={real} /> : null}
      {real && rsOn && t < tm.rs.land ? <Plate geo={geo} tex={heroRs} pos={[RS_SPOT[0], fall(t, tm.rs.land - FALL_S, FALL_H, 0), RS_SPOT[2]]} hero shadow={real} /> : null}
      {rsOn && rsPlateK > 0 ? <Plate geo={geo} tex={texOf('ph_plate')} pos={RS_SPOT} shadow={real} faceOpacity={rsPlateK} /> : null}
    </>
  );

  const shownUs = usFlight(t, tm);
  const idx = trail.index ? trail.index.count : 0;
  trail.setDrawRange(0, Math.floor((idx * shownUs) / 6) * 6);

  const printed = 1 - interpolate(t, tm.il.fade, [0, 1], clamp); // axes and coalitions leave before the hatch opens
  const doors = smooth(t, tm.il.doors[0], tm.il.doors[1]);
  const riseK = ease(t, tm.il.rise[0], tm.il.rise[1]);
  const topW = TX1 - TX0;
  const glass = <meshStandardMaterial color="#070708" metalness={0.5} roughness={0.28} transparent opacity={0.8} envMapIntensity={0.1} />;

  return (
    <>
      <Rig pose={pose} />
      <Env />
      <fog attach="fog" args={['#050505', 18, 32]} />
      <ambientLight intensity={0.12} />
      <spotLight position={[0.8, 9.5, 2.6]} angle={0.62} penumbra={0.85} intensity={170} color="#FFF3DC" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0004} />
      <spotLight position={[-5, 3.2, -4]} angle={0.8} penumbra={1} intensity={40} color={ACCENT} />

      {/* reflections: the plates again, upside down, under a dark glass top */}
      <group scale={[1, -1, 1]}>{plates(false)}</group>

      {/* the top is a frame around a two-door hatch, so the Knesset can really come up through it */}
      <mesh position={[(TX0 - HATCH.x) / 2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[-HATCH.x - TX0, TZ * 2]} />
        {glass}
      </mesh>
      <mesh position={[(TX1 + HATCH.x) / 2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[TX1 - HATCH.x, TZ * 2]} />
        {glass}
      </mesh>
      <mesh position={[0, 0, (-TZ - HATCH.z) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[HATCH.x * 2, TZ - HATCH.z]} />
        {glass}
      </mesh>
      <mesh position={[0, 0, (TZ + HATCH.z) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[HATCH.x * 2, TZ - HATCH.z]} />
        {glass}
      </mesh>
      {[-1, 1].map((d) => (
        <mesh key={d} position={[d * (HATCH.x / 2 + doors * HATCH.x * 1.02), -0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[HATCH.x, HATCH.z * 2]} />
          {glass}
        </mesh>
      ))}

      {/* grid and the two axes */}
      {printed > 0 ? (
        <>
          {Array.from({length: 13}, (_, i) => -3 + i * 0.5).map((x) => (
            <mesh key={`v${x}`} position={[x, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[x === 0 ? 0.03 : 0.008, TZ * 2]} />
              <meshBasicMaterial color={x === 0 ? '#8C8C88' : '#3a3a37'} transparent opacity={(x === 0 ? 0.7 : 0.45) * printed} />
            </mesh>
          ))}
          {Array.from({length: 9}, (_, i) => -2 + i * 0.5).map((z) => (
            <mesh key={`h${z}`} position={[CX, 0.003, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[topW, z === 0 ? 0.03 : 0.008]} />
              <meshBasicMaterial color={z === 0 ? '#8C8C88' : '#3a3a37'} transparent opacity={(z === 0 ? 0.7 : 0.45) * printed} />
            </mesh>
          ))}
        </>
      ) : null}

      {/* table frame, its top flush with the glass, and the amber strip */}
      {([[CX, -TZ - 0.09, topW + 0.36, 0.18], [CX, TZ + 0.09, topW + 0.36, 0.18], [TX0 - 0.09, 0, 0.18, TZ * 2], [TX1 + 0.09, 0, 0.18, TZ * 2]] as const).map(([x, z, w, d]) => (
        <mesh key={`${x}${z}`} position={[x, -0.1, z]} castShadow>
          <boxGeometry args={[w, 0.2, d]} />
          <meshStandardMaterial color="#141416" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
      {([[CX, TZ + 0.19, topW + 0.38, 0.02], [CX, -TZ - 0.19, topW + 0.38, 0.02], [TX0 - 0.19, 0, 0.02, TZ * 2 + 0.38], [TX1 + 0.19, 0, 0.02, TZ * 2 + 0.38]] as const).map(([x, z, w, d]) => (
        <mesh key={`s${x}${z}`} position={[x, -0.02, z]}>
          <boxGeometry args={[w, 0.05, d]} />
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </mesh>
      ))}

      {/* Amerika: where the label puts him, and the road to where his policies put him */}
      {usOn && t < tm.us.ghostEnd ? (
        <>
          <group position={US_LABEL}>
            <mesh geometry={geo}>
              <meshBasicMaterial color={ACCENT} transparent opacity={0.22} toneMapped={false} depthWrite={false} />
            </mesh>
            <lineSegments geometry={ghostEdges}>
              <lineBasicMaterial color={ACCENT} toneMapped={false} />
            </lineSegments>
          </group>
          <mesh geometry={trail} position={[0, 0.012, 0]}>
            <meshBasicMaterial color={ACCENT} toneMapped={false} />
          </mesh>
        </>
      ) : null}

      {/* Serbia: the pieces, gone once the PH plate has formed over them */}
      {rsOn && t >= tm.rs.land && rsPlateK < 1
        ? PIECES.map((p, i) => (
            <mesh key={i} geometry={piece} position={piecePos(p, t, tm)} castShadow>
              <meshStandardMaterial color={i % 3 === 0 ? ACCENT : i % 3 === 1 ? '#F2F1EC' : '#8C8C88'} metalness={0.4} roughness={0.4} />
            </mesh>
          ))
        : null}

      {/* Isra*el: the disc comes up through the hatch with the 120 seats on it */}
      {t >= tm.il.rise[0] ? (
        <group position={[0, -1.7 + 1.7 * riseK, 0]}>
          <mesh geometry={disc} position={[0, -0.07, 0]} receiveShadow>
            <meshStandardMaterial color="#121214" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
            <ringGeometry args={[KNESSET_R - 0.03, KNESSET_R, 128]} />
            <meshBasicMaterial color={ACCENT} toneMapped={false} />
          </mesh>
          <Knesset t={t} tm={tm} />
        </group>
      ) : null}

      {plates(true)}
    </>
  );
};
