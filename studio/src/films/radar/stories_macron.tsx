// RADAR, 17 Nov 2026: President Macron's visit. MINDEF statement (The Star 17 Nov 15:30, Bernama): Malaysia and France signed seven
// letters of intent and exchanged three MoUs on defence cooperation, witnessed by Khaled Nordin and Catherine Vautrin at Wisma Perwira.
// Only 4 of 7 LoIs and 2 of 3 MoUs are itemised: KNDS (36 gun components for a proposed 105 mm light gun buy, local integration),
// BSES LoIs to Naval Group, Thales and Safran for the RMN Scorpene mid-life upgrade, Weststar Aerospace-Thales MoUs. No values.
// Anwar (Star/Bernama 14:17) asked France for help on the Sarawak-Peninsula undersea cable; Macron's reply is not reported.
// Spec: research/build_17nov_batch2.md section 2. Never on screen: Gaza, the 2002 Scorpene case, LCS, Rafale, trade figures, "beli",
// "36 meriam" without "komponen", "Strategic Partnership agreed". Wisma Perwira has no pin: OSM lists several buildings of that name.
// Open: world view with Malaysia and France lit (orbit seals, flag chips, no flight path), one long zoom to Kuala Lumpur, dive to
// Bangunan Sultan Abdul Samad. Hero (family X-RAY): the real RMN Scorpene photo dissolves into a line drawing (ILUSTRASI) whose
// three parts light up one by one with their company tags; then the KNDS and Weststar-Thales rows, BELUM KONTRAK, Anwar's ask.
// Summary: map + a not-stated row. Cover B. Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, maskHl} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './macron/dive.json';

type LL = [number, number];
const SAS: LL = [3.14852, 101.69489]; // Bangunan Sultan Abdul Samad (dive.json target, OpenStreetMap)
const WORLD_VIEW = {lat: 20, lon: 52, alt: 42000, tilt: 0, head: 0}; // Kuala Lumpur and Paris in one frame
const LANDED = {lat: SAS[0] - 0.0012, lon: SAS[1], alt: 7, tilt: 0, head: 0};

const SEAL_TO = 2.75; // both seals up 0.15 to 2.75 on the still world view (calm intro)
const ZOOM_FROM = 2.8;
const MID_AT = ZOOM_FROM + 2.0; // 3.2x pan and zoom to the Andaman side: the centre is inside seasia.jpg before the world texture gets soft
const LAND = MID_AT + 5.6; // 11000 / 7 = 1570x: 0.75 · ln = 5.5 s, one dive from the Andaman side to the building
const HERO_FROM = LAND + 1.5; // the mission title keeps y 900 to 1060 until then

// Hero beats (seconds from HERO_FROM). Line lengths in words, at most 3 words a second.
const B1_S = 7.6; // 17-word line (5.7 s) over the photo, the drawing and the three tags
const PHOTO_OUT = 1.4;
const DRAW_AT = 1.8;
const PART_AT = [2.7, 3.7, 4.7]; // Thales (bow), Safran (sail), Naval Group (centre hull): bow to stern // Naval Group, Thales, Safran
const R_AT = B1_S; // rows: 11-word KNDS line, 10-word Weststar-Thales line
const R2_AT = 3.7;
const R_S = 7.3;
const C_AT = R_AT + R_S; // BELUM KONTRAK: 10 words
const C_S = 3.4;
const HERO_S = C_AT + C_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Apa patut rakyat tahu sebelum surat niat ini jadi kontrak?'; // draft (advisor pick), the user approves before final render
const WHERE: SummaryBeat = {
  kind: 'map',
  from: 0,
  to: 0,
  time: '17 NOV',
  places: [{lat: SAS[0], lon: SAS[1], name: 'Bangunan Sultan Abdul Samad', fact: 'Anwar dan Macron bertemu', src: 'BERNAMA, THE STAR'}],
};
const NOT_STATED = '3 surat niat dan 1 MoU lagi: tidak disenaraikan';
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(NOT_STATED, 'Anwar dan Macron bertemu', ASK); // the place name is a label, not read
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(WHERE, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chip: React.CSSProperties = {position: 'absolute', padding: '4px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- beat 1: the Scorpene, photo then X-ray ----------
const STAGE = {x: 40, y: 640, w: 1000, h: 420};
const PHOTO = {x: X0, y: 660, w: 800, h: 366}; // crop of the 4096 x 3072 Commons photo around the boat
const PH_SRC = {w: 4096, h: 3072, cx: 940, cy: 600, cw: 1400}; // crop window in the 1920-wide preview scale, see cropStyle
const cropStyle = (): React.CSSProperties => {
  const sc = PHOTO.w / PH_SRC.cw; // preview px to screen px
  return {position: 'absolute', left: -PH_SRC.cx * sc + PHOTO.w / 2, top: -PH_SRC.cy * sc + PHOTO.h / 2, width: 1920 * sc, height: 1440 * sc};
};

// the line drawing lives in a 900 x 260 box drawn at DS, top-left DX, DY
const DS = 0.95;
const DX = 110;
const DY = 690;
const dx = (x: number) => DX + x * DS;
const dy = (y: number) => DY + y * DS;
const HULL = 'M20 150 Q20 108 92 104 L770 104 Q884 110 892 150 Q884 190 770 196 L92 196 Q20 192 20 150 Z';
const SAIL = 'M250 104 L264 58 L362 58 L380 104 Z'; // forward of midships
const PARTS = [
  {id: 'thales', co: 'THALES', what: 'Sonar dan pengesan elektronik', col: 112, w: 210, x: 176},
  {id: 'safran', co: 'SAFRAN', what: 'Periskop dan tiang optronik', col: 380, w: 230, x: 397},
  {id: 'naval', co: 'NAVAL GROUP', what: 'Sistem pengurusan tempur', col: 620, w: 290, x: 628},
];
const TAG_Y = 950;

const Scorpene: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B1_S, 0.45, 0.35);
  if (k <= 0) return null;
  const photo = prog(T, 0.2, 0.8, ARRIVE) * (1 - prog(T, PHOTO_OUT, PHOTO_OUT + 0.4, LEAVE));
  const draw = prog(T, DRAW_AT, DRAW_AT + 1.2, ARRIVE);
  const lit = PART_AT.map((a) => prog(T, a, a + 0.5, ARRIVE));
  const ln = (x1: number, y1: number, x2: number, y2: number, o = 1, w = 3) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w} opacity={o} strokeLinecap="round" />
  );
  const hot = (i: number) => (lit[i] > 0 ? AMBER : INK); // 0 Thales sonar, 1 Safran masts, 2 Naval Group hull
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: PHOTO.x, top: PHOTO.y, width: PHOTO.w, height: PHOTO.h, overflow: 'hidden', opacity: photo, border: '3px solid #3A3A38'}}>
        <Img src={staticFile('radar/macron/scorpene_kd_tunku_abdul_rahman_2026.jpg')} style={cropStyle()} />
      </div>
      <div style={{...chip, left: PHOTO.x, top: PHOTO.y + PHOTO.h + 12, background: 'none', paddingLeft: 0, opacity: photo, width: 800, lineHeight: 1.3}}>FOTO: KD TUNKU ABDUL RAHMAN, SCORPENE TLDM. COMMONPANZER, CC BY 4.0</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: draw}}>
        <g transform={`translate(${DX} ${DY}) scale(${DS})`}>
          <path d={HULL} fill="rgba(242,240,232,0.05)" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
          <path d={SAIL} fill="rgba(242,240,232,0.05)" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
          <path d="M862 150 L836 96 L876 100 Z M862 150 L836 204 L876 200 Z" fill="none" stroke={INK} strokeWidth={2.4} opacity={0.7} />
          <line x1={110} y1={150} x2={840} y2={150} stroke={INK} strokeWidth={1.4} strokeDasharray="6 10" opacity={0.35} />
          {/* centre hull: combat and platform management (Naval Group) */}
          <rect x={420} y={112} width={250} height={76} rx={10} fill={lit[2] > 0 ? 'rgba(255,176,0,0.2)' : 'none'} stroke={hot(2)} strokeWidth={3.4} opacity={0.35 + 0.65 * lit[2]} strokeDasharray={lit[2] > 0 ? '0' : '8 8'} />
          {/* bow: sonar (Thales) */}
          <ellipse cx={74} cy={150} rx={52} ry={40} fill={lit[0] > 0 ? 'rgba(255,176,0,0.2)' : 'none'} stroke={hot(0)} strokeWidth={3.4} opacity={0.35 + 0.65 * lit[0]} strokeDasharray={lit[0] > 0 ? '0' : '8 8'} />
          {/* sail masts: RESM (unlit, no tag), attack periscope and optronic mast (Safran) */}
          <g stroke={INK} strokeWidth={5} opacity={0.6}>
            <line x1={345} y1={58} x2={345} y2={22} />
            <rect x={332} y={14} width={26} height={10} fill={INK} stroke="none" />
          </g>
          <g stroke={hot(1)} strokeWidth={5} opacity={0.5 + 0.5 * lit[1]}>
            <line x1={288} y1={58} x2={288} y2={12} />
            <line x1={316} y1={58} x2={316} y2={4} />
            <circle cx={316} cy={4} r={7} fill={lit[1] > 0 ? AMBER : INK} stroke="none" />
          </g>
        </g>
      </svg>
      <div style={{...chip, left: PHOTO.x, top: 652, opacity: draw, background: 'none', paddingLeft: 0, color: AMBER}}>ILUSTRASI, BUKAN LUKISAN TEKNIKAL</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {PARTS.map((p, i) => {
          const a = lit[i];
          return a > 0 ? <line key={p.id} x1={p.x} y1={882} x2={p.x} y2={TAG_Y - 8} stroke={AMBER} strokeWidth={3} opacity={a} strokeDasharray="6 6" /> : null;
        })}
      </svg>
      {PARTS.map((p, i) => {
        const a = lit[i];
        return a > 0 ? (
          <div key={p.id} style={{position: 'absolute', left: p.col, top: TAG_Y, width: p.w, ...rise(a)}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1, color: AMBER}}>{p.co}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.15, color: INK, marginTop: 6}}>{p.what}</div>
          </div>
        ) : null;
      })}
    </div>
  );
};

// ---------- beat 2: the two rows ----------
const GUN_N = 36;
const Rows: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, R_S, 0.4, 0.3);
  if (k <= 0) return null;
  const g = prog(T, 0.5, 2.7, ARRIVE);
  const lit = Math.floor(GUN_N * g + 1e-6);
  const r2 = life(T, R2_AT, R_S + 0.3, 0.4, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 664, width: 840, height: 150, background: 'rgba(5,5,5,0.55)', border: '2px solid #3A3A38'}} />
      <div style={{position: 'absolute', left: X0 + 24, top: 690, display: 'grid', gridTemplateColumns: 'repeat(12, 22px)', gap: 5}}>
        {Array.from({length: GUN_N}).map((_, i) => (
          <div key={i} style={{width: 22, height: 22, background: i < lit ? AMBER : 'rgba(242,240,232,0.14)', borderRadius: 3}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: X0 + 428, top: 676, fontFamily: SANS, fontWeight: 800, fontSize: 120, letterSpacing: -2, lineHeight: 1, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{lit}</div>
      <div style={{position: 'absolute', left: X0 + 600, top: 706, width: 230, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, lineHeight: 1.25, color: INK}}>KOMPONEN MERIAM RINGAN 105 MM</div>
      {r2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, ...rise(r2)}}>
          <div style={{position: 'absolute', left: X0, top: 844, width: 840, height: 130, background: 'rgba(5,5,5,0.55)', border: '2px solid #3A3A38'}} />
          <div style={{position: 'absolute', left: X0 + 24, top: 868, fontFamily: SANS, fontWeight: 800, fontSize: 96, letterSpacing: -2, lineHeight: 1, color: AMBER}}>2 MoU</div>
          <div style={{position: 'absolute', left: X0 + 330, top: 888, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, lineHeight: 1.25, color: INK, whiteSpace: 'pre-line'}}>WESTSTAR AEROSPACE{'\n'}DAN THALES</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- beat 3: BELUM KONTRAK ----------
const Letter: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, C_S, 0.4, 0.3);
  if (k <= 0) return null;
  const stamp = prog(T, 1.2, 1.5, ARRIVE);
  const field = (y: number, label: string, shown: number) => (
    <div style={{position: 'absolute', left: 40, right: 40, top: y}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#6A6A62'}}>{label}</div>
      <div style={{height: 3, background: '#B9B2A0', marginTop: 34, width: `${shown * 100}%`}} />
      <div style={{position: 'absolute', left: 0, top: 26, fontFamily: SANS, fontWeight: 700, fontSize: 28, color: '#8A2B1E', opacity: shown}}>tidak didedahkan</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 650, width: 780, height: 400, background: '#EFE9D6', boxShadow: '0 24px 60px rgba(0,0,0,0.65)', transform: 'rotate(-1.2deg)'}}>
        <div style={{position: 'absolute', left: 40, top: 28, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: '#2F3B33'}}>SURAT NIAT (LoI)</div>
        <div style={{position: 'absolute', left: 40, top: 76, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#6A6A62'}}>ILUSTRASI PAKSI</div>
        {field(150, 'NILAI', prog(T, 0.6, 1.1, ARRIVE))}
        {field(258, 'TARIKH KONTRAK', prog(T, 0.9, 1.4, ARRIVE))}
        <div style={{position: 'absolute', right: 20, top: 62, padding: '6px 14px', border: `6px solid ${AMBER}`, fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: 1, color: '#B07A00', background: 'rgba(255,176,0,0.12)', opacity: stamp, transform: `rotate(-7deg) scale(${1.5 - 0.5 * stamp})`}}>BELUM KONTRAK</div>
      </div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [0, B1_S, 'DARIPADA BOUSTEAD SUBMARINE (BSES), SYARIKAT MALAYSIA', <>{amber('Tiga surat niat')} untuk naik taraf kapal selam Scorpene TLDM.</>],
    [R_AT, R_AT + R2_AT, 'CADANGAN PEROLEHAN, KNDS', <>{amber('36 komponen')} meriam ringan 105&nbsp;mm, untuk dipasang di Malaysia.</>],
    [R_AT + R2_AT, C_AT, '2 DARIPADA 3 MOU, DITUKAR DI WISMA PERWIRA', <>Weststar Aerospace dan Thales: {amber('komunikasi satelit,')} siber, panduan peluru berpandu.</>],
    [C_AT, HERO_S, 'BELUM KONTRAK', <>Surat niat {amber('belum kontrak.')} Nilai dan tarikh kontrak tidak didedahkan.</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: i === 0 ? 376 : 412, width: i === 0 ? 690 : undefined, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: 900, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <Scorpene T={T} />
      <Rows T={T - R_AT} />
      <Letter T={T - C_AT} />
      <Lines T={T} />
    </>
  );
};

/** The summary's own row under the map beat: what the statement does not list. */
const Front: React.FC<OverlayProps> = ({t}) => {
  const k = prog(t, SUM_FROM + 1.2, SUM_FROM + 1.6, ARRIVE) * (1 - prog(t, SUM_TO - 0.35, SUM_TO, LEAVE));
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, top: 830, width: 760, padding: '10px 16px', background: 'rgba(5,5,5,0.82)', borderLeft: `6px solid ${AMBER}`, ...rise(k)}}>
      <div style={{...kick, fontSize: 24}}>TIDAK DINYATAKAN</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: INK, marginTop: 6}}>{NOT_STATED}</div>
    </div>
  );
};

const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [STAGE.x, STAGE.y, STAGE.x + STAGE.w, STAGE.y + STAGE.h];
const lit = (t: number) => 0.3 * (1 - prog(t, MID_AT + 1.0, MID_AT + 2.6, LEAVE));

export const macron: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 168},
  label: {series: 'RADAR', topic: 'Pertahanan'},
  coverCard: {
    layout: 'B',
    kicker: 'LAWATAN PRESIDEN PERANCIS, 17 NOV',
    big: [{w: '7 SURAT NIAT', s: 'a'}, {w: 'PERTAHANAN'}],
    bigSize: 128,
    sub: 'Antara syarikat Malaysia dan Perancis. Nilai tidak didedahkan.',
    hero: {kind: 'image', src: 'radar/macron/macron_portrait_2026-02.jpg', w: 560, top: 820},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Lawatan Macron:', s: 'b'}],
    [{w: '7 surat niat', s: 'a'}, {w: 'dan 3 MoU pertahanan.', s: 'b'}],
    [{w: 'Nilai tidak didedahkan.', s: 'b'}],
  ],
  brief: 'Antara syarikat Malaysia dan Perancis, kata MINDEF.',
  pill: 'MINDEF',
  sources: ['thestar.com.my (17 Nov, kenyataan MINDEF, Bernama)', 'kosmo.com.my (17 Nov)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'MACRON'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA}, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105, 7.2]}, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: SAS, land: LAND, place: 'BANGUNAN SULTAN ABDUL SAMAD', region: 'KUALA LUMPUR', time: '17 NOV', plain: true},
  cam: [
    {t: 0, ...WORLD_VIEW},
    {t: ZOOM_FROM, ...WORLD_VIEW},
    {t: MID_AT, lat: 5, lon: 99.6, alt: 11000, tilt: 0, head: 0},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'TUAN RUMAH'},
    {place: 'Perancis', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'PRESIDEN MACRON', lat: 52, lon: 2.4},
  ],
  badges: [],
  pins: [{lat: SAS[0], lon: SAS[1], from: LAND - 0.3, to: HERO_FROM + 0.2, label: 'Sultan Abdul Samad', sub: 'KUALA LUMPUR', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'DUNIA', at: 0.3},
      {name: 'KUALA LUMPUR', at: MID_AT + 0.4},
      {name: 'BANGUNAN SULTAN ABDUL SAMAD', at: MID_AT + 2.8},
    ],
    anchors: [],
    box: {at: SAS, km: 0.35, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...WHERE, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN MINDEF VIA THE STAR DAN BERNAMA (17 NOV), KOSMO! (17 NOV). FOTO KAPAL SELAM: COMMONPANZER, CC BY 4.0, WIKIMEDIA COMMONS. FOTO MACRON: VLADA REPUBLIKE SLOVENIJE, DOMAIN AWAM, WIKIMEDIA COMMONS. LUKISAN KAPAL SELAM DAN SURAT NIAT: ILUSTRASI PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: ZOOM_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + DRAW_AT, sfx: 'whoosh', vol: 0.22},
    ...PART_AT.map((a) => ({at: HERO_FROM + a, sfx: 'blip', vol: 0.26})),
    {at: HERO_FROM + R_AT, sfx: 'cut', vol: 0.26},
    ...[0.5, 0.9, 1.3, 1.7, 2.1].map((d) => ({at: HERO_FROM + R_AT + d, sfx: 'tick', vol: 0.14})),
    {at: HERO_FROM + R_AT + R2_AT, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + C_AT, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + C_AT + 1.2, sfx: 'impact', vol: 0.3},
  ],
};

export const RadarMacron = makeRadar(macron);
