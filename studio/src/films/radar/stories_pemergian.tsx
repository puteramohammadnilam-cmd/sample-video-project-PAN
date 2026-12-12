// RADAR, Fri 27 Nov 2026: two separate deaths on the same night, Thursday 26 Nov 2026. Former Attorney-General Abdul Gani Patail
// (about 9 pm, 71, Prince Court Medical Centre after an infection per his son; Bernama via FMT) and RareTV host Muhammad Akhmal
// Asyraf Mohd (6.58 pm Oman time = 10.58 pm Malaysia, a hospital in Muscat; Kosmo citing his friend Saiful Nang's Threads).
// User picks: one post for both, include the 1MDB line, Fable advisor. Facts: research/radar_pemergian_facts.md; plan + Fable
// fixes: research/plan_pemergian.md. Hero = clock family (one real clock for that night). Kit stealth 238, cover A, sign-off.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  AKHMAL_S, AkhmalCard, DIAL_S, GANI_S, GaniCard, MARK1_AT, MARK2_AT, MUSCAT, NIZWA, NightDial, OmanArrow, OmanChip, S, SERVICE_S,
  SIGN_S, ServiceCard, SignOffCard, TRIBUTE_S, TributeCard,
} from './pemergian/Beats';
import {life} from './sbpkk/Beats';

export const SIGN_OFF = true;
export const HERO_SFX = 'ping';

const MY = MY_VIEW;
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OMAN_SEAL: [number, number] = [22.0, 57.25];
const OMV = pose(23.1, 58.2, 500, 560); // Nizwa ~(403, 597), Muscat ~(583, 452), seal on the interior below

// ---------- timeline (story seconds) ----------
const HOLD = 3.2; // calm intro: whole Malaysia lit, still
const OPEN_TO = 6.4; // head 12 words + brief 5 words at 3 a second
const G_FROM = OPEN_TO;
const G_TO = G_FROM + GANI_S;
const S_TO = G_TO + SERVICE_S;
const T_TO = S_TO + TRIBUTE_S;
const D_FROM = T_TO;
const D_TO = D_FROM + DIAL_S;
const OM_FROM = D_TO; // camera has landed over northern Oman
const OM_TO = OM_FROM + 4.6;
const A_FROM = OM_TO;
const A_TO = A_FROM + AKHMAL_S;
const SUM_FROM = A_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: 'Dua pemergian, 26 Nov.', src: 'BERNAMA, KOSMO'}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  // full scrim over the cards; it thins under the clock so the flight to Oman shows, and lifts for the map beat
  const cards = life(t, G_FROM - 0.1, D_FROM + 0.4, 0.5, 0.4) * 0.84 + life(t, A_FROM - 0.1, SUM_FROM + 0.2, 0.5, 0.35) * 0.84;
  const dial = life(t, D_FROM, D_TO + 0.2, 0.4, 0.5) * 0.62;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: Math.max(cards, dial)}} />
      <GaniCard t={t} from={G_FROM} to={G_TO} />
      <ServiceCard t={t} from={G_TO} to={S_TO} />
      <TributeCard t={t} from={S_TO} to={T_TO} />
      <NightDial t={t} from={D_FROM} to={D_TO} />
      <AkhmalCard t={t} from={A_FROM} to={A_TO} />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;
const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={G_FROM - 0.6} />
    <OmanChip t={p.t} proj={p.proj} from={OM_FROM + 0.3} to={OM_TO} at={OMAN_SEAL} />
    <OmanArrow t={p.t} proj={p.proj} from={OM_FROM + 1.7} to={OM_TO + 0.3} />
  </>
);

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, G_FROM - 0.3, G_FROM + 0.4, LEAVE)) + 0.12 * prog(t, G_FROM, G_FROM + 0.5, ARRIVE) * (1 - prog(t, D_FROM, D_FROM + 1.0, LEAVE));

export const pemergian: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 238},
  label: {series: 'RADAR', topic: 'Takziah'},
  coverCard: {
    layout: 'A',
    kicker: 'KHAMIS, 26 NOV',
    big: [{w: 'DUA', s: 'a'}, {w: 'PEMERGIAN'}],
    bigSize: 132,
    sub: 'Bekas Peguam Negara dan pengacara RareTV.',
    hero: {kind: 'image', src: 'radar/pemergian/cover_split.jpg', w: 1080, top: 300}, // faces below the lockup and the series tag
  },
  dur: DUR,
  date: '26//NOV//2026',
  tag: 'BERNAMA, FMT, KOSMO',
  headSize: 54,
  head: [[{w: 'Bekas Peguam Negara', s: 'b'}], [{w: 'dan pengacara RareTV', s: 'b'}], [{w: 'meninggal dunia', s: 'b'}], [{w: 'pada malam yang sama.', s: 'a'}]],
  brief: 'Dua berita berasingan, Khamis 26 November.',
  brief2: {at: OM_FROM + 0.3, text: 'Akhmal Asyraf berada di Oman untuk penggambaran program Kembara Wahyu.'}, // Kosmo, Sinar Plus; Sinar: terbitan TV AlHijrah
  pill: 'BERNAMA, KOSMO',
  sources: ['freemalaysiatoday.com (26, 27 Nov 2026)', 'malaysiakini.com (27 Nov 2026)', 'kosmo.com.my (26, 27 Nov 2026)', 'sinarplus.sinarharian.com.my (27 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'TAKZIAH'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34]},
    {tex: 'pemergian/oman_z9.jpg', box: [55, 16.5, 61.5, 26]}, // covers the whole Oman frame: no patch edge on screen
  ],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: D_FROM - 1.0, ...MY, alt: MY.alt * 0.86}, // climb starts under the tribute card's scrim
    {t: D_FROM + 1.2, lat: 22.6, lon: 58.6, alt: 12000, tilt: 0, head: 0}, // high pan on asia.jpg, then straight down over Oman
    {t: D_TO - 0.1, ...OMV}, // descent 2.5 s (slow-camera rule: 7.5x needs ≥2.4 s)
    {t: OM_TO, ...OMV, alt: OMV.alt * 0.95},
    {t: DUR, ...OMV, alt: OMV.alt * 0.88},
  ],
  seals: [{place: 'Oman', from: OM_FROM + 0.1, to: OM_TO, lat: OMAN_SEAL[0], lon: OMAN_SEAL[1], size: 120, name: 'OMAN'}],
  badges: [],
  pins: [
    {lat: NIZWA[0], lon: NIZWA[1], from: OM_FROM + 0.8, to: OM_TO + 0.2, label: 'Nizwa', sub: 'HOSPITAL NIZWA', tone: 'ink', side: 'left'},
    {lat: MUSCAT[0], lon: MUSCAT[1], from: OM_FROM + 1.1, to: OM_TO + 0.2, label: 'Muscat', sub: 'BADR AL SAMAA ROYAL HOSPITAL', tone: 'amber', side: 'left', subPx: 20},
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
    {at: 0.4, sfx: 'ping', vol: 0.16},
    {at: G_FROM, sfx: 'cut', vol: 0.14},
    {at: G_FROM + MARK1_AT, sfx: 'ping', vol: 0.2}, // hero SFX: soft ping on each clock mark
    {at: G_TO, sfx: 'cut', vol: 0.14},
    {at: S_TO, sfx: 'cut', vol: 0.14},
    {at: D_FROM, sfx: 'cut', vol: 0.14},
    {at: D_FROM - 0.8, sfx: 'whoosh', vol: 0.1},
    {at: D_FROM + MARK2_AT, sfx: 'ping', vol: 0.2},
    {at: OM_FROM + 0.8, sfx: 'pin', vol: 0.14},
    {at: OM_FROM + 1.1, sfx: 'pin', vol: 0.14},
    {at: OM_FROM + 2.8, sfx: 'tick', vol: 0.1},
    {at: A_FROM, sfx: 'cut', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.12},
  ],
};

export const RadarPemergian = makeRadar(pemergian);
