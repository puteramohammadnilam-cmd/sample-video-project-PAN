// RADAR, 12 Nov 2026: teachers' union KONGRES (president Mohamad Zapawi Mamat, statement Wed 11 Nov, Sinar 12 Nov) asks that the
// RM120-a-month allowance (ETPS) for senior subject teachers (GKMP) be kept. Background, KPM statement 3 Nov (DBP, FMT 4 Nov): the
// regrading of secondary schools from 11 Jan 2026 moved 626 schools from Gred A to B; only GKMP in Gred A schools qualify under SSPA;
// KPM appealed to JPA on 13 Aug, JPA's letter of 23 Sep said the appeal "tidak dapat dipertimbangkan"; ETPS stops from Nov 2026
// for 2,504 GKMP, who must repay what they got ("secara berhemah", no amount given); 1,356 get arrears from 2027.
// Facts: research/radar_gkmp_facts.md.
// Open: whole Putrajaya with the orbit seal, dive to Presint 1 where KPM and JPA sit 1.1 km apart (mission full). KPM's appeal
// letter goes to JPA (13 Ogos), the reply comes back (23 Sep) and the stamp reads JPA's exact words. Then the illustrated payslip
// (hero), then KONGRES's own words with Zapawi's photo, then known/unknown. Cover A (the post before was B). Kit: stealth (policy).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Slip, SlipState} from './gkmp/Slip';
import DIVE from './gkmp/dive.json';

type LL = [number, number];
const KPM: LL = [2.94246, 101.7082]; // Kementerian Pendidikan, Blok E8, Kompleks E, Presint 1 (OSM / Nominatim)
const JPA: LL = [2.93654, 101.70067]; // Jabatan Perkhidmatan Awam, Kompleks C, Presint 1 (OSM / Nominatim); 1.07 km from KPM
const MID: LL = [(KPM[0] + JPA[0]) / 2, (KPM[1] + JPA[1]) / 2];
const OPEN = stateView('Putrajaya');
const LANDED = {lat: MID[0] - 0.0008, lon: MID[1], alt: 8, tilt: 0, head: 0}; // KPM upper right (y ~435), JPA lower left (y ~715); the KPM strip under JPA ends above y 1030

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule), so every beat is cut to its reading time and no more.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Putrajaya view (calm intro)
const LAND = DIVE_FROM + 2.45; // 70 km to 8 km: 0.75 · ln(8.7) = 1.6 s, slow-camera floor 2.4 s (2.45 clears float error)
const OUT: [number, number] = [LAND + 1.2, LAND + 2.2]; // KPM's appeal letter travels to JPA; pins still 1.2 s first (calm)
const BACK: [number, number] = [LAND + 2.35, LAND + 3.35]; // JPA's reply travels back
const STAMP_AT = BACK[1] + 0.1;
const MAP_END = STAMP_AT + 1.9; // KPM's own words on the screenshot strip: 3 marked words, held still
const SLIP_FROM = MAP_END + 0.1;
const SLIP_S = 5.5; // 16 words on the slip at about 3 words/s
const QUOTE_FROM = SLIP_FROM + SLIP_S + 0.1;
const QUOTE_S = 4.3; // kicker, name, 7-word quote
const SUM_FROM = QUOTE_FROM + QUOTE_S + 0.1;

const ASK = 'Apa patut jadi asas elaun guru kanan?'; // user's pick, 12 Nov
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Hanya guru kanan sekolah Gred A layak, kata KPM.', src: 'KENYATAAN KPM, 3 NOV'}], // the question's premise: grade vs duties
  unknown: ['Jumlah bayaran balik setiap guru.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- the appeal letter: KPM to JPA (13 Ogos), the reply back (23 Sep), then KPM's own sentence ----------
// Real artifact: KPM's 3 Nov statement as printed by Dewan Masyarakat (DBP), headless-Edge screenshot at 2x, the two lines that
// end the appeal paragraph re-composed into one strip (public/radar/gkmp/kpm_line.png, 526x150). Marks sit on the real words.
const SHOT_W = 600;
const SHOT_K = SHOT_W / 526;
const MARKS: [number, number, number, number][] = [
  [318, 20, 494, 70], // tidak dapat
  [32, 80, 298, 130], // dipertimbangkan
];
const Shot: React.FC<{x: number; y: number; k: number; mark: number}> = ({x, y, k, mark}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `translateY(${(1 - k) * 16}px) rotate(-1deg)`}}>
    <div style={{display: 'inline-block', background: 'rgba(5,5,5,0.86)', padding: '3px 10px', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>TANGKAPAN SKRIN, KENYATAAN KPM 3 NOV</div>
    <div style={{position: 'relative', width: SHOT_W, height: 150 * SHOT_K, marginTop: 6, boxShadow: '0 16px 32px rgba(0,0,0,0.7)', outline: `3px solid ${INK}`}}>
      {/* marks under the text: the strip is the page's own ink on transparency (kpm_line_ink.png), over the page's white */}
      <div style={{position: 'absolute', inset: 0, background: '#fff'}} />
      {MARKS.map(([x0, y0, x1, y1], i) => (
        <div key={i} style={{position: 'absolute', left: (x0 - 8) * SHOT_K, top: (y0 + 2) * SHOT_K, width: (x1 - x0 + 16) * SHOT_K, height: (y1 - y0 - 2) * SHOT_K, background: AMBER, transformOrigin: 'left', transform: `scaleX(${Math.max(0, Math.min(1, mark * 2 - i))})`}} />
      ))}
      <Img src={staticFile('radar/gkmp/kpm_line_ink.png')} style={{position: 'absolute', inset: 0, width: SHOT_W}} />
    </div>
  </div>
);
const Envelope: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <svg width={64} height={46} viewBox="0 0 64 46" style={{position: 'absolute', left: x - 32, top: y - 23, opacity: k, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.7))'}}>
    <rect x={2} y={2} width={60} height={42} fill="#F2F0E8" stroke="#050505" strokeWidth={3} />
    <path d="M2 2 L32 26 L62 2" fill="none" stroke="#050505" strokeWidth={3} />
  </svg>
);
// notes sit beside the line's midpoint, on the side away from both pin labels (KPM's label is left of KPM, JPA's right of JPA)
const Note: React.FC<{x: number; y: number; k: number; text: string}> = ({x, y, k, text}) => (
  <div style={{position: 'absolute', left: x + 46, top: y + 18, opacity: k, transform: `translateY(${(1 - k) * 8}px)`}}>
    <span style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, padding: '4px 12px', whiteSpace: 'nowrap'}}>{text}</span>
  </div>
);
const Letters: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, OUT[0] - 0.3, MAP_END) * (1 - cover);
  if (k <= 0) return null;
  const a = proj(KPM[0], KPM[1]);
  const b = proj(JPA[0], JPA[1]);
  const go = prog(t, OUT[0], OUT[1], ARRIVE);
  const back = prog(t, BACK[0], BACK[1], ARRIVE);
  const out = t < BACK[0];
  const u = out ? go : 1 - back;
  const x = a.x + (b.x - a.x) * u;
  const y = a.y + (b.y - a.y) * u;
  const stamp = prog(t, STAMP_AT, STAMP_AT + 0.22, ARRIVE);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * go} y2={a.y + (b.y - a.y) * go} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
      </svg>
      <Envelope x={x} y={y} k={out ? prog(t, OUT[0] - 0.2, OUT[0], ARRIVE) : 1 - prog(t, STAMP_AT - 0.1, STAMP_AT + 0.2, LEAVE)} />
      <Note x={mx} y={my} k={life(t, OUT[0] - 0.25, BACK[0], 0.25, 0.15)} text="RAYUAN KPM, 13 OGOS" />
      <Note x={mx} y={my} k={life(t, BACK[0], MAP_END, 0.25, 0.3)} text="JAWAPAN JPA, 23 SEP" />
      {stamp > 0 ? <Shot x={130} y={b.y + 84} k={stamp} mark={prog(t, STAMP_AT + 0.35, STAMP_AT + 0.85, ARRIVE)} /> : null}
    </div>
  );
};

// ---------- hero: the payslip (ILUSTRASI) ----------
const slipAt = (s: number): SlipState => ({
  r1: prog(s, 0.25, 0.5, ARRIVE),
  stamp: prog(s, 0.75, 0.97, ARRIVE),
  r2: prog(s, 1.5, 1.75, ARRIVE),
  strike: prog(s, 1.95, 2.35, ARRIVE),
  stop: prog(s, 2.45, 2.7, ARRIVE),
  r3: prog(s, 3.1, 3.35, ARRIVE),
  mark: prog(s, 3.3, 3.65, ARRIVE),
  unknown: prog(s, 3.75, 4.0, ARRIVE),
});
const SlipBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SLIP_FROM, SLIP_FROM + SLIP_S, 0.3, 0.3);
  if (k <= 0) return null;
  const s = t - SLIP_FROM;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', left: 150, top: 500, opacity: k, transform: `translateY(${(1 - prog(s, 0, 0.35, ARRIVE)) * 30}px) rotate(-1.5deg)`}}>
        <Slip {...slipAt(s)} />
      </div>
    </>
  );
};

// ---------- KONGRES's own words, with Zapawi's photo (Sinar Harian) ----------
const QUOTE_WORDS = ['Perubahan', 'kategori', 'sekolah', 'tidak', 'semestinya', 'mengurangkan', 'tanggungjawab…']; // his sentence goes on ("komitmen dan beban tugas"), so the cut is marked
const Quote: React.FC<{t: number}> = ({t}) => {
  const k = life(t, QUOTE_FROM, QUOTE_FROM + QUOTE_S, 0.3, 0.3);
  if (k <= 0) return null;
  const s = t - QUOTE_FROM;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.88)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 420, width: 818, opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL}}>KENYATAAN KONGRES, 11 NOV</div>
        <div style={{display: 'flex', gap: 28, alignItems: 'center', marginTop: 22}}>
          <div style={{width: 182, height: 252, outline: `3px solid ${INK}`, overflow: 'hidden', flex: 'none', opacity: prog(s, 0.2, 0.5, ARRIVE)}}>
            <Img src={staticFile('radar/gkmp/zapawi.jpg')} style={{width: 182, height: 252, objectFit: 'cover'}} />
          </div>
          <div style={{opacity: prog(s, 0.4, 0.7, ARRIVE)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK}}>Mohamad Zapawi Mamat</div>
            <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: AMBER, letterSpacing: 1}}>PRESIDEN KONGRES</div>
          </div>
        </div>
        <div style={{marginTop: 34, fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.12, letterSpacing: -0.5, color: INK}}>
          “
          {QUOTE_WORDS.map((w, i) => {
            const on = prog(s, 0.5 + i * 0.2, 0.7 + i * 0.2, ARRIVE); // quote read along: done by 1.9 s, then 2.7 s held
            return (
              <span key={w} style={{opacity: 0.15 + 0.85 * on, color: w.startsWith('tanggungjawab') && on > 0.5 ? AMBER : INK}}>
                {w}
                {i < QUOTE_WORDS.length - 1 ? ' ' : ''}
              </span>
            );
          })}
          ”
        </div>
        <div style={{marginTop: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 2.0, 2.3, ARRIVE)}}>FOTO: SINAR HARIAN</div>
      </div>
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <Letters {...p} />;
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <SlipBeat t={t} />
    <Quote t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, MAP_END, SUM_FROM, 36, 30); // still under the letters, then a slow orbit under the slip and the quote
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const gkmp: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 140},
  label: {series: 'RADAR', topic: 'Gaji'},
  coverCard: {
    layout: 'A',
    kicker: 'KESATUAN GURU, 11 NOV',
    big: [{w: '2,504 GURU KANAN', s: 'b'}, {w: 'BAYAR BALIK ELAUN', s: 'a'}],
    bigSize: 112,
    sub: 'RM120 sebulan. Sekolah mereka turun ke Gred B.',
    hero: {kind: 'image', src: 'radar/gkmp/cover_slip.png', w: 700, top: 500}, // cropped slip: under the series tag (ends y 450), above the kicker (y 969)
  },
  dur: DUR,
  date: '12//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '2,504 guru kanan', s: 'b'}],
    [{w: 'hilang elaun RM120', s: 'a'}],
    [{w: 'kerana sekolah turun gred.', s: 'b'}],
  ],
  brief: 'Kesatuan guru KONGRES rayu ia dikekalkan. Yang sudah diterima perlu dibayar balik.',
  pill: 'KPM',
  sources: ['sinarharian.com.my (KONGRES, 12 Nov, 10.50 pg)', 'dewanmasyarakat.jendeladbp.my (KPM, 4 Nov)', 'freemalaysiatoday.com (4 Nov, 5.23 ptg)'],
  barcode: ['PAKSI\\RADAR', '12.11.2026', 'PRESINT 1, PUTRAJAYA'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: MID, land: LAND, place: 'KPM DAN JPA', region: 'PRESINT 1, PUTRAJAYA', time: 'RAYUAN 13 OGOS, JAWAPAN 23 SEP'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: MAP_END, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.12},
  ],
  seals: [{place: 'Putrajaya', from: 0.15, to: 2.75, style: 'orbit', tag: 'KPM DAN JPA'}],
  badges: [],
  pins: [
    {lat: KPM[0], lon: KPM[1], from: LAND - 0.3, to: MAP_END, label: 'KPM', sub: 'KEMENTERIAN PENDIDIKAN', tone: 'amber', side: 'left'},
    {lat: JPA[0], lon: JPA[1], from: LAND - 0.3, to: MAP_END, label: 'JPA', sub: 'JABATAN PERKHIDMATAN AWAM', tone: 'amber', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'PUTRAJAYA', at: 0.3},
      {name: 'PRESINT 1', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: MID, km: 1.6, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KPM 3 NOV (DEWAN MASYARAKAT, FMT; TANGKAPAN SKRIN DEWAN MASYARAKAT), KENYATAAN KONGRES 11 NOV (SINAR HARIAN). FOTO: SINAR HARIAN. SLIP GAJI: ILUSTRASI. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: OUT[0], sfx: 'paper_slide', vol: 0.26},
    {at: BACK[0], sfx: 'paper_slide', vol: 0.26},
    {at: STAMP_AT, sfx: 'paper_slide', vol: 0.28},
    {at: STAMP_AT + 0.35, sfx: 'scan', vol: 0.26},
    {at: SLIP_FROM, sfx: 'cut', vol: 0.26},
    {at: SLIP_FROM + 0.75, sfx: 'stamp', vol: 0.3},
    {at: SLIP_FROM + 1.95, sfx: 'tick', vol: 0.24},
    {at: SLIP_FROM + 3.3, sfx: 'tick', vol: 0.24},
    {at: QUOTE_FROM, sfx: 'cut', vol: 0.26},
  ],
};

export const RadarGkmp = makeRadar(gkmp);
