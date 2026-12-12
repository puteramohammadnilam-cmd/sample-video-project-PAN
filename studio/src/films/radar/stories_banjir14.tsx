// RADAR, 14 Nov 2026: the Kuala Selangor flood keeps filling relief centres, and more rain is forecast from tomorrow.
// Evacuees in Kuala Selangor's centres (Bernama, from JKM's InfoBencana portal): 583 on 9 Nov (3.40 pm), 848 on 10 Nov (4 pm),
// 1,511 on 14 Nov (4 pm). Live portal pull on 14 Nov (research/tmp_banjir14/pps_*.json): see LIVE below; the oldest centre
// still open there opened on 5 Nov. Six of the seven centres sit around Bukit Kuching, Parit Mahang and Ijok.
// Cause, in the Menteri Besar's words (RTM, 9 Nov): fast flow from Puncak Alam after continuous heavy rain meeting the high
// tide. No date for a fix was found in any report read by the evening of 14 Nov.
// Forecast: MetMalaysia's director-general (statement via Malay Mail, 14 Nov 9.16 am): thunderstorms, heavy rain and strong
// winds in most Peninsular states from 15 to 17 Nov.
// Perak (203 in Teluk Intan, a new centre in Tanjong Malim) is in the caption only: the film is one place and one trend.
// Not the same as the 7 Nov RADAR (the portal's changing numbers): this is the trend and the forecast.
// Facts and claim table: research/radar_banjir14_facts.md. Map textures: the 7 Nov dive (banjirks), same district.
// Open: whole Selangor with the orbit seal, one dive to the centres (mission calm). Hero: three bars to one scale under a
// real Bernama photo of the flooded road in Kampung Parit Mahang, then the forecast tiles. Summary: panel (the cause is what
// the Menteri Besar said). Cover B (the post before was A). Kit: stealth (people displaced).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {FORECAST_AT, Forecast, TREND, TREND_AT, Trend} from './banjir14/Scenes';
import DIVE from './banjirks/dive.json';

/** The live portal pull this film is built on. Re-pull right before the final render and update both lines together. */
const LIVE = {people: 1493, centres: 7, at: '10.03 MALAM'}; // pps_2203.json: unchanged from 9.41 pm; below the 4 pm figure (1,511), so no line says the count is still rising

type LL = [number, number];
// JKM portal coordinates (api pusat-buka.php; Parit Mahang and Batu 8 Ijok from the finer 7 Nov pull, the portal now rounds them)
const KUCHING: LL = [3.2716, 101.35]; // four centres within 1.5 km: SK Dato' Maharaja Lela, SRA Bukit Kuching, Dewan Orang Ramai Bukit Kuching Tengah, KAFA Integrasi Hidayah
const MAHANG: LL = [3.28164, 101.37562]; // SK Parit Mahang
const IJOK: LL = [3.31286, 101.40139]; // Sekolah Agama Batu 8 Ijok
const SIAM: LL = [3.36018, 101.30688]; // Dewan Komuniti Penyayang Tanjung Siam
const OPEN = stateView('Selangor');
const LANDED = {lat: 3.311, lon: 101.355, alt: 86, tilt: 0, head: 0}; // all four places between the place ladder and the mission title (at 80 km the Bukit Kuching sub-label touched the title's rule)

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
const LAND = DIVE_FROM + 2.45; // 842.5 km to 86 km is 9.8x: 0.75 · ln = 1.7 s, and no dive under 2.4 s
const TREND_FROM = LAND + 2.4; // the mission title keeps y 900 to 1060 until land + 2.3; the pins hold on a still map
const TREND_S = 5.7; // four dated bars with their counts (the line moved to the cover); the panel's own minimum (10.3 s) took the film past 30 s at 6.0
const FORE_FROM = TREND_FROM + TREND_S;
const FORE_S = 5.8; // kicker 2, line 12, one banner for the three days
const SUM_FROM = FORE_FROM + FORE_S;

const ASK = 'Bila patut punca banjir termenung ini diselesaikan?'; // user's pick, 14 Nov
// a panel, not the known board: the cause is what the Menteri Besar said, not a finding
const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'Setakat ini',
  rows: [
    {k: 'KATA MENTERI BESAR', v: 'Air deras dari Puncak Alam, selepas hujan lebat, bertembung air pasang besar.', src: 'RTM, 9 NOV'},
    {k: 'TARIKH SELESAI', v: 'Belum kami jumpa.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(STATUS.title ?? '', ...STATUS.rows.flatMap((r) => [r.k, r.v]), ASK);
const ASK_HOLD = 0;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  const trend = life(t, TREND_FROM, FORE_FROM, 0.4, 0.3);
  const fore = life(t, FORE_FROM + 0.05, SUM_FROM, 0.35, 0.3);
  return (
    <>
      {/* one scrim under the forecast: the trend scene covers the map with its own photo */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: life(t, FORE_FROM - 0.3, SUM_FROM, 0.4, 0.35)}} />
      {trend > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: trend}}>
          <Trend s={t - TREND_FROM} live={{people: LIVE.people, at: LIVE.at.replace('MALAM', 'MLM')}} />
        </div>
      ) : null}
      {fore > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fore}}>
          <Forecast s={t - FORE_FROM} />
        </div>
      ) : null}
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// the camera tips behind the photo and keeps turning under the forecast and the summary (no static frame)
const TIP = orbit(LANDED, TREND_FROM, FORE_FROM, -14, 34);
const ROUND = orbit(TIP[TIP.length - 1], FORE_FROM, SUM_FROM, 22, 40);
const ROUND_END = ROUND[ROUND.length - 1];
const PIN_TO = TREND_FROM - 0.05;

export const banjir14: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 151},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'B',
    kicker: 'KUALA SELANGOR, FOTO BERNAMA 9 NOV',
    big: [{w: `DARI ${TREND[0].people}`, s: 'b'}, {w: `KE ${TREND[TREND.length - 1].people.toLocaleString('en-US')}`, s: 'a'}], // no-break spaces: each half stays on its own line
    bigSize: 150,
    sub: 'Mangsa banjir di PPS dalam 5 hari. Hujan lebat dijangka lagi.',
    hero: {kind: 'image', src: 'radar/banjir14/parit_mahang.jpg', w: 800, top: 850}, // ends y 1383, above the series tag (top 1400)
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Banjir Kuala Selangor:', s: 'a'}],
    [{w: `${LIVE.people.toLocaleString('en-US')} orang masih di PPS,`, s: 'b'}],
    [{w: 'hujan lebat dijangka lagi.', s: 'b'}],
  ],
  // dates, never "esok" or "tadi": the post may go up after midnight
  brief: `Angka portal JKM, ${LIVE.at.toLowerCase()} 14 Nov, turun sedikit daripada ${TREND[TREND.length - 1].people.toLocaleString('en-US')} pada 4 petang.`,
  pill: 'JKM',
  sources: ['bernama.com (9, 10, 14 Nov)', 'infobencanajkmv2.jkm.gov.my (14 Nov)', 'malaymail.com (14 Nov)', 'berita.rtm.gov.my (9 Nov)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'KUALA SELANGOR'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: [LANDED.lat, LANDED.lon], land: LAND, area: 'KUALA SELANGOR', place: 'TUJUH PPS BANJIR', region: 'KUALA SELANGOR', time: 'PPS PERTAMA DIBUKA 5 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: TREND_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 12, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'BANJIR TERMENUNG (AIR BERTAKUNG)'}], // the closing question uses the term (Bernama, 9 Nov): glossed here, early
  badges: [],
  pins: [
    {lat: KUCHING[0], lon: KUCHING[1], from: LAND - 0.3, to: PIN_TO, label: 'Bukit Kuching', sub: '4 PPS DI SINI', tone: 'amber', side: 'left'},
    {lat: MAHANG[0], lon: MAHANG[1], from: LAND - 0.2, to: PIN_TO, label: 'Parit Mahang', tone: 'amber', side: 'right'},
    {lat: IJOK[0], lon: IJOK[1], from: LAND - 0.1, to: PIN_TO, label: 'Batu 8 Ijok', tone: 'amber', side: 'left'},
    {lat: SIAM[0], lon: SIAM[1], from: LAND, to: PIN_TO, label: 'Tanjung Siam', tone: 'amber', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'KUALA SELANGOR', at: DIVE_FROM + 1.2},
    ],
    anchors: [],
    until: TREND_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA (9, 10, 14 NOV), PORTAL INFOBENCANA JKM (14 NOV), RTM (9 NOV), KENYATAAN METMALAYSIA VIA MALAY MAIL (14 NOV). FOTO: BERNAMA, VIA MALAY MAIL. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: TREND_FROM, sfx: 'cut', vol: 0.3},
    ...TREND_AT.bars.map((at, i) => ({at: TREND_FROM + at + 0.5, sfx: i === 2 ? 'impact' : 'tick', vol: i === 2 ? 0.24 : 0.2})), // the hit lands on Bernama's 4 pm figure, the largest
    {at: FORE_FROM + 0.05, sfx: 'cut', vol: 0.26},
    {at: FORE_FROM + FORECAST_AT.banner, sfx: 'impact', vol: 0.22},
  ],
};

export const RadarBanjir14 = makeRadar(banjir14);
