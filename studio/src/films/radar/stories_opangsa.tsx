// RADAR, built Rabu 9 Dis 2026 (user pick #9 from the 06:47 recent-news list): Ops Angsa, Bukit Aman CID director Datuk M. Kumar,
// sidang media khas Menara 2 Bukit Aman, Isnin 8 Dis. Bernama BM 8 Dis 8.33 ptg (id 2645626) + Kosmo 8 Dis 6.20 ptg. One local company
// believed to build online gambling apps, office hours 8 pagi–5 petang, tasks split by department; ~383 held; raids serentak KL,
// Selangor, Pulau Pinang. Plan research/plan_opangsa.md (Fable plan review folded in). No named site, so no dive: whole Malaysia,
// then a slow push to the west coast with the three territories lit and sealed. Hero: NEW FAMILY split desks (office clock, two
// departments, fragments complete one phone screen). Cover B (post before: C). Kit tactical 278 (crime raid); hero SFX decode on
// the completed screen (2 posts before: paper_slide, stamp).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {shapeOf} from './emblems';
import {MONO} from './ui';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, BARS_CUES, BARS_S, BarsBeat, MONEY_CUES, MONEY_S, MoneyBeat, OFFICE_CUES, OFFICE_S, OfficeBeat, S,
  TARGET_CUES, TARGET_S, TargetBeat,
} from './opangsa/Beats';

const HOLD = 2.6; // whole Malaysia, still
const WEST_AT = 5.2; // push to the west coast lands
const CARDS_AT = 8.8; // head (13 words) + brief (11) read from frame 0, seals fully up over the still west view
const TARGET_AT = CARDS_AT;
const OFFICE_AT = TARGET_AT + TARGET_S;
const BARS_AT = OFFICE_AT + OFFICE_S;
const MONEY_AT = BARS_AT + BARS_S;
const SUM_FROM = MONEY_AT + MONEY_S;
const WEST = {lat: 4.35, lon: 101.05, alt: 3000, tilt: 0, head: 0}; // mapRule: seasia.jpg holds ≤1.5x stretch down to ~2,900 km

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Kira-kira 383 individu ditahan.', src: 'BERNAMA, KOSMO, 8 DIS'},
    {text: 'PDRM mencadangkan pindaan Akta Rumah Judi Terbuka 1953.', src: 'BERNAMA, 8 DIS'},
    {text: 'Cadangan itu sedang dikaji oleh KDN.', src: 'BERNAMA, 8 DIS'},
  ],
  unknown: ['Berapa orang akan didakwa?', 'Apakah peranan setiap individu yang ditahan?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 8) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {TARGET_AT, OFFICE_AT, BARS_AT, MONEY_AT, SUM_FROM, DUR};

// the three raid territories, lit amber with a name chip, from the push until the cards cover the map
const LIT: {place: string; chip: [number, number]; side: 'left' | 'right'}[] = [
  {place: 'Pulau Pinang', chip: [5.4, 100.32], side: 'left'},
  {place: 'Selangor', chip: [3.45, 100.95], side: 'left'},
  {place: 'Kuala Lumpur', chip: [3.14, 101.69], side: 'right'},
];
const States: React.FC<OverlayProps> = ({t, proj}) => {
  const k = prog(t, HOLD + 0.4, WEST_AT - 0.2, ARRIVE) * (1 - prog(t, CARDS_AT - 0.3, CARDS_AT + 0.2, LEAVE));
  if (k <= 0) return null;
  const path = (place: string) => shapeOf(place).map((r) => `M${r.map(([la, lo]) => {
    const p = proj(la, lo);
    return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join('L')}Z`).join('');
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {LIT.map((s) => <path key={s.place} d={path(s.place)} fill="#FFB000" fillOpacity={0.34} stroke="#FFB000" strokeWidth={3} strokeLinejoin="round" />)}
      </svg>
      {LIT.map((s, i) => {
        const c = proj(s.chip[0], s.chip[1]);
        const kk = prog(t, WEST_AT - 0.4 + i * 0.25, WEST_AT + i * 0.25, ARRIVE);
        const dx = s.side === 'left' ? -330 : 40;
        return (
          <div key={s.place} style={{position: 'absolute', left: c.x + dx, top: c.y - 20, width: 290, display: 'flex', justifyContent: s.side === 'left' ? 'flex-end' : 'flex-start', opacity: kk}}>
            <div style={{background: '#FFB000', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '4px 12px'}}>{s.place.toUpperCase()}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 112, top: 1330, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#FFB000', opacity: prog(t, WEST_AT, WEST_AT + 0.4, ARRIVE)}}>SERBUAN SERENTAK</div>
    </div>
  );
};
const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={HOLD} />
    <States {...p} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CARDS_AT - 0.3, CARDS_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <TargetBeat T={t - TARGET_AT} />
      <OfficeBeat T={t - OFFICE_AT} />
      <BarsBeat T={t - BARS_AT} />
      <MoneyBeat T={t - MONEY_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HOLD, WEST_AT, LEAVE));

export const opangsa: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 278},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'POLIS: OPS ANGSA, BUKIT AMAN, 8 DIS',
    big: [{w: 'SYARIKAT 8 PAGI'}, {w: '\nHINGGA 5 PETANG'}, {w: '\nDIPERCAYAI BANGUNKAN'}, {w: '\nAPLIKASI JUDI'}, {w: '\nKIRA-KIRA 383 DITAHAN', s: 'a'}],
    bigSize: 62,
    sub: 'Serbuan serentak di Kuala Lumpur, Selangor dan Pulau Pinang di bawah Ops Angsa.',
    hero: {kind: 'image', src: 'radar/opangsa/kumar_kosmo.jpg', w: 860, top: 830},
  },
  dur: DUR,
  date: '09//DIS//2026',
  tag: 'OPS ANGSA, SIDANG MEDIA BUKIT AMAN 8 DIS',
  headSize: 54,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head2b, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'PDRM',
  sources: [
    'bernama.com (8 Dis): PDRM Rekod 18,991 Tangkapan Judi, Sita Aset RM82.05 Juta',
    'kosmo.com.my (8 Dis): Op Angsa: Syarikat \'punch card 8-5\' rupanya kilang aplikasi judi',
  ],
  barcode: ['PAKSI\\RADAR', '09.12.2026', 'BUKIT AMAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: HOLD, ...MY_VIEW},
    {t: WEST_AT, ...WEST},
    {t: CARDS_AT, ...WEST},
    {t: DUR, ...WEST, lat: 4.0, alt: 2950},
  ],
  seals: [
    {place: 'Pulau Pinang', from: WEST_AT, to: CARDS_AT, lat: 5.33, lon: 100.45, size: 96},
    {place: 'Selangor', from: WEST_AT, to: CARDS_AT, lat: 3.78, lon: 101.2, size: 90},
    {place: 'Kuala Lumpur', from: WEST_AT, to: CARDS_AT, lat: 2.85, lon: 102.05, size: 76},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SIDANG MEDIA KHAS JSJ BUKIT AMAN (8 DIS 2026), DIPETIK BERNAMA DAN KOSMO (8 DIS 2026). FOTO: KOSMO. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.12},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: WEST_AT, sfx: 'map_tick', vol: 0.16},
    {at: TARGET_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: TARGET_AT + TARGET_CUES.a, sfx: 'tick', vol: 0.16},
    {at: OFFICE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: OFFICE_AT + OFFICE_CUES.clock, sfx: 'clock_tick', vol: 0.14},
    {at: OFFICE_AT + OFFICE_CUES.pass, sfx: 'paper_slide', vol: 0.12},
    {at: OFFICE_AT + OFFICE_CUES.fly, sfx: 'swoosh_up', vol: 0.14},
    {at: OFFICE_AT + OFFICE_CUES.reveal, sfx: 'decode', vol: 0.2},
    {at: OFFICE_AT + OFFICE_CUES.stamp, sfx: 'impact_short', vol: 0.2},
    {at: BARS_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...BARS_CUES.rows.map((a) => ({at: BARS_AT + a, sfx: 'data_tick', vol: 0.14})),
    {at: MONEY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: MONEY_AT + MONEY_CUES.big, sfx: 'counter', vol: 0.15},
    ...MONEY_CUES.rows.map((a) => ({at: MONEY_AT + a, sfx: 'tick', vol: 0.15})),
  ],
};

export const RadarOpAngsa = makeRadar(opangsa);
