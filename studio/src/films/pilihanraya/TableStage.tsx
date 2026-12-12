import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, V3, projector} from '../../components/three/Stage';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease, smooth} from '../../components/lab/hud';
import {Seal} from '../radar/ui';
import {BR_STORY, DEM_SPOT, FALL_S, PARTIES, PH, PT_SPOT, RS_SPOT, TZ, US_LABEL, useTimes} from './layout';
import {Scene, heroAt} from './TableScene';
import {blockCentre} from './Knesset';

// The table as the film's backdrop: one camera, one take, keyed on film time. Lines of text sit on top of it.

const CH = 1120;
const TOP = 570;
const CAM_S = 2.6; // moves stay slow

type Rigs = {cx: number; cz: number; r: number; h: number};
const WIDE: Rigs = {cx: 0.12, cz: 0.05, r: 9.7, h: 9.4};

const mix = (a: Rigs, b: Rigs, k: number): Rigs => ({cx: a.cx + (b.cx - a.cx) * k, cz: a.cz + (b.cz - a.cz) * k, r: a.r + (b.r - a.r) * k, h: a.h + (b.h - a.h) * k});

/** A label on a plate. Ends at the plate's right side and stays inside the frame; below: under the plate rather than above it. */
const Tag: React.FC<{x: number; y: number; text: string; k: number; solid?: boolean; below?: boolean}> = ({x, y, text, k, solid, below}) => {
  if (k <= 0) return null;
  const w = text.length * 18 + 30;
  return (
    <div
      style={{
        position: 'absolute', left: Math.min(W - 130 - w, Math.max(72, x + 90 - w)), top: y, transform: `translateY(calc(${below ? '0%' : '-100%'} + ${(1 - k) * 10}px))`, opacity: k, whiteSpace: 'nowrap',
        fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 0.5, padding: '5px 13px',
        color: solid ? C.bg : ACCENT, background: solid ? ACCENT : 'rgba(5,5,5,0.86)', border: `2px solid ${ACCENT}`,
      }}
    >
      {text}
    </div>
  );
};

const AxisText: React.FC<{x: number; y: number; text: string; align?: 'left' | 'right'; o: number}> = ({x, y, text, align = 'left', o}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: align === 'right' ? 'translateX(-100%)' : undefined, fontFamily: MONO, fontWeight: 600, fontSize: 25, letterSpacing: 1, color: C.ink, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>
    {text}
  </div>
);

const SCR = {x: 150, y: 585, w: 372, h: 209};

/** Footage on a small glass screen above the far edge of the table. Muted and looped: sound only on the clip lines. */
const Glass: React.FC<{src: string; len: number; from: number; to: number; credit: string}> = ({src, len, from, to, credit}) => {
  const {frame, fps} = useBeat();
  const k = ease(frame, from, from + 0.5 * fps) * (1 - ease(frame, to - 0.3 * fps, to));
  if (k <= 0) return null;
  const lenF = Math.floor(len * fps) - 1;
  const cycles = Math.ceil((to - from) / lenF);
  return (
    <div style={{position: 'absolute', left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, perspective: 1600, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', transform: 'rotateX(4deg) rotateY(-5deg)', border: `3px solid ${ACCENT}`, boxShadow: '0 0 70px rgba(255,176,0,0.28)', background: '#000'}}>
        {Array.from({length: cycles}, (_, i) => (
          <Sequence key={i} from={from + i * lenF} durationInFrames={lenF} layout="none">
            <OffthreadVideo src={staticFile(src)} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        ))}
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0 2px, transparent 2px 4px)'}} />
        <div style={{position: 'absolute', left: 10, top: 10, fontFamily: MONO, fontSize: 18, color: ACCENT, background: 'rgba(0,0,0,0.72)', padding: '2px 8px', letterSpacing: 1}}>{credit}</div>
      </div>
    </div>
  );
};

const CHAPTERS = [
  {from: 'S04', to: 'S10', src: 'pilihanraya/clips/elsayed_broll.mp4', len: 7.5, credit: 'KLIP: AFP', seal: {src: 'emblem_amerika_syarikat_pd.png', name: 'AMERIKA SYARIKAT', ring: ['#B22234', '#3C3B6E'] as [string, string]}},
  {from: 'S10', to: 'S13', src: 'pilihanraya/clips/serbia_crowd.mp4', len: 6.2, credit: 'KLIP: AFP', seal: {src: 'emblem_serbia_pd.png', name: 'SERBIA', ring: ['#C6363C', '#0C4076'] as [string, string]}},
  {from: 'S13', to: 'S16', src: 'pilihanraya/clips/lula_win.mp4', len: 5.08, credit: 'KLIP: CNBC-TV18', seal: {src: 'emblem_brazil_pd.png', name: 'BRAZIL', ring: ['#009C3B', '#FFDF00'] as [string, string]}},
  {from: 'S16', to: 'S16b', src: 'pilihanraya/clips/herzog.mp4', len: 4.96, credit: 'KLIP: DRM NEWS', seal: null},
];

/** The three certified blocks, big enough to read on a phone, and one line under them that changes with the script. */
const BlockRow: React.FC<{t: number; tm: ReturnType<typeof useTimes>; s: (id: string, off?: number) => number}> = ({t, tm, s}) => {
  const [a, b, c, d] = tm.il.fill;
  const rows = [
    {name: 'BLOK NETANY*HU', n: 53, from: a, to: b, color: '#9DB4CC'},
    {name: 'BLOK EISENKOT', n: 48, from: b, to: c, color: C.ink},
    {name: 'PARTI PALESTIN WARGA ISRA*EL', n: 19, from: c, to: d, color: ACCENT},
  ];
  const need = ease(t, s('S17', 5), s('S17', 5.4)) * (1 - ease(t, s('S20') - 0.2, s('S20')));
  const split = ease(t, s('S20', 0.2), s('S20', 0.6));
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 585, width: W - 144, display: 'flex', justifyContent: 'space-between', gap: 20}}>
        {rows.map((r) => {
          const v = Math.round(r.n * interpolate(t, [r.from, r.to], [0, 1], clamp));
          return (
            <div key={r.name} style={{opacity: ease(t, r.from - 0.2, r.from + 0.25), width: 290}}>
              <RollingNumber value={v} digits={2} size={96} color={r.color} />
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 24, letterSpacing: 0.5, color: r.color, marginTop: 6}}>{r.name}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 72, top: 762, opacity: need, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.bg, background: ACCENT, padding: '4px 14px'}}>PERLU 61 KERUSI UNTUK KERAJAAN</div>
      <div style={{position: 'absolute', left: 72, top: 762, opacity: split, display: 'flex', gap: 14, fontFamily: SANS, fontWeight: 800, fontSize: 32}}>
        <div style={{color: C.bg, background: ACCENT, padding: '4px 14px'}}>RA'AM 8</div>
        <div style={{color: ACCENT, border: `2px solid ${ACCENT}`, padding: '2px 14px'}}>SENARAI BERSAMA 11</div>
      </div>
    </>
  );
};

export const TableStage: React.FC = () => {
  const {frame, fps, at} = useBeat();
  const t = frame / fps;
  const tm = useTimes();
  const s = (id: string, off = 0) => at(id, off) / fps;

  // one slow camera: wide, a push towards each landing, then back
  const pushes: {from: number; to: number; rig: Rigs}[] = [
    {from: s('S06'), to: s('S08'), rig: {cx: -0.1, cz: 0.45, r: 8.5, h: 8.2}},
    {from: s('S15', 0.2), to: s('S16'), rig: {cx: -1.0, cz: 0.9, r: 8.0, h: 7.8}},
    {from: s('S17', 0.1), to: s('S22'), rig: {cx: 0, cz: -0.1, r: 7.7, h: 8.0}},
  ];
  const rig = pushes.reduce((cur, p) => mix(cur, p.rig, smooth(t, p.from, p.from + CAM_S) * (1 - smooth(t, p.to, p.to + CAM_S))), WIDE);
  const a = -0.08 + 0.0016 * t;
  const pose: CamPose = {pos: [rig.cx + Math.sin(a) * rig.r, rig.h, rig.cz + Math.cos(a) * rig.r], target: [rig.cx, 0, rig.cz], fov: 33};
  const toPx = projector(pose, W, CH, TOP);
  const wideK = interpolate(rig.r, [8.4, 9.5], [0, 1], clamp); // table labels only hold while the whole table is in frame

  const far = toPx([0, 0, -TZ - 0.3]);
  const near = toPx([0, 0, TZ + 0.3]);
  const printed = 1 - interpolate(t, tm.il.fade, [0, 1], clamp);
  const axes = interpolate(t, [s('S02', 0.3), s('S02', 1)], [0, 1], clamp) * printed * wideK;

  const tip = (p: V3) => toPx([p[0], p[1] + PH + 0.12, p[2]]);
  const ph = toPx([2.4, 0, 2.15]);
  const pn = toPx([1.55, 0, 2.15]);
  const plateTip = (id: string) => {
    const p = PARTIES.find((q) => q.id === id);
    return p ? tip([p.x, 0, p.z]) : tip([0, 0, 0]);
  };
  const us = heroAt('us', t, tm);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: TOP - 40, width: W, height: CH + 80, background: 'radial-gradient(ellipse 62% 46% at 50% 56%, rgba(255,214,150,0.09), transparent 72%)'}} />
      {/* falling plates come out of the dark instead of being cut off by the canvas edge */}
      <div style={{position: 'absolute', left: 0, top: TOP, width: W, height: CH, WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, black 170px)'}}>
        <ThreeCanvas width={W} height={CH} shadows>
          <Scene t={t} tm={tm} pose={pose} />
        </ThreeCanvas>
      </div>

      <AxisText x={72} y={far.y - 72} text="▲ Lebih bawa agama" o={axes} />
      <AxisText x={72} y={near.y + 8} text="▼ Kurang bawa agama" o={axes} />
      <AxisText x={72} y={near.y + 46} text="◄ Lebih bantuan kerajaan" o={axes} />
      <AxisText x={W - 130} y={near.y + 46} text="Lebih pasaran bebas ►" align="right" o={axes} />
      <div style={{position: 'absolute', right: 130, top: near.y + 12, opacity: axes, fontFamily: MONO, fontSize: 21, letterSpacing: 0.5, color: C.mid}}>Data pakar V-Party, 2018</div>

      {printed > 0 && t > s('S02') && wideK > 0 ? (
        <>
          <Img src={staticFile('pilihanraya/logos/ph.png')} style={{position: 'absolute', left: ph.x - 56, top: ph.y - 28, width: 112, height: 56, objectFit: 'cover', border: '3px solid #E5484D', opacity: printed * wideK}} />
          <Img src={staticFile('pilihanraya/logos/pn.png')} style={{position: 'absolute', left: pn.x - 52, top: pn.y - 26, width: 104, height: 52, objectFit: 'cover', border: '3px solid #7FA6C9', opacity: printed * wideK}} />
        </>
      ) : null}

      {CHAPTERS.map((c) => {
        const from = at(c.from);
        const to = at(c.to);
        if (frame < from || frame >= to) return null;
        const k = ease(frame, from, from + 0.5 * fps) * (1 - ease(frame, to - 0.3 * fps, to));
        return (
          <React.Fragment key={c.from}>
            <Glass src={c.src} len={c.len} from={from} to={to} credit={c.credit} />
            {c.seal ? <Seal x={SCR.x + SCR.w + 190} y={SCR.y + SCR.h / 2} k={k} frame={frame} src={c.seal.src} name={c.seal.name} ring={c.seal.ring} size={190} /> : <div style={{position: 'absolute', left: SCR.x + SCR.w + 70, top: SCR.y + 66, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink, opacity: k}}>ISRA*EL</div>}
          </React.Fragment>
        );
      })}

      {/* Amerika: the candidate and the party are two plates */}
      {t >= tm.us.land && t < tm.us.gone ? (
        <>
          <Tag {...tip(US_LABEL)} text="IKUT LABEL: PAS?" k={ease(t, tm.us.land, tm.us.land + 0.4) * (1 - ease(t, tm.us.ghostEnd - 0.3, tm.us.ghostEnd))} />
          <Tag {...toPx([us[0] + 0.55, us[1], us[2] + 0.32])} below text={t >= s('S07b', 0.2) ? 'EL-SAYED: SOKONG HAK LGBT' : t >= s('S07', 1.5) ? 'EL-SAYED: DASAR DEKAT DAP' : 'EL-SAYED: DEKAT PH'} k={ease(t, tm.us.hop[1] - 0.3, tm.us.hop[1] + 0.1)} solid />
          <Tag {...toPx([DEM_SPOT[0] + 1.2, 0, DEM_SPOT[2] + 0.3])} text={t >= s('S07b', 0.2) ? 'SOKONG HAK LGBT' : 'DEMOKRAT'} k={ease(t, tm.us.dem, tm.us.dem + 0.4)} below solid />
          <Tag {...plateTip('pkr')} text="ANWAR: TAK IKTIRAF LGBT" k={ease(t, s('S07d', 0.3), s('S07d', 0.7)) * (1 - ease(t, s('S08') - 0.2, s('S08')))} />
        </>
      ) : null}
      {/* Serbia */}
      {t >= tm.rs.land && t < tm.rs.gone ? (
        <>
          <Tag {...toPx([RS_SPOT[0] + 0.5, 0, RS_SPOT[2] + 0.32])} text="TIADA SATU FAHAMAN" k={ease(t, tm.rs.land + 0.3, tm.rs.land + 0.7) * (1 - ease(t, tm.rs.gather[0] - 0.3, tm.rs.gather[0]))} below />
          <Tag {...toPx([RS_SPOT[0] + 0.5, 0, RS_SPOT[2] + 0.32])} text="RUPA BERSIH, HASIL PH 2018" k={ease(t, tm.rs.plate[1] - 0.2, tm.rs.plate[1] + 0.2)} solid below />
        </>
      ) : null}
      {/* Brazil: Lula beside PKR by story, his party at its own data spot */}
      {t >= tm.br.land - FALL_S && t < tm.br.gone ? (
        <>
          <Tag {...tip(BR_STORY)} text="LULA: CERITA ANWAR" k={ease(t, tm.br.land, tm.br.land + 0.4)} solid />
          <Tag {...toPx([PT_SPOT[0] + 1.1, 0, PT_SPOT[2] + 0.28])} text="PT: LEBIH KIRI, DEKAT DAP" k={ease(t, tm.br.pt, tm.br.pt + 0.4)} below solid />
        </>
      ) : null}

      {/* Isra*el */}
      {t >= s('S17') && t < s('S22') ? <BlockRow t={t} tm={tm} s={s} /> : null}
      {t >= tm.il.backs && t < s('S22') ? <Tag {...toPx(blockCentre('eisenkot'))} text="JANJI: TIADA NEGARA PALESTIN" k={ease(t, tm.il.backs, tm.il.backs + 0.4)} solid /> : null}
    </AbsoluteFill>
  );
};

