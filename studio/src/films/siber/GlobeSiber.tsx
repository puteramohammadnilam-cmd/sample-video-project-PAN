import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {CamKey, CamPose, Globe, Patch, camAt, projector} from '../radar/globe';
import {ASIA, WORLD} from '../radar/card';
import {Seal} from '../radar/ui';
import {emblem} from '../radar/emblems';
import {AMBER, GREY, big, kick, rise} from '../waze/VizA';

// FOKUS DUNIA, Edisi Khas, globe scenes: S02 and S04 (Malaysia, then the whole Earth), S05 to S12 (four country stops, each a
// fly-in, seal, sonar pulse, claim strip and the real document), S13 (Tally) and the cover. One camera path keyed on FILM time,
// so S02 to S12 is one move even though the clip S03 sits in the middle: S04 simply starts further along.
// Facts and wording: research/fokus_siber_facts.md. Document pixel boxes measured on public/siber/*.png (1290 wide).

type LL = [number, number];
const KL: LL = [3.139, 101.687];
const BRUSSELS: LL = [50.8503, 4.3517];
const COPENHAGEN: LL = [55.6761, 12.5683];
const WASHINGTON: LL = [38.9072, -77.0369];
const TOKYO: LL = [35.6762, 139.6503];

/** Seconds into each country's line A when the sonar pulse fires: the cue for the sonar sound. */
export const SONAR_AT = 3.0;
const FLY_S = 3.2; // camera flight to a stop, from the start of its line A
const CARD_AT = 3.3; // the real document rises
const SEAL_SIZE = 230;
const PAPER_VIEW = {x: 72, y: 960, w: 836, h: 330}; // lower band; x ends at 908, clear of the TikTok rail
const KICK_Y = 1306;
const AMBER_RGB: [number, number, number] = [1, 0.69, 0];

// ---------- map patches ----------
const WORLD_P: Patch = {...WORLD, maskA: 'world_usa.png'};
const EUROPE_P: Patch = {tex: 'europe.jpg', box: [-12, 34, 32, 60], maskA: 'europe_belgium.png', maskB: 'europe_denmark.png', colB: AMBER_RGB};
const ASIA_P: Patch = {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png', maskB: 'asia_japan.png', colB: AMBER_RGB};
const SET_ALL = [WORLD_P, EUROPE_P, ASIA_P];
const SET_EU = [WORLD_P, EUROPE_P];
const SET_ASIA = [WORLD_P, ASIA_P];
const SET_OF: Record<string, Patch[]> = {S02: SET_ALL, S04: SET_ALL, S05: SET_ALL, S06: SET_EU, S07: SET_EU, S08: SET_EU, S09: SET_EU, S10: SET_EU, S11: SET_ASIA, S12: SET_ASIA, S13: SET_ALL};
const M_MY = 'asia_malaysia.png';
const M_JP = 'asia_japan.png';
const M_BE = 'europe_belgium.png';
const M_DK = 'europe_denmark.png';
const M_US = 'world_usa.png';

// ---------- camera poses ----------
/** Pose that puts `c` at screen (sx, sy): Newton steps on the target, so the same helper works for any altitude and heading. */
const aim = (c: LL, alt: number, sx: number, sy: number, head = 0): CamPose => {
  let lat = c[0];
  let lon = c[1];
  const D = 0.01;
  for (let i = 0; i < 6; i++) {
    const at = (la: number, lo: number) => projector({lat: la, lon: lo, alt, head})(c[0], c[1]);
    const p = at(lat, lon);
    const a = at(lat + D, lon);
    const b = at(lat, lon + D);
    const [j11, j21, j12, j22] = [(a.x - p.x) / D, (a.y - p.y) / D, (b.x - p.x) / D, (b.y - p.y) / D];
    const [ex, ey] = [sx - p.x, sy - p.y];
    const det = j11 * j22 - j12 * j21;
    lat += (ex * j22 - ey * j12) / det;
    lon += (j11 * ey - j21 * ex) / det;
  }
  return {lat, lon, alt, head};
};
const shiftLon = (p: CamPose, d: number): CamPose => ({...p, lon: p.lon + d});

type Stop = {
  key: 'be' | 'dk' | 'us' | 'jp';
  a: string;
  b: string;
  place: string;
  label: string;
  mask: string;
  cap: LL;
  pose0: CamPose; // where the fly-in lands
  pose1: CamPose; // end of the hold: a slow push, so the map never freezes
  lonShift: number; // longitude unwrap, so the flight takes the short way round
  seal: [number, number];
  strip: {text: string; hot: string}[];
  paper: Paper;
};

type DocKey = {ln: 'a' | 'b'; t: number; cx: number; cy: number; s: number; moveS?: number};
type DocMark = {ln: 'a' | 'b'; t: number; x: number; y: number; w: number; h: number};
type KickAt = {ln: 'a' | 'b'; t: number; text: string; tone: 'amber' | 'white'};
type Paper = {src: string; credit: string; keys: DocKey[]; marks: DocMark[]; kicks: KickAt[]};

const hot = (text: string, hotText: string) => {
  const i = text.indexOf(hotText);
  return [
    {text: text.slice(0, i), hot: ''},
    {text: hotText, hot: hotText},
    {text: text.slice(i + hotText.length), hot: ''},
  ];
};

const mk = (cap: LL, alt: number, px: number, py: number, head = 0, shift = 0) => ({pose0: shiftLon(aim(cap, alt, px, py, head), shift), pose1: shiftLon(aim(cap, alt * 0.88, px + 16, py - 6, head), shift)});

const STOPS: Stop[] = [
  {
    key: 'be',
    a: 'S05',
    b: 'S06',
    place: 'Belgium',
    label: 'BELGIUM',
    mask: M_BE,
    cap: BRUSSELS,
    ...mk(BRUSSELS, 3600, 520, 850),
    lonShift: 0,
    seal: [830, 822],
    strip: hot('Kementerian Kewangan menutup sepenuhnya portal cukai nasionalnya.', 'sepenuhnya'),
    paper: {
      src: 'siber/be.png',
      credit: 'BRUSSELS TIMES DAN BELGA, 29 OKT',
      keys: [
        {ln: 'a', t: 0, cx: 645, cy: 365, s: 0.55},
        {ln: 'b', t: 1.9, cx: 645, cy: 2190, s: 0.6, moveS: 1.7},
      ],
      marks: [
        {ln: 'a', t: 5.2, x: 110, y: 540, w: 1070, h: 100}, // services still down
        {ln: 'b', t: 2.3, x: 397, y: 2094, w: 594, h: 72}, // no data had been leaked
        {ln: 'b', t: 3.0, x: 708, y: 2235, w: 334, h: 66}, // 16 November
      ],
      kicks: [],
    },
  },
  {
    key: 'dk',
    a: 'S07',
    b: 'S08',
    place: 'Denmark',
    label: 'DENMARK',
    mask: M_DK,
    cap: COPENHAGEN,
    ...mk(COPENHAGEN, 4800, 640, 880),
    lonShift: 0,
    seal: [830, 822],
    strip: hot('Penggodam menceroboh daftar penduduk pusat, rekod hampir 9 juta orang.', 'hampir 9 juta orang'),
    paper: {
      src: 'siber/dk.png',
      credit: 'SIARAN AKHBAR KEMENTERIAN DENMARK, 5 OKT',
      keys: [
        {ln: 'a', t: 0, cx: 645, cy: 510, s: 0.62},
        {ln: 'a', t: 5.0, cx: 645, cy: 1180, s: 0.62, moveS: 1.2},
        {ln: 'b', t: 3.2, cx: 645, cy: 1540, s: 0.62, moveS: 1.3},
      ],
      marks: [
        {ln: 'a', t: 5.5, x: 1102, y: 1152, w: 56, h: 46},
        {ln: 'a', t: 5.8, x: 50, y: 1224, w: 684, h: 46},
        {ln: 'b', t: 0.7, x: 749, y: 1224, w: 418, h: 46},
        {ln: 'b', t: 1.0, x: 50, y: 1296, w: 244, h: 43},
        {ln: 'b', t: 3.6, x: 812, y: 1530, w: 390, h: 44},
        {ln: 'b', t: 3.9, x: 48, y: 1596, w: 580, h: 44},
      ],
      kicks: [],
    },
  },
  {
    key: 'us',
    a: 'S09',
    b: 'S10',
    place: 'Amerika Syarikat',
    label: 'AMERIKA SYARIKAT',
    mask: M_US,
    cap: WASHINGTON,
    ...mk(WASHINGTON, 28000, 600, 880),
    lonShift: 0,
    seal: [830, 822],
    strip: hot('Sistem perfailan terhenti selama 41 jam, tepat sebelum pengundian.', '41 jam'),
    paper: {
      src: 'siber/fec.png',
      credit: 'HALAMAN STATUS FEC, WAKTU AS',
      keys: [
        {ln: 'a', t: 0, cx: 645, cy: 1900, s: 0.72},
        {ln: 'a', t: 6.0, cx: 645, cy: 830, s: 0.72, moveS: 1.3},
        {ln: 'b', t: 4.8, cx: 645, cy: 330, s: 0.72, moveS: 4.6},
      ],
      marks: [
        {ln: 'a', t: 4.2, x: 794, y: 1971, w: 408, h: 33},
        {ln: 'a', t: 6.1, x: 794, y: 816, w: 408, h: 33},
      ],
      kicks: [
        {ln: 'a', t: 3.9, text: 'FEC: SURUHANJAYA PILIHAN RAYA PERSEKUTUAN', tone: 'amber'},
        {ln: 'a', t: 6.5, text: 'KIRAAN PAKSI: 42 JAM 35 MINIT. REUTERS: HAMPIR 41 JAM.', tone: 'amber'},
        {ln: 'b', t: 0.5, text: 'FEC BELUM SAHKAN PUNCA.', tone: 'amber'},
      ],
    },
  },
  {
    key: 'jp',
    a: 'S11',
    b: 'S12',
    place: 'Jepun',
    label: 'JEPUN',
    mask: M_JP,
    cap: TOKYO,
    ...mk(TOKYO, 10500, 590, 900, 0, -360),
    lonShift: -360,
    seal: [830, 822],
    strip: hot('Rekod peribadi lebih 100,000 anggota polis didedahkan.', 'lebih 100,000 anggota polis'),
    paper: {
      src: 'siber/jp.png',
      credit: 'KYODO, 21 OKT',
      keys: [
        {ln: 'a', t: 0, cx: 645, cy: 560, s: 0.66},
        {ln: 'b', t: 2.2, cx: 645, cy: 600, s: 0.7, moveS: 1.4},
      ],
      marks: [
        {ln: 'a', t: 4.6, x: 69, y: 387, w: 399, h: 78},
        {ln: 'a', t: 5.8, x: 51, y: 494, w: 493, h: 79},
        {ln: 'b', t: 0.5, x: 560, y: 387, w: 589, h: 78},
      ],
      kicks: [
        {ln: 'a', t: 4.4, text: 'Tajuk: maklumat peribadi di 22 polis wilayah mungkin bocor', tone: 'white'},
        {ln: 'b', t: 0.6, text: '125,000 REKOD KAKITANGAN, 16,000 EMEL ORANG AWAM. JUMLAH 22 PASUKAN POLIS.', tone: 'amber'},
      ],
    },
  },
];
const STOP_OF: Record<string, number> = {S05: 0, S06: 0, S07: 1, S08: 1, S09: 2, S10: 2, S11: 3, S12: 3};

const MY0 = aim(KL, 3600, 440, 1090);
const MY1 = aim(KL, 3150, 452, 1070);
const EARTH0 = aim(KL, 42000, 540, 1030);
const EARTH1 = aim(KL, 40500, 548, 1012);
const EARTH13 = shiftLon(aim([35, 75], 42000, 540, 1010), -360);
const EARTH13B = shiftLon(aim([35, 75], 40500, 540, 996), -360);

// ---------- film clock and camera ----------
const useFilm = () => {
  const {frame, fps, at, end} = useBeat();
  const T = (id: string, off = 0) => at(id, off) / fps;
  const E = (id: string) => end(id) / fps;
  return {frame, fps, t: frame / fps, T, E};
};
type Film = ReturnType<typeof useFilm>;

const camKeys = ({T, E}: Film): CamKey[] => {
  const keys: CamKey[] = [
    {t: T('S02'), ...MY0},
    {t: E('S02'), ...MY1},
    {t: T('S04'), ...MY1},
    {t: T('S04', 0.3), ...MY1},
    {t: T('S04', 4.3), ...EARTH0},
    {t: T('S05'), ...EARTH1},
  ];
  let prev: CamPose = EARTH1;
  STOPS.forEach((s) => {
    const fly = s.key === 'us' ? FLY_S + 0.2 : FLY_S;
    keys.push({t: T(s.a, 0.01), ...prev}, {t: T(s.a, fly), ...s.pose0}, {t: E(s.b), ...s.pose1});
    prev = s.pose1;
  });
  keys.push({t: T('S13', 0.01), ...prev}, {t: T('S13', 3.6), ...EARTH13}, {t: E('S13'), ...EARTH13B});
  return keys;
};
const useCamera = () => {
  const film = useFilm();
  const pose = camAt(camKeys(film), film.t, CAMERA);
  return {...film, pose, proj: projector(pose)};
};

// ---------- small pieces ----------
const topScrim: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, height: 800, background: 'linear-gradient(to bottom, rgba(5,5,5,0.97) 0px, rgba(5,5,5,0.93) 330px, rgba(5,5,5,0.82) 600px, rgba(5,5,5,0) 800px)'};
const bottomScrim: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 1240, bottom: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0) 0%, rgba(5,5,5,0.92) 90px, #050505 190px)'};

const Pin: React.FC<{x: number; y: number; k: number; rings: number[]; r?: number}> = ({x, y, k, rings, r = 12}) =>
  k > 0 ? (
    <>
      {rings.map((u, i) =>
        u > 0 && u < 1 ? <div key={i} style={{position: 'absolute', left: x - 170 * (1 - Math.pow(1 - u, 3)), top: y - 170 * (1 - Math.pow(1 - u, 3)), width: 340 * (1 - Math.pow(1 - u, 3)), height: 340 * (1 - Math.pow(1 - u, 3)), borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 0.85 * (1 - u)}} /> : null,
      )}
      <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: AMBER, border: '3px solid #050505', boxSizing: 'border-box', boxShadow: `0 0 ${26 * k}px ${AMBER}`, transform: `scale(${k})`}} />
    </>
  ) : null;

/** A slow ring that keeps the pin alive after the pulse. */
const idleRing = (t: number, from: number) => (t < from ? 0 : (((t - from) * 0.5) % 1) * 0.55 + 0.001);

const PinLabel: React.FC<{x: number; y: number; k: number; title: string; sub?: string; side: 'left' | 'right'}> = ({x, y, k, title, sub, side}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: side === 'right' ? x + 26 : undefined, right: side === 'left' ? W - x + 26 : undefined, top: y - 22, opacity: k, transform: `translateX(${(1 - k) * (side === 'right' ? -14 : 14)}px)`, textAlign: side === 'left' ? 'right' : 'left'}}>
      <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 1, color: C.ink, background: 'rgba(5,5,5,0.82)', padding: '2px 12px', whiteSpace: 'nowrap'}}>{title}</div>
      {sub ? (
        <div>
          <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.5, color: AMBER, background: 'rgba(5,5,5,0.82)', padding: '2px 12px', marginTop: 2}}>{sub}</div>
        </div>
      ) : null}
    </div>
  ) : null;

const SealOf: React.FC<{place: string; x: number; y: number; k: number; frame: number; size?: number}> = ({place, x, y, k, frame, size = SEAL_SIZE}) => {
  const e = emblem(place);
  return <Seal x={x} y={y} k={k} frame={frame} src={e.silver} name={place} ring={e.ring} flag={false} size={size} emblemK={0.56} />;
};

// ---------- S02: Malaysia ----------
const Intro: React.FC = () => {
  const {frame, t, T, E, pose, proj} = useCamera();
  const a = T('S02');
  const out = 1 - prog(t, E('S02') - 0.4, E('S02') - 0.05, LEAVE);
  const lit = prog(t, a + 0.2, a + 1.4, ARRIVE);
  const kl = proj(KL[0], KL[1]);
  return (
    <>
      <Globe patches={SET_OF.S02} pose={pose} hl={{[M_MY]: lit}} fillAlt={[900, 4000]} />
      <div style={topScrim} />
      <div style={bottomScrim} />
      <div style={{opacity: out}}>
        <Pin x={kl.x} y={kl.y} k={prog(t, a + 0.5, a + 0.9, ARRIVE)} rings={[(t - a - 0.6) / 1.8, (t - a - 1.5) / 1.8, idleRing(t, a + 2.4)]} r={13} />
        <PinLabel x={kl.x} y={kl.y} k={prog(t, a + 0.8, a + 1.3, ARRIVE)} title="Dewan Rakyat" sub="3 NOV" side="right" />
        <SealOf place="Malaysia" x={800} y={800} k={prog(t, a + 0.9, a + 1.9)} frame={frame} />
      </div>
    </>
  );
};

// ---------- S04: pull back to the whole Earth ----------
const Pullback: React.FC = () => {
  const {t, T, pose, proj} = useCamera();
  const a = T('S04');
  const kl = proj(KL[0], KL[1]);
  const near = 1 - prog(t, a + 0.3, a + 1.6, CAMERA); // the pin's size follows the distance
  return (
    <>
      <Globe patches={SET_OF.S04} pose={pose} hl={{[M_MY]: 1}} fillAlt={[900, 4000]} />
      <div style={topScrim} />
      <div style={bottomScrim} />
      <Pin x={kl.x} y={kl.y} k={1} rings={[idleRing(t, a), idleRing(t, a + 1)]} r={9 + 5 * near} />
    </>
  );
};

// ---------- S05 to S12: country stops ----------
const lighting = (f: Film, id: string): Record<string, number> => {
  const {t, T} = f;
  const on = (line: string, a: number, b: number) => prog(t, T(line, a), T(line, b), ARRIVE);
  const off = (line: string, a: number) => 1 - prog(t, T(line, a), T(line, a + 0.5));
  if (id === 'S13') return {[M_BE]: on('S13', 0.4, 1.4), [M_DK]: on('S13', 1.3, 2.3), [M_US]: on('S13', 2.2, 3.2), [M_JP]: 1, [M_MY]: 0};
  return {
    [M_MY]: on('S02', 0.2, 1.4) * off('S05', 0),
    [M_BE]: on('S05', 1.5, 3.0) * off('S07', 0),
    [M_DK]: on('S07', 1.5, 3.0) * off('S09', 0),
    [M_US]: on('S09', 1.7, 3.2) * off('S11', 0),
    [M_JP]: on('S11', 1.5, 3.0),
  };
};

const Strip: React.FC<{s: Stop; k: number}> = ({s, k}) => (
  <div style={{position: 'absolute', left: 52, top: 604, width: 956, padding: '10px 20px 16px', background: 'linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.82) 55%, rgba(5,5,5,0) 100%)', ...rise(k)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 6, height: 28, background: AMBER}} />
      <div style={{...kick, fontSize: 26, letterSpacing: 2.5, color: AMBER, fontWeight: 700}}>KATA ANWAR</div>
    </div>
    <div style={{...big(38), marginTop: 10, lineHeight: 1.1, textShadow: '0 2px 10px #050505'}}>
      {s.strip.map((p, i) => (
        <span key={i} style={{color: p.hot ? AMBER : C.ink}}>{p.text}</span>
      ))}
    </div>
  </div>
);

/** The real page: camera keys and highlighter sweeps in seconds since line A, so the card stays one object across A and B. */
const Paper: React.FC<{p: Paper; t: number; tb: number; leave: number}> = ({p, t, tb, leave}) => {
  const rel = (ln: 'a' | 'b', x: number) => (ln === 'a' ? x : tb + x);
  const keys = p.keys.map((k) => ({...k, at: rel(k.ln, k.t)}));
  const seg = keys.findIndex((k, i) => i === keys.length - 1 || t < keys[i + 1].at);
  const k0 = keys[seg];
  const k1 = keys[Math.min(seg + 1, keys.length - 1)];
  const u = k1 === k0 ? 0 : prog(t, k1.at - (k1.moveS ?? 1.1), k1.at, CAMERA);
  const mix = (a: number, b: number) => a + (b - a) * u;
  const s = mix(k0.s, k1.s);
  const [cx, cy] = [mix(k0.cx, k1.cx), mix(k0.cy, k1.cy)];
  const enter = prog(t, CARD_AT, CARD_AT + 0.6, ARRIVE);
  if (enter <= 0 || leave <= 0) return null;
  const V = PAPER_VIEW;
  return (
    <>
      <div style={{position: 'absolute', left: V.x, top: V.y, width: V.w, height: V.h, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 30px 80px rgba(0,0,0,0.75)', opacity: Math.min(enter * 2, 1) * leave, transform: `translateY(${(1 - enter) * 150 + (1 - leave) * 90}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${V.w / 2 - cx * s}px, ${V.h / 2 - cy * s}px) scale(${s})`, transformOrigin: '0 0'}}>
          <Img src={staticFile(p.src)} style={{display: 'block'}} />
          {p.marks.map((m, i) => {
            const sweep = prog(t, rel(m.ln, m.t), rel(m.ln, m.t) + 0.4, ARRIVE);
            return sweep > 0 ? <div key={i} style={{position: 'absolute', left: m.x - 6, top: m.y - 4, width: (m.w + 12) * sweep, height: m.h + 8, background: AMBER, mixBlendMode: 'multiply', opacity: 0.9}} /> : null;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: V.x, top: V.y - 32, ...kick, fontSize: 19, letterSpacing: 1.5, color: GREY, background: 'rgba(5,5,5,0.88)', padding: '3px 12px', opacity: enter * leave}}>{p.credit}</div>
    </>
  );
};

/** Extra kick lines under the page: each one crossfades with the next. */
const KickLines: React.FC<{p: Paper; t: number; tb: number; leave: number}> = ({p, t, tb, leave}) => (
  <>
    {p.kicks.map((kk, i) => {
      const at = kk.ln === 'a' ? kk.t : tb + kk.t;
      const nx = p.kicks[i + 1];
      const nat = nx ? (nx.ln === 'a' ? nx.t : tb + nx.t) : 1e9;
      const o = prog(t, at, at + 0.4, ARRIVE) * (1 - prog(t, nat, nat + 0.3)) * leave;
      return o > 0 ? (
        <div key={i} style={{position: 'absolute', left: PAPER_VIEW.x, top: KICK_Y, width: PAPER_VIEW.w, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, display: 'flex', gap: 16}}>
          <div style={{width: 6, flexShrink: 0, background: kk.tone === 'amber' ? AMBER : C.ink}} />
          <div style={{fontFamily: kk.tone === 'amber' ? MONO : SANS, fontWeight: kk.tone === 'amber' ? 700 : 600, fontSize: kk.tone === 'amber' ? 24 : 30, lineHeight: 1.25, letterSpacing: kk.tone === 'amber' ? 0.2 : 0, color: kk.tone === 'amber' ? AMBER : C.ink, textShadow: '0 2px 8px #050505'}}>{kk.text}</div>
        </div>
      ) : null;
    })}
  </>
);

const StopScene: React.FC<{id: string; idx: number}> = ({id, idx}) => {
  const film = useCamera();
  const {frame, t, T, E, pose, proj} = film;
  const s = STOPS[idx];
  const tA = T(s.a);
  const tb = T(s.b) - tA;
  const rt = t - tA;
  const leave = 1 - prog(t, E(s.b) - 0.45, E(s.b) - 0.05, LEAVE);
  const pin = proj(s.cap[0], s.cap[1]);
  const pulse = [0, 0.3, 0.6].map((d) => (rt - SONAR_AT - d) / 1.7);
  return (
    <>
      <Globe patches={SET_OF[id]} pose={pose} hl={lighting(film, id)} fillAlt={[900, 4000]} />
      <div style={topScrim} />
      <div style={bottomScrim} />
      <div style={{opacity: leave}}>
        <Pin x={pin.x} y={pin.y} k={prog(rt, SONAR_AT - 0.5, SONAR_AT, ARRIVE)} rings={[...pulse, idleRing(rt, SONAR_AT + 1.8)]} r={13} />
        <PinLabel x={pin.x} y={pin.y} k={prog(rt, SONAR_AT, SONAR_AT + 0.5, ARRIVE)} title={s.label} side="left" />
        <SealOf place={s.place} x={s.seal[0]} y={s.seal[1]} k={prog(rt, SONAR_AT - 0.3, SONAR_AT + 0.8)} frame={frame} />
        <Strip s={s} k={prog(rt, SONAR_AT, SONAR_AT + 0.5, ARRIVE)} />
      </div>
      <Paper p={s.paper} t={rt} tb={tb} leave={leave} />
      <KickLines p={s.paper} t={rt} tb={tb} leave={leave} />
    </>
  );
};

export const GlobeCheck: React.FC<{id: string}> = ({id}) => {
  if (id === 'S02') return <Intro />;
  if (id === 'S04') return <Pullback />;
  return <StopScene id={id} idx={STOP_OF[id] ?? 0} />;
};

// ---------- S13: the tally ----------
const ROWS: {place: string; name: string; method: string; at: number}[] = [
  {place: 'Belgium', name: 'Belgium', method: 'Perkhidmatan ditutup selepas serangan', at: 0.4},
  {place: 'Denmark', name: 'Denmark', method: 'Akses syarikat disalah guna', at: 1.3},
  {place: 'Amerika Syarikat', name: 'Amerika Syarikat', method: 'Sistem ditutup, punca belum disahkan', at: 2.2},
  {place: 'Jepun', name: 'Jepun', method: 'Kontraktor kena akses tanpa kebenaran', at: 3.1},
];
const ROW_Y = 640;
const ROW_H = 104;
const CHIP = 76;
const WHO_AT = 4.2;

const Chip: React.FC<{place: string; k: number}> = ({place, k}) => (
  <div style={{width: CHIP, height: CHIP, borderRadius: '50%', background: 'rgba(8,8,8,0.92)', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 16px rgba(0,0,0,0.6)', transform: `scale(${0.7 + 0.3 * k})`}}>
    <Img src={staticFile(`shared/assets/${emblem(place).silver}`)} style={{width: CHIP * 0.68, height: CHIP * 0.68, objectFit: 'contain'}} />
  </div>
);

export const Tally: React.FC<{id: string}> = () => {
  const film = useCamera();
  const {t, T, pose} = film;
  const a = T('S13');
  const rt = t - a;
  const dim = 1 - 0.68 * prog(rt, 0, 3.4, CAMERA);
  const hush = 1 - 0.4 * prog(rt, WHO_AT, WHO_AT + 0.5);
  const spine = prog(rt, ROWS[0].at, ROWS[3].at + 0.5, CAMERA);
  const who = prog(rt, WHO_AT, WHO_AT + 0.55, ARRIVE);
  return (
    <>
      <Globe patches={SET_OF.S13} pose={pose} hl={lighting(film, 'S13')} dim={dim} fillAlt={[900, 4000]} />
      <div style={topScrim} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.35)'}} />
      <div style={bottomScrim} />
      <div style={{position: 'absolute', left: 72 + CHIP / 2 - 1.5, top: ROW_Y + CHIP / 2, width: 3, height: 3 * ROW_H * spine, background: `linear-gradient(${AMBER}, ${AMBER})`, opacity: 0.8 * hush}} />
      {ROWS.map((r, i) => {
        const k = prog(rt, r.at, r.at + 0.5, ARRIVE);
        return k > 0 ? (
          <div key={r.place} style={{position: 'absolute', left: 72, top: ROW_Y + i * ROW_H, width: 836, display: 'flex', alignItems: 'center', gap: 24, opacity: k * hush, transform: `translateX(${(1 - k) * -40}px)`}}>
            <Chip place={r.place} k={k} />
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, letterSpacing: -0.5, color: C.ink}}>{r.name}</div>
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 31, lineHeight: 1.2, color: GREY, marginTop: 4}}>{r.method}</div>
            </div>
          </div>
        ) : null;
      })}
      {who > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1122, width: 836, background: AMBER, padding: '26px 34px 30px', clipPath: `inset(0 ${(1 - who) * 100}% 0 0)`, boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.95, letterSpacing: -3, color: C.bg}}>Siapa buat?</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.1, letterSpacing: -0.5, color: C.bg, marginTop: 14, opacity: prog(rt, WHO_AT + 0.3, WHO_AT + 0.8)}}>Tiada nama setakat yang kami jumpa.</div>
        </div>
      ) : null}
    </>
  );
};

// ---------- cover ----------
const COVER_POSE = aim([28, 72], 42000, 540, 790);
const COVER_PINS: {name: string; ll: LL}[] = [
  {name: 'BE', ll: BRUSSELS},
  {name: 'DK', ll: COPENHAGEN},
  {name: 'JP', ll: TOKYO},
  {name: 'MY', ll: KL},
];

/** Static 0.5 s cover, also the TikTok cover. Everything stays inside y 240 to 1550; the engine's series tag takes the top right. */
export const SiberCover: React.FC = () => {
  const proj = projector(COVER_POSE);
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      <Globe patches={SET_ALL} pose={COVER_POSE} hl={{[M_MY]: 1, [M_BE]: 1, [M_DK]: 1, [M_JP]: 1}} fillAlt={[900, 4000]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 300, background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0) 100%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, height: 330, background: 'linear-gradient(to bottom, rgba(5,5,5,0) 0%, rgba(5,5,5,0.88) 60%, #050505 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1210, bottom: 0, background: C.bg}} />
      {COVER_PINS.map((p) => {
        const q = proj(p.ll[0], p.ll[1]);
        return q.visible ? (
          <React.Fragment key={p.name}>
            <div style={{position: 'absolute', left: q.x - 40, top: q.y - 40, width: 80, height: 80, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 0.8}} />
            <div style={{position: 'absolute', left: q.x - 66, top: q.y - 66, width: 132, height: 132, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 0.4}} />
            <div style={{position: 'absolute', left: q.x - 14, top: q.y - 14, width: 28, height: 28, borderRadius: 14, background: AMBER, border: '4px solid #050505', boxSizing: 'border-box', boxShadow: `0 0 30px ${AMBER}`}} />
          </React.Fragment>
        ) : null;
      })}
      <div style={{position: 'absolute', left: 72, top: 268}}>
        <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144}}>
        <div style={{display: 'inline-block', background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, padding: '5px 16px'}}>EDISI KHAS DUNIA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3, color: C.ink, marginTop: 22, whiteSpace: 'nowrap'}}>Anwar kata Malaysia pun</div>
        <div style={{marginTop: 14}}>
          <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: 1, letterSpacing: -7, color: C.bg, background: AMBER, padding: '0 22px 12px', marginLeft: -22}}>SASARAN</span>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.5, color: C.ink, marginTop: 26}}>Kami semak 4 kes di 4 negara</div>
      </div>
      <Grain opacity={0.08} />
    </div>
  );
};

