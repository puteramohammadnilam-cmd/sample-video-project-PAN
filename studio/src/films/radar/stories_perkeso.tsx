// RADAR, 4 Nov 2026: Human Resources Minister Ramanan says 864 high-profile people, MPs and ADUNs among them, have not met PERKESO's duty for
// domestic workers; they sit among 10,033 employers PERKESO found (1 Nov check). Names held until 7 Dec; after that compounds, possible fines, names may go public.
// Locked words: research/radar_perkeso864_script.md. Whole-KL opening, one calm dive to Menara PERKESO, then the hero: a true-scale dot wall
// (10,033 dots, 864 amber). Scenes: Ramanan's own clip, wall, redacted list, the real PERKESO flyer. Summary: known. Cover A. Kit: stealth.
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {FPS} from '../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Odo, Wall, WALL_T, filledAt} from './perkeso/Wall';
import DIVE from './perkeso/dive.json';

type LL = [number, number];
const MENARA: LL = [3.1601101, 101.7347701]; // OSM, Menara PERKESO, Jalan Ampang
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: MENARA[0], lon: MENARA[1], alt: 6.5, tilt: 30, head: 0};
const DIVE_FROM = 3.2;
const LAND = DIVE_FROM + 2.5; // diveRule: 139 km to 6.5 km is 21x, needs 2.3 s; the slow-camera rule wants 2.4 s or more

// Scene lengths: at most 3 words a second, counted over every line of the scene (kick, lines, labels).
const QUOTE_AT = LAND + 1.6; // the landing title finishes typing and the head plus brief (22 words) get 7.3 s
const QUOTE_S = 12.3; // clip.mp4 (0.35 s in, 11.6 s long) plus the 0.3 s fade out
const WALL_AT = QUOTE_AT + QUOTE_S;
const WALL_S = 7.6; // 23 words
const LIST_AT = WALL_AT + WALL_S;
const LIST_S = 10.6; // 32 words
const FLYER_AT = LIST_AT + LIST_S;
const FLYER_S = 8.8; // 26 words
const SUM_FROM = FLYER_AT + FLYER_S;

const ASK = 'Bila patut nama 864 orang ini didedahkan?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '26,669 majikan lagi ada rekod tunggakan', src: 'MENTERI SUMBER MANUSIA'}],
  unknown: ['Nama 864 orang itu', 'Berapa MP, berapa ADUN'],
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
const KICK_Y = 456; // scenes start high: the engine's lower shade dims anything under y 1000, so the words sit above it
const BODY_Y = 494; // clear of the series chip (bottom 447)
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 2.5, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 2. the wall: 10,033 employers, 864 of them people of high profile ----------
const ROW_TOP = BODY_Y;
const ROW_H = 112;
const WALL_TOP = BODY_Y + 122;
const WallScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WALL_AT, LIST_AT);
  if (k <= 0) return null;
  const s = t - WALL_AT;
  const row1 = prog(s, 0.35, 0.75, ARRIVE) * (1 - prog(s, WALL_T.swap - 0.35, WALL_T.swap - 0.05, LEAVE));
  const row2 = prog(s, WALL_T.swap, WALL_T.swap + 0.4, ARRIVE);
  const wallK = prog(s, 0.2, 0.5, ARRIVE);
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y + 2, ...kick, fontSize: 24, letterSpacing: 0.5, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>SEMAKAN AWAL SETAKAT 1 NOV. <span style={{color: INK, opacity: prog(s, WALL_T.caption, WALL_T.caption + 0.35, ARRIVE)}}>SATU TITIK, SATU MAJIKAN.</span></div>
        <div style={{position: 'absolute', left: X0, top: ROW_TOP, width: W0, height: ROW_H, display: 'flex', alignItems: 'center', gap: 22, ...rise(row1, 10)}}>
          <Odo value={filledAt(s)} size={96} color={INK} />
          <div style={{...said(34), fontWeight: 700, width: 460}}>majikan pekerja domestik belum daftar atau belum bayar caruman.</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: ROW_TOP, width: W0, height: ROW_H, display: 'flex', alignItems: 'center', gap: 20, ...rise(row2, 10)}}>
          <div style={{...said(104, AMBER), letterSpacing: -2.5}}>864</div>
          <div style={{...said(48), width: 560}}>daripadanya orang kenamaan.</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: WALL_TOP, opacity: wallK}}>
          <Wall t={s} />
        </div>
      </div>
    </>
  );
};

// ---------- 1. the Minister's own words, on camera (Media Telus, 4 Nov) ----------
// clip.mp4 = thestar.com YouTube wemDxmNqqZ8 at 116.85 to 124.78 s: a reporter asks, then Ramanan answers from 6.3 s; 0.6 s frozen tail.
// The question (0 to 6.2 s) is a distant voice that Whisper cannot read, so it is heard but never subtitled.
const PHOTO_H = 340;
const PHOTO_W = W0;
const QUOTE_HIT = 0.3; // the window opens (impact cue), before the clip's sound starts
const CLIP_AT = 0.35; // the clip starts this far into the scene
const CLIP_S = 11.6; // clip.mp4 length: Media Telus k_cYNrm9kB8, 1.2 to 9.25 s and 11.9 to 14.25 s, then its last frame held 1.2 s so the answer can be read
const CUT_AT = 8.05; // clip seconds of the one cut: the silent gap before the answer about ministers is removed
type Said = [string, number];
// Ramanan's recorded words, seconds into the clip, timed from Whisper on the final mix and shown just ahead of his voice. Whisper medium, small and large-v3
// agree on the numbers and the sentence; no captions exist for this video.
// Whisper hears a stammered "VVVVVIP"; shown as VVIP.
const SAID_A: Said[] = [['860', 0.55], ['lebih,', 1.4], ['864.', 2.6]];
const SAID_B: Said[] = [['Ini', 4.75], ['VVIP,', 5.1], ['tolonglah', 7.1], ['bayar.', 7.5]];
const SAID_C: Said[] = [['Lebih', 8.45], ['besar', 8.65], ['daripada', 8.92], ['menteri', 9.28], ['pun', 9.5], ['ada.', 9.66]];
const Words: React.FC<{s: number; said: Said[]; hot?: string; quote?: boolean}> = ({s, said, hot, quote}) => (
  <>
    {said.map(([w, at], i) => (
      <span key={w} style={{opacity: prog(s, CLIP_AT + at - 0.04, CLIP_AT + at + 0.12, ARRIVE), color: w === hot ? AMBER : undefined}}>
        {quote && i === 0 ? '“' : ''}
        {w}
        {i === said.length - 1 ? (quote ? '”' : '') : ' '}
      </span>
    ))}
  </>
);
const QuoteScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, QUOTE_AT, WALL_AT);
  if (k <= 0) return null;
  const s = t - QUOTE_AT;
  const photo = prog(s, 0.25, 0.8, ARRIVE);
  const zoom = 1 + 0.03 * prog(s, CLIP_AT, CLIP_AT + CLIP_S, CAMERA);
  const partB = prog(s, CLIP_AT + CUT_AT - 0.1, CLIP_AT + CUT_AT + 0.2, ARRIVE);
  const partA = 1 - partB;
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE) * partA}}>SIDANG MEDIA DI MENARA PERKESO, 4 NOV</div>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: partB}}>DITANYA SAMA ADA TERMASUK MENTERI</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', clipPath: `inset(0 ${(1 - photo) * 100}% 0 0)`, background: '#111'}}>
          <Sequence from={Math.round((QUOTE_AT + CLIP_AT) * FPS)} durationInFrames={Math.round(CLIP_S * FPS)} layout="none">
            <OffthreadVideo src={staticFile('radar/perkeso/clip.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%', transform: `scale(${zoom})`, transformOrigin: '50% 0%'}} />
          </Sequence>
          <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'stretch', ...rise(prog(s, 0.8, 1.2, ARRIVE), 8)}}>
            <span style={{width: 8, background: AMBER}} />
            <span style={{...kick, fontSize: 24, color: INK, background: 'rgba(5,5,5,0.88)', padding: '8px 16px'}}>R. RAMANAN, MENTERI SUMBER MANUSIA</span>
          </div>
          <span style={{position: 'absolute', left: 0, top: 0, ...kick, fontSize: 22, color: INK, background: 'rgba(5,5,5,0.88)', padding: '7px 14px', ...rise(prog(s, 0.8, 1.2, ARRIVE), 8)}}>KLIP: MEDIA TELUS</span>
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + PHOTO_H + 14, width: W0, opacity: partA}}>
          <div style={{...said(78), lineHeight: 1.02}}><Words s={s} said={SAID_A} hot="864." /></div>
          <div style={{...said(50), lineHeight: 1.06, marginTop: 6}}><Words s={s} said={SAID_B} /></div>
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + PHOTO_H + 14, width: W0, ...said(66, AMBER), lineHeight: 1.04, opacity: partB}}>
          <Words s={s} said={SAID_C} quote />
        </div>
      </div>
    </>
  );
};

// ---------- 3. the list that stays closed ----------
const BARS = [0.7, 0.88, 0.52]; // share of the sheet's inner width
const BAR_H = 20;
const BAR_GAP = 8;
const SHEET_PAD = 20;
const SHEET_H = SHEET_PAD * 2 + BARS.length * BAR_H + (BARS.length - 1) * BAR_GAP;
const BAR_AT = (i: number) => 0.4 + i * 0.3;
const BAR_S = 0.45;
const STEPS: [string, number][] = [ // scene seconds, about 3 words a second
  ['Tarikh akhir 7 Disember.', 2.6],
  ['Kalau tak bayar, kompaun dulu.', 3.8],
  ['Lepas tu denda hingga RM10,000, penjara hingga 2 tahun atau kedua-duanya.', 5.2],
  ['Nama boleh didedahkan.', 8.9],
];
const ListScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LIST_AT, FLYER_AT);
  if (k <= 0) return null;
  const s = t - LIST_AT;
  const inner = W0 - SHEET_PAD * 2;
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>SENARAI NAMA</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: SHEET_H, background: '#E9E6DC', opacity: prog(s, 0.2, 0.5, ARRIVE)}}>
          {BARS.map((b, i) => (
            <div key={i} style={{position: 'absolute', left: SHEET_PAD, top: SHEET_PAD + i * (BAR_H + BAR_GAP), width: inner * b, height: BAR_H, background: '#0A0A0A', transformOrigin: 'left center', transform: `scaleX(${prog(s, BAR_AT(i), BAR_AT(i) + BAR_S, CAMERA)})`}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + SHEET_H + 20, width: W0, ...rise(prog(s, 1.0, 1.35, ARRIVE))}}>
          <div style={{...said(62, AMBER), lineHeight: 1.05}}>{'“'}Saya pun tak mahu paparkan nama mereka.{'”'}</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + SHEET_H + 20 + 146, width: W0}}>
          {STEPS.map(([line, at], i) => (
            <div key={line} style={{...said(38, i === STEPS.length - 1 ? AMBER : INK), marginTop: i === 0 ? 0 : 4, lineHeight: 1.1, fontWeight: 700, ...rise(prog(s, at, at + 0.35, ARRIVE), 10)}}>{line}</div>
          ))}
        </div>
      </div>
    </>
  );
};

// ---------- 4. the real PERKESO flyer: who counts as a domestic worker, then the duty ----------
const FW = W0;
const FLY_W = 1800; // flyer.png is 1800 x 2545; everything below is in its own pixels
const FLY_H = 2545;
const WIN_H = 300; // the window's height on the paragraph; on the panel it is PANEL_H
const PANEL_H = 240;
// The window starts on the "Example of Domestic Workers" panel (y 989 to 1483) at the flyer's full width, then slides and zooms to the first
// paragraph ("Effective 1st June 2021...", y 498 to 723) at full size, so the sentence it carries is readable. o = flyer pixel at
// the window's top left, z = screen pixels per flyer pixel.
const VIEW_PANEL = {ox: 60, oy: 989, z: FW / 1680}; // the panel alone (y 989 to 1483)
const VIEW_PARA = {ox: 70, oy: 460, z: 1.0}; // the paragraph alone (y 498 to 723), with no line of the next bullet
const SLIDE: [number, number] = [3.6, 5.4];
const LINE_B_AT = 4.3;
const HL_AT = 5.4;
// One highlight band per text line of the sentence (measured on flyer.png: white-text rows and extents), in flyer pixels.
const HL_LINES: {y0: number; y1: number; x1: number}[] = [
  {y0: 498, y1: 529, x1: 878},
  {y0: 537, y1: 568, x1: 878},
  {y0: 576, y1: 606, x1: 878},
  {y0: 614, y1: 645, x1: 878},
  {y0: 653, y1: 684, x1: 878},
  {y0: 695, y1: 723, x1: 296},
];
const HL_X0 = 84;
const HL_PAD = 5;
const HL_LINE_S = 0.38;
const HL_STAGGER = 0.2;
const HL_FILTER = 'grayscale(1) brightness(0.62) contrast(30) invert(1)'; // white text goes black, the blue ground goes white
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const FlyerScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FLYER_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - FLYER_AT;
  const m = prog(s, SLIDE[0], SLIDE[1], CAMERA);
  const v = {ox: lerp(VIEW_PANEL.ox, VIEW_PARA.ox, m), oy: lerp(VIEW_PANEL.oy, VIEW_PARA.oy, m), z: lerp(VIEW_PANEL.z, VIEW_PARA.z, m)};
  const lineA = prog(s, 0.3, 0.65, ARRIVE) * (1 - prog(s, 3.9, 4.2, LEAVE));
  const lineB = prog(s, LINE_B_AT, LINE_B_AT + 0.4, ARRIVE);
  const marking = s >= HL_AT;
  return (
    <>
      <Scrim k={k} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>RISALAH PERKESO</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: FW, height: lerp(PANEL_H, WIN_H, m), overflow: 'hidden', background: '#fff', opacity: prog(s, 0.2, 0.55, ARRIVE)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: FLY_W, height: FLY_H, transformOrigin: '0 0', transform: `scale(${v.z}) translate(${-v.ox}px, ${-v.oy}px)`}}>
            <Img src={staticFile('radar/perkeso/flyer.png')} style={{width: FLY_W, display: 'block'}} />
            {marking ? (
              <>
                <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden>
                  <defs>
                    <clipPath id="perkeso-hl" clipPathUnits="userSpaceOnUse">
                      {HL_LINES.map((l, i) => {
                        const p = prog(s, HL_AT + i * HL_STAGGER, HL_AT + i * HL_STAGGER + HL_LINE_S, CAMERA);
                        return <rect key={i} x={HL_X0} y={l.y0 - HL_PAD} width={(l.x1 - HL_X0) * p} height={l.y1 - l.y0 + HL_PAD * 2} />;
                      })}
                    </clipPath>
                  </defs>
                </svg>
                <div style={{position: 'absolute', inset: 0, clipPath: 'url(#perkeso-hl)', isolation: 'isolate'}}>
                  <Img src={staticFile('radar/perkeso/flyer.png')} style={{width: FLY_W, display: 'block', filter: HL_FILTER}} />
                  <div style={{position: 'absolute', inset: 0, background: AMBER, mixBlendMode: 'multiply'}} />
                </div>
              </>
            ) : null}
          </div>
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + WIN_H + 18, width: W0}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W0, ...said(42), lineHeight: 1.08, opacity: lineA}}>Ada pembantu rumah, driver, tukang kebun, pengasuh atau penjaga warga emas?</div>
          <div style={{position: 'absolute', left: 0, top: 0, width: W0, ...said(42), lineHeight: 1.08, ...rise(lineB, 10)}}>
            Awak <span style={{color: AMBER}}>wajib daftar PERKESO</span> sejak 1 Jun 2021. Bayar bulanan melalui portal ASSIST.
          </div>
        </div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <WallScene t={t} />
    <QuoteScene t={t} />
    <ListScene t={t} />
    <FlyerScene t={t} />
  </>
);

export const perkeso: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 112},
  label: {series: 'RADAR', topic: 'Pekerja'},
  coverCard: {
    layout: 'A',
    kicker: 'TARIKH AKHIR 7 DISEMBER',
    big: [{w: '864 ORANG KENAMAAN', s: 'a'}, {w: 'GAGAL PATUH PERKESO', s: 'b'}],
    bigSize: 104,
    sub: 'Termasuk MP dan ADUN. “Lebih besar daripada menteri pun ada,” kata Ramanan.',
    hero: {kind: 'image', src: 'radar/perkeso/ramanan.jpg', w: 1000, top: 330},
  },
  dur: DUR,
  date: '04//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '864 orang kenamaan, termasuk', s: 'b'}],
    [{w: 'MP dan ADUN, ', s: 'b'}, {w: 'gagal patuh PERKESO', s: 'a'}],
    [{w: 'untuk pekerja domestik,', s: 'b'}],
    [{w: 'kata Menteri Sumber Manusia', s: 'b'}],
  ],
  brief: 'Nama belum didedahkan. Tarikh akhir 7 Disember.',
  pill: 'BERNAMA',
  sources: ['bernama.com (4 Nov)', 'thestar.com.my (4 Nov)', 'kosmo.com.my (4 Nov)', 'bharian.com.my (4 Nov)', 'youtube.com, Media Telus (4 Nov)', 'perkeso.gov.my (risalah, dilihat 4 Nov)'],
  barcode: ['PAKSI\\RADAR', '04.11.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: MENARA, land: LAND, place: 'MENARA PERKESO', region: 'KUALA LUMPUR', time: 'KATA MENTERI, 4 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: WALL_AT, ...LANDED},
    ...orbit(LANDED, WALL_AT, DUR, 40),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'seal', lat: 3.24, lon: 101.53, size: 170}],
  badges: [],
  pins: [{lat: MENARA[0], lon: MENARA[1], from: 1.0, to: DIVE_FROM, label: 'Menara PERKESO', sub: 'JALAN AMPANG', side: 'left'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'JALAN AMPANG', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: WALL_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, THE STAR, KOSMO, BH, RISALAH PERKESO. KLIP: MEDIA TELUS. FOTO: KOSMO. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: WALL_AT + WALL_T.fill[0], sfx: 'tick', vol: 0.2},
    {at: WALL_AT + WALL_T.lit[0], sfx: 'impact', vol: 0.5},
    {at: QUOTE_AT + QUOTE_HIT, sfx: 'impact', vol: 0.3}, // the clip's sound runs from QUOTE_AT + CLIP_AT: cues stay at 0.3 or lower
    {at: QUOTE_AT + CLIP_AT + CUT_AT, sfx: 'tick', vol: 0.2},
    ...BARS.map((_, i) => ({at: LIST_AT + BAR_AT(i) + 0.05, sfx: 'tick', vol: 0.22})),
    ...STEPS.map(([, at]) => ({at: LIST_AT + at, sfx: 'tick', vol: 0.2})),
    {at: WALL_AT + WALL_T.gather[0], sfx: 'whoosh', vol: 0.22},
    {at: LIST_AT + 1.0, sfx: 'impact', vol: 0.32},
    {at: FLYER_AT + SLIDE[0], sfx: 'paper_slide', vol: 0.26},
    {at: FLYER_AT + HL_AT, sfx: 'pen_write', vol: 0.26},
  ],
};

export const RadarPerkeso = makeRadar(perkeso);
