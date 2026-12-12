// RADAR, Fri 27 Nov 2026: a 22-year-old UKM student is believed missing about five weeks. His sister Nur Fatihah Mat Daud (Yan,
// Kedah) told Bernama (Thu 26 Nov; Sinar 09:28, Kosmo 10:40): last contact 3 Okt when she put him on a bus to Kajang; calls
// unanswered after that; she learnt about 23 Nov from a viral WhatsApp message; she and UKM made police reports.
// Facts + conflicts: research/plan_ukmhilang.md. Fable fixes (binding): research/plan_ukmhilang_advisor.md.
// SENSITIVE (missing adult): no route line, no day counter, no kampung, no faculty, no housemate claim, no mission readouts
// (the campus must not read as the last-seen place). Hero = calendar family: one date rail. Kit stealth 233. Cover C.
// ENDING: sign-off (status, unknowns, appeal + his face, "Semoga dia ditemui selamat."), no question.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, maskHl, statePatch} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './ukmhilang/dive.json';
import {UKM_RING} from './ukmhilang/ring';
import {CampusChip, PHOTO_CUES, PHOTO_S, PhotoBeat, RAIL_CUES, RAIL_S, RailBeat, SIGN_CUES, SIGN_S, STATUS, S, SignOffCard, TIP_S, TipCard} from './ukmhilang/Beats';
import {life} from './sbpkk/Beats';

export const ASK = ''; // unused: sign-off ending (Fable Q4)
export const SIGN_OFF = true;

const UKM: [number, number] = [2.9241, 101.7812]; // campus centre (OSM); NOT a last-seen place
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = pose(4.55, 100.95, 560, 930); // Kedah and Selangor both in frame (sister in Yan, student in Bangi)
const CAMPUS = pose(UKM[0], UKM[1], 9, 880);
const drift = (k: number) => ({...CAMPUS, lat: CAMPUS.lat + 0.004 * k, alt: CAMPUS.alt * (1 - 0.05 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 3.7;
const SEL_AT = 5.3; // ladder + lighting timing only: the camera makes ONE move, open view to campus (fewer hops)
const DIVE_TO = 7.3; // 3.6 s dive (diveRule: 0.75 ln(zoom ~60) = 3.1 s)
const CHIP_FROM = DIVE_TO - 0.2;
const HERO_FROM = 9.9; // head + brief (20 words) read by now; campus chip read (2.5 s)
// face first: an appeal must show who he is before the average ~13 s watch drop-off; then the rail explains the timeline
const PHOTO_TO = HERO_FROM + PHOTO_S;
const RAIL_TO = PHOTO_TO + RAIL_S;
const TIP_TO = RAIL_TO + TIP_S;
const SUM_FROM = TIP_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: S.known, src: STATUS.src}], unknown: [S.unknown1, S.unknown2]};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

// ---------- map: Kedah (whole state) + Selangor dive to the campus ----------
const flat = ({height: _h, reliefKm: _r, ...p}: ReturnType<typeof divePatches>[number]) => p;
const SEL_PATCHES = divePatches(DIVE as DiveSpec).map(flat);
const KEDAH = statePatch('Kedah');
const kedahLit = (t: number) => 0.32 * prog(t, 0.3, 1.1, ARRIVE) * (1 - prog(t, SEAL_TO, SEAL_TO + 1.0, LEAVE));
const selLit = (t: number) => 0.32 * prog(t, 1.2, 2.0, ARRIVE) * (1 - prog(t, SEL_AT, DIVE_TO - 0.4, LEAVE));
const HL: Record<string, (t: number) => number> = {...(KEDAH.maskA ? {[KEDAH.maskA]: kedahLit} : {}), ...maskHl(SEL_PATCHES, selLit)};

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, SUM_FROM + 0.2, 0.5, 0.35);
  return (
    <>
      <CampusChip t={t} from={CHIP_FROM} to={HERO_FROM - 0.05} /* gone before the poster lands (transition check) */ />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: scrim}} />
      <PhotoBeat t={t} from={HERO_FROM} to={PHOTO_TO} />
      <RailBeat t={t} from={PHOTO_TO} to={RAIL_TO} />
      <TipCard t={t} from={RAIL_TO} to={TIP_TO} />
    </>
  );
};
// opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;

export const ukmhilang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 233},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'C',
    kicker: 'LAPORAN BERNAMA, 26 NOV',
    big: [{w: 'PELAJAR UKM'}, {w: 'DIPERCAYAI HILANG', s: 'a'}],
    bigSize: 92,
    sub: '22 tahun. Kakak rayu maklumat orang ramai.',
    hero: {kind: 'image', src: 'radar/ukmhilang/cover.jpg', w: 1080, top: 0},
  },
  dur: DUR,
  date: '26//NOV//2026',
  tag: 'LAPORAN BERNAMA, KHAMIS 26 NOV',
  headSize: 52,
  head: [[{w: 'Pelajar UKM, 22 tahun,', s: 'b'}], [{w: 'dipercayai hilang', s: 'a'}], [{w: 'kira-kira lima minggu.', s: 'b'}]],
  brief: 'Kakaknya dapat tahu kira-kira 23 Nov, melalui mesej WhatsApp yang tular.',
  brief2: {at: HERO_FROM, text: 'Ada maklumat? Hubungi balai polis berhampiran.'}, // the ask from the face beat on (Fable stills A5)
  pill: 'BERNAMA',
  sources: ['sinarharian.com.my (26 Nov 2026)', 'kosmo.com.my (26 Nov 2026)', 'kosmo.com.my (20 Jul 2024)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'SELANGOR'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, KEDAH, ...SEL_PATCHES], // sharper base than WORLD at the two-state zoom
  hl: HL,
  cam: [
    {t: 0, ...OPEN},
    {t: SEAL_TO, ...OPEN},
    {t: DIVE_TO, ...CAMPUS, pan: 0.35},
    {t: DUR, ...drift(1)},
  ],
  seals: [
    {place: 'Kedah', from: 0.15, to: SEAL_TO, style: 'orbit', name: 'KEDAH, KAKAK DI YAN'} /* orbit: the name chip carries why the state is lit (Fable stills A3) */,
    {place: 'Selangor', from: 1.0, to: SEAL_TO, style: 'orbit', name: 'SELANGOR, KAMPUS UKM'},
  ],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: SEAL_TO + 0.3},
      {name: 'HULU LANGAT', at: SEAL_TO + 1.6},
      {name: 'KAMPUS UKM, BANGI', at: DIVE_TO - 0.6},
    ],
    box: {at: UKM, km: 8, from: SEAL_TO + 0.15, to: DIVE_TO - 0.7},
    ring: {pts: UKM_RING, from: DIVE_TO - 0.9, to: HERO_FROM},
    anchors: [],
    until: HERO_FROM + 0.4,
    top: 308, // clear of the date line (Fable stills A4)
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard (Beats.tsx) draws the real card over an opaque screen
    credit: 'SUMBER: KAKAK VIA BERNAMA (SINAR HARIAN, KOSMO, 26 NOV); KPN 18 JULAI 2024 (KOSMO, SINAR HARIAN). FOTO: TULAR DI MEDIA SOSIAL. LAMBANG: WIKIMEDIA COMMONS. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: 1.2, sfx: 'ping', vol: 0.16},
    {at: SEAL_TO + 0.2, sfx: 'whoosh', vol: 0.22},
    {at: HERO_FROM, sfx: 'cut', vol: 0.16},
    {at: HERO_FROM + PHOTO_CUES.quote, sfx: 'tick', vol: 0.12},
    {at: PHOTO_TO, sfx: 'cut', vol: 0.16},
    {at: PHOTO_TO + RAIL_CUES.gap, sfx: 'tick', vol: 0.14},
    {at: PHOTO_TO + RAIL_CUES.know, sfx: 'ping', vol: 0.2}, // hero SFX: soft ping when the sister finds out
    {at: PHOTO_TO + RAIL_CUES.tag, sfx: 'tick', vol: 0.14},
    {at: RAIL_TO, sfx: 'cut', vol: 0.16},
    {at: SUM_FROM + SIGN_CUES.appeal, sfx: 'blip', vol: 0.12},
  ],
};

export const RadarUkmHilang = makeRadar(ukmhilang);
