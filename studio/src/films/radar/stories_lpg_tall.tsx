import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, TAG_CHIP_CLEAR, makeRadar} from './Radar';
import {ASK_TEXT, lpg} from './stories_lpg';
import {V3} from '../../components/three/Stage';
import {Key, LPG_KEYS, LpgBox, LpgCanvas, RIG_BIG, RIG_SMALL, STOCK_N, TRACK, lpgPose, lpgProj} from './lpg/Lpg3D';

// REFERENCE for stage 'tall' + hero contrast (approved as the default for new RADARs, 30 Okt 2026; not for posting).
// The full template (adds the locator dive) is stories_lpg_locator.tsx.
// Started as the before/after against RadarLpg. Three changes only:
// 1. frame use: the text block drops TALL_DROP px and the 3D canvas grows from 640 to 860 px tall (callouts and chips move
//    down with it); 2. the series tag shrinks to a chip after the intro (engine); 3. hero contrast: palms dim to a backdrop,
//    the store and the one way in get heavier lines, and the first two camera keys sit closer.
// The posted film (stories_lpg.tsx) is untouched; timings below mirror it.

const ESTATE: [number, number] = [3.6, 8.6];
const DECANT: [number, number] = [8.6, 16.6];
const SEIZED: [number, number] = [16.8, 21.2];
const ASK: [number, number] = [28.4, 32.6];
const MEASURE: [number, number] = [4.8, 6.4];
const PHOTO: [number, number] = [8.8, 11.1];
const LABELS_AT = 11.2;
const FLOW: [number, number] = [11.8, 14.6];
const RATIO_AT = 12.2;
const COUNT: [number, number] = [17.4, 19.4];
const LORRY_AT = 19.4;

// tall layout: the free band runs y 400 to 1060 (text block from 1140); the tag chip keeps x > 840 above TAG_CHIP_CLEAR
const BOX: LpgBox = {top: 360, h: 860};
const BAND_BOTTOM = 1060;
const CHIP_TOP = 930;
const ASK_TOP = 760;
/** The establishing keys sit closer, so the store reads at first sight; the dive keys are unchanged. */
const pull = (k: Key, f: number): Key => ({...k, pos: k.pos.map((p, i) => k.target[i] + (p - k.target[i]) * f) as V3});
const KEYS: Key[] = LPG_KEYS.map((k, i) => (i === 0 ? pull(k, 0.65) : i === 1 ? pull(k, 0.8) : k));

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 420, maxWidth: 560};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const place = (p: {x: number; y: number}, w: number, h: number, dx: number, dy: number) => {
  const left = Math.min(1016 - w, Math.max(64, p.x + dx));
  let top = Math.min(BAND_BOTTOM - h, Math.max(400, p.y + dy));
  if (left + w > 840 && top < TAG_CHIP_CLEAR) top = TAG_CHIP_CLEAR;
  return {left, top};
};
const Callout: React.FC<{p: {x: number; y: number}; w: number; h: number; dx: number; dy: number; k: number; big: string; small?: string; amber?: boolean}> = ({p, w, h, dx, dy, k, big, small, amber}) => {
  if (k <= 0) return null;
  const at = place(p, w, h, dx, dy);
  return (
    <div style={{position: 'absolute', ...at, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{big}</div>
      {small ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{small}</div> : null}
    </div>
  );
};

type Proj = ReturnType<typeof lpgProj>;
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [ESTATE[0], SEIZED[1]], 0.5, 0.35);
  if (k <= 0) return null;
  const pose = lpgPose(t, KEYS);
  const P = lpgProj(pose, BOX);
  const measure = prog(t, MEASURE[0], MEASURE[1], CAMERA) * (1 - prog(t, DECANT[0], DECANT[0] + 0.6, LEAVE));
  const flowK = prog(t, FLOW[0], FLOW[1], CAMERA);
  const flow = t >= FLOW[0] && t <= FLOW[1] + 0.3 ? 1 : 0;
  const lit = prog(t, COUNT[0], COUNT[1], CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.88} />
      <LpgCanvas box={BOX} hero pose={pose} measure={measure} k={flowK} flow={flow} lit={lit} lorry={t >= LORRY_AT ? 1 : 0} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <EstateText t={t} P={P} />
      <DecantText t={t} P={P} />
      <SeizedText t={t} />
    </div>
  );
};

const EstateText: React.FC<{t: number; P: Proj}> = ({t, P}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, ESTATE[1] + 0.1, ESTATE[1] + 0.4, LEAVE));
  return (
    <>
      <Callout p={P([0, 3.2, 0] as V3)} w={440} h={60} dx={-220} dy={-110} k={c(4.4)} big="Stor ditutup jaring hitam" />
      <Callout p={P(TRACK[2])} w={470} h={96} dx={30} dy={-40} k={c(MEASURE[1] - 0.2)} big="100 m dari jalan utama" small="ANGGARAN, SATU LALUAN MASUK" amber />
    </>
  );
};

const DecantText: React.FC<{t: number; P: Proj}> = ({t, P}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, DECANT[1] - 0.3, DECANT[1], LEAVE));
  const mid = RIG_SMALL[1];
  const photo = prog(t, PHOTO[0], PHOTO[0] + 0.4, ARRIVE) * (1 - prog(t, PHOTO[1] - 0.3, PHOTO[1], LEAVE));
  const ratio = c(RATIO_AT);
  const why = c(RATIO_AT + 1.2);
  return (
    <>
      {photo > 0 ? (
        <div style={{...SLOT, ...chipBox, padding: 10, opacity: photo, transform: `translateY(${(1 - photo) * 14}px)`}}>
          <div style={{width: 440, height: 295, overflow: 'hidden'}}>
            <Img src={staticFile('radar/lpg/stor.jpg')} style={{width: 440, height: 295, objectFit: 'cover', display: 'block', transform: `scale(${1.04 + 0.06 * prog(t, PHOTO[0], PHOTO[1])})`, transformOrigin: '30% 60%'}} />
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>STOR SEBENAR. FOTO: SINAR HARIAN</div>
        </div>
      ) : null}
      <Callout p={P([mid[0] + 0.25, 0.8, mid[2]] as V3)} w={300} h={96} dx={-240} dy={-190} k={c(LABELS_AT)} big="14 kg subsidi" small="TONG RUMAH" />
      <Callout p={P([RIG_BIG[0], 1.5, RIG_BIG[2]] as V3)} w={400} h={96} dx={80} dy={-80} k={c(LABELS_AT + 0.4)} big="50 kg komersial" small="DIISI GUNA HOS DAN AIS" />
      {ratio > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: ratio, transform: `translateY(${(1 - ratio) * 12}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: C.ink}}>
            Satu tong <span style={{color: AMBER}}>50 kg</span> diisi gas dari kira-kira <span style={{color: AMBER}}>3.6 tong</span> subsidi
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6, opacity: why}}>DISYAKI DIJUAL KE INDUSTRI</div>
        </div>
      ) : null}
    </>
  );
};

const SeizedText: React.FC<{t: number}> = ({t}) => {
  const c = (a: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, SEIZED[1] - 0.3, SEIZED[1], LEAVE));
  const count = c(COUNT[0] - 0.2);
  const n = Math.round(prog(t, COUNT[0], COUNT[1], CAMERA) * STOCK_N);
  if (count <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: count, transform: `translateY(${(1 - count) * 12}px)`, display: 'flex', alignItems: 'center', gap: 24}}>
      <div style={{width: 210, flexShrink: 0, textAlign: 'right'}}>
        {t >= COUNT[1] ? (
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>{STOCK_N}</div>
        ) : (
          <RollingNumber value={n} digits={3} size={92} color={AMBER} />
        )}
      </div>
      <div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>tong disita, dan sebuah lori</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 4, opacity: c(COUNT[0] + 1.0)}}>Nilai keseluruhan RM120,000. Tiga lelaki ditahan.</div>
      </div>
    </div>
  );
};

const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: ASK_TOP, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <Ask t={p.t} />
  </div>
);

export const lpgTall: Story = {...lpg, stage: 'tall', overlay: Overlay};
export const RadarLpgTall = makeRadar(lpgTall);
