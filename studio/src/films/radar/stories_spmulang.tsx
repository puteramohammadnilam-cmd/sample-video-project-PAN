// FOKUS, built Fri 4 Dis 2026 evening (user pick #1 from the 16:54 recent-news update, closing question A): PM Anwar (4 Dis, USJ 9)
// wants the SPM resit before mid-January; KPM DG (4 Dis, via Berita Harian) considering delaying Form 1 2027 enrolment. Follow-up
// to spmbocor2 + spmjual (3 Dis), new audience: parents of SPM candidates and of 2027 Form 1 pupils. Facts
// research/fokus_spm_resit_facts.md. Hero: split-flap exam board (new family) + two-lane calendar. National story: whole Malaysia
// lit as one (feedback-national-map-one-country). Cover A (Anwar photo). Kit tactical 265.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, BOARD_CUES, BOARD_S, BoardBeat, CAL_CUES, CAL_S, CalBeat, PM_CUES, PM_S, PmBeat, S} from './spmulang/Beats';

const MY_FAR = {lat: 3.2, lon: 109.5, alt: 11000, tilt: 0, head: 0};
const MY_VIEW = {lat: 2.2, lon: 109.5, alt: 8400, tilt: 0, head: 0};
const HOLD = 2.8; // seal + head block on the still map
const SEAL_TO = HOLD + 2.6;
const PM_AT = SEAL_TO + 0.2;
const BOARD_AT = PM_AT + PM_S;
const CAL_AT = BOARD_AT + BOARD_S;
const SUM_FROM = CAL_AT + CAL_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '5 kertas diambil semula, 3 kertas ditunda, dalam tempoh 11 hingga 21 Jan 2027.', src: 'LEMBAGA PEPERIKSAAN, 2 DIS, VIA FMT'},
    {text: 'Daftar MRSM Tingkatan 1 dan 4 ditunda ke 25 Jan.', src: 'PENGERUSI MARA, 4 DIS'},
  ],
  unknown: [
    'Tarikh tepat setiap kertas.',
    'Sama ada Tingkatan 1 dilewatkan. Menteri ke Parlimen Isnin 7 Dis.',
    'Tarikh keputusan SPM.',
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {PM_AT, BOARD_AT, CAL_AT, SUM_FROM, DUR};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, PM_AT - 0.3, PM_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <PmBeat T={t - PM_AT} />
      <BoardBeat T={t - BOARD_AT} />
      <CalBeat T={t - CAL_AT} />
    </>
  );
};

export const spmulang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 265},
  label: {series: 'FOKUS', topic: 'Sekolah'},
  coverCard: {
    layout: 'A',
    kicker: 'SPM BOCOR, SUSULAN. JUMAAT 4 DIS',
    big: [{w: 'ULANG SPM:', s: 'a'}, {w: '\nANWAR MAHU'}, {w: '\nLEBIH AWAL'}],
    bigSize: 118,
    sub: 'KPM timbang lewatkan kemasukan Tingkatan 1. Ini tarikh yang sudah tetap.',
    hero: {kind: 'image', src: 'radar/spmulang/cover_src.jpg', w: 1080, top: 300},
  },
  dur: DUR,
  date: '04//DIS//2026',
  tag: 'PM, JUMAAT 4 DIS. KPM, DILAPOR 4 DIS',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'KPM',
  sources: [
    'utusanmelayuplus.com (Buletin TV3), freemalaysiatoday.com (4 Dis): Anwar, Masjid Al-Falah USJ 9',
    'freemalaysiatoday.com (4 Dis, 10.57 pg), petik Berita Harian: KP Pendidikan Azam Ahmad',
    'freemalaysiatoday.com (2 Dis): Lembaga Peperiksaan, 8 kertas, tempoh 11 hingga 21 Jan',
    'freemalaysiatoday.com (4 Dis): Ab Aziz Mamat, bilangan calon setiap kertas',
    'kosmo.com.my (4 Dis, 11.04 pg): Azam Ahmad. utusanmelayuplus.com, buletintv3.my (4 Dis): MRSM 25 Jan',
    'berita.rtm.gov.my (3 Okt): sesi persekolahan 2027 mula 4 Jan. thestar.com.my (4 Dis): Fadhlina ke Parlimen 7 Dis',
  ],
  barcode: ['PAKSI\\FOKUS', '04.12.2026', 'SPM'],
  patches: [WORLD],
  hl: {},
  cam: [
    {t: 0, ...MY_FAR},
    {t: HOLD, ...MY_FAR},
    {t: PM_AT + 1, ...MY_VIEW},
    {t: DUR, ...MY_VIEW, alt: 7600},
  ],
  seals: [{place: 'Malaysia', from: 0.2, to: SEAL_TO, style: 'fill'}],
  badges: [],
  pins: [],
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: LEMBAGA PEPERIKSAAN, KPM, ANWAR IBRAHIM, MARA VIA FMT, KOSMO, UTUSAN, RTM, THE STAR. GAMBAR FAIL: PEJABAT PERDANA MENTERI VIA MEDIA SELANGOR',
  },
  cues: [
    {at: 0.7, sfx: 'ping', vol: 0.2},
    {at: HOLD + 0.1, sfx: 'whoosh', vol: 0.18},
    {at: PM_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: PM_AT + PM_CUES.b, sfx: 'tick', vol: 0.14},
    {at: BOARD_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: BOARD_AT + BOARD_CUES.a + 0.3, sfx: 'tick', vol: 0.15},
    {at: BOARD_AT + BOARD_CUES.b + 0.3, sfx: 'tick', vol: 0.15},
    ...CAL_CUES.cards.map((c) => ({at: CAL_AT + c + 0.1, sfx: 'cut', vol: 0.16})),
    ...CAL_CUES.stamps.map((c) => ({at: CAL_AT + c, sfx: 'hit', vol: 0.18})),
  ],
};

export const FokusSpmUlang = makeRadar(spmulang);
