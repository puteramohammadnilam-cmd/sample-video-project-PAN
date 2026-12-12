// RADAR, Thu 26 Nov 2026: MITI minister Johari Abdul Ghani, press conference at Majlis SIRIM Industri 2026, Kuala Lumpur,
// Wed 25 Nov (FMT 25 Nov 23:51/23:57, credits Harian Metro; The Vibes via Newswav 26 Nov 09:45): low-priced, poor-quality
// imported products sold online flood the market; must meet the same standards as local goods; talks with KPDN (Armizan)
// and MCMC; MCMC to consider action on platforms that fail. No date, no law, no numbers in any report.
// Facts: research/importmurah_facts.md, _coverage.md, _rules.md. Nationwide: whole Malaysia lit as one (template stories_beras.tsx).
// Hero (family PARCEL): one courier parcel, label BUNGKUSAN INDIVIDU, empty SIJIL KUALITI slot (ILUSTRASI); the real FMT
// quote beside a Bernama photo; certification-cost bars (ILUSTRASI); July spot check on chargers + ST label rule. Cover A.
import React from 'react';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AT, CUE_AT, ChargerBeat, CostBeat, HERO_S, Lines, ParcelBeat, QuoteBeat, W0, X0, amber, life} from './importmurah/Beats';
import {MONO} from './ui';
import {SANS} from '../../lib/fonts';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const LINE1_AT = 3.7;
const HERO_FROM = 9.0; // 3 kicker + 13 line words over 5.3 s
const MY_CHIP: [number, number] = [3.4, 108.2];
const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Apa patut platform buat dengan penjual barang tanpa sijil?'; // draft; user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'KATA MENTERI',
  known: [{text: 'MCMC akan timbang tindakan terhadap platform yang gagal patuhi standard.', src: 'FMT, 25 NOV'}],
  unknown: ['Bila berkuat kuasa, produk mana, tindakan apa.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('KATA MENTERI', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', ...(KNOWN.kind === 'known' ? KNOWN.unknown : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: '#A9A8A2'};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: '#F2F0E8', textWrap: 'balance'};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, opacity: open, transform: `translateY(${(1 - open) * 10}px)`}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>E-DAGANG, SELURUH NEGARA</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
            Kata menteri, barang import dalam talian mesti ikut {amber('standard sama')} seperti barang tempatan.
          </div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <ParcelBeat T={T - AT.parcel} />
          <QuoteBeat T={T - AT.quote} />
          <CostBeat T={T - AT.cost} />
          <ChargerBeat T={T - AT.charger} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const importmurah: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 232},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'MENTERI MITI, 25 NOV',
    big: [{w: 'IMPORT MURAH'}, {w: 'BANJIRI PASARAN', s: 'a'}],
    bigSize: 112,
    sub: 'Kata menteri, barang import dalam talian mesti ikut standard yang sama.',
    hero: {kind: 'image', src: 'radar/importmurah/cover_parcels.jpg', w: 1080, top: 36},
  },
  dur: DUR,
  date: '25//NOV//2026',
  tag: 'MAJLIS SIRIM, 25 NOV',
  headSize: 52,
  head: [
    [{w: 'Produk import murah,', s: 'b'}],
    [{w: 'kualiti rendah', s: 'a'}, {w: 'banjiri pasaran,', s: 'b'}],
    [{w: 'kata Menteri MITI.', s: 'b'}],
  ],
  brief: 'Johari Abdul Ghani, sidang media di Kuala Lumpur, Rabu 25 Nov. Laporan: FMT.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (25 Nov, 11.51 malam)', 'thestar.com.my (23 Jul)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'IMPORT'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT (25 NOV), THE STAR (23 JUL), GARIS PANDUAN SURUHANJAYA TENAGA. GAMBAR: BERNAMA. BUNGKUSAN DAN BAR: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24},
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + CUE_AT.parcel, sfx: 'whoosh', vol: 0.22},
    {at: HERO_FROM + CUE_AT.stamp, sfx: 'impact', vol: 0.26},
    {at: HERO_FROM + AT.quote, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + CUE_AT.quote, sfx: 'tick', vol: 0.16},
    {at: HERO_FROM + AT.cost, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + CUE_AT.cost, sfx: 'blip', vol: 0.2},
    {at: HERO_FROM + AT.charger, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + CUE_AT.charger, sfx: 'impact', vol: 0.24},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarImportMurah = makeRadar(importmurah);
