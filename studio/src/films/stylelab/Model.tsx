// Demo 7: mini model on a dark table (Blender, tools/blender/hero/model_benteng.py). Story: broken bund in Pontian, 25 Dis 2026.
// Facts: worktree hungry-joliot research/bentengpontian_facts.md (single source: Sinar Harian). The model is an illustration, not a survey.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, life, useT} from './Frame';
import johor from '../../../public/blender/lab_johor/anchors.json';
import benteng from '../../../public/blender/lab_benteng/anchors.json';

const B = 4.8;
const CC = 9.4;
const D = 13.2;
const OUT = 17.4;
export const MODEL_DUR = OUT + OUTRO_S;
const SHOT_Y = 390; // the 1080 x 1200 shot sits under the headline
const TAKE2 = B - 0.3;

type Track = Record<string, number[][]>;
const at = (data: {anchors: unknown}, name: string, sec: number): [number, number] => {
  const tr = (data.anchors as Track)[name];
  const p = tr[Math.max(0, Math.min(tr.length - 1, Math.round(sec * 30)))];
  return [p[0], p[1] + SHOT_Y];
};

/** Name plate with a leader line down to the point on the model. */
const Tag: React.FC<{to: [number, number]; x: number; y: number; k: number; title: string; sub?: string; right?: boolean}> = ({to, x, y, k, title, sub, right}) =>
  k > 0 ? (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
        <line x1={x} y1={y} x2={x + (to[0] - x) * k} y2={y + (to[1] - y) * k} stroke="#FFFFFF" strokeWidth={4} />
        <circle cx={to[0]} cy={to[1]} r={13 * k} fill={AMBER} stroke="#050505" strokeWidth={5} />
      </svg>
      <div style={{position: 'absolute', [right ? 'right' : 'left']: right ? 1080 - x - 40 : x - 40, bottom: 1920 - y, background: '#0A0A09', borderBottom: `8px solid ${AMBER}`, padding: '12px 22px 12px', opacity: k, whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 50, letterSpacing: -1, color: '#F4F2EC'}}>
        {title}
        {sub ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, letterSpacing: 0, marginTop: 2}}>{sub}</div> : null}
      </div>
    </>
  ) : null;

const HEADS: Head[] = [
  {at: 0, end: B, lines: ['Benteng pecah di Pontian,', hot('air masuk ke kampung.')]},
  {at: B, end: CC, lines: ['Air memasuki halaman', hot('rumah dan kebun.')]},
  {at: CC, end: D, lines: ['Air pasang besar dijangka', hot('hingga 29 Disember.')]},
  {at: D, end: OUT, lines: ['Kerja pembaikan masih', hot('menunggu dua perkara.')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: B, text: 'SINAR HARIAN, 25 DIS 2026. IMEJ: ESRI. PIN: PEKAN PONTIAN'},
  {at: B, end: D, label: 'MODEL ILUSTRASI. SUMBER', text: 'SINAR HARIAN, 25 DIS 2026'},
  {at: D, end: OUT, label: 'MODEL ILUSTRASI. SUMBER', text: 'EXCO JOHOR MD ISRAK ABDULLAH, MELALUI SINAR HARIAN'},
];
const CUES: Cue[] = [
  {at: 0.4, sfx: 'g_dive_rev', vol: 0.3},
  {at: 2.6, sfx: 'g_pin_mark', vol: 0.4},
  {at: B - 0.2, sfx: 'g_cut_proj', vol: 0.3},
  {at: B + 0.7, sfx: 'g_pin_latch', vol: 0.35},
  {at: B + 1.7, sfx: 'g_tick_clip', vol: 0.4},
  {at: B + 2.6, sfx: 'g_tick_clip', vol: 0.4},
  {at: CC + 0.5, sfx: 'g_pin_radar', vol: 0.3},
  {at: D + 0.5, sfx: 'g_hit_case', vol: 0.35},
  {at: D + 1.6, sfx: 'g_hit_case', vol: 0.35},
];

const Shot: React.FC<{name: string}> = ({name}) => (
  <OffthreadVideo src={staticFile(`blender/${name}/shot.mp4`)} muted style={{position: 'absolute', left: 0, top: SHOT_Y, width: 1080, height: 1200, maskImage: 'linear-gradient(180deg, #000 88%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, #000 88%, transparent)'}} />
);

const Card: React.FC<{n: number; y: number; k: number; children: React.ReactNode}> = ({n, y, k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 72, top: y, display: 'flex', alignItems: 'stretch', opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * -80}px)`, boxShadow: '0 18px 40px rgba(0,0,0,0.6)'}}>
      <div style={{width: 92, background: AMBER, color: '#0A0A09', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 62}}>{n}</div>
      <div style={{background: '#0A0A09', color: '#F4F2EC', padding: '20px 34px', fontFamily: SANS, fontWeight: 800, fontSize: 50, letterSpacing: -1, whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  ) : null;

export const Model: React.FC = () => {
  const t = useT();
  const {fps} = useVideoConfig();
  const k2 = t - TAKE2;
  const pull = (a: number, b: number) => life(t, a, b, 0.5, 0.25);
  const laut = at(benteng, 'laut', k2);
  const roof = at(benteng, 'rumah', k2);
  const yard: [number, number] = [roof[0] + 40, roof[1] + 96]; // the anchor is on the roof; the claim is about the yard
  return (
    <LabFrame dur={MODEL_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <AbsoluteFill style={{background: '#050505'}}>
        <Sequence durationInFrames={Math.round((B + 0.3) * fps)} layout="none"><Shot name="lab_johor" /></Sequence>
        <Sequence from={Math.round(TAKE2 * fps)} layout="none">
          <AbsoluteFill style={{opacity: prog(t, TAKE2, TAKE2 + 0.5, CAMERA)}}><AbsoluteFill style={{background: '#050505'}} /><Shot name="lab_benteng" /></AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
      <Tag to={at(johor, 'pontian', t)} x={330} y={700} k={pull(2.6, B - 0.3)} title="Pontian" sub="Johor" />
      <Tag to={at(benteng, 'pecah', k2)} x={150} y={680} k={pull(B + 0.7, CC - 0.1)} title="Benteng pecah" />
      <Tag to={yard} x={620} y={610} k={pull(B + 1.7, CC - 0.1)} title="Halaman rumah" />
      <Tag to={at(benteng, 'kebun', k2)} x={800} y={1450} k={pull(B + 2.6, CC - 0.1)} title="Kebun" />
      <Tag to={laut} x={150} y={690} k={pull(CC + 0.4, D - 0.1)} title="Air pasang besar" sub="dijangka hingga 29 Dis" />
      <Card n={1} y={1210} k={prog(t, D + 0.4, D + 0.9, ARRIVE)}>Peruntukan Persekutuan</Card>
      <Card n={2} y={1340} k={prog(t, D + 1.5, D + 2.0, ARRIVE)}>Persetujuan pemilik tanah</Card>
    </LabFrame>
  );
};
