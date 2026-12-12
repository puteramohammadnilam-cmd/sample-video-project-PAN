// FOKUS, built Thu 10 Dis 2026 (user pick #12 from the 10:34 recent-news list: "2027 school calendar: parents need to plan. One
// date per card."). Follow-up to FOKUS Ulang SPM (4 Dis), whose unknowns (Form 1 delay, resit window) are now answered. Facts
// research/kalendar2027_facts.md, plan research/plan_kalendar2027.md (Fable MUST fixes applied). Hero: tear-off desk calendar
// (calendar family, new detail). Real artifact: KPM Kalendar Akademik 2027 Lampiran B. National story: whole Malaysia lit as one.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {DOC_S, DocBeat, GRPS, GrpBeat, Page, PagesBeat, grpS, pagesTiming} from './kal2027/Beats';

export const ASK = 'Apakah yang patut ibu bapa siapkan sebelum 4 Januari?';

const KPM = 'SUMBER: KPM, KALENDAR AKADEMIK TAHUN 2027';
const MIN = 'SUMBER: MENTERI PENDIDIKAN FADHLINA SIDEK, VIA BERNAMA';
const EARLY: Page[] = [
  {kick: 'SEKOLAH HARIAN', month: 'JANUARI 2027', day: '4', wd: 'ISNIN', label: 'Semua negeri', line: 'Sekolah harian bermula di semua negeri.', src: `${KPM}. ${MIN}, 9 DIS`, hot: true},
  {kick: 'KOLEJ VOKASIONAL', month: 'JANUARI 2027', day: '5', wd: 'SELASA', label: 'Kolej Vokasional', line: 'Kolej Vokasional bermula sehari kemudian.', src: `${MIN}, 9 DIS`},
  {kick: 'SPM ULANGAN', month: 'JANUARI 2027', day: '11', wd: 'ISNIN', until: 'HINGGA 18 JAN', label: 'Calon SPM 2026', line: 'Calon SPM 2026 yang terlibat menduduki kertas ulangan.', src: `${MIN}, DEWAN RAKYAT, 7 DIS`},
  {
    kick: 'MURID BAHARU SBP DAN SMKA',
    month: 'JANUARI 2027',
    day: '19',
    wd: 'SELASA',
    label: 'Murid baharu SBP dan SMKA',
    line: 'Mereka mula selepas peperiksaan ulangan SPM, kerana tempat di asrama terhad.',
    src: `${MIN}, 7 DAN 9 DIS`,
    hot: true,
  },
];
const LATER: Page[] = [
  {kick: 'TAHUN BAHARU CINA', month: 'FEBRUARI 2027', day: '5', wd: 'JUMAAT', label: 'Cuti tambahan KPM', line: 'KPM memberi satu hari cuti tambahan Tahun Baharu Cina.', src: `${KPM}, LAMPIRAN C`},
  {kick: 'TAHUN BAHARU CINA', month: 'FEBRUARI 2027', day: '9', wd: 'SELASA', until: 'HINGGA 12 FEB', label: 'Cuti tambahan KPM', line: 'Empat hari lagi cuti tambahan. Jumlahnya lima hari.', src: `${KPM}, LAMPIRAN C`},
  {kick: 'CUTI PENGGAL 1', month: 'MAC 2027', day: '6', wd: 'SABTU', until: 'HINGGA 14 MAC', label: '9 hari', line: 'Hari Raya Puasa dijangka jatuh dalam cuti ini.', src: `${KPM}, LAMPIRAN B DAN C`},
  {
    kick: 'MEI DAN JUN',
    month: 'MEI 2027',
    day: '15',
    wd: 'SABTU',
    until: 'HINGGA 6 JUN',
    label: '23 hari tanpa sekolah',
    line: 'Cuti Hari Raya Korban dan Wesak bersambung dengan cuti pertengahan tahun.',
    src: `${KPM}, LAMPIRAN B DAN C. JUMLAH HARI DIKIRA PAKSI`,
    hot: true,
  },
  {kick: 'CUTI PENGGAL 2', month: 'OGOS 2027', day: '28', wd: 'SABTU', until: 'HINGGA 5 SEP', label: '9 hari', line: 'Hari Kebangsaan, 31 Ogos, jatuh dalam cuti ini.', src: `${KPM}, LAMPIRAN B`},
  {kick: 'AKHIR TAHUN', month: 'DISEMBER 2027', day: '3', wd: 'JUMAAT', label: 'Hari terakhir sekolah', line: 'Selepas itu, cuti akhir tahun hingga 31 Disember.', src: `${KPM}, LAMPIRAN B`},
];

const MY_FAR = {lat: 3.2, lon: 109.5, alt: 11000, tilt: 0, head: 0};
const MY_VIEW = {lat: 2.2, lon: 109.5, alt: 8400, tilt: 0, head: 0};
const HOLD = 2.8;
const SEAL_TO = HOLD + 2.6;
const DOC_AT = SEAL_TO + 0.2;
const EARLY_AT = DOC_AT + DOC_S;
const E = pagesTiming(EARLY);
const GRP_AT = EARLY_AT + E.total + 0.3;
const G_S = GRPS.map(grpS);
const GRP_ATS = G_S.reduce<number[]>((acc, d, i) => [...acc, i === 0 ? GRP_AT : acc[i - 1] + G_S[i - 1]], []);
const LATER_AT = GRP_AT + G_S.reduce((a, b) => a + b, 0);
const L = pagesTiming(LATER);
const SUM_FROM = LATER_AT + L.total + 0.3;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'TARIKH PENTING 2027',
  known: [
    {text: 'Sekolah harian bermula 4 Januari 2027.', src: 'KPM, KALENDAR AKADEMIK TAHUN 2027'},
    {text: 'Murid baharu SBP dan SMKA bermula 19 Januari.', src: 'MENTERI PENDIDIKAN VIA BERNAMA, 7 DAN 9 DIS'},
    {text: 'Tiada sekolah dari 15 Mei hingga 6 Jun.', src: 'KPM, LAMPIRAN B DAN C. DIKIRA PAKSI'},
  ],
  unknown: [],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {DOC_AT, EARLY_AT, GRP_AT, LATER_AT, SUM_FROM, DUR, early: E.at.map((a) => EARLY_AT + a), later: L.at.map((a) => LATER_AT + a)};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, DOC_AT - 0.3, DOC_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: cards}} />
      <DocBeat T={t - DOC_AT} />
      <PagesBeat T={t - EARLY_AT} pages={EARLY} />
      {GRPS.map((g, i) => (
        <GrpBeat key={g.kick} T={t - GRP_ATS[i]} g={g} />
      ))}
      <PagesBeat T={t - LATER_AT} pages={LATER} />
    </>
  );
};

export const kal2027: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 284},
  label: {series: 'FOKUS', topic: 'Sekolah'},
  coverCard: {
    layout: 'B',
    kicker: 'KALENDAR SEKOLAH 2027',
    big: [{w: '4 JAN', s: 'a'}, {w: '\nSEKOLAH MULA'}],
    bigSize: 132,
    sub: 'Murid baharu SBP dan SMKA masuk pada 19 Januari.',
    hero: {kind: 'image', src: 'radar/kal2027/cover_doc.jpg', w: 1080, top: 960},
  },
  dur: DUR,
  date: '10//DIS//2026',
  tag: 'KPM DAN MENTERI PENDIDIKAN, 7 DAN 9 DIS',
  headSize: 50,
  head: [[{w: 'Sesi sekolah 2027 bermula 4 Januari.', s: 'a'}], [{w: 'Murid baharu SBP dan SMKA masuk 19 Januari.', s: 'b'}]],
  brief: 'Berikut tarikh cuti 2027 yang perlu dirancang oleh ibu bapa.',
  pill: 'KPM',
  sources: [
    'moe.gov.my: Kalendar Akademik Tahun 2027, Lampiran A, B dan C (2 Okt 2026)',
    'bernama.com (9 Dis, 11.20 pg): Fadhlina Sidek, tarikh buka sekolah 2027',
    'bernama.com (7 Dis, 3.22 ptg): SBP dan SMKA 19 Jan, SPM ulangan 11 hingga 18 Jan',
  ],
  barcode: ['PAKSI\\FOKUS', '10.12.2026', 'SEKOLAH 2027'],
  patches: [WORLD],
  hl: {},
  cam: [
    {t: 0, ...MY_FAR},
    {t: HOLD, ...MY_FAR},
    {t: DOC_AT + 1, ...MY_VIEW},
    {t: DUR, ...MY_VIEW, alt: 7400},
  ],
  seals: [{place: 'Malaysia', from: 0.2, to: SEAL_TO, style: 'fill'}],
  badges: [],
  pins: [],
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KPM (KALENDAR AKADEMIK TAHUN 2027), MENTERI PENDIDIKAN FADHLINA SIDEK VIA BERNAMA (7 DAN 9 DIS). JUMLAH HARI DIKIRA PAKSI',
  },
  cues: [
    {at: 0.7, sfx: 'ping', vol: 0.2},
    {at: HOLD + 0.1, sfx: 'whoosh', vol: 0.18},
    {at: DOC_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: DOC_AT + 2.7, sfx: 'pin', vol: 0.16},
    ...TIMES.early.map((a, i) => ({at: a + (i === 0 ? 0.15 : -0.1), sfx: (i === 0 ? 'tick' : 'tear') as 'tick', vol: 0.17})),
    ...GRP_ATS.map((a) => ({at: a + 0.1, sfx: 'cut' as const, vol: 0.15})),
    ...TIMES.later.map((a, i) => ({at: a + (i === 0 ? 0.15 : -0.1), sfx: (i === 0 ? 'tick' : 'tear') as 'tick', vol: 0.17})),
  ],
};

export const FokusKal2027 = makeRadar(kal2027);
