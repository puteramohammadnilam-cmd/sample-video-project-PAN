// RADAR, 18 Nov 2026: a 54-year-old teacher in Batu Pahat, Johor lost RM748,326.50 after a caller posing as a Bukit Aman officer
// told her to leave her ATM card at the nasi lemak stall next to her house "for a BNM investigation". Source: statement by Batu
// Pahat OCPD ACP Shahrulanuar Mushaddat Abdullah Sani, Tue 17 Nov, reported by Sinar Harian (single outlet, SECONDARY).
// Facts: research/radar_scamguru_facts.md. Spec: research/plan_18nov_batch.md section 2.
// Never on screen: victim name or school, blame words, the stock gambar hiasan, an invented PIN detail, BNM as if real (kononnya).
// Open: Johor fill seal, calm dive to Batu Pahat (reuses bpahat/dive.json). Hero (family lock-screen notifications): four
// notifications in the order of the statement, labelled ILUSTRASI. Money beat with rolling numbers. Advice beat with the real
// Semak Mule page in a phone frame. Summary known. Cover C. Kit: stealth 171.
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {LEAVE, prog} from '../../lib/motion';
import DIVE from './bpahat/dive.json';
import React from 'react';
import {HERO_S, MONEY_S, ADVICE_S, life} from './scamguru/shared';
import {HeroScene} from './scamguru/Hero';
import {MoneyScene} from './scamguru/Money';
import {AdviceScene} from './scamguru/Advice';

type LL = [number, number];
const IPD: LL = [1.8574, 102.9399]; // Ibu Pejabat Polis Daerah Batu Pahat (OSM); the victim's home and the stall are not shown
const OPEN = stateView('Johor');
const LANDED = {lat: IPD[0], lon: IPD[1], alt: 20, tilt: 0, head: 0};

const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-Johor view (calm intro)
const LAND = DIVE_FROM + 3.05;
const HERO_FROM = LAND + 2.4; // after the calm title card
const MONEY_AT = HERO_FROM + HERO_S - 0.2; // fades cross
const ADV_AT = MONEY_AT + MONEY_S - 0.2;
const SUM_FROM = ADV_AT + ADVICE_S - 0.1;

const ASK = 'Siapa patut tahan pindahan wang sebesar ini?'; // draft, user approves before final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Guru rugi RM748,326.50, kes disiasat bawah Seksyen 420.', src: 'POLIS BATU PAHAT, 17 NOV'}],
  unknown: ['Siapa ambil kad dari gerai, dan berapa kali wang dipindah.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 0.8;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3.5 + 0.4) * 10) / 10 + ASK_HOLD;
const DUR = Math.round(SUM_TO * 20) / 20; // the question card stays up to the last frame
const PATCHES = divePatches(DIVE as DiveSpec);

const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

const Top: React.FC<OverlayProps> = ({t, frame}) => (
  <>
    <Scrim k={life(t, HERO_FROM, SUM_FROM)} />
    <HeroScene T={t - HERO_FROM} frame={frame} />
    <MoneyScene T={t - MONEY_AT} />
    <AdviceScene T={t - ADV_AT} />
  </>
);

const klLit = (t: number) => 0.35 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// moving background under every beat: a slow drift south-east over the town, never a big move (moveRule)
const drift = (k: number) => ({...LANDED, lat: IPD[0] - 0.004 * k, lon: IPD[1] + 0.004 * k, alt: 20 - 1.2 * k});

export const scamguru: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 171},
  label: {series: 'RADAR', topic: 'Scam'},
  coverCard: {
    layout: 'C',
    kicker: 'BATU PAHAT, JOHOR',
    big: [{w: 'GURU RUGI', s: 'b'}, {w: 'RM748,326', s: 'a'}],
    bigSize: 150,
    sub: 'Kad ATM ditinggalkan di gerai nasi lemak, untuk "siasatan BNM" palsu.',
    hero: {kind: 'image', src: 'radar/scamguru/cover_phone.png', w: 600, top: 528},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'KENYATAAN POLIS',
  headSize: 52,
  head: [
    [{w: 'Guru rugi RM748,326', s: 'a'}],
    [{w: 'selepas tinggalkan kad ATM', s: 'b'}],
    [{w: 'di gerai nasi lemak.', s: 'b'}],
  ],
  brief: 'Pemanggil kata kad itu untuk siasatan BNM.',
  pill: 'POLIS BATU PAHAT',
  sources: ['sinarharian.com.my (17 Nov, kenyataan polis)', 'semakmule.rmp.gov.my (dibaca 18 Nov)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'BATU PAHAT, JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'calm', target: IPD, land: LAND, place: 'BATU PAHAT', region: 'JOHOR', area: 'BANDAR BATU PAHAT', time: 'KENYATAAN POLIS, SELASA 17 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    {t: MONEY_AT, ...drift(0.4)},
    {t: ADV_AT, ...drift(0.7)},
    {t: SUM_FROM, ...drift(0.9)},
    {t: DUR, ...drift(1)},
  ],
  seals: [{place: 'Johor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: IPD[0], lon: IPD[1], from: LAND - 0.3, to: HERO_FROM + 0.1, label: 'IPD Batu Pahat', sub: 'KENYATAAN POLIS', side: 'right'}],
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'BATU PAHAT', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: IPD, km: 4, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: DUR}],
    ask: ASK,
    credit: 'SUMBER: POLIS BATU PAHAT MELALUI SINAR HARIAN (17 NOV), SEMAKMULE.RMP.GOV.MY. TELEFON: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.48},
    {at: DIVE_FROM + 0.1, sfx: 'dive', vol: 0.54},
    {at: LAND - 0.3, sfx: 'pin', vol: 0.41},
    {at: HERO_FROM + 0.1, sfx: 'cut', vol: 0.41},
    {at: HERO_FROM + 0.4, sfx: 'type', vol: 0.34},
    {at: HERO_FROM + 1.0, sfx: 'ping', vol: 0.4},
    {at: HERO_FROM + 4.8, sfx: 'ping', vol: 0.4},
    {at: HERO_FROM + 7.4, sfx: 'ping', vol: 0.4},
    {at: HERO_FROM + 10.7, sfx: 'ping', vol: 0.46},
    {at: MONEY_AT + 0.1, sfx: 'cut', vol: 0.41},
    {at: MONEY_AT + 0.4, sfx: 'tick', vol: 0.37},
    {at: MONEY_AT + 1.5, sfx: 'tick', vol: 0.37},
    {at: MONEY_AT + 2.8, sfx: 'hit', vol: 0.51},
    {at: ADV_AT + 0.1, sfx: 'cut', vol: 0.41},
    {at: ADV_AT + 0.5, sfx: 'type', vol: 0.34},
    {at: ADV_AT + 1.8, sfx: 'blip', vol: 0.34},
  ],
};

export const RadarScamGuru = makeRadar(scamguru);
