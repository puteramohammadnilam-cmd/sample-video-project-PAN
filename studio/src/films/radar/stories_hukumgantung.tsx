// RADAR, Tue 1 Dis 2026: Court of Appeal, Putrajaya, Mon 30 Nov 2026 (Bernama via Sinar Harian 4.26 pm, The Sun, The Vibes):
// a three-judge panel chaired by Datuk Azman Abdullah unanimously allowed the prosecution's cross-appeal and replaced the
// High Court's 72 years' jail and 24 strokes (18 Ogos 2025, 36 years + 12 strokes per count, consecutive; The Star) with the
// death penalty on both murder counts (wife, 27; stepson, 11; Batu Berendam, Melaka, 6-7 Okt 2019). Law: Penal Code s.302 as
// at 4 Jul 2023 (death, or 30-40 years + at least 12 strokes). Calm: no gore words, no victim names or photos, no stamp.
// Facts: research/hukumgantung_news.md, _law.md. Plan + advisor: research/plan_hukumgantung*.md. Hero family COURT LEDGER.
import React from 'react';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AT, HERO_S, JudgeBeat, LawBeat, LedgerBeat, Lines, SIGN_CUES, SIGN_S, SignOffCard, W0, X0, amber, life} from './hukumgantung/Beats';
import {MONO} from './ui';
import {SANS} from '../../lib/fonts';

const MY = MY_VIEW;
const SOUTH = {lat: 2.7, lon: 102.75, alt: 3100, tilt: 0, head: 0};
const HOLD = 2.7;
const PUSH_TO = 5.3;
const LINE1_AT = 3.0;
const HERO_FROM = 7.3;
const MY_CHIP: [number, number] = [3.4, 108.2];
const SUM_FROM = HERO_FROM + HERO_S;
const BATU_BERENDAM: [number, number] = [2.248, 102.248];
const PUTRAJAYA: [number, number] = [2.936, 101.689];

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'KEPUTUSAN, 30 NOV',
  known: [{text: 'Mahkamah Rayuan sebulat suara pilih hukuman mati bagi dua pertuduhan bunuh.', src: 'BERNAMA, 30 NOV'}],
  unknown: ['Rayuan ke Mahkamah Persekutuan: belum dilaporkan.'],
};
const KNOWN_S = Math.ceil(Math.max(minSOf(KNOWN, '.') + 0.4, 6) * 10) / 10;
const SIGN_FROM = SUM_FROM - 0.35; // sign-off covers the summary card (as in lipis)
const DUR = Math.round((SIGN_FROM + Math.max(SIGN_S, KNOWN_S - 0.35)) * 20) / 20;

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: '#A9A8A2'};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: '#F2F0E8', textWrap: 'balance'};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = 0; // advisor: the open line duplicated the head block; the pins carry the open
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, opacity: open, transform: `translateY(${(1 - open) * 10}px)`}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>KES BUNUH, MELAKA, 2019</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
            Mahkamah Rayuan pilih {amber('hukuman mati')} bagi dua pertuduhan bunuh.
          </div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />
          <LedgerBeat T={T - AT.ledger} />
          <JudgeBeat T={T - AT.judge} />
          <LawBeat T={T - AT.law} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SIGN_FROM} to={DUR} />;
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD + 0.2} chipAt={MY_CHIP} />;
const myLit = (t: number): number => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HOLD, HOLD + 0.8, LEAVE));

export const hukumgantung: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 251},
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'B',
    kicker: 'MAHKAMAH RAYUAN, 30 NOV',
    big: [{w: '72 TAHUN PENJARA'}, {w: 'DIGANTI HUKUMAN MATI', s: 'a'}],
    bigSize: 72,
    sub: 'Hukuman mati tidak lagi wajib sejak 2023. Kali ini mahkamah memilihnya.',
    hero: {kind: 'image', src: 'shared/assets/istana_kehakiman_2026_cc0.jpg', w: 1080, top: 36},
  },
  dur: DUR,
  date: '30//NOV//2026',
  tag: 'MAHKAMAH RAYUAN, 30 NOV',
  headSize: 50,
  head: [
    [{w: '72 tahun penjara', s: 'b'}],
    [{w: 'diganti hukuman mati', s: 'a'}],
    [{w: 'bagi dua pertuduhan bunuh.', s: 'b'}],
  ],
  brief: 'Mahkamah Rayuan, Putrajaya, Isnin 30 Nov. Panel tiga hakim, sebulat suara. Laporan: Bernama.',
  pill: 'BERNAMA',
  sources: ['sinarharian.com.my (Bernama, 30 Nov)', 'thestar.com.my (18 Ogos 2025)', 'Kanun Keseksaan s.302 (AGC)'],
  barcode: ['PAKSI\\RADAR', '01.12.2026', 'MAHKAMAH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: PUSH_TO, ...SOUTH},
    {t: DUR, ...SOUTH, alt: SOUTH.alt * 0.97},
  ],
  seals: [],
  badges: [],
  pins: [
    {lat: BATU_BERENDAM[0], lon: BATU_BERENDAM[1], from: PUSH_TO - 0.2, to: HERO_FROM + 0.4, label: 'Batu Berendam', sub: 'MELAKA, KEJADIAN OKT 2019', side: 'right', tone: 'ink'},
    {lat: PUTRAJAYA[0], lon: PUTRAJAYA[1], from: PUSH_TO + 0.4, to: HERO_FROM + 0.4, label: 'Putrajaya', sub: 'MAHKAMAH RAYUAN, 30 NOV', side: 'right'},
  ],
  overlay: Over,
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_FROM + KNOWN_S}],
    ask: '.', // placeholder: SignOffCard draws the ending over an opaque screen
    credit: 'SUMBER: BERNAMA (LAPORAN SINAR HARIAN, 30 NOV), THE STAR (18 OGOS 2025), KANUN KESEKSAAN S.302 (AGC). FOTO: ISTANA KEHAKIMAN, CC0. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.16},
    {at: PUSH_TO - 0.2, sfx: 'pin', vol: 0.2},
    {at: PUSH_TO + 0.4, sfx: 'pin', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + AT.ledger + 4.6, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM + AT.judge, sfx: 'cut', vol: 0.2},
    {at: HERO_FROM + AT.law, sfx: 'cut', vol: 0.2},
    {at: SIGN_FROM + SIGN_CUES.end2, sfx: 'blip', vol: 0.1},
  ],
};

export const RadarHukumGantung = makeRadar(hukumgantung);
