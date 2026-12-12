// RADAR, Tue 24 Nov 2026 (follow-up to the 20 Nov RADAR "5 Pegawai TUDM Ditahan, Seludup Dadah", stories_seludup.tsx):
// Home Minister Saifuddin Nasution (MITEC, 24 Nov, Bernama via Sinar 17.23): per the IGP's briefing "13 individu telah ditahan setakat
// ini, yang terdiri daripada tujuh pegawai dan anggota TUDM serta enam orang awam"; "Siasatan belum terhenti dan kita akan ada lagi
// (tangkapan)"; he is scheduled to answer at MQT on Thursday 26 Nov. The two extra TUDM detainees (a Koperal and a Pegawai Waran II)
// were held in Tawau on 20 Nov and remanded 7 days (Sinar 20 Nov; Sinar 22 Nov recap puts them in the count). Khaled (22 Nov): a special
// committee after the police probe, to see "sama ada ini kes terpencil ataupun sudah menjadi budaya".
// Facts: research/radar_tudm2_facts.md section 2. Plan + Fable fixes: research/plan_tudm13.md.
// Open: whole Malaysia lit as one (no state zoom: arrests in Lembah Klang, Labuan, Tawau), 3 pins. Hero family NEW: roster board
// (13 person pictograms in two labelled rows, dated brackets, total 11 -> 13). Speaker cards with real Sinar photos. Sign-off ending.
// Cover B. Kit tactical 223; hero SFX bil/sfxn/tally.mp3 on the two new tokens (outside the kit; last 2 posts used impact).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {DROP_AT, HERO_S, K_S, LABUAN, R_S, Roster, S, SIGN_S, S_S, SUBANG, SignOffCard, Speaker, TAWAU} from './tudm13/Beats';
import {life} from './sbpkk/Beats';

export const SIGN_OFF = true;

const MY = {...MY_VIEW, lat: 5.0, lon: 110.9, alt: MY_VIEW.alt * 0.75}; // Malaysia across the frame, above the headline block
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const PIN_AT = [3.0, 3.3, 5.3]; // Labuan and Tawau take turns: their labels would overlap (48 px apart)
const HERO_FROM = 7.7;
const MY_CHIP: [number, number] = [6.9, 108.6]; // north in the South China Sea, clear of the Subang label
const SUM_FROM = HERO_FROM + HERO_S;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: S.knownSrc}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

const S_FROM = R_S;
const K_FROM = R_S + S_S;

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const scrim = life(T, -0.1, HERO_S, 0.5, 0.35);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: scrim}} />
      <Roster T={T} from={HERO_FROM} />
      <Speaker T={T - S_FROM} len={S_S} src="radar/tudm13/3721077.jpg" kicker={S.sKick} line={S.sQuote} chip={S.sMqt} chipAt={3.4} cite={S.sSrc} pos="40% 30%" />
      <Speaker T={T - K_FROM} len={K_S} src="radar/tudm13/3718795.jpg" kicker={S.kKick} line={S.kLine} overlay={S.kQuote} overlayAt={2.6} cite={S.kSrc} pos="50% 30%" />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />;
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const tudm13: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 223},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'KATA MENTERI DALAM NEGERI, 24 NOV',
    big: [{w: '13\u00A0DITAHAN', s: 'a'}, {w: '7\u00A0DARI\u00A0TUDM'}], // no-break spaces: the only line break is between the two
    bigSize: 150,
    sub: 'Menteri: lagi tangkapan dijangka.',
    hero: {
      kind: 'map',
      pose: {...MY_VIEW, lat: 15.7, lon: 111.3, alt: MY_VIEW.alt * 0.75}, // Malaysia low in the frame, under the words
      hl: {'seasia_malaysia.png': 0.6},
      marks: [
        {lat: SUBANG[0], lon: SUBANG[1], label: 'SUBANG', sub: '17 NOV', side: 'right'},
        {lat: LABUAN[0], lon: LABUAN[1], label: 'LABUAN', sub: '17 NOV', side: 'left'},
        {lat: TAWAU[0], lon: TAWAU[1], label: 'TAWAU', sub: '20 NOV', side: 'right'},
      ],
    },
  },
  dur: DUR,
  date: '24//NOV//2026',
  tag: 'SETAKAT 24 NOV',
  headSize: 52,
  head: [[{w: 'Kes dadah disyaki guna', s: 'b'}], [{w: 'aset TUDM:', s: 'b'}], [{w: '13 ditahan setakat ini.', s: 'a'}]],
  brief: 'Kata Menteri Dalam Negeri, 24 Nov.',
  pill: 'KDN',
  sources: ['sinarharian.com.my (24 Nov 5.23 ptg, Bernama; 22 Nov; 20 Nov)', 'thestar.com.my (19 Nov)', 'bernama.com (19 Nov)'],
  barcode: ['PAKSI\\RADAR', '24.11.2026', 'TUDM'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [
    {lat: SUBANG[0], lon: SUBANG[1], from: PIN_AT[0], to: HERO_FROM - 0.4, label: 'SUBANG', sub: '17 NOV: BAG DIKESAN, TANGKAPAN', tone: 'amber', side: 'right'},
    {lat: LABUAN[0], lon: LABUAN[1], from: PIN_AT[1], to: PIN_AT[2] + 0.1, label: 'LABUAN', sub: '17 NOV: TANGKAPAN', tone: 'amber', side: 'left'},
    {lat: TAWAU[0], lon: TAWAU[1], from: PIN_AT[2], to: HERO_FROM - 0.4, label: 'TAWAU', sub: '20 NOV: 2 DITAHAN', tone: 'amber', side: 'left'},
  ],
  overlay: Over,
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard draws the real card over an opaque screen
    credit: S.sources,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: 0.9, sfx: 'ping', vol: 0.22}, // MALAYSIA chip lands
    {at: PIN_AT[0], sfx: 'tick', vol: 0.2},
    {at: PIN_AT[1], sfx: 'tick', vol: 0.18},
    {at: PIN_AT[2], sfx: 'tick', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + 0.4, sfx: 'tick', vol: 0.16},
    {at: HERO_FROM + S_FROM, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + S_FROM + 3.4, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + K_FROM, sfx: 'cut', vol: 0.24},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarTudm13 = makeRadar(tudm13);
