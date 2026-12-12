import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {useBeat} from '../../lib/timeline';
import {AMBER, big, kick, rise, useT} from '../waze/VizA';
import {Cam, LabelChip, Pin, SealChip, SourceLine, WATER, WW, X, camTransform, lerpCam, toScreen} from './dcKit';
import {TEBRAU_PATH} from './tebrauPath';

// Map and satellite devices for FOKUS Pusat Data (v2): ONE moving plate (the Sedenak mosaic) sits behind every beat from the
// first frame to the last, the time-swipe runs on it, and the Sungai Tebrau map is a card that slides over it.

// ---------- constants to patch ----------
/** Esri capture dates for this tile (metadata layer): DigitalGlobe WV02 23 Mar 2015 (before), Vantor GE01 15 Feb 2021 (after). */
export const SAT_BEFORE_LABEL = 'MAC 2015';
export const SAT_AFTER_LABEL = 'FEB 2021';
const SAT_CREDIT = 'IMEJ: ESRI WORLD IMAGERY';
/** Kempas locality (coordinator, 10 Nov). NOT a campus pin: the DayOne site coordinates are unverified. */
const KEMPAS = {lat: 1.5464, lon: 103.7069};

// ---------- Sedenak mosaic: z17 Esri tiles x 103186-103190, y 64912-64921 (1280 x 2560 px). sat_2026.jpg holds the Feb 2021 capture. ----------
const SAT_W = 1280;
const SAT_H = 2560;
const HALL: [number, number] = [730, 1468]; // the two-roof hall (new since the 'before' image)
const HALL2: [number, number] = [440, 958]; // new building, top left

const satImg: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: SAT_W, height: SAT_H, filter: 'saturate(0.92) contrast(1.06)'};

// ---------- the plates: three real images under one continuous camera each, so a held beat is never a still wallpaper ----------
// Sedenak 2021 (D01-D06 and D12-D14), the Johor Bahru / Sungai Tebrau Esri z15 plate for the Air chapter (D07-D11), and the Sedenak plate
// blurred and darkened behind the Kota Damansara petition (D12B), which is Johor imagery and must not read as Kota Damansara.
const CAM_A: Cam = {cx: 660, cy: 1440, s: 1.1}; // D01 start
const CAM_B: Cam = {cx: 640, cy: 1320, s: 1.22}; // D01 end, D02 start
const CAM_C: Cam = {cx: 585, cy: 1175, s: 1.32}; // D02 end, D04 start: both new buildings on screen
const CAM_S1: Cam = {cx: 700, cy: 1500, s: 1.4}; // end of D06
const CAM_S2: Cam = {cx: 600, cy: 1000, s: 1.2}; // start of D12 (the plate fades back in)
const CAM_D: Cam = {cx: 790, cy: 1900, s: 1.5}; // end of the film, slowly down the road spine towards the palm estate
const AIR_W: {w: number; h: number} = {w: 1792, h: 2560}; // estuary_z15.jpg: Esri z15 tiles x 25826-25832, y 16240-16249
const CAM_W1: Cam = {cx: 800, cy: 900, s: 1.15}; // D07 start, north Johor Bahru
const CAM_W2: Cam = {cx: 1150, cy: 1800, s: 1.35}; // D11 end, down to the Tebrau river mouth
type Keys = {t01: number; t02: number; t04: number; t07: number; t12: number; t12b: number; t13: number; fin: number};
const keysOf = (at: (id: string) => number, end: (id: string) => number, fps: number): Keys => ({t01: at('D01') / fps, t02: at('D02') / fps, t04: at('D04') / fps, t07: at('D07') / fps, t12: at('D12') / fps, t12b: at('D12B') / fps, t13: at('D13') / fps, fin: end('D14') / fps});
const sedenakCam = (t: number, k: Keys): Cam =>
  t < k.t02 ? lerpCam(CAM_A, CAM_B, prog(t, k.t01, k.t02)) : t < k.t04 ? lerpCam(CAM_B, CAM_C, prog(t, k.t02, k.t04)) : t < k.t07 ? lerpCam(CAM_C, CAM_S1, prog(t, k.t04, k.t07)) : lerpCam(CAM_S2, CAM_D, prog(t, k.t12, k.fin));
const airCam = (t: number, k: Keys): Cam => lerpCam(CAM_W1, CAM_W2, prog(t, k.t07, k.t12));
/** Screen x of the wipe bar, seconds into its line. The bar is off screen (left) before a and right of it after b. */
const swipeX = (t: number, a: number, b: number): number => -60 + (W + 160) * prog(t, a, b, CAMERA);
const D01_SWEEP: [number, number] = [1.6, 5.2];
const D02_SWEEP: [number, number] = [2.2, 4.2];

const usePlate = (): {cam: Cam; t: number; k: Keys} => {
  const {frame, fps, at, end} = useBeat();
  const k = keysOf((id) => at(id), (id) => end(id), fps);
  return {cam: sedenakCam(frame / fps, k), t: frame / fps, k};
};

/** Backdrop for the whole film. */
export const Plate: React.FC = () => {
  const {cam, t, k} = usePlate();
  const barX = t < k.t02 ? swipeX(t - k.t01, ...D01_SWEEP) : swipeX(t - k.t02, ...D02_SWEEP);
  const showOld = barX < W + 50;
  const air = prog(t, k.t07 - 0.45, k.t07 + 0.45) * (1 - prog(t, k.t12 - 0.45, k.t12 + 0.45)); // Air chapter plate, crossfaded under the sliding cards
  const blurK = prog(t, k.t12b - 0.3, k.t12b + 0.3) * (1 - prog(t, k.t13 - 0.3, k.t13 + 0.2)); // petition beat
  const u = 0.66 * prog(t, k.t04 - 0.5, k.t04 + 0.3) + 0.2 * blurK + 0.1 * prog(t, k.t13 - 0.2, k.t13 + 0.3);
  const top = prog(t, k.t04 - 0.5, k.t04 + 0.3);
  const handle = prog(barX, 110, 170) * (1 - prog(barX, W - 170, W - 110));
  const box: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: SAT_W, height: SAT_H, transformOrigin: '0 0', transform: camTransform(cam)};
  const ac = airCam(t, k);
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      {air < 0.999 ? (
        <div style={{position: 'absolute', inset: -40, filter: blurK > 0 ? `blur(${(26 * blurK).toFixed(1)}px)` : undefined}}>
          <div style={{position: 'absolute', inset: 40}}>
            {showOld ? (
              <div style={box}>
                <Img src={staticFile('datacentre/sat_2019.jpg')} style={satImg} />
              </div>
            ) : null}
            <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${Math.max(0, W - barX)}px 0 0)`}}>
              <div style={box}>
                <Img src={staticFile('datacentre/sat_2026.jpg')} style={satImg} />
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {air > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: air}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: AIR_W.w, height: AIR_W.h, transformOrigin: '0 0', transform: camTransform(ac), filter: 'saturate(0.9) contrast(1.05)'}}>
            <Img src={staticFile('datacentre/estuary_z15.jpg')} style={{width: AIR_W.w, height: AIR_W.h}} />
          </div>
        </div>
      ) : null}
      {barX > -30 && barX < W + 30 ? <div style={{position: 'absolute', left: barX - 5, top: 0, width: 10, height: 1920, background: AMBER, boxShadow: '0 0 40px rgba(255,176,0,0.75)'}} /> : null}
      {handle > 0 ? (
        <div style={{position: 'absolute', left: barX - 44, top: 1290, width: 88, height: 88, borderRadius: 44, background: C.bg, border: `5px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: handle}}>
          <svg width={52} height={30} viewBox="0 0 52 30">
            <path d="M18 4 L4 15 L18 26 M34 4 L48 15 L34 26" fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${u})`}} />
      <div style={{position: 'absolute', inset: 0, opacity: top, background: 'linear-gradient(to bottom, rgba(5,5,5,0.9) 0px, rgba(5,5,5,0.7) 620px, rgba(5,5,5,0) 800px)'}} />
    </div>
  );
};

/** The two date stamps sit in the bottom corners and fade as the bar passes them, so each date labels the side it belongs to. */
const DateStamps: React.FC<{barX: number}> = ({barX}) => {
  const left = prog(barX, 340, 420);
  const right = 1 - prog(barX, 680, 760);
  const box: React.CSSProperties = {position: 'absolute', top: 1500, fontFamily: MONO, fontWeight: 500, fontSize: 46, letterSpacing: 2, lineHeight: 1, padding: '12px 20px', whiteSpace: 'nowrap'};
  return (
    <>
      <div style={{...box, left: X, color: C.bg, background: AMBER, opacity: left, transform: `translateY(${(1 - left) * 20}px)`}}>{SAT_AFTER_LABEL}</div>
      <div style={{...box, right: X, color: C.ink, background: 'rgba(5,5,5,0.9)', border: `3px solid ${C.mid}`, opacity: right, transform: `translateY(${(1 - right) * 20}px)`}}>{SAT_BEFORE_LABEL}</div>
    </>
  );
};

// ---------- D01 (hero): the wipe from the old capture to the new one ----------
export const Swipe: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const barX = swipeX(t, ...D01_SWEEP);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.66) 0px, rgba(5,5,5,0.8) 560px, rgba(5,5,5,0.8) 1100px, rgba(5,5,5,0) 1340px)'}} />
      <DateStamps barX={barX} />
      <SourceLine text={SAT_CREDIT} y={1430} k={prog(t, 0.4, 0.9)} />
    </>
  );
};

// ---------- D02: the same two captures again, then a pin on each new building ----------
export const Swipe2: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const {cam} = usePlate();
  const barX = swipeX(t, ...D02_SWEEP);
  const [hx, hy] = toScreen(cam, HALL[0], HALL[1]);
  const [bx, by] = toScreen(cam, HALL2[0], HALL2[1]);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.85) 0px, rgba(5,5,5,0.8) 600px, rgba(5,5,5,0) 770px)'}} />
      <Pin x={bx} y={by} t={t} at={4.6} label="BANGUNAN BARU" />
      <Pin x={hx} y={hy} t={t} at={5.2} label="BANGUNAN BARU" />
      <DateStamps barX={barX} />
      <SourceLine text={SAT_CREDIT} y={1430} k={prog(t, 0.4, 0.9)} />
    </>
  );
};

// ---------- D11: Sungai Tebrau on the real map, a card over the plate, centred on Kempas; the river is OpenStreetMap geometry ----------
const TEBRAU_W = 2048;
const TEBRAU_H = 2560;
const z14 = (lon: number, lat: number): [number, number] => {
  const n = 2 ** 14;
  const x = ((lon + 180) / 360) * n;
  const y = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n;
  return [(x - 12909) * 256, (y - 8116) * 256];
};
const SEG = TEBRAU_PATH.slice(1).map(([x, y], i) => Math.hypot(x - TEBRAU_PATH[i][0], y - TEBRAU_PATH[i][1]));
const LEN = SEG.reduce((a, b) => a + b, 0);
/** Point at fraction f of the river's length (map px). */
const riverAt = (f: number): [number, number] => {
  let d = Math.min(Math.max(f, 0), 1) * LEN;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i]) return [TEBRAU_PATH[i][0] + ((TEBRAU_PATH[i + 1][0] - TEBRAU_PATH[i][0]) * d) / SEG[i], TEBRAU_PATH[i][1] + ((TEBRAU_PATH[i + 1][1] - TEBRAU_PATH[i][1]) * d) / SEG[i]];
    d -= SEG[i];
  }
  return TEBRAU_PATH[TEBRAU_PATH.length - 1];
};
/** River vertex nearest a map point. */
const nearestOnRiver = (x: number, y: number): [number, number] => TEBRAU_PATH.reduce((b, p) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? p : b), TEBRAU_PATH[0]);
export const CHIP_RAWAT = 'DIRAWAT';
export const CHIP_TERCEMAR = 'TERCEMAR';
export const CHIP_RAMAI = 'MUNGKIN, SELEPAS RAWATAN TAMBAHAN';
const WIN = {y: 668, h: 852}; // card bottom at y 1520, just above the TikTok caption zone
const WIN_CY = WIN.y + WIN.h / 2;
/** Offset (map px) from the Kempas pin to a dense housing area, for the third chip. */
const HOUSING_OFF: [number, number] = [140, 230];
/** Where the 'SUNGAI TEBRAU' label sits on the river and where TERCEMAR sits, as offsets (map px) from the Kempas pin; each snaps to the nearest river vertex. */
const LABEL_OFF: [number, number] = [385, -254];
const TERCEMAR_OFF: [number, number] = [560, -124];
/** Direction of the river at the vertex nearest (x, y), degrees on screen, limited to +-30 so the label stays readable. */
const riverAngle = (x: number, y: number): number => {
  const i = TEBRAU_PATH.findIndex((p) => p[0] === x && p[1] === y);
  const a = TEBRAU_PATH[Math.max(0, i - 2)];
  const b = TEBRAU_PATH[Math.min(TEBRAU_PATH.length - 1, i + 2)];
  const deg = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return Math.max(-30, Math.min(30, deg));
};

const MapChip: React.FC<{x: number; y: number; k: number; text: string; dashed?: boolean; side?: 'right' | 'centre'; rot?: number; solid?: boolean}> = ({x, y, k, text, dashed, side = 'centre', rot = 0, solid}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${side === 'centre' ? '-50%' : '34px'}, -50%) rotate(${rot}deg) scale(${0.9 + 0.1 * k})`, opacity: k}}>
    <LabelChip text={text} color={solid ? C.bg : C.ink} border={dashed ? C.mid : AMBER} dashed={dashed} size={solid ? 28 : 26} style={{background: solid ? AMBER : 'rgba(5,5,5,0.9)'}} />
  </div>
);
const Anchor: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <div style={{position: 'absolute', left: x - 13, top: y - 13, width: 26, height: 26, borderRadius: 13, border: `5px solid ${C.ink}`, boxSizing: 'border-box', background: C.bg, opacity: k}} />
);

export const River: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const [kx, ky] = z14(KEMPAS.lon, KEMPAS.lat);
  const cam = lerpCam({cx: kx + 180, cy: ky - 60, s: 1.0}, {cx: kx + 250, cy: ky - 20, s: 1.15}, prog(t, 0, 10.4));
  const sc = (x: number, y: number) => toScreen(cam, x, y, W / 2, WIN_CY);
  const draw = prog(t, 0.5, 3.6, CAMERA);
  const pts = TEBRAU_PATH.map(([x, y]) => sc(x, y));
  const path = pts.map((p) => p.join(',')).join(' ');
  const [kpx, kpy] = sc(kx, ky);
  const [tx, ty] = nearestOnRiver(kx + TERCEMAR_OFF[0], ky + TERCEMAR_OFF[1]);
  const [tpx, tpy] = sc(tx, ty);
  const [lx, ly] = nearestOnRiver(kx + LABEL_OFF[0], ky + LABEL_OFF[1]);
  const [lpx, lpy] = sc(lx, ly);
  const lrot = riverAngle(lx, ly);
  const [hpx, hpy] = sc(kx + HOUSING_OFF[0], ky + HOUSING_OFF[1]);
  const flow = (t * 90) % 60;
  const drops = Array.from({length: 9}, (_, i) => {
    const f = (t * 0.05 + i / 9) % 1;
    return {i, f, p: sc(...riverAt(f))};
  });
  const win = prog(t, 0.1, 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', left: X, top: WIN.y, width: WW, height: WIN.h, overflow: 'hidden', border: `3px solid ${C.dim}`, boxSizing: 'border-box', ...rise(win), background: C.bg}}>
      <div style={{position: 'absolute', left: -X, top: -WIN.y, width: W, height: 1920}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: TEBRAU_W, height: TEBRAU_H, transformOrigin: '0 0', transform: camTransform(cam, W / 2, WIN_CY), filter: 'saturate(0.9) brightness(0.92) contrast(1.05)'}}>
          <Img src={staticFile('datacentre/tebrau_z14.jpg')} style={{width: TEBRAU_W, height: TEBRAU_H}} />
        </div>
        <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <polyline points={path} pathLength={1} fill="none" stroke="rgba(5,5,5,0.7)" strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - draw} />
          <polyline points={path} pathLength={1} fill="none" stroke={AMBER} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - draw} />
          {draw > 0.98 ? <polyline points={path} fill="none" stroke="#FFF3CC" strokeWidth={4} strokeDasharray="14 46" strokeDashoffset={-flow} strokeLinecap="round" /> : null}
          {draw > 0.98 ? drops.map((d) => <circle key={d.i} cx={d.p[0]} cy={d.p[1]} r={9} fill={WATER} stroke="#E8F6FF" strokeWidth={3} opacity={0.95} />) : null}
        </svg>
        <Anchor x={kpx} y={kpy} k={prog(t, 0.4, 0.8)} />
        <div style={{position: 'absolute', left: kpx - 60, top: kpy + 24, opacity: prog(t, 0.5, 0.9)}}><LabelChip text="KEMPAS" color={C.ink} border={C.mid} size={22} style={{background: 'rgba(5,5,5,0.9)'}} /></div>
        <MapChip x={lpx} y={lpy} k={prog(t, 1.0, 1.5, ARRIVE)} text="SUNGAI TEBRAU" rot={lrot} solid />
        <MapChip x={tpx} y={tpy} k={prog(t, 2.4, 2.9, ARRIVE)} text={CHIP_TERCEMAR} />
        <MapChip x={kpx} y={kpy} k={prog(t, 4.4, 4.9, ARRIVE)} text={CHIP_RAWAT} side="right" />
        <MapChip x={Math.min(Math.max(hpx, X + 310), X + WW - 310)} y={hpy} k={prog(t, 6.8, 7.3, ARRIVE)} text={CHIP_RAMAI} dashed />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 120, background: 'linear-gradient(to bottom, rgba(5,5,5,0.85), rgba(5,5,5,0))'}} />
      <SealChip size={88} k={prog(t, 0.3, 0.8, ARRIVE)} style={{left: 18, top: 18}} />
      <div style={{position: 'absolute', left: 124, top: 24, opacity: prog(t, 0.5, 0.9)}}>
        <div style={{...big(38)}}>Johor Bahru</div>
        <div style={{...kick, fontSize: 22, color: AMBER, marginTop: 4}}>5 NOV 2026</div>
      </div>
      <SourceLine text="GARIS SUNGAI: OPENSTREETMAP. IMEJ: ESRI WORLD IMAGERY" y={WIN.h - 54} x={12} k={prog(t, 0.6, 1.0)} />
    </div>
  );
};

// ---------- cover: the 2021 capture, 117 as the number ----------
export const DcCover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'datacentre/sat_2026.jpg', credit: 'Imej: Esri World Imagery (Feb 2021), Sedenak, Johor', focusX: 700, scale: 1.0, top: -430}}
    kicker="Kata menteri, 4 Nov 2026"
    pre="PUSAT DATA"
    lines={['DILULUSKAN']}
    overlay={
      <div style={{position: 'absolute', left: 60, top: 560, fontFamily: SANS, fontWeight: 800, fontSize: 420, lineHeight: 1, letterSpacing: -18, color: BRAND.accent, textShadow: '0 10px 60px rgba(0,0,0,0.7)'}}>117</div>
    }
  />
);

// ---------- D13: the closing question over its premise, then the two claimants as two full-width halves ----------
export const PREMISE = 'Johor sudah berhenti luluskan jenis pusat data (Tier 1 dan 2) yang paling banyak guna air.';
export const Choice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kl = prog(t, 3.0, 3.6, ARRIVE);
  const kr = prog(t, 3.3, 3.9, ARRIVE);
  const ks = prog(t, 3.9, 4.3, ARRIVE);
  const house = (
    <svg width={170} height={150} viewBox="0 0 64 56"><path d="M4 28 L32 4 L60 28 M12 24 V52 H52 V24 M26 52 V36 H38 V52" fill="none" stroke={AMBER} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" /></svg>
  );
  const hall = (
    <svg width={170} height={150} viewBox="0 0 64 56"><path d="M4 52 V18 L32 8 L60 18 V52 Z M4 30 H60 M4 41 H60" fill="none" stroke={AMBER} strokeWidth={3.5} strokeLinejoin="round" /></svg>
  );
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 400, width: WW, fontFamily: SANS, fontWeight: 600, fontSize: 38, color: AMBER, lineHeight: 1.3, letterSpacing: -0.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>{PREMISE}</div>
      <div style={{position: 'absolute', left: 0, top: 1230, width: W / 2, height: 310, background: 'rgba(5,5,5,0.95)', borderTop: `6px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `translateX(${(1 - kl) * -W / 2}px)`}}>
        {house}
        <div style={{...big(80), whiteSpace: 'nowrap'}}>RUMAH</div>
      </div>
      <div style={{position: 'absolute', left: W / 2, top: 1230, width: W / 2, height: 310, background: 'rgba(5,5,5,0.95)', borderLeft: `3px solid ${C.mid}`, borderTop: `6px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `translateX(${(1 - kr) * (W / 2)}px)`}}>
        {hall}
        <div style={{...big(66), whiteSpace: 'nowrap'}}>PUSAT DATA</div>
      </div>
      <div style={{position: 'absolute', left: W / 2 - 52, top: 1230 - 52, width: 104, height: 104, borderRadius: 52, background: C.bg, border: `5px solid ${C.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, color: C.ink, opacity: ks, transform: `scale(${0.6 + 0.4 * ks})`}}>ATAU</div>
    </>
  );
};
