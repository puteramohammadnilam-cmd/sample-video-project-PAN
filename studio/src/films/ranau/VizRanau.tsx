import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';
import OUTLINE from './sabah_outline.json';
import HOSP from './hospitals.json';
import ROUTE from './route_kk.json';

// 2D graphics for FOKUS Ranau, chapters 1 and 2 (research/fokus_ranau_facts.md ids in comments).
// Literal pictures only: one tag per doctor moved, one dot per doctor posted, hospitals where they are on the map.

// ---------- Sabah map: equirectangular, fitted to a box ----------
type Box = {x: number; y: number; w: number; h: number};
const LON: [number, number] = [115.6, 118.7];
const LAT: [number, number] = [4.05, 7.3];
const COS = Math.cos((5.6 * Math.PI) / 180);
export const project = (b: Box) => {
  const s = Math.min(b.w / ((LON[1] - LON[0]) * COS), b.h / (LAT[1] - LAT[0]));
  const ox = b.x + (b.w - (LON[1] - LON[0]) * COS * s) / 2;
  const oy = b.y + (b.h - (LAT[1] - LAT[0]) * s) / 2;
  return (lat: number, lon: number) => ({x: ox + (lon - LON[0]) * COS * s, y: oy + (LAT[1] - lat) * s});
};
const outlinePath = (P: ReturnType<typeof project>) =>
  (OUTLINE as number[][][]).map((r) => r.map(([lon, lat], i) => `${i ? 'L' : 'M'}${P(lat, lon).x.toFixed(1)} ${P(lat, lon).y.toFixed(1)}`).join(' ') + 'Z').join(' ');

type Hosp = {name: string; lat: number; lon: number; expected?: number; reported?: number; noShow?: number};
export const HOSPITALS = HOSP as Hosp[];
const hosp = (name: string) => HOSPITALS.find((h) => h.name === name) as Hosp;

const SabahShape: React.FC<{b: Box; k: number}> = ({b, k}) => {
  const P = project(b);
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      <path d={outlinePath(P)} fill="rgba(255,255,255,0.05)" stroke="#6E6D68" strokeWidth={2} />
    </svg>
  );
};

const Pin: React.FC<{x: number; y: number; k: number; label: string; sub?: string; side?: 'left' | 'right'; amber?: boolean}> = ({x, y, k, label, sub, side = 'right', amber}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: k}}>
    <div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: amber ? AMBER : C.ink, boxShadow: amber ? '0 0 0 6px rgba(255,176,0,0.25)' : 'none'}} />
    <div style={{position: 'absolute', top: -20, [side === 'right' ? 'left' : 'right']: 20, whiteSpace: 'nowrap', textAlign: side === 'right' ? 'left' : 'right', background: 'rgba(5,5,5,0.85)', padding: '4px 10px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, color: amber ? AMBER : C.ink, lineHeight: 1.1}}>{label}</div>
      {sub ? <div style={{...kick, fontSize: 19, marginTop: 2}}>{sub}</div> : null}
    </div>
  </div>
);

// ---------- R01: where Ranau is (map + real satellite view) ----------
export const Where: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const b: Box = {x: 60, y: 990, w: 560, h: 500};
  const P = project(b);
  const ranau = P(hosp('Ranau').lat, hosp('Ranau').lon);
  const peak = P(6.0753, 116.5583);
  const sat = prog(t, 1.6, 2.1, ARRIVE);
  return (
    <>
      <SabahShape b={b} k={prog(t, 0.1, 0.6)} />
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${peak.x} ${peak.y - 16} L${peak.x - 13} ${peak.y + 8} L${peak.x + 13} ${peak.y + 8} Z`} fill={GREY} opacity={prog(t, 0.8, 1.2)} />
      </svg>
      <div style={{position: 'absolute', left: peak.x - 150, top: peak.y - 56, ...kick, fontSize: 19, opacity: prog(t, 0.8, 1.2)}}>GUNUNG KINABALU</div>
      <Pin x={ranau.x} y={ranau.y} k={prog(t, 0.5, 0.9, ARRIVE)} label="Hospital Ranau" sub="SABAH" amber />
      <div style={{position: 'absolute', left: 640, top: 990, width: 380, ...card, padding: 8, ...rise(sat)}}>
        <div style={{width: 362, height: 440, overflow: 'hidden'}}>
          <div style={{position: 'relative', width: 362, height: 440, transform: `scale(${1.05 + 0.05 * prog(t, 1.6, 6.5, CAMERA)})`}}>
            <Img src={staticFile('ranau/ranau_sat.jpg')} style={{width: 362, height: 440, objectFit: 'cover', display: 'block'}} />
            {/* Hospital Ranau in the image: 5.9542 N, 116.6709 E on a 116.40-116.82 x 5.82-6.16 box, cover-cropped */}
            <div style={{position: 'absolute', left: 260 - 11, top: 266 - 11, width: 22, height: 22, borderRadius: 11, background: AMBER, boxShadow: '0 0 0 6px rgba(255,176,0,0.3)', opacity: prog(t, 2.2, 2.5)}} />
            <div style={{position: 'absolute', right: 362 - 260 + 18, top: 266 - 18, ...kick, fontSize: 20, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '2px 6px', opacity: prog(t, 2.3, 2.6)}}>HOSPITAL</div>
          </div>
        </div>
        <div style={{...kick, fontSize: 19, marginTop: 6, lineHeight: 1.3}}>RANAU, BAWAH GUNUNG KINABALU. SENTINEL-2, EOX</div>
      </div>
    </>
  );
};

// ---------- R04: the ambulance run to Kota Kinabalu (road route, OSRM over OpenStreetMap) ----------
export const KM_ROAD = 109;
const ROUTE_PTS = ROUTE as number[][];
export const Route: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const b: Box = {x: 60, y: 600, w: W - 120, h: 760};
  // zoom on the west coast: Ranau to Kota Kinabalu fills the box
  const Z = {lon: [115.95, 116.8] as [number, number], lat: [5.75, 6.2] as [number, number]};
  const s = Math.min(b.w / ((Z.lon[1] - Z.lon[0]) * COS), b.h / (Z.lat[1] - Z.lat[0]));
  const P = (lat: number, lon: number) => ({x: b.x + (b.w - (Z.lon[1] - Z.lon[0]) * COS * s) / 2 + (lon - Z.lon[0]) * COS * s, y: b.y + (b.h - (Z.lat[1] - Z.lat[0]) * s) / 2 + (Z.lat[1] - lat) * s});
  const draw = prog(t, 0.6, 3.6, CAMERA);
  const n = Math.max(2, Math.round(ROUTE_PTS.length * draw));
  const pts = ROUTE_PTS.slice(0, n).map(([lon, lat]) => P(lat, lon));
  const head = pts[pts.length - 1];
  const ranau = P(hosp('Ranau').lat, hosp('Ranau').lon);
  const kk = P(hosp('Queen Elizabeth').lat, hosp('Queen Elizabeth').lon);
  const clip = `M0 0 H${W} V1920 H0 Z`;
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <clipPath id="routeBox"><path d={clip} /></clipPath>
        <path d={outlineIn(P)} fill="rgba(255,255,255,0.05)" stroke="#6E6D68" strokeWidth={2} clipPath="url(#routeBox)" opacity={prog(t, 0.1, 0.5)} />
        <polyline points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={AMBER} strokeWidth={6} strokeLinejoin="round" />
        {draw > 0 && draw < 1 ? <circle cx={head.x} cy={head.y} r={12} fill={C.ink} stroke={AMBER} strokeWidth={4} /> : null}
      </svg>
      <Pin x={ranau.x} y={ranau.y} k={prog(t, 0.2, 0.5, ARRIVE)} label="Hospital Ranau" amber side="left" />
      <Pin x={kk.x} y={kk.y} k={prog(t, 3.4, 3.8, ARRIVE)} label="Kota Kinabalu" sub="HOSPITAL QUEEN ELIZABETH" />
      <div style={{position: 'absolute', left: 72, top: 1250, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 3.6, 4.0, ARRIVE))}}>
        <div style={{...big(80, AMBER)}}>{KM_ROAD} km</div>
        <div style={{...big(36)}}>jalan darat, sehala</div>
      </div>
      <Src text="LALUAN: OSRM, DATA OPENSTREETMAP. KIRAAN PAKSI" y={1350} k={prog(t, 3.8, 4.2)} />
    </>
  );
};
const outlineIn = (P: (lat: number, lon: number) => {x: number; y: number}) =>
  (OUTLINE as number[][][]).map((r) => r.map(([lon, lat], i) => `${i ? 'L' : 'M'}${P(lat, lon).x.toFixed(1)} ${P(lat, lon).y.toFixed(1)}`).join(' ') + 'Z').join(' ');

// ---------- R02 (hero): the duty board. 19 tags leave, 7 slots open, 1 fills ----------
const TAG = {w: 178, h: 92, gap: 10};
const tagXY = (i: number, cols = 5) => ({x: 72 + (i % cols) * (TAG.w + TAG.gap), y: 700 + Math.floor(i / cols) * (TAG.h + TAG.gap)});
const Person: React.FC<{color: string; size?: number}> = ({color, size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}>
    <circle cx={20} cy={13} r={8} fill={color} />
    <path d="M5 38 C5 26 35 26 35 38 Z" fill={color} />
  </svg>
);
/** The 11 who left, spread over the board (the rest stay). */
const LEFT = [1, 3, 4, 6, 8, 9, 11, 13, 14, 16, 18];
export const Board: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const leaveAt = (j: number) => 1.6 + j * 0.09;
  const slots = prog(t, 3.6, 4.0, ARRIVE);
  const filled = prog(t, 4.9, 5.3, ARRIVE);
  const none = prog(t, 5.6, 6.0);
  const nine = prog(t, 6.3, 6.7, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.1, 0.4)}}>HOSPITAL RANAU, 19 PEGAWAI PERUBATAN</div>
      {Array.from({length: 19}, (_, i) => {
        const {x, y} = tagXY(i);
        const k = prog(t, 0.2 + i * 0.04, 0.5 + i * 0.04, ARRIVE);
        const j = LEFT.indexOf(i);
        const out = j < 0 ? 0 : prog(t, leaveAt(j), leaveAt(j) + 0.55, LEAVE);
        const slot = j >= 0 && j < 7;
        return (
          <React.Fragment key={i}>
            {out < 1 ? (
              <div style={{position: 'absolute', left: x, top: y - out * 46, width: TAG.w, height: TAG.h, ...card, borderColor: j >= 0 ? GREY : C.ink, display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', opacity: k * (1 - out)}}>
                <Person color={j >= 0 ? GREY : C.ink} />
                <div style={{...kick, fontSize: 20, letterSpacing: 1, color: C.ink}}>{j >= 0 && t > leaveAt(j) - 0.4 ? 'DIPINDAH' : 'MO'}</div>
              </div>
            ) : null}
            {slot && slots > 0 ? (
              <div style={{position: 'absolute', left: x, top: y, width: TAG.w, height: TAG.h, boxSizing: 'border-box', border: `3px ${j === 0 && filled > 0 ? 'solid' : 'dashed'} ${j === 0 && filled > 0 ? AMBER : '#6E6D68'}`, background: j === 0 && filled > 0 ? 'rgba(255,176,0,0.14)' : 'transparent', display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', ...rise(slots)}}>
                {j === 0 ? (
                  <div style={{opacity: filled, display: 'flex', alignItems: 'center', gap: 10}}>
                    <Person color={AMBER} />
                    <div style={{...kick, fontSize: 19, color: AMBER}}>LAPOR DIRI</div>
                  </div>
                ) : (
                  <div style={{...kick, fontSize: 19, opacity: none}}>TAK DATANG</div>
                )}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1130, ...big(40), opacity: prog(t, 2.2, 2.6) * (1 - prog(t, 3.4, 3.6))}}>
        <span style={{color: AMBER}}>11</span> dipindah keluar
      </div>
      <div style={{position: 'absolute', left: 72, top: 1130, ...big(40), opacity: slots * (1 - nine)}}>
        <span style={{color: AMBER}}>7</span> pengganti dihantar, <span style={{color: AMBER}}>1</span> lapor diri
      </div>
      <div style={{position: 'absolute', left: 72, top: 1110, display: 'flex', alignItems: 'baseline', gap: 20, ...rise(nine)}}>
        <div style={{...big(120, AMBER), letterSpacing: -5}}>9</div>
        <div style={{...big(38)}}>doktor kini, termasuk pengarah</div>
      </div>
      <Src text="JKN SABAH, DIPETIK MMA SABAH, 31 OKT 2026" y={1270} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- R03: hours on duty, as reported (claim, attributed) ----------
export const Hours: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const fill = prog(t, 0.6, 2.6, CAMERA); // the bar runs 0 to 72 h; 48 to 72 is the reported band
  const BAR = {x: 72, y: 830, w: W - 144, h: 80};
  const band = prog(t, 2.4, 2.8, ARRIVE);
  const quote = prog(t, 3.6, 4.0, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 690, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(band)}}>
        <div style={{...big(96, AMBER)}}>48 hingga 72</div>
        <div style={{...big(40)}}>jam</div>
      </div>
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, ...card, opacity: prog(t, 0.3, 0.6)}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(fill, 48 / 72) * 100}%`, background: '#6E6D68'}} />
        <div style={{position: 'absolute', left: `${(48 / 72) * 100}%`, top: 0, bottom: 0, width: `${Math.max(0, fill - 48 / 72) * 100}%`, background: AMBER}} />
        {[24, 48].map((m) => (
          <div key={m} style={{position: 'absolute', left: `${(m / 72) * 100}%`, top: -10, bottom: -10, width: 3, background: C.ink, opacity: 0.6}} />
        ))}
      </div>
      {['HARI 1', 'HARI 2', 'HARI 3'].map((d, i) => (
        <div key={d} style={{position: 'absolute', left: BAR.x + (BAR.w / 3) * i + 12, top: BAR.y + BAR.h + 12, ...kick, fontSize: 20, opacity: prog(t, 0.4 + i * 0.2, 0.7 + i * 0.2)}}>{d}</div>
      ))}
      <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144, ...card, borderColor: AMBER, padding: '16px 22px', ...rise(quote)}}>
        <div style={{...big(36), lineHeight: 1.2}}>“Tiada seorang pun antara kami dapat cuti walau sehari sepanjang sebulan lalu.”</div>
        <div style={{...kick, fontSize: 19, marginTop: 10}}>SURAT DOKTOR HOSPITAL RANAU (TANPA NAMA), CODEBLUE 26 OKT. TERJEMAHAN PAKSI</div>
      </div>
    </>
  );
};

// ---------- R05/R06: Sabah-wide, one dot per doctor (JKNS data to 7 Okt via CodeBlue) ----------
const OUT = 333;
const POSTED = 269;
const CAME = 89;
const Dots: React.FC<{n: number; cols: number; x: number; y: number; gap: number; r: number; on: (i: number) => {fill: string; stroke: string; k: number}}> = ({n, cols, x, y, gap, r, on}) => (
  <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    {Array.from({length: n}, (_, i) => {
      const s = on(i);
      if (s.k <= 0) return null;
      return <circle key={i} cx={x + (i % cols) * gap} cy={y + Math.floor(i / cols) * gap} r={r * s.k} fill={s.fill} stroke={s.stroke} strokeWidth={2} />;
    })}
  </svg>
);
export const Outflow: React.FC<{id: string}> = ({id}) => (
  <DotBlock id={id} n={OUT} label={`${OUT}`} caption="doktor dipindah keluar dari Sabah" fill={GREY} />
);
const DotBlock: React.FC<{id: string; n: number; label: string; caption: string; fill: string}> = ({id, n, label, caption, fill}) => {
  const t = useT(id);
  return (
    <>
      <Dots n={n} cols={24} x={96} y={680} gap={37} r={13} on={(i) => ({fill, stroke: 'none', k: prog(t, 0.4 + i * 0.006, 0.7 + i * 0.006, ARRIVE)})} />
      <div style={{position: 'absolute', left: 72, top: 1230, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 2.4, 2.8, ARRIVE))}}>
        <div style={{...big(80, AMBER)}}>{label}</div>
        <div style={{...big(36)}}>{caption}</div>
      </div>
      <Src text="DATA JKN SABAH SETAKAT 7 OKT, VIA CODEBLUE 12 OKT" y={1330} k={prog(t, 2.6, 3.0)} />
    </>
  );
};
export const Inflow: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const came = prog(t, 2.6, 4.2, CAMERA);
  return (
    <>
      <Dots
        n={POSTED}
        cols={24}
        x={96}
        y={680}
        gap={37}
        r={13}
        on={(i) => ({fill: i < Math.round(CAME * came) ? AMBER : 'transparent', stroke: i < Math.round(CAME * came) ? AMBER : '#6E6D68', k: prog(t, 0.3 + i * 0.006, 0.6 + i * 0.006, ARRIVE)})}
      />
      <div style={{position: 'absolute', left: 72, top: 1230, display: 'flex', alignItems: 'baseline', gap: 16, ...rise(prog(t, 4.2, 4.6, ARRIVE))}}>
        <div style={{...big(80, AMBER)}}>{CAME}</div>
        <div style={{...big(36)}}>daripada {POSTED} lapor diri</div>
      </div>
      <Src text="DATA JKN SABAH SETAKAT 7 OKT, VIA CODEBLUE 12 OKT" y={1330} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- R08: where the posted doctors did not come (no-show share per hospital) ----------
/** Label only the five where nobody came, and Ranau; each on the side clear of its neighbours. */
const LABEL_SIDE: Record<string, 'left' | 'right' | 'above' | 'below'> = {Papar: 'left', Sipitang: 'below', Tenom: 'right', Beluran: 'right', Kunak: 'right', Ranau: 'above'};
const labelAt = (side: 'left' | 'right' | 'above' | 'below', p: {x: number; y: number}, r: number): React.CSSProperties =>
  side === 'right' ? {left: p.x + r + 6, top: p.y - 16} : side === 'left' ? {right: W - p.x + r + 6, top: p.y - 16} : side === 'above' ? {left: p.x - 70, top: p.y - r - 40} : {left: p.x - 40, top: p.y + r + 6};
export const NoShowMap: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const b: Box = {x: 60, y: 640, w: W - 120, h: 640};
  const P = project(b);
  const shown = HOSPITALS.filter((h) => h.noShow !== undefined);
  return (
    <>
      <SabahShape b={b} k={prog(t, 0.1, 0.5)} />
      {shown.map((h, i) => {
        const p = P(h.lat, h.lon);
        const k = prog(t, 0.6 + i * 0.12, 0.9 + i * 0.12, ARRIVE);
        const full = (h.noShow ?? 0) >= 100;
        const r = 16 + 0.14 * (h.noShow ?? 0);
        const side = LABEL_SIDE[h.name];
        return (
          <React.Fragment key={h.name}>
            <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
              <circle cx={p.x} cy={p.y} r={r} fill={full ? AMBER : 'rgba(255,176,0,0.25)'} stroke={AMBER} strokeWidth={2} opacity={side ? 1 : 0.3} />
            </svg>
            {side ? (
              <div style={{position: 'absolute', ...labelAt(side, p, r), whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.85)', padding: '2px 8px', fontFamily: SANS, fontWeight: 800, fontSize: 26, color: full ? AMBER : C.ink, opacity: prog(t, 2.4, 2.8)}}>
                {h.name} {h.noShow}%
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Src text="BULATAN: % DOKTOR DIHANTAR YANG TAK DATANG. JKN SABAH, 7 OKT, VIA CODEBLUE" y={1300} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

