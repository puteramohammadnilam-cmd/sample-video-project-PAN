// RADAR LITE BERITA (user, 6-7 Dis 2026): "exactly like Netwatch Global but zoomed in a bit and rolled around the territory of
// the country; a state story zooms in to the state; title + full summary in one paragraph; end without a question; no
// 'illustration' disclosures, just citations". Map + seal + pins + the text block only, so nothing on screen needs a label.
// Shape: frame 0 the globe is already falling from space (speed blur), lands tilted on the country at 3 s, then the camera
// orbits the country (heading ~40 deg, slow zoom: a wider sweep swings the land out of the map band above the text). State stories go straight on into the state, then orbit it.
// Text: title (head) + ONE summary paragraph (brief, shown sentence by sentence: engine liteBlocks), then the sources; that is the end (engine `lite`).
// v3 (Fable, 7 Dis 2026): Malaysia lit by ~1 s, a second beat mid-story (liteStat beside the pin), pin subs 30 px, title 72 px.
// Samples on recycled posts: L1 negara (gaji tahunan, FMT 3 Dis), L2 negeri (banjir Perak, JKM 6 Dis).
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {CamKey, CamPose} from './globe';
import {Story, liteBlocks, liteDur, liteStart, makeRadar} from './Radar';
import {liteStat} from './liteStat';
import {END_S} from './bulletin';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';

const SPACE: CamPose = {lat: 12, lon: 118, alt: 18000, tilt: 0, head: -40}; // frame 0: already falling, close enough that Malaysia reads at once
const LAND = 2.5; // the fall lands on the country
const MY_LIT = 0.6; // Malaysia lights while the camera is still falling (Fable v3: lit by ~1 s, not 3 s)
const lit = (on: number, off = 999, v = 0.3) => (t: number) => v * prog(t, on - 0.8, on + 0.2, ARRIVE) * (1 - prog(t, off, off + 1.6, LEAVE));
/** a soft tick as each paragraph sentence appears */
const blockCues = (para: string) => liteBlocks(para).map((b) => ({at: b.at, sfx: 'tick', vol: 0.16}));
const SUB_PX = 30;
const r20 = (x: number) => Math.round(x * 20) / 20;
const base = {
  motion: 'grammar' as const,
  look: 'v2' as const,
  stage: 'tall' as const,
  intro: 'calm' as const,
  map: 'hd' as const,
  lite: true as const,
  floor: true as const,
  badges: [],
};

// ---------- L1 NEGARA: gaji tahunan (Mahkamah Rayuan, nationwide). Land on Malaysia, orbit it ~40 deg, Putrajaya pin.
// Fable 7 Dis: "boleh dikaitkan" (the court said may, in one hotel case); date stamp = report date (FMT 3 Dis).
// v3: attribution moves to the tag (MAHKAMAH RAYUAN) so the title fits 3 lines at 72 px; 2015-2018 is the second beat.
const L1_HEAD = ['Kenaikan gaji tahunan', 'boleh dikaitkan', 'dengan prestasi.'];
const L1_PARA =
  'Tiga hakim Mahkamah Rayuan sebulat suara menolak rayuan kesatuan pekerja terhadap hotel Grand Millennium berhubung kenaikan gaji 2015 hingga 2018. ' +
  'Mahkamah menerima sistem penilaian prestasi hotel itu.'; // v3: 5 lines max; the judgment date (6 Nov) left to the caption
const L1_DUR = liteDur(L1_PARA);
const PUTRAJAYA = {lat: 2.93, lon: 101.69};
const L1_STAT = 9.0;
const L1_CAM: CamKey[] = [
  {t: 0, ...SPACE},
  {t: LAND, lat: 3.9, lon: 109.3, alt: 8600, tilt: 30, head: -20},
  {t: 12, lat: 4.0, lon: 109.0, alt: 7800, tilt: 36, head: 0},
  {t: Math.max(L1_DUR, 16.1), lat: 4.1, lon: 108.7, alt: 7200, tilt: 40, head: 20},
];
export const liteNegara: Story = {
  ...base,
  kit: {style: 'stealth', seed: 281},
  label: {series: 'RADAR LITE', topic: 'Pekerja'},
  dur: L1_DUR,
  date: '03//DIS//2026',
  tag: 'MAHKAMAH RAYUAN · KES HOTEL',
  headSize: 72,
  head: [[{w: L1_HEAD[0], s: 'a'}], [{w: L1_HEAD[1], s: 'a'}], [{w: L1_HEAD[2], s: 'b'}]],
  brief: L1_PARA,
  pill: 'FMT',
  sources: ['freemalaysiatoday.com, 3 Dis 2026'],
  barcode: ['PAKSI\\RADAR LITE', '03.12.2026', 'PUTRAJAYA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': lit(MY_LIT)},
  cam: L1_CAM,
  seals: [{place: 'Malaysia', from: LAND + 0.3, to: LAND + 3.1, lat: 2.6, lon: 106.2}], // in the sea between the peninsula and Borneo, clear of the date row
  pins: [{...PUTRAJAYA, from: LAND + 3.2, to: L1_DUR - 0.5, label: 'PUTRAJAYA', sub: 'MAHKAMAH RAYUAN', side: 'right', subPx: SUB_PX}],
  overlay: liteStat({...PUTRAJAYA, at: L1_STAT, to: L1_DUR - 0.5, label: 'KENAIKAN GAJI', value: '2015–2018', dy: 76}),
  cues: [
    {at: 0, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.28},
    {at: LAND + 0.3, sfx: 'impact', vol: 0.3},
    {at: LAND + 3.2, sfx: 'tick', vol: 0.22},
    {at: L1_STAT, sfx: 'impact', vol: 0.26},
    ...blockCues(L1_PARA),
  ],
};

// ---------- L2 NEGERI: banjir Perak. Land on Malaysia, straight on into Perak (no Malaysia seal: a pass-through), orbit Perak.
// Fable 7 Dis: pins by ~11 s, Raub left out (never on the map), data time stated.
const PRK = stateView('Perak');
const DIVE: [number, number] = [4.5, 7.0]; // v3: dive starts 2 s after landing (camRule minimum), 2.5 s dive (4x+ zoom minimum)
const PRK_LAND: CamPose = {...PRK, lat: PRK.lat + 0.1, alt: PRK.alt * 1.25, tilt: 32, head: -15};
const KERIAN = {lat: 5.0525, lon: 100.5887};
const MANJUNG = {lat: 4.4745, lon: 100.6345};
const L2_HEAD = ['PPS Kerian:', '51 jadi 133 mangsa', 'dalam tiga hari.'];
const L2_PARA =
  'Mangsa banjir di PPS SK Alor Pongsu, Kerian, meningkat daripada 51 orang pada 3 Disember kepada 133 orang. ' +
  'Di Manjung, PPS SRA Padang Serai yang dibuka sejak 16 November menempatkan 128 mangsa.'; // v3: 5 lines max; the data time moves to the tag
const PRK_SEAL = DIVE[1] + 0.4; // the seal lands once Perak reads as lit (Fable v3)
const L2_STAT = PRK_SEAL + 3.4;
const L2_DUR = Math.max(liteDur(L2_PARA), L2_STAT + 5.5); // the count lands and holds ~2.5 s before the sources
const L2_CAM: CamKey[] = [
  {t: 0, ...SPACE},
  {t: LAND, lat: 3.9, lon: 109.3, alt: 8600, tilt: 30, head: -20},
  {t: DIVE[0], lat: 4.0, lon: 108.6, alt: 8000, tilt: 30, head: -16},
  {t: DIVE[1], ...PRK_LAND},
  {t: Math.max(L2_DUR, DIVE[1] + 4.1), ...PRK_LAND, lat: PRK_LAND.lat + 0.05, alt: PRK.alt * 1.1, tilt: 38, head: 15},
];
export const liteNegeri: Story = {
  ...base,
  kit: {style: 'stealth', seed: 282},
  label: {series: 'RADAR LITE', topic: 'Banjir'},
  dur: L2_DUR,
  date: '06//DIS//2026',
  tag: 'BANJIR PERAK · DATA JKM 6 DIS, 12.31',
  headSize: 72,
  head: [[{w: L2_HEAD[0], s: 'b'}], [{w: L2_HEAD[1], s: 'a'}], [{w: L2_HEAD[2], s: 'b'}]],
  brief: L2_PARA,
  pill: 'DATA JKM',
  sources: [
    'infobencanajkmv2.jkm.gov.my, 6 Dis 2026',
    'JPBN Perak via Bernama, thestar.com.my, kosmo.com.my, 3 hingga 5 Dis',
  ],
  barcode: ['PAKSI\\RADAR LITE', '06.12.2026', 'PERAK'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}, {...statePatch('Perak'), show: 'prk_show'}],
  hl: {
    'seasia_malaysia.png': lit(MY_LIT, DIVE[0]),
    'states/perak_mask.png': lit(DIVE[1] - 1.0, 999, 0.32),
    prk_show: (t) => prog(t, DIVE[0] + 0.6, DIVE[0] + 1.8, ARRIVE), // Perak imagery fades in mid-dive, so Malaysia reads as one land first
  },
  cam: L2_CAM,
  seals: [{place: 'Perak', from: PRK_SEAL, to: PRK_SEAL + 2.6}],
  pins: [
    {...KERIAN, from: PRK_SEAL + 2.7, to: L2_DUR - 0.5, label: 'KERIAN', side: 'right'},
    {...MANJUNG, from: PRK_SEAL + 2.9, to: L2_DUR - 0.5, label: 'MANJUNG', sub: '128 MANGSA', side: 'left', subPx: SUB_PX} // left: the Kerian stat sits to the right,
  ],
  overlay: liteStat({...KERIAN, at: L2_STAT, to: L2_DUR - 0.5, label: '3 DIS → 6 DIS', value: [51, 133], unit: 'MANGSA'}),
  cues: [
    {at: 0, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.28},
    {at: DIVE[0] + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: DIVE[1], sfx: 'impact', vol: 0.3},
    {at: PRK_SEAL + 2.7, sfx: 'tick', vol: 0.22},
    {at: L2_STAT, sfx: 'impact', vol: 0.26},
    ...blockCues(L2_PARA),
  ],
};

export const RadarLiteNegara = makeRadar(liteNegara);
export const RadarLiteNegeri = makeRadar(liteNegeri);

// ---------- SIARAN versions (user, 7 Dis 2026; Fable spec): LAPORAN RINGKASAN announced over the map at 2.6-4.5 s, then the
// title (5.0 national, 6.8 after a state dive), seal and pins after the announcement, TAMAT SIARAN in the last END_S.
const L1B_BUL = {topic: 'Gaji dan Prestasi', src: 'SUMBER: FMT · 3 DIS'};
const L1B_DUR = r20(liteDur(L1_PARA, liteStart({bulletin: L1B_BUL})) + END_S);
const L1B_STAT = 10.5;
export const liteNegaraB: Story = {
  ...liteNegara,
  bulletin: L1B_BUL,
  dur: L1B_DUR,
  cam: [...L1_CAM.slice(0, 3), {...L1_CAM[3], t: Math.max(L1B_DUR, 16.1)}],
  seals: [{place: 'Malaysia', from: 4.6, to: 7.2, lat: 2.6, lon: 107.8}], // Fable: clear of the Peninsula it labels
  pins: [{...PUTRAJAYA, from: 7.3, to: L1B_DUR - END_S, label: 'PUTRAJAYA', sub: 'MAHKAMAH RAYUAN', side: 'right', subPx: SUB_PX}],
  overlay: liteStat({...PUTRAJAYA, at: L1B_STAT, to: L1B_DUR - END_S, label: 'KENAIKAN GAJI', value: '2015–2018', dy: 76}),
  cues: [
    {at: 0, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.28},
    {at: 4.6, sfx: 'impact', vol: 0.28},
    {at: 7.3, sfx: 'tick', vol: 0.22},
    {at: L1B_STAT, sfx: 'impact', vol: 0.26},
    ...liteBlocks(L1_PARA, liteStart({bulletin: L1B_BUL})).map((b) => ({at: b.at, sfx: 'tick', vol: 0.16})),
  ],
};
const L2B_BUL = {topic: 'Banjir Perak', src: 'SUMBER: JKM · 12.31', titleAt: 6.8, dive: true as const};
const L2B_DUR = r20(liteDur(L2_PARA, liteStart({bulletin: L2B_BUL})) + END_S);
export const liteNegeriB: Story = {
  ...liteNegeri,
  bulletin: L2B_BUL,
  dur: L2B_DUR,
  cam: [...L2_CAM.slice(0, 4), {...L2_CAM[4], t: Math.max(L2B_DUR, DIVE[1] + 4.1)}],
  pins: liteNegeri.pins.map((p) => ({...p, to: L2B_DUR - END_S})),
  overlay: liteStat({...KERIAN, at: L2_STAT, to: L2B_DUR - END_S, label: '3 DIS → 6 DIS', value: [51, 133], unit: 'MANGSA'}),
  cues: [
    {at: 0, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.28},
    {at: DIVE[1], sfx: 'impact', vol: 0.3},
    {at: PRK_SEAL + 2.7, sfx: 'tick', vol: 0.22},
    {at: L2_STAT, sfx: 'impact', vol: 0.26},
    ...liteBlocks(L2_PARA, liteStart({bulletin: L2B_BUL})).map((b) => ({at: b.at, sfx: 'tick', vol: 0.16})),
  ],
};
export const RadarLiteNegaraB = makeRadar(liteNegaraB);
export const RadarLiteNegeriB = makeRadar(liteNegeriB);
