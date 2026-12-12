// RADAR, 14 Nov 2026: Johor Menteri Besar Onn Hafiz Ghazi, after visiting Hospital Pasir Gudang (HPG) (Sinar Harian, 13 Nov,
// 10.19 pm; Bernama 10.44 pm cites his Facebook post): as of 6 Nov, 1,276 of the 2,271 posts allocated are filled, 56%; nurses
// 40%, medical specialists 39%; 239 of 304 beds (79%) operating as of 1 Nov; the operating schedule reaches all 304 beds by
// March 2027. HPG opened in stages on 1 Aug 2025 (handed to KKM 29 Jun 2025), cost RM375.5 juta (Sinar).
// Nurse counts: Johor health exco Ling Tian Soon, 5 Nov (The Star, RTM): 343 nurse posts filled of 856, 513 vacant; doctors
// 197 filled, nine vacant (206 = the medical officer posts in KKM's August statement).
// KKM's targets: Health Minister Dzulkefly Ahmad's statement of 14 Aug 2026 (Bernama via FMT): staff fill 48% then, 66% targeted
// "menjelang September ini", full operating capacity of 304 beds and 16 delivery rooms in December 2026.
// Off screen on purpose: Ling's "52% ketika ini" (5 Nov, a day before the MB's 56% as of 6 Nov), The Star's "157 beds across
// nine wards" (5 Nov, against 239 as of 1 Nov) and its wording of 40% as a "shortfall" (343 / 856 is the share filled).
// No KKM reply to the November figures was found by 14 Nov. Facts: research/radar_hpg_facts.md.
// Open: whole Johor with the orbit seal, dive to the hospital (mission full). Real artifact: the visit photo (via Sinar).
// Hero: ten giant figures standing on the hospital's own car park, filled = posts filled, dashed = vacant, the camera
// orbiting; then KKM's August targets against November. Summary: known. Cover B (the post before was A). Kit: stealth (policy).
// Length: 46 s, over the 30 s RADAR cap with the user's OK (14 Nov: "about 40 s" so the KKM targets and the doctor line fit;
// every beat then got its reading time at 3 words a second, which adds up to 46).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Building, FigureRow, LL, RowTag, levelOf, offset} from './hpg/Staff';
import {INK, LBL, TargetBar, TargetRail, X0, kick, rise, said} from './hpg/Targets';
import DIVE from './hpg/dive.json';
import GEO from './hpg/geo.json';

const HOSP: LL = [1.51473, 103.86149]; // centre of the hospital block (OSM way 1377740865)
const HSI: LL = [1.54784, 103.7908]; // Hospital Sultan Ismail (OSM / Nominatim), 8.7 km from HPG
const AIM: LL = [1.5156, 103.8613]; // camera target, north of the block: block and row sit below the lines on screen
const ROW_C: LL = [1.51279, 103.8613]; // the row stands on the car park south of the block
const ROW: LL[] = Array.from({length: 10}, (_, i) => offset(ROW_C, (i - 4.5) * 66, 0)); // 66 m apart: figures are 62 m wide
const OUTLINE = GEO.building as LL[];
const OPEN = stateView('Johor');
const LANDED = {lat: AIM[0], lon: AIM[1], alt: 3, tilt: 0, head: 0};

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Johor view (calm intro)
const LAND = DIVE_FROM + 4.5; // 1,092 km to 3 km is 364x: 0.75 · ln = 4.4 s
const PHOTO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then; the pin holds on a still map
const PHOTO_S = 5.4; // kicker 6, line 8 words
const ROW_FROM = PHOTO_FROM + PHOTO_S;
const NURSE_S = 4.4; // kicker 1, line 5, the count 3, tag 2 words (the source chip is attribution)
const PAKAR_AT = ROW_FROM + NURSE_S;
const PAKAR_S = 3.4; // kicker 2, line 5, tag 2 words
const DOC_AT = PAKAR_AT + PAKAR_S;
const DOC_S = 4.2; // kicker 3, line 5, tag 2 words
const BAR_FROM = DOC_AT + DOC_S;
const BAR_S = 5.4; // kicker 4, line 5, three chart labels of 2 to 3 words
const RAIL_FROM = BAR_FROM + BAR_S;
const RAIL_S = 5.6; // kicker 5, two flags of 4 words, the 3-month gap
const SUM_FROM = RAIL_FROM + RAIL_S;

const ASK = 'Siapa patut pastikan hospital baru cukup kakitangan sebelum dibuka?'; // user's pick, 14 Nov
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '239 daripada 304 katil sudah beroperasi.', src: 'MENTERI BESAR JOHOR, SETAKAT 1 NOV'}],
  unknown: ['Jawapan KKM kepada angka terbaru ini.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 0.3;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const chip: React.CSSProperties = {...kick, fontSize: 22, display: 'inline-block', marginTop: 14, padding: '3px 10px', background: 'rgba(5,5,5,0.8)'};

// ---------- hero: ten figures on the hospital's car park ----------
const NURSE = 0.4; // Menteri Besar: 40%; the exco's count is 343 of 856 (40.1%)
const PAKAR = 0.39; // Menteri Besar: 39%
const DOCTOR = 197 / 206; // exco, 5 Nov
const FILLED = 4; // figures that drop in: the four filled tenths of the nurse posts
const DROP_GAP = 0.2;
const DROP_S = 0.5;
const dropAt = (i: number) => ROW_FROM + 0.3 + i * DROP_GAP;
const fillStep = (i: number) => Math.max(0, i - FILLED) * 0.16; // the doctor share fills the vacant figures one after another
const rowAt = (t: number) => ({
  levels: ROW.map((_, i) => {
    const toPakar = prog(t, PAKAR_AT + 0.25, PAKAR_AT + 0.85, CAMERA);
    const toDoctor = prog(t, DOC_AT + 0.3 + fillStep(i), DOC_AT + 0.7 + fillStep(i), CAMERA);
    return levelOf(NURSE, i) + (levelOf(PAKAR, i) - levelOf(NURSE, i)) * toPakar + (levelOf(DOCTOR, i) - levelOf(PAKAR, i)) * toDoctor;
  }),
  fall: ROW.map((_, i) => (i < FILLED ? prog(t, dropAt(i), dropAt(i) + DROP_S) : 1)),
  on: ROW.map((_, i) => (i < FILLED ? prog(t, dropAt(i), dropAt(i) + 0.15) : prog(t, dropAt(FILLED) + 0.45 + (i - FILLED) * 0.08, dropAt(FILLED) + 0.75 + (i - FILLED) * 0.08, ARRIVE))),
});
const TAG_AT = dropAt(FILLED) + 1.1;

const Over: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, LAND + 0.2, BAR_FROM + 0.1, 0.5, 0.35) * (1 - cover);
  if (k <= 0) return null;
  const rowK = life(t, ROW_FROM, BAR_FROM + 0.1, 0.2, 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Building proj={proj} outline={OUTLINE} lift={prog(t, PHOTO_FROM + 0.4, ROW_FROM - 0.4, CAMERA)} heightM={38} k={1} name="HOSPITAL PASIR GUDANG" nameK={life(t, ROW_FROM + 0.2, BAR_FROM, 0.3, 0.3)} />
      <FigureRow proj={proj} at={ROW} {...rowAt(t)} k={rowK} id="hpgfig" />
      <RowTag proj={proj} at={ROW} from={FILLED} to={9} text="513 KOSONG" k={life(t, TAG_AT, PAKAR_AT, 0.3, 0.2) * rowK} />
      <RowTag proj={proj} at={ROW} from={FILLED} to={9} text="61% KOSONG" k={life(t, PAKAR_AT + 0.5, DOC_AT, 0.3, 0.2) * rowK} />
      <RowTag proj={proj} at={ROW} from={9} to={9} text="9 KOSONG" k={life(t, DOC_AT + 1.7, BAR_FROM, 0.3, 0.25) * rowK} />
    </div>
  );
};

// ---------- real artifact: the visit photo (Sinar Harian, 13 Nov), with the headline count ----------
const PHOTO_W = 600;
const PHOTO_H = 402; // 1000 x 670 source
const PHOTO_TOP = 566;
const Photo: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO_FROM, ROW_FROM, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - PHOTO_FROM;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick}}>KATA MENTERI BESAR JOHOR, ONN HAFIZ</div>
      <div style={{position: 'absolute', left: X0, top: 440, width: 800, ...said(44), ...rise(prog(s, 0.5, 0.85, ARRIVE))}}>
        Setakat 6 November, <span style={{color: AMBER}}>1,276 daripada 2,271</span> jawatan diisi.
      </div>
      <div style={{position: 'absolute', left: X0, top: PHOTO_TOP, width: PHOTO_W, height: PHOTO_H, overflow: 'hidden', outline: `3px solid ${INK}`, boxShadow: '0 18px 36px rgba(0,0,0,0.7)', transform: `translateY(${(1 - prog(s, 0, 0.4, ARRIVE)) * 26}px) rotate(-1deg)`}}>
        <Img src={staticFile('radar/hpg/onn_visit.jpg')} style={{width: PHOTO_W, height: PHOTO_H, transformOrigin: '52% 30%', transform: `scale(${1 + 0.07 * prog(s, 0, PHOTO_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: PHOTO_TOP + PHOTO_H + 14, ...kick, fontSize: 22}}>FOTO: LAWATAN KE HOSPITAL ITU, VIA SINAR HARIAN</div>
    </div>
  );
};

// ---------- the lines over the row (y 410 to 610, above the figures) ----------
const Line: React.FC<{k: number; label: string; note?: string; children: React.ReactNode}> = ({k, label, note, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: X0, top: 410, width: 800, opacity: k}}>
      <div style={kick}>{label}</div>
      <div style={{marginTop: 12, ...said(48), ...rise(k)}}>{children}</div>
      {note ? <div style={chip}>{note}</div> : null}
    </div>
  ) : null;
const Lines: React.FC<{t: number}> = ({t}) => (
  <>
    <Line k={life(t, ROW_FROM + 0.1, PAKAR_AT, 0.35, 0.25)} label="JURURAWAT" note="343 DARIPADA 856, KATA EXCO KESIHATAN JOHOR (5 NOV)">
      <span style={{color: AMBER}}>4 daripada 10</span> jawatan diisi.
    </Line>
    <Line k={life(t, PAKAR_AT + 0.05, DOC_AT, 0.35, 0.25)} label="PAKAR PERUBATAN">
      Pakar pun hampir sama: <span style={{color: AMBER}}>39%.</span>
    </Line>
    <Line k={life(t, DOC_AT + 0.05, BAR_FROM, 0.35, 0.3)} label="DOKTOR (PEGAWAI PERUBATAN)" note="KATA EXCO KESIHATAN JOHOR, 5 NOV">
      Hampir cukup: <span style={{color: AMBER, whiteSpace: 'nowrap'}}>197 daripada 206.</span>
    </Line>
  </>
);

const Top: React.FC<OverlayProps> = ({t}) => {
  const full = Math.max(life(t, PHOTO_FROM, ROW_FROM, 0.4, 0.4), life(t, BAR_FROM, SUM_FROM, 0.4, 0.35)); // photo and target panels
  const head = life(t, ROW_FROM - 0.2, BAR_FROM + 0.2, 0.4, 0.3); // only the top band, so the row stays on the open map
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 660, background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 0px, rgba(5,5,5,0.86) 570px, rgba(5,5,5,0) 660px)', opacity: head}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: full}} />
      <Photo t={t} />
      <Lines t={t} />
      <TargetBar s={t - BAR_FROM} k={life(t, BAR_FROM, RAIL_FROM, 0.35, 0.25)} />
      <TargetRail s={t - RAIL_FROM} k={life(t, RAIL_FROM + 0.05, SUM_FROM, 0.35, 0.3)} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.8, DIVE_FROM + 2.6, LEAVE));
// the camera tips over behind the photo, then drifts round the row, then keeps turning under the panels (no static frame)
const TIP = orbit(LANDED, PHOTO_FROM, ROW_FROM, -10, 54);
const ROUND = orbit(TIP[TIP.length - 1], ROW_FROM, BAR_FROM, 16, 56);
const ROUND_END = ROUND[ROUND.length - 1];

export const hpg: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 146},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'B',
    kicker: 'KATA MENTERI BESAR JOHOR',
    big: [{w: 'HOSPITAL PASIR GUDANG:', s: 'b'}, {w: '56% JAWATAN DIISI', s: 'a'}],
    bigSize: 104,
    sub: 'Jururawat 40%. Pakar 39%. Dibuka sejak Ogos 2025.',
    hero: {kind: 'image', src: 'radar/hpg/onn_visit.jpg', w: 800, top: 850}, // ends y 1386, above the series tag (top 1400)
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Hospital Pasir Gudang:', s: 'b'}],
    [{w: 'baru 56% jawatan diisi,', s: 'a'}],
    [{w: '15 bulan selepas dibuka.', s: 'b'}],
  ],
  brief: 'Jururawat 40%, pakar 39%, kata Menteri Besar Johor. Hospital RM375.5 juta ini dibuka Ogos 2025.',
  pill: 'KKM',
  sources: ['sinarharian.com.my (13 Nov, 10.19 mlm)', 'bernama.com (13 Nov, 10.44 mlm)', 'thestar.com.my (5 Nov, 5.53 ptg)', 'freemalaysiatoday.com (Bernama, 14 Ogos)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'PASIR GUDANG, JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: HOSP, land: LAND, place: 'HOSPITAL PASIR GUDANG', region: 'BANDAR SERI ALAM, JOHOR', time: 'DIBUKA 1 OGOS 2025'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PHOTO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: SUM_FROM, head: (ROUND_END.head ?? 0) + 12, tilt: 50},
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 20, tilt: 46, alt: ROUND_END.alt * 1.12},
  ],
  seals: [{place: 'Johor', from: 0.15, to: 2.75, style: 'orbit', tag: 'HOSPITAL PASIR GUDANG'}],
  badges: [],
  pins: [{lat: HOSP[0], lon: HOSP[1], from: LAND - 0.3, to: PHOTO_FROM - 0.05, label: 'Hospital Pasir Gudang', sub: 'BANDAR SERI ALAM, JOHOR', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'PASIR GUDANG', at: DIVE_FROM + 1.6},
      {name: 'BANDAR SERI ALAM', at: DIVE_FROM + 3.0},
    ],
    anchors: [{name: 'HOSPITAL SULTAN ISMAIL', at: HSI, from: DIVE_FROM + 1.8, to: LAND - 0.5, dist: 'KIRA-KIRA 9 KM', origin: {at: HOSP, from: DIVE_FROM + 2.3}}],
    box: {at: HOSP, km: 0.7, from: 0.4, to: LAND + 0.4},
    until: PHOTO_FROM,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SINAR HARIAN, BERNAMA (13 NOV); THE STAR, RTM (5 NOV); KENYATAAN MENTERI KESIHATAN 14 OGOS (BERNAMA VIA FMT). FOTO VIA SINAR HARIAN. BENTUK BANGUNAN: OPENSTREETMAP. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: PHOTO_FROM, sfx: 'cut', vol: 0.28},
    ...Array.from({length: FILLED}, (_, i) => ({at: dropAt(i) + DROP_S - 0.05, sfx: 'impact', vol: 0.2})),
    {at: TAG_AT, sfx: 'tick', vol: 0.26},
    {at: PAKAR_AT + 0.25, sfx: 'tick', vol: 0.24},
    {at: DOC_AT + 0.3, sfx: 'tally', vol: 0.24},
    {at: BAR_FROM, sfx: 'cut', vol: 0.26},
    {at: BAR_FROM + 1.5, sfx: 'counter_roll', vol: 0.22},
    {at: RAIL_FROM + 0.05, sfx: 'cut', vol: 0.24},
    {at: RAIL_FROM + 1.9, sfx: 'whoosh', vol: 0.2},
  ],
};

export const RadarHpg = makeRadar(hpg);
