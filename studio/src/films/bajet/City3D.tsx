import React, {useMemo} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry, EdgesGeometry} from 'three';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {CamPose, Env, Rig, V3, projector} from '../../components/three/Stage';
import {ACCENT, Brackets, clamp, ease, smooth} from '../../components/lab/hud';
import budget from './budget.json';

type Rect = {x: number; y: number; w: number; h: number};
type Item = {code: string; name: string; rm: number};

/** Squarified treemap (Bruls et al.): values sorted descending -> rectangles with near-square aspect. */
export const squarify = (values: number[], rect: Rect): Rect[] => {
  const total = values.reduce((a, b) => a + b, 0);
  const areas = values.map((v) => (v / total) * rect.w * rect.h);
  const worst = (row: number[], side: number) => {
    const s = row.reduce((a, b) => a + b, 0);
    return Math.max((side * side * Math.max(...row)) / (s * s), (s * s) / (side * side * Math.min(...row)));
  };
  const place = (row: number[], r: Rect): {rects: Rect[]; rest: Rect} => {
    const s = row.reduce((a, b) => a + b, 0);
    if (r.w >= r.h) {
      const cw = s / r.h;
      const rects = row.map((a, i) => ({x: r.x, y: r.y + row.slice(0, i).reduce((p, q) => p + q, 0) / cw, w: cw, h: a / cw}));
      return {rects, rest: {x: r.x + cw, y: r.y, w: r.w - cw, h: r.h}};
    }
    const rh = s / r.w;
    const rects = row.map((a, i) => ({x: r.x + row.slice(0, i).reduce((p, q) => p + q, 0) / rh, y: r.y, w: a / rh, h: rh}));
    return {rects, rest: {x: r.x, y: r.y + rh, w: r.w, h: r.h - rh}};
  };
  const step = (i: number, row: number[], r: Rect, out: Rect[]): Rect[] => {
    if (i >= areas.length) return row.length ? [...out, ...place(row, r).rects] : out;
    const side = Math.min(r.w, r.h);
    if (!row.length || worst([...row, areas[i]], side) <= worst(row, side)) return step(i + 1, [...row, areas[i]], r, out);
    const {rects, rest} = place(row, r);
    return step(i, [], rest, [...out, ...rects]);
  };
  return step(0, [], rect, []);
};

const AREA = {w: 7.6, d: 10.4};
const ITEMS: Item[] = [...budget.maksud, ...budget.extra].sort((a, b) => b.rm - a.rm);
const MAX = ITEMS[0].rm;
const BLOCKS = squarify(ITEMS.map((i) => i.rm), {x: 0, y: 0, w: AREA.w, h: AREA.d}).map((r, k) => ({
  ...ITEMS[k],
  x: r.x + r.w / 2 - AREA.w / 2,
  z: r.y + r.h / 2 - AREA.d / 2,
  w: Math.max(0.02, r.w - 0.07),
  d: Math.max(0.02, r.h - 0.07),
  h: 0.12 + (ITEMS[k].rm / MAX) * 1.7,
}));
const find = (code: string) => BLOCKS.find((b) => b.code === code)!;
const EDU = find('B.63');
const KKM = find('B.42');
const SHORT: Record<string, string> = {'B.63': 'PENDIDIKAN', 'B.11': 'PERBENDAHARAAN (AM)', 'T.13': 'HUTANG NEGARA', 'B.42': 'KESIHATAN', 'T.14': 'PENCEN', 'B.60': 'PERTAHANAN', 'B.62': 'DALAM NEGERI', 'B.64': 'PENDIDIKAN TINGGI'};

const FADE = 'linear-gradient(to bottom, transparent, black 6%, black 90%, transparent)';
export const DIVE = {from: 0.8, to: 3.0};
export const PAN = {from: 5.0, to: 6.6};
export const CARD_AT = [3.1, 6.7];
const CW = W;
const CH = 840;
const TOP = 540;
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const near = (b: typeof EDU): CamPose => {
  const s = Math.max(b.w, b.d);
  return {pos: [b.x + 0.3 * s, b.h + 1.2 + 0.9 * s, b.z + 1.3 * s + 1.6], target: [b.x, b.h * 0.5, b.z - 0.2 * s], fov: 42};
};
const OVER: CamPose = {pos: [0.6, 12.5, 9.5], target: [0, 0, -0.4], fov: 40};
const pose = (t: number): CamPose => {
  const u1 = smooth(t, DIVE.from, DIVE.to);
  const u2 = smooth(t, PAN.from, PAN.to);
  const a = near(EDU);
  const b = near(KKM);
  const pos = lerp3(lerp3(OVER.pos, a.pos, u1), b.pos, u2);
  const target = lerp3(lerp3(OVER.target, a.target, u1), b.target, u2);
  return {pos, target, fov: 40 + 2 * u1};
};

const Scene: React.FC<{t: number}> = ({t}) => {
  const unit = useMemo(() => {
    const g = new BoxGeometry(1, 1, 1);
    return {box: g, edges: new EdgesGeometry(g)};
  }, []);
  const focusEdu = ease(t, DIVE.to - 0.4, DIVE.to) * (1 - ease(t, PAN.from, PAN.from + 0.5));
  const focusKkm = ease(t, PAN.to - 0.4, PAN.to);
  return (
    <>
      <Env />
      <Rig pose={pose(t)} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 9, 6]} intensity={1.3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]}>
        <planeGeometry args={[AREA.w + 1.2, AREA.d + 1.2]} />
        <meshStandardMaterial color="#060606" roughness={1} />
      </mesh>
      {BLOCKS.map((b, i) => {
        const rise = ease(t, 0.05 + i * 0.012, 0.45 + i * 0.012);
        const hot = b.code === 'B.63' ? focusEdu : b.code === 'B.42' ? focusKkm : 0;
        const debt = b.code === 'T.13' ? 0.35 : 0;
        return (
          <group key={b.code} position={[b.x, (b.h * rise) / 2, b.z]} scale={[b.w, Math.max(0.001, b.h * rise), b.d]}>
            <mesh geometry={unit.box}>
              <meshStandardMaterial color="#0a0a0a" emissive="#FFB000" emissiveIntensity={0.3 * hot + debt * 0.25} metalness={0.6} roughness={0.4} envMapIntensity={0.6} />
            </mesh>
            <lineSegments geometry={unit.edges}>
              <lineBasicMaterial color={hot > 0.5 ? '#FFE3A3' : '#FFB000'} transparent opacity={hot > 0.5 ? 1 : 0.55} toneMapped={false} />
            </lineSegments>
          </group>
        );
      })}
    </>
  );
};

/** Doc evidence card under the city: the ministry's JUMLAH row in the Anggaran. */
const DocCard: React.FC<{k: number; title: string; amount: string; src: string; crop: Rect; hit: Rect}> = ({k, title, amount, src, crop, hit}) => {
  if (k <= 0) return null;
  const w = W - 144;
  const s = (w - 32) / crop.w;
  return (
    <div style={{position: 'absolute', left: 56, top: 1034, width: w + 32, padding: 16, boxSizing: 'border-box', background: 'rgba(5,5,5,0.88)', border: '1px solid rgba(255,176,0,0.35)', transform: `translateY(${(1 - k) * 40}px)`, opacity: Math.min(1, k * 1.5)}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, letterSpacing: -0.5}}>{title}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: ACCENT}}>{amount}</div>
      </div>
      <div style={{position: 'relative', marginTop: 10, width: w - 32, height: crop.h * s, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile(src)} style={{position: 'absolute', left: -crop.x * s, top: -crop.y * s, width: 1786 * s}} />
        <div style={{position: 'absolute', left: (hit.x - crop.x - 8) * s, top: (hit.y - crop.y - 6) * s, width: (hit.w + 16) * s * Math.min(1, k * 1.3), height: (hit.h + 12) * s, background: ACCENT, mixBlendMode: 'multiply'}} />
        <Brackets x={(hit.x - crop.x - 18) * s} y={(hit.y - crop.y - 14) * s} w={(hit.w + 36) * s} h={(hit.h + 28) * s} size={12} />
      </div>
      <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', marginTop: 8}}>Dokumen: Anggaran Perbelanjaan Persekutuan 2027, MOF</div>
    </div>
  );
};

/** L05: every allocation as a block city (area = ringgit); camera dives into Pendidikan, then pans to Kesihatan. */
export const City: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const P = projector(pose(t), CW, CH, TOP);
  const tagsO = 1 - interpolate(t, [DIVE.from, DIVE.from + 0.6], [0, 1], clamp);
  const c1 = ease(t, CARD_AT[0], CARD_AT[0] + 0.4) * (1 - ease(t, PAN.from - 0.2, PAN.from + 0.2));
  const c2 = ease(t, CARD_AT[1], CARD_AT[1] + 0.4);
  return (
    <AbsoluteFill>
      <ThreeCanvas width={CW} height={CH} style={{position: 'absolute', left: 0, top: TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene t={t} />
      </ThreeCanvas>
      {tagsO > 0
        ? BLOCKS.filter((b) => SHORT[b.code]).map((b) => {
            const p = P([b.x, b.h + 0.05, b.z]);
            return (
              <div key={b.code} style={{position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%, -110%)', opacity: tagsO * ease(t, 0.4, 0.8), fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: b.code === 'T.13' ? ACCENT : C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 6px', whiteSpace: 'nowrap'}}>
                {SHORT[b.code]} · {(b.rm / 1e9).toFixed(1)}b
              </div>
            );
          })
        : null}
      <div style={{position: 'absolute', left: 72, top: TOP + 10, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: tagsO}}>Setiap blok = satu maksud perbelanjaan · luas ikut ringgit</div>
      <DocCard k={c1} title="Pendidikan" amount="RM68.99 bilion" src="shared/assets/mof_anggaran2027_p44.png" crop={{x: 180, y: 862, w: 1520, h: 380}} hit={{x: 1473, y: 1214, w: 178, h: 21}} />
      <DocCard k={c2} title="Kesihatan" amount="RM47.70 bilion" src="shared/assets/mof_anggaran2027_p42.png" crop={{x: 180, y: 420, w: 1520, h: 380}} hit={{x: 1472, y: 772, w: 178, h: 21}} />
    </AbsoluteFill>
  );
};
