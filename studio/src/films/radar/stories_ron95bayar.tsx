// RADAR, 5 Nov 2026: Minister Armizan tells the Dewan Rakyat that Caltex and Petron have started goodwill payments to owners with verified engine damage, without admitting
// fault. First 43 of 262 samples: water under 0.05%, none detected so far. Follows our 17 Okt post, whose question was who pays. Facts: research/radar_ron95bayar_facts.md.
// Whole-Kedah opening with Pulau Pinang lit too (masks merged), calm dive to Seberang Perai at 25 km, no station pointed at. Scenes: the minister's own words (Parlimen feed via
// KiniTV), ink x-ray of a car with the lab numbers and the workshops' contrary finding, what an owner can do. Summary: known. Cover B. Kit: stealth.
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {FPS} from '../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {projector} from '../../components/three/Stage';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {CarCanvas, ENGINE, TANK, carPose} from './ron95bayar/CarXray';
import DIVE from './ron95bayar/dive.json';

type LL = [number, number];
const PERAI: LL = [5.385, 100.41]; // Seberang Perai, no station
const OPEN = stateView('Kedah');
const LANDED = {lat: PERAI[0], lon: PERAI[1], alt: 70, tilt: 30, head: 0}; // wide enough for Penang island and south Kedah, so no one town reads as the culprit
const DIVE_FROM = 3.2;
const LAND = DIVE_FROM + 3.0; // diveRule: 970 km to 70 km is 14x, needs 2 s; the slow-camera rule wants more

// Scene lengths: at most 3 words a second, counted over every line of the scene.
const CLIP_AT = LAND + 1.6; // the head plus brief (21 words) get 7.8 s
const CLIP_S = 6.6; // the clip plus the kick above it
const LAB_AT = CLIP_AT + CLIP_S;
const LAB_S = 14.4; // 43 words
const OWNER_AT = LAB_AT + LAB_S;
const OWNER_S = 12.8; // 38 words
const SUM_FROM = OWNER_AT + OWNER_S;

const ASK = 'Siapa patut jelaskan punca enjin rosak?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Setakat 31 Okt, 262 sampel dari 8 jenama stesen di 8 negeri dan 3 depoh.', src: 'ARMIZAN, 5 NOV'}],
  unknown: ['Punca sebenar enjin rosak', 'Jumlah bayaran dan kriteria', 'Tarikh laporan penuh'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color});
const KICK_Y = 456;
const BODY_Y = 494;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.88), rgba(5,5,5,0))', opacity: prog(t, LAND, LAND + 0.6, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 1. the minister's own words: Parlimen feed via KiniTV hJoLwehIuh8, 3:57.9 to 4:02.7, one sentence, cut only in pauses ----------
const PHOTO_H = 340;
const CLIP_IN = 0.3; // the clip starts this far into the scene
const CLIP_LEN = 6.3; // clip.mp4: 4.86 s of speech, then its last frame held 1.5 s, so the window never goes black before the scene fades
type Said = [string, number];
const SAID: Said[] = [['tanpa', 0.05], ['sebarang', 0.44], ['pengakuan', 0.88], ['terhadap', 1.5], ['kesalahan', 1.92], ['atau', 2.48], ['liabiliti', 3.16], ['di', 3.82], ['peringkat', 4.22], ['ini.', 4.52]];
const ClipScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLIP_AT, LAB_AT);
  if (k <= 0) return null;
  const s = t - CLIP_AT;
  const photo = prog(s, 0.15, 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>CALTEX, PETRON BAYAR SECARA IHSAN</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: PHOTO_H, overflow: 'hidden', clipPath: `inset(0 ${(1 - photo) * 100}% 0 0)`, background: '#000'}}>
        <Sequence from={Math.round((CLIP_AT + CLIP_IN) * FPS)} durationInFrames={Math.round(CLIP_LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/ron95bayar/clip.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'stretch', ...rise(prog(s, 0.5, 0.9, ARRIVE), 8)}}>
          <span style={{width: 8, background: AMBER}} />
          <span style={{...kick, fontSize: 24, color: INK, background: 'rgba(5,5,5,0.88)', padding: '8px 16px'}}>ARMIZAN MOHD ALI, MENTERI KPDN</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + PHOTO_H + 14, width: W0, ...said(60, AMBER), lineHeight: 1.04}}>
        {SAID.map(([w, at], i) => (
          <span key={w} style={{opacity: prog(s, CLIP_IN + at - 0.04, CLIP_IN + at + 0.12, ARRIVE)}}>
            {i === 0 ? '“' : ''}
            {w}
            {i === SAID.length - 1 ? '”' : ' '}
          </span>
        ))}
      </div>
    </div>
  );
};

// ---------- 2. the lab against the workshops, over an x-ray of a car ----------
const CAR_H = 240;
const TOTAL = 262;
const TESTED = 43;
const ROWS: [string, number, string][] = [
  ['43 sampel pertama: air di bawah had pengesanan, kurang 0.05%.', 1.9, INK],
  ['KPDN Selangor, Oktober: pusat servis sahkan air dalam tangki rosakkan enjin sebahagian kereta.', 6.0, INK],
  ['Kini siasatan lihat benda asing lain dan formula bekalan.', 10.8, AMBER],
];
const CarTag: React.FC<{x: number; y: number; text: string; k: number; color?: string}> = ({x, y, text, k, color = INK}) => (
  <span style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -100%)', ...kick, fontSize: 22, color, background: 'rgba(5,5,5,0.86)', padding: '3px 9px', whiteSpace: 'nowrap', opacity: k}}>{text}</span>
);
const LabScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LAB_AT, OWNER_AT);
  if (k <= 0) return null;
  const s = t - LAB_AT;
  const pose = carPose(prog(s, 0, LAB_S, CAMERA));
  const proj = projector(pose, W0, CAR_H, 0);
  const tank = proj([TANK[0], 1.5, 0]);
  const engine = proj([ENGINE[0] + 0.3, 1.2, 0]);
  const tags = prog(s, 1.0, 1.4, ARRIVE);
  const fill = prog(s, 0.6, 1.6, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>LAPORAN AWAL JABATAN KIMIA, 29 OKT</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: CAR_H, overflow: 'hidden', opacity: prog(s, 0.1, 0.5, ARRIVE)}}>
        <CarCanvas pose={pose} fuel={prog(s, 0.4, 2.0, CAMERA)} width={W0} height={CAR_H} />
        <CarTag x={tank.x} y={tank.y} text="TANGKI" k={tags} color={AMBER} />
        <CarTag x={engine.x} y={engine.y} text="ENJIN" k={tags} />
        <span style={{position: 'absolute', right: 0, top: 0, ...kick, fontSize: 22, color: LBL}}>ILUSTRASI</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + CAR_H + 8, width: W0, opacity: prog(s, 0.5, 0.8, ARRIVE)}}>
        <div style={{height: 16, background: '#3A3936', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(TESTED / TOTAL) * 100 * fill}%`, background: AMBER}} />
        </div>
        <div style={{...kick, fontSize: 24, color: INK, marginTop: 6}}>43 DARIPADA 262 SAMPEL</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + CAR_H + 70, width: W0}}>
        {ROWS.map(([line, at, color]) => (
          <div key={line} style={{...said(34, color), fontWeight: 700, lineHeight: 1.1, marginBottom: 6, textWrap: 'balance', ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>{line}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- 3. what an owner can do ----------
const STEPS: [string, string, number][] = [
  ['1', 'Simpan resit, laporan bengkel dan bil baiki.', 0.5],
  ['2', 'Buat aduan kepada syarikat dan KPDN.', 3.2],
  ['3', 'Tak puas hati? KPDN, saman sivil atau TTPM, tuntutan hingga RM50,000, fi RM5.', 8.2],
];
const LINES: [string, string][] = [['PETRON', '1300-22-8211'], ['CALTEX', '1800-88-3188'], ['KPDN WHATSAPP', '019-848 8000']];
const OwnerScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OWNER_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - OWNER_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KALAU ENJIN KERETA AWAK ROSAK</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0}}>
        {STEPS.map(([n, line, at]) => (
          <React.Fragment key={n}>
            <div style={{display: 'flex', gap: 18, marginBottom: 12, ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>
              <span style={{...said(46, AMBER), width: 34, flexShrink: 0}}>{n}</span>
              <span style={{...said(44), fontWeight: 700, lineHeight: 1.08, textWrap: 'balance'}}>{line}</span>
            </div>
            {n === '2' ? (
              <div style={{marginLeft: 52, marginBottom: 16, ...rise(prog(s, 5.0, 5.4, ARRIVE), 10)}}>
                {LINES.map(([who, num]) => (
                  <div key={who} style={{display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 2}}>
                    <span style={{...kick, fontSize: 24, width: 236}}>{who}</span>
                    <span style={{...said(40), letterSpacing: 0}}>{num}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// One scrim across all three scenes, so the map doesn't flash bright in the gap between them.
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, CLIP_AT, SUM_FROM)} />
    <ClipScene t={t} />
    <LabScene t={t} />
    <OwnerScene t={t} />
  </>
);

export const ron95bayar: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 115},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'ISU RON95, ADUAN ENJIN ROSAK',
    big: [{w: 'PETRON, CALTEX ', s: 'b'}, {w: 'MULA\u00A0BAYAR', s: 'a'}],
    bigSize: 128,
    sub: 'Tanpa mengaku salah. 43 sampel pertama: tiada air dikesan setakat ini.',
    hero: {kind: 'image', src: 'radar/ron95bayar/cover_car.png', w: 1080, top: 860},
  },
  dur: DUR,
  date: '05//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Isu RON95: Petron, Caltex ', s: 'b'}, {w: 'mula bayar', s: 'a'}],
    [{w: 'pemilik yang mengadu enjin rosak,', s: 'b'}],
    [{w: 'tanpa mengaku salah,', s: 'a'}],
    [{w: 'kata Menteri KPDN.', s: 'b'}],
  ],
  brief: '43 sampel pertama: tiada air dikesan setakat ini.',
  pill: 'BERNAMA',
  sources: ['bernama, kosmo.com.my (5 Nov)', 'thestar.com.my (5 Nov)', 'youtube.com, KiniTV, suapan Parlimen (5 Nov)', 'thestar.com.my (8 Okt, 17 Okt)', 'newswav.com, Sinar Daily (7 Okt)', 'ttpm.kpdn.gov.my (soalan lazim)', 'my.priceshop.com, kenyataan Petron (5 Okt)', 'caltex.com/my'],
  barcode: ['PAKSI\\RADAR', '05.11.2026', 'KEDAH, PULAU PINANG'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: PERAI, land: LAND, place: 'KEDAH', region: 'PULAU PINANG', time: 'ADUAN TERTUMPU DI SINI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CLIP_AT, ...LANDED},
    ...orbit(LANDED, CLIP_AT, DUR, 60),
  ],
  seals: [
    {place: 'Kedah', from: 0.15, to: 2.75, style: 'seal', lat: 5.85, lon: 99.5, size: 150},
    {place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'seal', lat: 4.75, lon: 99.75, size: 150},
  ],
  badges: [],
  pins: [
    {lat: 5.65, lon: 100.49, from: 1.0, to: DIVE_FROM, label: 'Kedah', sub: '11 STESEN DIPERIKSA, 5 OKT', side: 'right'},
    {lat: 5.41, lon: 100.4, from: 1.0, to: DIVE_FROM, label: 'Pulau Pinang', sub: '33 ADUAN, 8 OKT', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'KEDAH', at: DIVE_FROM + 0.4},
      {name: 'PULAU PINANG', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    until: CLIP_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, THE STAR, SINAR DAILY, TTPM. KLIP: PARLIMEN MALAYSIA, KINITV. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: CLIP_AT + 0.15, sfx: 'tick', vol: 0.3}, // the clip's sound runs from CLIP_AT + CLIP_IN: cues stay at 0.3 or lower
    {at: LAB_AT + 0.4, sfx: 'whoosh', vol: 0.3},
    {at: LAB_AT + 1.9, sfx: 'impact', vol: 0.45},
    {at: LAB_AT + 6.0, sfx: 'tick', vol: 0.3},
    {at: LAB_AT + 10.8, sfx: 'tick', vol: 0.3},
    ...STEPS.map(([, , at]) => ({at: OWNER_AT + at, sfx: 'tick', vol: 0.3})),
    {at: OWNER_AT + 5.0, sfx: 'paper_slide', vol: 0.36},
  ],
};

export const RadarRon95Bayar = makeRadar(ron95bayar);
