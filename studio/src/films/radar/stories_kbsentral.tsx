import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Locator} from './fxLocator';
import {emblem} from './emblems';
import KOTA_BHARU from './kbsentral/kotabharu_ring.json';
import ROUTE from './kbsentral/route_ecrl_terminal.json';

// Facts: research/radar_kbsentral_facts.md (agent notes: research/radar_kbsentral_agent.md). Sat 31 Okt 2026, Kota Bharu:
// PM Anwar handed the Kelantan MB the letter approving RM250 juta for KB Sentral, the integrated bus terminal ("bukan
// RM250,000, tapi RM250 juta", Sinar Harian 1 Nov, Kosmo 31 Okt). The RM250 juta was first proposed in Budget 2027 (Kelantan
// exco Izani Husin, 26 Okt). Project cost quoted RM64 juta (NST Mac 2025, Jan 2026). DUN 13 Ogos 2026 (Bernama): soil
// treatment 40.07% vs 47.26% planned, ends 17 May 2027, terminal building from June 2027 at the earliest; target now 2028
// (Sinar 13 Ogos). ECRL passenger service to Kota Bharu targeted 12 Dis 2026 (MRL, Bernama 19 Okt). Buses still use the
// Lembah Sireh terminal, open since 2014 (Utusan Feb 2026), 8.6 km by road from the ECRL station (OSRM, Kiraan PAKSI).
// Look v2, stage tall, locator dive, calm intro, cover C (the RADAR before was B). Hero device: race, the ECRL train reaching
// Kota Bharu on a 2026 to 2028 track while KB Sentral's lane is still earthworks (new family). Hero SFX: airbrake as the
// train pulls in (the two posts before were vibrate and door_shut).

const PAY: [number, number] = [7.0, 15.0];
const PHOTO: [number, number] = [7.2, 11.4];
const QUOTE: [number, number] = [11.6, 15.0];
const RACE: [number, number] = [15.0, 25.6];
const NOW: [number, number] = [25.6, 33.2];
const CARD = 33.4;
const CARD_END = 41.2;
const ASK: [number, number] = [41.4, 45.6];
const DUR = 45.8;
// beats inside the race (reading time: each label holds its words at about 3 a second)
const TRAIN: [number, number] = [16.0, 18.4]; // the train runs to 12 Dis 2026
const DIRT_AT = 19.0;
const BUILD_AT = 20.6;
const DONE_AT = 22.0;
const GAP_AT = 23.2;
const PULL = 2.6; // the climb from Tunjong to the station-and-terminal view
const ROUTE_DRAW: [number, number] = [28.2, 29.8];
const BAND_AT = 5.2; // seconds into the card

const BAND_BOTTOM = 1060;
const CHIP_TOP = 920;
const ASK_TOP = 760;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.97)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;
const BottomChip: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>
  ) : null;
const Small: React.FC<{children: React.ReactNode; k?: number}> = ({children, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6, opacity: k}}>{children}</div>
);

// ---------- 7 to 15 s: the letter, the photo, the line everyone quotes ----------
const Pay: React.FC<{t: number}> = ({t}) => {
  const out = (b: number) => 1 - prog(t, b - 0.3, b, LEAVE);
  const photo = prog(t, PHOTO[0], PHOTO[0] + 0.4, ARRIVE) * out(PHOTO[1]);
  const money = prog(t, PAY[0] + 0.4, PAY[0] + 0.8, ARRIVE) * out(QUOTE[0]); // 11 words, 4.2 s
  const quote = prog(t, QUOTE[0], QUOTE[0] + 0.4, ARRIVE) * out(PAY[1]);
  return (
    <>
      {photo > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 420, ...chipBox, padding: 10, opacity: photo, transform: `translateY(${(1 - photo) * 14}px)`}}>
          <div style={{width: 440, height: 294, overflow: 'hidden'}}>
            <Img src={staticFile('radar/kbsentral/anwar_kb.jpg')} style={{width: 440, height: 294, objectFit: 'cover', objectPosition: '78% 40%', display: 'block', transform: `scale(${1.04 + 0.06 * prog(t, PHOTO[0], PHOTO[1])})`, transformOrigin: '70% 40%'}} />
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>KOTA BHARU, 31 OKT. FOTO VIA KOSMO</div>
        </div>
      ) : null}
      <BottomChip k={money}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: C.ink}}>
          <span style={{color: AMBER}}>RM250 juta</span> diluluskan untuk KB Sentral
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 6}}>PM serahkan surat kelulusan, Sabtu.</div>
      </BottomChip>
      <BottomChip k={quote}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: AMBER}}>“Kami luluskan bukan RM250,000, tapi RM250 juta.”</div>
        <Small>DATUK SERI ANWAR IBRAHIM, PERDANA MENTERI</Small>
      </BottomChip>
    </>
  );
};

// ---------- 15 to 25.6 s: the race. One track, Okt 2026 to Dis 2028; the train arrives, the terminal is still earthworks ----------
const X0 = 110;
const X1 = 970;
const MONTHS = 27; // Okt 2026 (0) to the end of Dis 2028 (27)
const mx = (m: number) => X0 + ((X1 - X0) * m) / MONTHS;
const M = {ecrl: 2.37, dirtEnd: 7.55, build: 8, y2027: 3, y2028: 15}; // 12 Dis 2026, 17 Mei 2027, Jun 2027, Jan 2027, Jan 2028
// rows (stage 'tall' free band y 400 to 1060; the tag chip keeps x > 840 above y 480, so the title stays left of it)
const Y = {title: 404, ecrlLbl: 516, ecrl: 586, ecrlNote: 610, kbLbl: 706, kb: 776, kbNote: 816, buildNote: 862, axis: 934};
const Train: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={120} height={50} viewBox="0 0 120 50" style={{position: 'absolute', left: x - 112, top: y - 25}}>
    <path d="M4 8 H96 Q116 8 116 30 V42 H4 Z" fill={AMBER} />
    {[12, 36, 60].map((wx) => (
      <rect key={wx} x={wx} y={14} width={18} height={12} fill="#050505" />
    ))}
    <rect x={86} y={14} width={16} height={12} fill="#050505" />
  </svg>
);
const Race: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RACE, 0.5, 0.35);
  if (k <= 0) return null;
  const run = prog(t, TRAIN[0], TRAIN[1], CAMERA);
  const trainX = mx(M.ecrl * run);
  const ecrlOn = prog(t, TRAIN[1], TRAIN[1] + 1.0, CAMERA);
  const dirt = prog(t, DIRT_AT, DIRT_AT + 0.4, ARRIVE);
  const build = prog(t, BUILD_AT, BUILD_AT + 0.4, ARRIVE);
  const done = prog(t, DONE_AT, DONE_AT + 0.4, ARRIVE);
  const gap = prog(t, GAP_AT, GAP_AT + 0.5, ARRIVE);
  const lane = (yl: number, y: number, name: string) => (
    <>
      <div style={{position: 'absolute', left: 64, top: yl, fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: C.ink}}>{name}</div>
      <div style={{position: 'absolute', left: X0, top: y - 2, width: X1 - X0, height: 4, background: DIM}} />
    </>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.86} />
      {/* the gap: ECRL running while the new terminal is not there yet, shaded between the two tracks */}
      {gap > 0 ? (
        <div style={{position: 'absolute', left: mx(M.ecrl), top: Y.ecrl - 34, width: mx(M.y2028) - mx(M.ecrl), height: Y.kb - Y.ecrl + 68, background: 'rgba(255,176,0,0.16)', opacity: gap}} />
      ) : null}
      <div style={{position: 'absolute', left: 64, top: Y.title, width: 740, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: AMBER, opacity: gap}}>
        ECRL dah beroperasi,
        <br />
        KB Sentral belum siap
      </div>
      {lane(Y.ecrlLbl, Y.ecrl, 'ECRL KE KOTA BHARU')}
      {lane(Y.kbLbl, Y.kb, 'KB SENTRAL')}
      {/* ECRL lane */}
      <div style={{position: 'absolute', left: X0, top: Y.ecrl - 3, width: trainX - X0, height: 6, background: AMBER}} />
      {ecrlOn > 0 ? <div style={{position: 'absolute', left: mx(M.ecrl), top: Y.ecrl - 3, width: (mx(MONTHS) - mx(M.ecrl)) * ecrlOn, height: 6, background: AMBER, opacity: 0.55}} /> : null}
      {t >= TRAIN[0] ? <Train x={trainX} y={Y.ecrl - 8} /> : null}
      <div style={{position: 'absolute', left: mx(M.ecrl) + 22, top: Y.ecrlNote, opacity: prog(t, TRAIN[1], TRAIN[1] + 0.4, ARRIVE)}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: AMBER}}>12 Dis 2026: </span>
        <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink}}>tren mula, disasar</span>
      </div>
      {/* KB Sentral lane: earthworks, then the building, then the 2028 target; each note on its own row */}
      <div style={{position: 'absolute', left: X0, top: Y.kb - 24, width: mx(M.dirtEnd) - X0, height: 48, border: '2px solid #6E6D68', background: '#1C1C1A', boxSizing: 'border-box', opacity: dirt}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '40%', background: '#6E6D68'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: Y.kbNote + 14, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, opacity: dirt}}>Kerja tanah: 40%</div>
      <div style={{position: 'absolute', left: mx(M.build), top: Y.kb - 24, width: mx(M.y2028) - mx(M.build), height: 48, border: `2px dashed ${LBL}`, boxSizing: 'border-box', opacity: build}} />
      <div style={{position: 'absolute', left: mx(M.build), top: Y.buildNote + 12, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, opacity: build}}>
        Bangunan: mula paling awal Jun 2027
      </div>
      <div style={{position: 'absolute', left: mx(M.y2028), top: Y.kb - 24, width: mx(MONTHS) - mx(M.y2028), height: 48, background: AMBER, opacity: done}} />
      <div style={{position: 'absolute', left: mx(M.y2028) + 8, top: Y.kbNote + 14, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: AMBER, opacity: done}}>Siap: sasaran 2028</div>
      {/* axis */}
      <div style={{position: 'absolute', left: X0, top: Y.axis + 24, width: X1 - X0, height: 2, background: LBL}} />
      {(
        [
          [0, 'KINI'],
          [M.y2027, '2027'],
          [M.y2028, '2028'],
        ] as [number, string][]
      ).map(([m, s]) => (
        <React.Fragment key={s}>
          <div style={{position: 'absolute', left: mx(m), top: Y.axis + 16, width: 2, height: 18, background: LBL}} />
          <div style={{position: 'absolute', left: mx(m) - 6, top: Y.axis + 42, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>{s}</div>
        </React.Fragment>
      ))}
    </div>
  );
};

// ---------- 25.6 to 33.2 s: today's bus terminal, by road from the ECRL station ----------
const ECRL_STN: [number, number] = [6.0529527, 102.2305319]; // OSM "ECRL STN01 Kota Bharu Station", Tunjong
const LEMBAH_SIREH: [number, number] = [6.1124252, 102.2292079]; // OSM Terminal Bas Kota Bharu, Lembah Sireh
const RoutePath: React.FC<{t: number; proj: Proj}> = ({t, proj}) => {
  const k = life(t, [ROUTE_DRAW[0], NOW[1]]);
  if (k <= 0) return null;
  const pts = (ROUTE as [number, number][]).map(([la, lo]) => proj(la, lo));
  const n = Math.max(2, Math.round(pts.length * prog(t, ROUTE_DRAW[0], ROUTE_DRAW[1], CAMERA)));
  const d = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <path d={d} stroke="rgba(5,5,5,0.85)" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke={AMBER} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};
const Now: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [NOW[0] + PULL + 0.4, NOW[1]]); // lands after the pull-up, so the speed blur never smears it
  return (
    <BottomChip k={k}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>
        Bas kini di Lembah Sireh, <span style={{color: AMBER}}>8.6 km</span> dari stesen ECRL
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 6}}>Terminal sementara, sejak 2014.</div>
      <Small>JARAK JALAN RAYA: KIRAAN PAKSI</Small>
    </BottomChip>
  );
};

// ---------- the ask (draft, user to OK in paksi-audit) ----------
export const ASK_TEXT = {premise: 'ECRL TIBA 12 DIS. KB SENTRAL SASARAN 2028', lines: ['Siapa patut sediakan bas', 'dari stesen ECRL?']};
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
    <Pay t={p.t} />
    <Race t={p.t} />
    <RoutePath t={p.t} proj={p.proj} />
    <Now t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the dates that matter ----------
export const CARD_ROWS: [string, string][] = [
  ['ECRL KE KOTA BHARU', 'Disasar mula 12 Dis 2026, kata MRL.'],
  ['KERJA TANAH KB SENTRAL', 'Dijangka siap 17 Mei 2027.'],
  ['BANGUNAN TERMINAL', 'Paling awal mula Jun 2027. Sasaran siap 2028.'],
];
const KbCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="TARIKH PENTING" tag="MRL, KELANTAN" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(205 + i * 205, 0.4 + i * 1.6, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="TIKET ECRL" small="Dijual mulai pertengahan November, kata MRL." />
    </div>
  );
};

// ---------- map: locator dive to Tunjong ----------
const KB_TOWN_VIEW = {lat: 6.083, lon: 102.231, alt: 56, tilt: 10, head: 0}; // ECRL station to Lembah Sireh (6.6 km) above the chip
const OPEN = {lat: 6.1, lon: 102.25, alt: 150, tilt: 6, head: 0};
const VIEW = {lat: 6.058, lon: 102.231, alt: 30, tilt: 24, head: 0}; // Tunjong at the stage's middle, clear of the tag
const WIDE_BOX: [number, number, number, number] = [101.95, 5.75, 102.55, 6.35];
const SAT_BOX: [number, number, number, number] = [102.15, 6.0, 102.32, 6.16];
const STAGE_RECT: [number, number, number, number] = [64, 490, 1016, 1100]; // top corners clear of the tag chip

const LOC: Locator = {
  ladder: [
    {name: 'MALAYSIA', at: 0.2},
    {name: 'KELANTAN', at: 0.6},
    {name: 'KOTA BHARU', at: 3.3},
    {name: 'TUNJONG', at: 4.3},
  ],
  ring: {pts: KOTA_BHARU as [number, number][], from: 2.7, to: 4.8},
  box: {at: ECRL_STN, km: 1.4, from: 4.2, to: 7.0, into: {at: 6.0, rect: STAGE_RECT}},
  anchors: [{name: 'LEMBAH SIREH', at: LEMBAH_SIREH, from: 3.2, to: 6.4, dist: 'TERMINAL BAS', origin: {at: ECRL_STN, from: 4.3}}],
  until: 7.0,
};

export const kbsentral: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'C',
    kicker: 'KOTA BHARU, 31 OKT',
    big: [{w: 'RM250 JUTA', s: 'a'}, {w: 'KB SENTRAL'}],
    sub: 'ECRL tiba Disember. Terminal bas baharu sasaran siap 2028.',
    hero: {
      kind: 'map',
      pose: {lat: 6.0955, lon: 102.231, alt: 25, tilt: 10, head: 0},
      hl: {kb_sat: 1},
      marks: [
        {lat: ECRL_STN[0], lon: ECRL_STN[1], label: 'Stesen ECRL', sub: 'TUNJONG', side: 'right'},
        {lat: LEMBAH_SIREH[0], lon: LEMBAH_SIREH[1], label: 'Lembah Sireh', sub: 'TERMINAL BAS SEKARANG', side: 'left'},
      ],
    },
  },
  dur: DUR,
  date: '31//OKT//2026',
  tag: 'TERKINI',
  headSize: 64,
  head: [
    [{w: 'KB Sentral dapat', s: 'b'}],
    [{w: 'RM250 juta,', s: 'a'}],
    [{w: 'terminal sasaran siap 2028', s: 'b'}],
  ],
  brief: 'ECRL tiba 12 Dis. Kerja tanah KB Sentral baru 40%, bangunan belum mula.',
  pill: 'Sinar Harian',
  sources: ['sinarharian.com.my (31 Okt, 13 Ogos)', 'kosmo.com.my (31 Okt)', 'bernama.com (13 Ogos, 19 Okt)'],
  barcode: ['PAKSI\\RADAR', '31.10.2026', 'KOTA BHARU'],
  // Sentinel-2 cloudless 2016, EOX, CC BY 4.0; Kelantan masks rasterised from geoBoundaries ADM1 full detail (mys_adm1_full)
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3], height: 'kelantan_h.png', reliefKm: 25, maskA: 'kelantan_kelantan.png'},
    {tex: 'kb_wide.jpg', box: WIDE_BOX, maskA: 'kb_wide_kel.png'},
    {tex: 'kb_sat.jpg', box: SAT_BOX, maskA: 'kb_sat_kel.png', show: 'kb_sat'},
  ],
  // calm intro: still under the seal, one 2.5 s dive, still under the pin, then long drifts under every beat
  cam: [
    {t: 0, ...OPEN},
    {t: 2.8, ...OPEN},
    {t: 5.3, ...VIEW},
    {t: PAY[1], lat: 6.05, lon: 102.226, alt: 26, tilt: 30, head: -8},
    {t: RACE[1], lat: 6.06, lon: 102.232, alt: 32, tilt: 22, head: 0},
    {t: NOW[0] + PULL, ...KB_TOWN_VIEW}, // pull up to show the station and Lembah Sireh together
    {t: NOW[1], ...KB_TOWN_VIEW, lat: 6.085, alt: 58},
    {t: CARD_END, lat: 6.09, lon: 102.235, alt: 60, tilt: 8, head: -4},
    {t: DUR, lat: 6.092, lon: 102.236, alt: 66, tilt: 6, head: 0},
  ],
  fillAlt: [20, 3000],
  hl: (() => {
    const kel = (t: number) => 0.45 * span(t, 0.2, PAY[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4);
    return {'kelantan_kelantan.png': kel, 'kb_wide_kel.png': kel, 'kb_sat_kel.png': kel, kb_sat: (t: number) => prog(t, 3.7, 4.5)};
  })(),
  seals: [{place: 'Kelantan', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: ECRL_STN[0], lon: ECRL_STN[1], from: 4.6, to: 6.8, label: 'Tunjong', sub: 'TAPAK KB SENTRAL', tone: 'amber', side: 'right', icon: emblem('Kelantan').file},
    {lat: ECRL_STN[0], lon: ECRL_STN[1], from: NOW[0] + PULL, to: NOW[1], label: 'Stesen ECRL', sub: 'TUNJONG', tone: 'amber', side: 'right'},
    {lat: LEMBAH_SIREH[0], lon: LEMBAH_SIREH[1], from: NOW[0] + PULL + 0.3, to: NOW[1], label: 'Lembah Sireh', sub: 'TERMINAL BAS', tone: 'ink', side: 'left'},
  ],
  locator: LOC,
  overlay: Overlay,
  hits: [TRAIN[1]],
  card: {
    from: CARD,
    to: CARD_END,
    credit: 'SUMBER: SINAR HARIAN, KOSMO (31 OKT); BERNAMA (13 OGOS, 19 OKT); NST (JAN 2026); UTUSAN (FEB 2026). FOTO VIA KOSMO. JARAK: KIRAAN PAKSI (OSRM)',
    Body: KbCard,
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'whoosh', vol: 0.3},
    {at: 4.6, sfx: 'ping', vol: 0.32},
    {at: PAY[0], sfx: 'whoosh', vol: 0.34},
    {at: PHOTO[0], sfx: 'scan', vol: 0.24},
    {at: PAY[0] + 0.4, sfx: 'type', vol: 0.25},
    {at: QUOTE[0], sfx: 'type', vol: 0.28},
    {at: RACE[0], sfx: 'whoosh', vol: 0.32},
    {at: TRAIN[0], sfx: 'passby', vol: 0.3},
    {at: TRAIN[1], sfx: 'airbrake', vol: 0.5},
    {at: DIRT_AT, sfx: 'blip', vol: 0.24},
    {at: BUILD_AT, sfx: 'blip', vol: 0.24},
    {at: DONE_AT, sfx: 'blip', vol: 0.28},
    {at: GAP_AT, sfx: 'stamp', vol: 0.36},
    {at: NOW[0], sfx: 'whoosh', vol: 0.3},
    {at: ROUTE_DRAW[0], sfx: 'scan', vol: 0.22},
    {at: NOW[0] + PULL + 0.4, sfx: 'type', vol: 0.24},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarKbSentral = makeRadar(kbsentral);
