import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry, CylinderGeometry, DoubleSide, EdgesGeometry, PerspectiveCamera, Vector3} from 'three';
import {Env} from '../../components/three/Stage';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease, pop} from '../../components/lab/hud';

// Canvas placement on the 1080x1920 frame, and the camera (R3F's default camera looks at the origin).
const CW = W;
const CH = 760;
const TOP = 620;
const CAM = {pos: [0, 1.5, 8.6] as [number, number, number], fov: 33};

const UNIT = 0.105; // stack height per RM100
const PEDESTAL = 2.15; // radius: must stay inside the canvas at the widest orbit angle
const Y0 = -1.45; // floor
const COLS = [
  {x: -1.1, year: '2026', str: 12, sara: 12, t0: 0.3, side: -1},
  {x: 1.1, year: '2027', str: 6, sara: 18, t0: 1.6, side: 1},
] as const;
const DROP = {step: 0.045, dur: 0.32, from: 2.4};
export const STACK_AT = COLS.map((c) => c.t0);
export const SLABS_AT = COLS.map((c) => c.t0 + c.str * DROP.step);
export const LINE_AT = 3.2;
export const SAMA_AT = 3.75;
export const MORE_AT = [4.6, 5.2];
const TOTAL_Y = Y0 + UNIT * 24;

const drop = (t: number, start: number) => {
  const u = Math.min(1, Math.max(0, (t - start) / DROP.dur));
  return u <= 0 ? 0 : 1 - Math.pow(1 - u, 3);
};
const orbit = (t: number) => -0.26 + 0.03 * t; // group rotation about Y, radians

/** STR = gold coins (cash), SARA = glowing slabs (credit on MyKad); one piece per RM100 a year. */
const Scene: React.FC<{t: number}> = ({t}) => {
  const geo = useMemo(() => {
    const slab = new BoxGeometry(1.15, UNIT * 0.82, 1.15);
    return {coin: new CylinderGeometry(0.58, 0.58, UNIT * 0.82, 56), slab, edges: new EdgesGeometry(slab)};
  }, []);
  const line = ease(t, LINE_AT, LINE_AT + 0.5);
  return (
    <>
      <Env />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 6, 5]} intensity={1.4} />
      <spotLight position={[-3.5, 6, 3]} angle={0.55} penumbra={0.7} intensity={70} color="#FFB000" />
      <group rotation={[0, orbit(t), 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, Y0, 0]}>
          <circleGeometry args={[PEDESTAL, 96]} />
          <meshStandardMaterial color="#060606" metalness={0} roughness={1} envMapIntensity={0.2} />
        </mesh>
        {[PEDESTAL, PEDESTAL * 0.72].map((r, i) => (
          <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, Y0 + 0.003, 0]}>
            <ringGeometry args={[r - 0.015, r, 128]} />
            <meshBasicMaterial color="#FFB000" transparent opacity={i ? 0.25 : 0.8} toneMapped={false} />
          </mesh>
        ))}
        {COLS.map((col) => (
          <group key={col.year} position={[col.x, 0, 0]}>
            {Array.from({length: col.str + col.sara}, (_, i) => {
              const p = drop(t, col.t0 + i * DROP.step);
              if (p <= 0) return null;
              const y = Y0 + UNIT * (i + 0.5) + (1 - p) * DROP.from;
              return i < col.str ? (
                <mesh key={i} geometry={geo.coin} position={[0, y, 0]} rotation={[(1 - p) * 0.9, 0, (1 - p) * 0.4]}>
                  <meshStandardMaterial color="#FFB000" metalness={1} roughness={0.28} />
                </mesh>
              ) : (
                <group key={i} position={[0, y, 0]} rotation={[0, (1 - p) * 1.6 + 0.12, 0]}>
                  <mesh geometry={geo.slab}>
                    <meshStandardMaterial color="#0c0a06" emissive="#FFB000" emissiveIntensity={0.07} metalness={0.2} roughness={0.08} envMapIntensity={0.35} transparent opacity={0.88} />
                  </mesh>
                  <lineSegments geometry={geo.edges}>
                    <lineBasicMaterial color="#FFD27A" toneMapped={false} />
                  </lineSegments>
                </group>
              );
            })}
          </group>
        ))}
        {line > 0 ? (
          <>
            <mesh position={[0, TOTAL_Y, 0]} scale={[line, 1, 1]}>
              <boxGeometry args={[4.8, 0.02, 0.02]} />
              <meshBasicMaterial color="#FFB000" toneMapped={false} />
            </mesh>
            <mesh position={[0, TOTAL_Y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[line, 1, 1]}>
              <planeGeometry args={[4.8, 2.2]} />
              <meshBasicMaterial color="#FFB000" transparent opacity={0.1} side={DoubleSide} depthWrite={false} />
            </mesh>
          </>
        ) : null}
      </group>
    </>
  );
};

/** Same camera as the canvas: scene point (before the group's orbit) -> frame pixels, for HTML labels. */
const useProjector = (theta: number) => {
  const cam = useMemo(() => {
    const c = new PerspectiveCamera(CAM.fov, CW / CH, 0.1, 100);
    c.position.set(...CAM.pos);
    c.lookAt(0, 0, 0);
    c.updateMatrixWorld();
    return c;
  }, []);
  return (x: number, y: number) => {
    const v = new Vector3(x * Math.cos(theta), y, -x * Math.sin(theta)).project(cam);
    return {x: ((v.x + 1) / 2) * CW, y: ((1 - v.y) / 2) * CH + TOP};
  };
};

const LABEL_W = 150; // widest label ("RM1,800" at 36px), kept inside the 72px margins
const Label: React.FC<{pos: {x: number; y: number}; side: number; k: number; kicker: string; value: string; amber?: boolean}> = ({pos, side, k, kicker, value, amber}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: side < 0 ? Math.max(pos.x, 72 + LABEL_W) : Math.min(pos.x, W - 72 - LABEL_W), top: pos.y, transform: `translate(${side < 0 ? '-100%' : '0'}, -50%) translateX(${side * (1 - k) * 30}px)`, opacity: k, textAlign: side < 0 ? 'right' : 'left'}}>
      <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 1.2, color: C.mid, textTransform: 'uppercase'}}>{kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1, color: amber ? ACCENT : C.ink, letterSpacing: -1}}>{value}</div>
    </div>
  ) : null;

const MORE = [
  {label: '3–4 anak', v: 'RM2,900'},
  {label: '≥5 anak', v: 'RM3,400'},
];

/** L04: the two years as physical stacks — composition changes, the total line does not move. */
export const Stacks: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = useProjector(orbit(t));
  const sama = pop(t, SAMA_AT, SAMA_AT + 0.3);
  const tag = P(0, TOTAL_Y + 0.42);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={CW} height={CH} camera={{position: CAM.pos, fov: CAM.fov}} style={{position: 'absolute', left: 0, top: TOP}}>
        <Scene t={t} />
      </ThreeCanvas>
      {COLS.map((col) => {
        const strDone = col.t0 + col.str * DROP.step + DROP.dur;
        const saraDone = col.t0 + (col.str + col.sara) * DROP.step + DROP.dur;
        const yr = P(col.x, Y0 - 0.3);
        return (
          <React.Fragment key={col.year}>
            <div style={{position: 'absolute', left: yr.x, top: yr.y, transform: 'translate(-50%, 0)', opacity: ease(t, col.t0, col.t0 + 0.4), fontFamily: MONO, fontWeight: 500, fontSize: 34, color: col.side > 0 ? ACCENT : C.ink, letterSpacing: 2}}>{col.year}</div>
            <Label pos={P(col.x + col.side * 0.95, Y0 + (UNIT * col.str) / 2)} side={col.side} k={ease(t, strDone - 0.1, strDone + 0.3)} kicker="STR tunai" value={`RM${(col.str * 100).toLocaleString('en-US')}`} />
            <Label pos={P(col.x + col.side * 0.95, Y0 + UNIT * (col.str + col.sara / 2))} side={col.side} k={ease(t, saraDone - 0.1, saraDone + 0.3)} kicker="SARA" value={`RM${(col.sara * 100).toLocaleString('en-US')}`} amber />
          </React.Fragment>
        );
      })}
      {sama > 0 ? (
        <div style={{position: 'absolute', left: tag.x, top: tag.y, transform: `translate(-50%, -100%) scale(${1.6 - 0.6 * sama}) rotate(-2deg)`, opacity: Math.min(1, sama * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 18px', whiteSpace: 'nowrap', boxShadow: '0 0 50px rgba(255,176,0,0.55)'}}>JUMLAH SAMA · RM2,400</div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: TOP + CH - 40, width: W - 144, display: 'flex', gap: 16}}>
        {MORE.map((m, i) => {
          const k = pop(t, MORE_AT[i], MORE_AT[i] + 0.3);
          return k > 0 ? (
            <div key={m.label} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', border: `2px solid ${ACCENT}`, background: 'rgba(5,5,5,0.85)', transform: `scale(${k})`, fontFamily: MONO, fontSize: 22, color: C.ink}}>
              <span style={{color: C.mid, textTransform: 'uppercase'}}>{m.label}</span>
              <span>{m.v} = {m.v}</span>
            </div>
          ) : null;
        })}
      </div>
      <div style={{position: 'absolute', left: 72, top: TOP + CH + 32, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: interpolate(t, [0.3, 0.8], [0, 1], clamp)}}>1 kepingan = RM100 setahun · isi rumah bawah RM2,500, 1–2 anak</div>
    </AbsoluteFill>
  );
};
