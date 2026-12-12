import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {Locator} from './fxLocator';
import {emblem} from './emblems';
import HADRAMAUT from './yaman/hadramaut_ring.json';
import ROUTE_SALALAH from './yaman/route_tarim_salalah.json';
import ROUTE_SYJ from './yaman/route_tarim_syj.json';

// Facts: research/radar_yaman_facts.md (agent notes: research/radar_yaman_agentA.md, agentB.md). Sun 1 Nov 2026: the
// Malaysian Embassy in Muscat (covers Yemen), in a Facebook notice carried by Bernama, told Malaysians in Yemen to prepare to
// leave voluntarily while commercial flights are still available. On 15 Sep the same embassy had told those around Mocha and
// Taiz to stay in safe places (Bernama). Reuters: 21 Okt the most serious Saudi-Houthi fighting since the 2022 truce; 28 Okt
// the Houthis attacked Aden airport and air traffic was halted. 2015: 179 students left Hadramawt for Salalah
// on 5 buses (The Star, 14 Apr 2015). Tarim to Seiyun airport 39 km, to Salalah 857 km by road (OSRM, Kiraan PAKSI).
// Look v2, stage tall, locator dive, calm intro, cover A (the RADAR before was C). Hero device: route, two ways out of Tarim
// (air from Seiyun, land to Salalah with the 2015 bus convoy riding the road), new family. Hero SFX: flyby on the take-off
// (the two posts before were door_shut and airbrake).

const NOTICE: [number, number] = [7.0, 14.4];
const WHY: [number, number] = [14.4, 22.8];
const AIR: [number, number] = [22.8, 29.0];
const LAND: [number, number] = [29.0, 39.2];
const CARD = 39.4;
const CARD_END = 47.2;
const ASK: [number, number] = [47.4, 51.6];
const DUR = 51.8;
const MOVE = 2.6; // every camera move between beats; overlays land after it, so the speed blur never smears them
const LATER_AT = 9.4; // the 1 Nov card after the 15 Sep card (31 words in the beat: 7 s)
const ROUTE_AIR: [number, number] = [AIR[0] + MOVE + 0.2, AIR[0] + MOVE + 1.4];
const TAKEOFF: [number, number] = [AIR[0] + MOVE + 1.2, AIR[1]];
const ROUTE_LAND: [number, number] = [LAND[0] + MOVE + 0.2, LAND[0] + MOVE + 2.2];
const BUSES_AT = LAND[0] + 6.2; // the 2015 convoy and its chip
const BAND_AT = 5.2; // seconds into the card

const CHIP_TOP = 920;
const ASK_TOP = 760;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.97)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const BottomChip: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>
  ) : null;
const Big: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.ink, size = 40}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, color}}>{children}</div>
);
const Small: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{children}</div>
);

// ---------- 7 to 14.4 s: the same embassy, two notices 47 days apart ----------
const Notice: React.FC<{t: number}> = ({t}) => {
  const k = life(t, NOTICE, 0.4, 0.35);
  if (k <= 0) return null;
  const a = prog(t, NOTICE[0] + 0.4, NOTICE[0] + 0.8, ARRIVE);
  const b = prog(t, LATER_AT, LATER_AT + 0.4, ARRIVE);
  const card = (left: number, kk: number, date: string, big: string, sub: string, amber: boolean) => (
    <div style={{position: 'absolute', left, top: 520, width: 430, minHeight: 300, ...chipBox, padding: '16px 20px', borderColor: amber ? AMBER : DIM, opacity: kk, transform: `translateY(${(1 - kk) * 16}px)`}}>
      <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: amber ? AMBER : LBL}}>{date}</div>
      <div style={{marginTop: 10}}>
        <Big size={44} color={amber ? AMBER : C.ink}>
          {big}
        </Big>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: amber ? C.ink : LBL, marginTop: 10}}>{sub}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.78)'}} />
      <div style={{position: 'absolute', left: 64, top: 420, width: 760, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, opacity: a}}>NASIHAT KEDUTAAN DI MUSCAT, VIA BERNAMA</div>
      {card(64, a, '15 SEP', 'Kekal di lokasi selamat', 'Terutama di Mocha, Taiz dan sekitarnya.', false)}
      {card(586, b, '1 NOV', 'Bersedia tinggalkan Yaman', 'Selagi ada penerbangan komersial.', true)}
      <div style={{position: 'absolute', left: 64, right: 64, top: 860, textAlign: 'center', fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER, opacity: b}}>47 HARI ANTARA DUA LAPORAN</div>
    </div>
  );
};

// ---------- 14.4 to 22.8 s: why now (Reuters), with the AP photo Bernama ran today ----------
const Why: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [WHY[0] + MOVE + 0.2, WHY[1]]);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 1016 - 470 - 24, top: 492, width: 470 + 24, ...chipBox, padding: 10, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
        <div style={{width: 470, height: 230, overflow: 'hidden'}}>
          <Img src={staticFile('radar/yaman/taiz_ap.jpg')} style={{width: 470, height: 230, objectFit: 'cover', display: 'block', transform: `scale(${1.04 + 0.05 * prog(t, WHY[0] + MOVE, WHY[1])})`}} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8, lineHeight: 1.3}}>
          TAIZ, 20 OKT
          <br />
          FOTO AP VIA BERNAMA
        </div>
      </div>
      <BottomChip k={k}>
        <Big>Pertempuran Arab Saudi dan Houthi paling serius sejak 2022</Big>
        <Small>KATA REUTERS, 21 OKT</Small>
      </BottomChip>
    </>
  );
};

// ---------- 22.8 to 29 s: way out by air, Seiyun airport ----------
const PathLine: React.FC<{pts: [number, number][]; proj: Proj; k: number; draw: number; w?: number}> = ({pts, proj, k, draw, w = 7}) => {
  if (k <= 0 || draw <= 0) return null;
  const xy = pts.map(([la, lo]) => proj(la, lo));
  const n = Math.max(2, Math.round(xy.length * draw));
  const d = xy.slice(0, n).map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <path d={d} stroke="rgba(5,5,5,0.85)" strokeWidth={w * 2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke={AMBER} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};
const Air: React.FC<{t: number; proj: Proj}> = ({t, proj}) => {
  const k = life(t, [AIR[0] + MOVE + 0.2, AIR[1]]);
  return (
    <>
      <PathLine pts={ROUTE_SYJ as [number, number][]} proj={proj} k={k} draw={prog(t, ROUTE_AIR[0], ROUTE_AIR[1], CAMERA)} />
      <BottomChip k={k}>
        <Big>
          Lapangan terbang terdekat: Seiyun, <span style={{color: AMBER}}>39 km</span>
        </Big>
        <Small>DARI TARIM IKUT JALAN RAYA. SEMAK STATUS PENERBANGAN</Small>
      </BottomChip>
    </>
  );
};

// ---------- 29 to 39.2 s: way out by land, 857 km to Salalah; the 2015 convoy rides it ----------
const Bus: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <svg width={46} height={26} viewBox="0 0 46 26" style={{position: 'absolute', left: x - 23, top: y - 13, transform: `rotate(${a}deg)`}}>
    <rect x={1} y={3} width={44} height={20} rx={4} fill={C.ink} stroke="#050505" strokeWidth={2} />
    {[6, 16, 26].map((wx) => (
      <rect key={wx} x={wx} y={7} width={7} height={7} fill="#050505" />
    ))}
    <rect x={36} y={7} width={6} height={9} fill={AMBER} />
  </svg>
);
const along = (xy: {x: number; y: number}[], u: number) => {
  const i = Math.min(xy.length - 2, Math.max(0, Math.floor(u * (xy.length - 1))));
  const f = u * (xy.length - 1) - i;
  const p = {x: xy[i].x + (xy[i + 1].x - xy[i].x) * f, y: xy[i].y + (xy[i + 1].y - xy[i].y) * f};
  const a = (Math.atan2(xy[i + 1].y - xy[i].y, xy[i + 1].x - xy[i].x) * 180) / Math.PI;
  return {p, a: Math.abs(a) > 90 ? a - 180 : a};
};
const Land: React.FC<{t: number; proj: Proj}> = ({t, proj}) => {
  const k = life(t, [LAND[0] + MOVE + 0.2, LAND[1]]);
  if (k <= 0) return null;
  const pts = ROUTE_SALALAH as [number, number][];
  const xy = pts.map(([la, lo]) => proj(la, lo));
  const road = prog(t, BUSES_AT - 0.3, BUSES_AT + 0.3, ARRIVE);
  const hist = prog(t, BUSES_AT, BUSES_AT + 0.4, ARRIVE);
  const drive = prog(t, BUSES_AT + 0.2, LAND[1] - 0.4, CAMERA);
  return (
    <>
      <PathLine pts={pts} proj={proj} k={k} draw={prog(t, ROUTE_LAND[0], ROUTE_LAND[1], CAMERA)} w={6} />
      {hist > 0
        ? [0, 1, 2, 3, 4].map((i) => {
            const u = Math.max(0, drive * 0.8 - i * 0.035); // lead bus stops short of Salalah, so the five never pile up
            const {p, a} = along(xy, u);
            return (
              <div key={i} style={{opacity: hist}}>
                <Bus x={p.x} y={p.y} a={a} />
              </div>
            );
          })
        : null}
      <BottomChip k={k * (1 - road)}>
        <Big>
          Ikut jalan darat ke Salalah, Oman: <span style={{color: AMBER}}>857 km</span>
        </Big>
        <Small>KIRAAN PAKSI. BUKAN LALUAN SARANAN KEDUTAAN</Small>
      </BottomChip>
      <BottomChip k={k * hist}>
        <Big>
          2015: 5 bas bawa <span style={{color: AMBER}}>179 pelajar</span> dari Hadramaut ke Salalah
        </Big>
        <Small>THE STAR, 14 APR 2015. BAS DAN LALUAN: ILUSTRASI</Small>
      </BottomChip>
    </>
  );
};

// ---------- the ask (draft, user to OK in paksi-audit) ----------
export const ASK_TEXT = {premise: 'NASIHAT: BERSEDIA KELUAR SECARA SUKARELA', lines: ['Bila patut kerajaan bawa', 'pulang rakyat dari Yaman?']};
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
    <Notice t={p.t} />
    <Why t={p.t} />
    <Air t={p.t} proj={p.proj} />
    <Land t={p.t} proj={p.proj} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what the embassy asks, built to be screenshotted ----------
export const CARD_ROWS: [string, string][] = [
  ['DAFTAR', 'Portal e-Konsular. Muat turun aplikasi MyWorldAlert.'],
  ['RANCANG', 'Laluan, pengangkutan, dokumen, status penerbangan.'],
  ['TANGGUH', 'Sebarang perjalanan ke Yaman.'],
];
const YamanCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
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
      <Head title="JIKA DI YAMAN" tag="KEDUTAAN, MUSCAT" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(205 + i * 205, 0.4 + i * 1.0, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="+968 7159 2388" small="Talian kecemasan Kedutaan Malaysia di Muscat." />
    </div>
  );
};

// ---------- map: locator dive to Tarim, then out to the fronts, back to Seiyun, and east to Oman ----------
const TARIM: [number, number] = [16.0564, 48.99672]; // OSM place=town
const SYJ: [number, number] = [15.96564, 48.78839]; // OSM aerodrome, Seiyun
const ADEN: [number, number] = [12.82954, 45.03155]; // OSM Aden International Airport
const TAIZ: [number, number] = [13.57522, 44.02153]; // OSM place node
const SALALAH: [number, number] = [17.03968, 54.09394]; // OSM Salalah airport
const BORDER: [number, number] = [17.83949, 52.62676]; // OSM Oman border control, Al Mazyunah
const OPEN = {lat: 17.3, lon: 49.2, alt: 2300, tilt: 6, head: 0};
const VIEW = {lat: 16.09, lon: 48.99, alt: 70, tilt: 26, head: 0};
const WHY_VIEW = {lat: 14.3, lon: 47.1, alt: 3000, tilt: 6, head: 0}; // Tarim and Aden above the chip, Tarim left of the tag
const AIR_VIEW = {lat: 15.99, lon: 48.86, alt: 230, tilt: 18, head: 0};
const LAND_VIEW = {lat: 16.9, lon: 51.55, alt: 3600, tilt: 6, head: 0}; // Tarim to Salalah above the chip
const STAGE_RECT: [number, number, number, number] = [64, 490, 1016, 1100];

const LOC: Locator = {
  ladder: [
    {name: 'YAMAN', at: 0.6},
    {name: 'HADRAMAUT', at: 3.3},
    {name: 'TARIM', at: 4.3},
  ],
  ring: {pts: HADRAMAUT as [number, number][], from: 2.7, to: 4.8},
  box: {at: TARIM, km: 4, from: 4.2, to: 7.0, into: {at: 6.0, rect: STAGE_RECT}},
  anchors: [{name: 'SEIYUN', at: SYJ, from: 3.2, to: 6.4, dist: 'LAPANGAN TERBANG', origin: {at: TARIM, from: 4.3}}],
  until: 7.0,
};

export const yaman: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'A',
    kicker: 'LAPORAN BERNAMA, 1 NOV',
    big: [{w: 'BERSEDIA'}, {w: 'KELUAR', s: 'a'}],
    sub: 'Kedutaan nasihatkan rakyat Malaysia di Yaman bersiap, selagi ada penerbangan komersial',
    hero: {
      kind: 'map',
      pose: {lat: 16.114, lon: 48.89, alt: 300, tilt: 20, head: 0},
      hl: {ym_close: 1},
      marks: [
        {lat: TARIM[0], lon: TARIM[1], label: 'Tarim', sub: 'HADRAMAUT', side: 'right'},
        {lat: SYJ[0], lon: SYJ[1], label: 'Seiyun', sub: 'LAPANGAN TERBANG', side: 'left'},
      ],
    },
  },
  dur: DUR,
  date: '01//NOV//2026',
  tag: 'TERKINI',
  headSize: 64,
  head: [
    [{w: 'Rakyat Malaysia di Yaman', s: 'b'}],
    [{w: 'dinasihat bersedia keluar,', s: 'a'}],
    [{w: 'selagi ada penerbangan', s: 'b'}],
  ],
  brief: 'Kedutaan Malaysia di Muscat: buat persiapan segera. Dilapor Bernama, 1 Nov.',
  pill: 'Bernama',
  sources: ['bernama.com (Kedutaan Malaysia, 15 Sep, 1 Nov)', 'reuters.com (21 Okt, 28 Okt)', 'thestar.com.my (14 Apr 2015)'],
  barcode: ['PAKSI\\RADAR', '01.11.2026', 'TARIM'],
  // Sentinel-2 cloudless 2016, EOX, CC BY 4.0; relief from AWS terrarium; Hadramaut from geoBoundaries YEM ADM1 (ODbL)
  patches: [
    WORLD,
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_yemen.png'},
    {tex: 'ym_region.jpg', box: [42.5, 11.5, 56.0, 21.5], maskA: 'ym_region_yem.png', maskB: 'ym_region_omn.png'},
    {tex: 'ym_mid.jpg', box: [46.8, 14.6, 51.2, 17.6], maskA: 'ym_mid_hd.png'}, // z10, keeps the moves between Tarim and the wide views sharp
    {tex: 'ym_wide.jpg', box: [48.0, 15.3, 49.8, 16.7], height: 'ym_wide_h.png', reliefKm: 4, maskA: 'ym_wide_hd.png', show: 'ym_close'},
    {tex: 'ym_tarim.jpg', box: [48.6, 15.85, 49.2, 16.2], height: 'ym_tarim_h.png', reliefKm: 4, maskA: 'ym_tarim_hd.png', show: 'ym_close'},
  ],
  // calm intro: still under the seal, one 2.5 s dive, still under the pin, then long moves between beats (each ≥ 2.6 s)
  cam: [
    {t: 0, ...OPEN},
    {t: 2.8, ...OPEN},
    {t: 5.3, ...VIEW},
    {t: NOTICE[1], lat: 16.07, lon: 48.97, alt: 54, tilt: 30, head: 8},
    {t: WHY[0] + MOVE, ...WHY_VIEW},
    {t: WHY[1], ...WHY_VIEW, lat: 14.32, alt: 3060},
    {t: AIR[0] + MOVE, ...AIR_VIEW},
    {t: AIR[1], ...AIR_VIEW, lon: 48.855, alt: 222},
    {t: LAND[0] + MOVE, ...LAND_VIEW},
    {t: LAND[1], ...LAND_VIEW, lon: 51.6, alt: 3680},
    {t: CARD_END, lat: 16.6, lon: 50.2, alt: 2600, tilt: 4, head: 0},
    {t: DUR, lat: 16.6, lon: 50.0, alt: 2700, tilt: 4, head: 0},
  ],
  fillAlt: [30, 6000],
  hl: (() => {
    const yem = (t: number) => 0.45 * span(t, 0.2, NOTICE[0] + 0.4, 0.4) + 0.18 * span(t, CARD_END, DUR, 0.4);
    const omn = (t: number) => 0.4 * span(t, LAND[0] + MOVE, LAND[1], 0.4);
    return {
      'me_yemen.png': yem,
      'ym_region_yem.png': yem,
      'ym_region_omn.png': omn,
      'ym_mid_hd.png': yem,
      'ym_wide_hd.png': yem,
      'ym_tarim_hd.png': yem,
      // the relief patches only while the camera is low: seen from high up their lifted edges read as walls
      ym_close: (t: number) => prog(t, 3.5, 4.3) * (1 - prog(t, WHY[0], WHY[0] + 0.6)) + prog(t, AIR[0] + MOVE - 1.0, AIR[0] + MOVE - 0.2) * (1 - prog(t, LAND[0], LAND[0] + 0.6)),
    };
  })(),
  seals: [
    {place: 'Yaman', from: 0.15, to: 2.75, style: 'fill'},
    {place: 'Oman', from: LAND[0] + MOVE + 0.4, to: LAND[1], lat: 18.9, lon: 53.2, size: 150}, // Dhofar, north of the route
  ],
  badges: [],
  pins: [
    {lat: TARIM[0], lon: TARIM[1], from: 4.6, to: 6.8, label: 'Tarim', sub: 'HADRAMAUT', tone: 'amber', side: 'right', icon: emblem('Yaman').file},
    // Tarim stays pinned from the dive to the end of the land route, so no camera move shows only terrain (moveRule)
    {lat: TARIM[0], lon: TARIM[1], from: NOTICE[1] - 0.2, to: LAND[1], label: 'Tarim', tone: 'amber', side: 'left'},
    {lat: TAIZ[0], lon: TAIZ[1], from: WHY[0] + MOVE + 0.3, to: WHY[1], label: 'Taiz', sub: 'FOTO, 20 OKT', tone: 'ink', side: 'right'},
    {lat: ADEN[0], lon: ADEN[1], from: WHY[0] + MOVE + 0.6, to: WHY[1], label: 'Aden', sub: '28 OKT: DISERANG, PENERBANGAN DIHENTIKAN', tone: 'ink', side: 'right'},
    {lat: SYJ[0], lon: SYJ[1], from: AIR[0] + MOVE + 0.3, to: AIR[1], label: 'Seiyun', sub: 'LAPANGAN TERBANG', tone: 'ink', side: 'left'},
    {lat: BORDER[0], lon: BORDER[1], from: ROUTE_LAND[1] - 0.4, to: LAND[1], label: 'Sempadan Oman', tone: 'ink', side: 'left'},
    {lat: SALALAH[0], lon: SALALAH[1], from: ROUTE_LAND[1], to: LAND[1], label: 'Salalah', sub: 'OMAN', tone: 'amber', side: 'right'},
  ],
  flights: [
    // Illustrative: a departure climbing out of Seiyun to the north-west (no specific flight or destination implied).
    {path: [SYJ, [16.25, 48.55], [16.6, 48.25]], from: TAKEOFF[0], to: TAKEOFF[1], hero: true},
  ],
  locator: LOC,
  overlay: Overlay,
  hits: [LATER_AT],
  card: {
    from: CARD,
    to: CARD_END,
    credit: 'SUMBER: KEDUTAAN MALAYSIA DI MUSCAT VIA BERNAMA (15 SEP, 1 NOV); REUTERS (21, 28 OKT); THE STAR (14 APR 2015). FOTO AP VIA BERNAMA. JARAK: KIRAAN PAKSI (OSRM). PESAWAT, BAS DAN LALUAN 2015: ILUSTRASI',
    Body: YamanCard,
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'whoosh', vol: 0.3},
    {at: 4.6, sfx: 'ping', vol: 0.32},
    {at: NOTICE[0], sfx: 'whoosh', vol: 0.32},
    {at: NOTICE[0] + 0.4, sfx: 'type', vol: 0.26},
    {at: LATER_AT, sfx: 'stamp', vol: 0.42},
    {at: WHY[0], sfx: 'whoosh', vol: 0.32},
    {at: WHY[0] + MOVE + 0.2, sfx: 'scan', vol: 0.24},
    {at: WHY[0] + MOVE + 0.6, sfx: 'blip', vol: 0.22},
    {at: AIR[0], sfx: 'whoosh', vol: 0.32},
    {at: ROUTE_AIR[0], sfx: 'type', vol: 0.24},
    {at: TAKEOFF[0], sfx: 'flyby', vol: 0.5},
    {at: LAND[0], sfx: 'whoosh', vol: 0.32},
    {at: ROUTE_LAND[0], sfx: 'scan', vol: 0.24},
    {at: ROUTE_LAND[1], sfx: 'ping', vol: 0.3},
    {at: BUSES_AT, sfx: 'passby', vol: 0.34},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarYaman = makeRadar(yaman);
