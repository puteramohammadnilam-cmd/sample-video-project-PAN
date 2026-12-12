import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {BagCluster, Table} from './Table';
import * as T from './timeline';

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

const Head: React.FC<{k: number; kicker: string; children: React.ReactNode}> = ({k, kicker, children}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>{kicker}</div>
    <div style={{position: 'absolute', left: X0, top: 452, width: 780, ...said, ...rise(k)}}>{children}</div>
  </>
);

/** Beat A: ILUSTRASI of the five bags and the box, tags lighting one by one. */
const BeatA: React.FC<{t: number}> = ({t}) => {
  const s = t - T.A_FROM;
  const k = life(s, 0, T.A_S, 0.4, 0.35);
  if (k <= 0) return null;
  const lit = Math.max(0, Math.min(6, (s - 1.2) / 0.5));
  return (
    <>
      <Head k={k} kicker={T.A_KICK}>
        {T.A_LINE_1}
        {amber(T.A_LINE_2)}
        {T.A_LINE_3}
      </Head>
      <div style={{position: 'absolute', left: 60, top: 720, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
        <Table lit={lit} width={940} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 650, padding: '4px 12px', background: 'rgba(5,5,5,0.85)', border: `2px solid ${LBL}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL, opacity: k}}>{T.A_ILU}</div>
    </>
  );
};

const NODE_Y = [680, 810, 940];
const CL_X = 604;
const CL_W = 340;
const CL_H = (CL_W * 200) / 770;
/** Beat B: who handled the bags (Khaled's account). The same six inked bags slide down the rail and pause at each handler. */
const BeatB: React.FC<{t: number}> = ({t}) => {
  const s = t - T.B_FROM;
  const k = life(s, 0, T.B_S, 0.4, 0.35);
  if (k <= 0) return null;
  const at = [0.7, 3.2, 6.0]; // node arrivals
  const nodeK = at.map((a) => prog(s, a, a + 0.45, ARRIVE));
  const seg = [prog(s, at[0] + 0.2, at[1] - 0.2, ARRIVE), prog(s, at[1] + 0.2, at[2] - 0.2, ARRIVE)];
  const leg = [prog(s, 2.4, 3.4, ARRIVE), prog(s, 5.2, 6.2, ARRIVE)]; // the bags travel
  const y = NODE_Y[0] + (NODE_Y[1] - NODE_Y[0]) * leg[0] + (NODE_Y[2] - NODE_Y[1]) * leg[1];
  const bagK = prog(s, 0.4, 0.9, ARRIVE);
  const stamp = prog(s, 6.5, 6.85, ARRIVE);
  return (
    <>
      <Head k={k} kicker={T.B_KICK}>
        {'TUDM sendiri '}
        {amber('jumpa bagasi ini')}
        {' dan '}
        {amber('laporkan kepada polis.')}
      </Head>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        {[0, 1].map((i) => (
          <div key={i} style={{position: 'absolute', left: 146, top: NODE_Y[i] + 20, width: 4, height: (NODE_Y[i + 1] - NODE_Y[i] - 20) * seg[i], background: AMBER}} />
        ))}
        {T.B_NODES.map((label, i) => (
          <React.Fragment key={label}>
            <div style={{position: 'absolute', left: 132, top: NODE_Y[i] - 14, width: 32, height: 32, borderRadius: 16, border: `4px solid ${AMBER}`, background: i === 2 ? AMBER : '#070707', opacity: nodeK[i], transform: `scale(${0.6 + 0.4 * nodeK[i]})`}} />
            <div style={{position: 'absolute', left: 196, top: NODE_Y[i] - 22, width: 390, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK, ...rise(nodeK[i], 10)}}>{label}</div>
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: CL_X, top: y - CL_H / 2 - 4, opacity: bagK, transform: `translateY(${(1 - bagK) * -14}px)`}}>
          <BagCluster width={CL_W} />
        </div>
        <div style={{position: 'absolute', left: 196, top: NODE_Y[2] + 96, padding: '6px 14px', border: `3px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: AMBER, opacity: stamp, transform: `scale(${1.5 - 0.5 * stamp}) rotate(${-3 * (1 - stamp)}deg)`, transformOrigin: '0 50%'}}>{T.B_CHIP}</div>
      </div>
    </>
  );
};

/** Beat H: the whole operation's figures. */
const BeatH: React.FC<{t: number}> = ({t}) => {
  const s = t - T.H_FROM;
  const k = life(s, 0, T.H_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>{T.H_KICK}</div>
      {T.H_ROWS.map((r, i) => {
        const v = life(s, 0.3 + i * 2.0, T.H_S, 0.4, 0.35);
        return (
          <div key={r.big} style={{position: 'absolute', left: X0, top: 470 + i * 232, width: 820, ...rise(v)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 1, letterSpacing: -3, color: i === 2 ? INK : AMBER}}>{r.big}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.1, color: INK, marginTop: 8}}>{r.sub}</div>
          </div>
        );
      })}
    </>
  );
};

/** Scrim and the three hero beats, drawn above the map. */
export const Hero: React.FC<{t: number}> = ({t}) => {
  const scrim = life(t, T.A_FROM, T.SUM_FROM, 0.45, 0.5);
  const lighter = 1 - 0.35 * prog(t, T.H_FROM - 0.3, T.H_FROM + 0.4, ARRIVE); // the pull-out shows a little under the figures
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${0.86 * lighter})`, opacity: scrim}} />
      <BeatA t={t} />
      <BeatB t={t} />
      <BeatH t={t} />
      <MapBeat t={t} />
    </>
  );
};

type LL = [number, number];
export const SUBANG: LL = [3.1385, 101.5516];
const LABUAN: LL = [5.2831, 115.2308];

// 2D map panel (equirectangular crop of the Southeast Asia hillshade; at -1 to 9 N the cos(lat) squeeze is under 2 %)
const PX = 40;
const PY = 632;
const PPD = 960 / 22; // px per degree
const LON0 = 100.8;
const LAT0 = 9.4;
const PW = 960;
const PH = 10.4 * PPD;
const IMG_PPD = 96; // seasia.jpg: 3072 px over 32 degrees
const SC = PPD / IMG_PPD;
const at = ([la, lo]: LL) => ({x: PX + (lo - LON0) * PPD, y: PY + (LAT0 - la) * PPD});
const ARROW_PH: LL[] = [[5.9, 118.3], [5.9, 121.6]];
const ARROW_ID: LL[] = [[4.2, 117.6], [0.7, 117.5]];
const SABAH_LAND: LL = [4.6, 116.7]; // where the dashed line from the Peninsula ends, inside Sabah, clear of the Labuan pin

const Ring: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <div style={{position: 'absolute', left: x - 15, top: y - 15, width: 30, height: 30, borderRadius: 15, border: `4px solid ${INK}`, background: 'rgba(5,5,5,0.85)', opacity: k, transform: `scale(${0.5 + 0.5 * k})`}}>
    <div style={{position: 'absolute', left: 6, top: 6, width: 10, height: 10, borderRadius: 5, background: AMBER}} />
  </div>
);

const Tagged: React.FC<{x: number; y: number; k: number; label: string; sub?: string; align?: 'left' | 'right'}> = ({x, y, k, label, sub, align = 'left'}) => (
  <div style={{position: 'absolute', top: y, ...(align === 'left' ? {left: x} : {right: 1080 - x}), padding: '4px 12px', background: 'rgba(5,5,5,0.86)', textAlign: align, whiteSpace: 'nowrap', opacity: k}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: INK}}>{label}</div>
    {sub ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: AMBER}}>{sub}</div> : null}
  </div>
);

const Seg: React.FC<{a: {x: number; y: number}; b: {x: number; y: number}; k: number; head?: boolean; w?: number}> = ({a, b, k, head = true, w = 5}) => {
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * k} y2={a.y + (b.y - a.y) * k} stroke={AMBER} strokeWidth={w} strokeDasharray="16 12" strokeLinecap="round" />
      {head ? (
        <g transform={`translate(${b.x} ${b.y}) rotate(${ang})`} opacity={k > 0.97 ? 1 : 0}>
          <path d="M0 0 L-26 -14 L-26 14 Z" fill={AMBER} />
        </g>
      ) : null}
    </svg>
  );
};

/** Map beat: Peninsula, Sabah lit, Lembah Klang and Labuan arrest pins, the dashed (believed) flight line, onward arrows. */
const MapBeat: React.FC<{t: number}> = ({t}) => {
  const s = t - T.MAP_FROM;
  const k = life(s, 0, T.MAP_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kk = (a: number) => prog(s, a, a + 0.4, ARRIVE) * k;
  const klang = at(SUBANG);
  const lab = at(LABUAN);
  const land = at(SABAH_LAND);
  const ph = ARROW_PH.map(at);
  const id = ARROW_ID.map(at);
  const imgStyle: React.CSSProperties = {position: 'absolute', left: -(LON0 - 94) * PPD, top: -(14 - LAT0) * PPD, width: 3072 * SC, height: 2112 * SC};
  const lineK = prog(s, 3.0, 4.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, overflow: 'hidden', opacity: k, background: '#101010', outline: '2px solid #3A3936'}}>
        <Img src={staticFile('radar/seasia.jpg')} style={{...imgStyle, filter: 'brightness(1.35)'}} />
        <Img src={staticFile('radar/seludup/sabah_amber.png')} style={{...imgStyle, opacity: prog(s, 1.3, 2.0, ARRIVE)}} />
      </div>
      <Ring x={klang.x} y={klang.y} k={kk(0.4)} />
      <Tagged x={klang.x + 28} y={klang.y + 6} k={kk(0.4)} label={T.M_KLANG.label} sub={T.M_KLANG.sub} />
      {/* Labuan: pin on the coast, label out in the sea on a leader line, so it does not read as part of lit Sabah */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: kk(1.0)}}>
        <line x1={lab.x} y1={lab.y} x2={lab.x - 70} y2={lab.y - 70} stroke={INK} strokeWidth={3} />
      </svg>
      <Ring x={lab.x} y={lab.y} k={kk(1.0)} />
      <Tagged x={lab.x - 70} y={lab.y - 70 - 62} k={kk(1.0)} label={T.M_LABUAN.label} sub={T.M_LABUAN.sub} align="right" />
      <div style={{position: 'absolute', left: PX + 590, top: PY + 10, width: 320, textAlign: 'center', opacity: kk(1.6)}}>
        <span style={{display: 'inline-block', padding: '4px 14px', background: 'rgba(5,5,5,0.86)', border: `3px solid ${AMBER}`, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: AMBER, whiteSpace: 'nowrap'}}>{T.M_SABAH}</span>
      </div>
      <div style={{opacity: k}}>
        <Seg a={klang} b={land} k={lineK} />
        <Seg a={ph[0]} b={ph[1]} k={prog(s, 5.2, 6.2, ARRIVE)} />
        <Seg a={id[0]} b={id[1]} k={prog(s, 5.2, 6.2, ARRIVE)} />
      </div>
      <Tagged x={klang.x + 70} y={klang.y - 150} k={kk(3.6)} label={T.M_PLANE[0]} sub={T.M_PLANE[1]} />
      <Tagged x={ph[1].x - 130} y={ph[1].y + 22} k={kk(5.9)} label={T.M_FILIPINA} />
      <Tagged x={id[1].x - 100} y={id[1].y - 70} k={kk(5.9)} label={T.M_INDONESIA} />
    </div>
  );
};

/** The map beat's kicker and line (above the shade). */
export const MapText: React.FC<{t: number}> = ({t}) => {
  const s = t - T.MAP_FROM;
  const k = life(s, 0.1, T.MAP_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <Head k={k} kicker={T.M_KICK}>
      {'Dadah dibawa ke '}
      {amber('Sabah,')}
      {' kemudian ke '}
      {amber('Filipina dan Indonesia.')}
    </Head>
  );
};
