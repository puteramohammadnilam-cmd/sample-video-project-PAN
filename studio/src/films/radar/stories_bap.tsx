// RADAR, Thu 26 Nov 2026: at the "AI Temu AI" launch (PICC Putrajaya, Wed 25 Nov) PM Anwar said every pupil gets RM200 BAP next
// year, "kita minta ibu bapa datang ke sekolah. Kita tak serah wang itu ke rumah", then to the Education Minister on stage:
// "Dan kalau tak datang ke sekolah, Fadhlina, jangan bagi wang itu." (official video, Anwar Ibrahim YouTube, ~11:00-11:32).
// Not new: the same condition for RM150 in Jan 2026 (Anwar 5 Jan 2026, Bernama). BAP RM200 per pupil: Belanjawan 2027 (9 Okt).
// Session 2027 starts Isnin 4 Jan 2027 (KPM via RTM, 3 Okt). Payment date, guardians, exceptions: not announced as of 26 Nov.
// Facts: research/bap_rm200_facts.md, research/bap_rm200_reaction.md. Editorial notes (binding): research/plan_bap_advisor.md.
// Nationwide: whole Malaysia lit as one (feedback-national-map-one-country). Hero family REAL FOOTAGE (PM's own words, two
// segments with a visible cut), second device CALENDAR (Jan 2026 page flips to Jan 2027). Cover C. Kit stealth 230.
// Never on screen: "wajib", "arahan", "peraturan"; the Bernama "kes tertentu" line in the PM's mouth; RM200 x 5.3 juta as a sum.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {CalendarBeat, ClipBeat} from './bap/Beats';
import * as T from './bap/timeline';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the chips land (calm intro)
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country

export const ASK = 'Siapa patut dibenarkan ambil RM200 ini kalau ibu bapa kerja jauh?'; // Fable #1; user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'SETAKAT INI',
  known: [{text: 'Menteri Pendidikan kata BAP 2027 akan diagih lebih awal.', src: 'FADHLINA SIDEK, 9 JAN 2026, BERNAMA'}], // Fable stills #10
  unknown: ['Pengecualian yang RTM lapor, dan soal penjaga, belum diperinci.'], // Fable stills #4: RTM 25 Nov 'kecuali dalam keadaan tertentu'
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('SETAKAT INI', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', KNOWN.kind === 'known' ? KNOWN.unknown[0] : '', ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = prog(t, T.CLIP_FROM - 0.1, T.CLIP_FROM + 0.4, ARRIVE) * (1 - prog(t, T.SUM_FROM - 0.3, T.SUM_FROM + 0.2, LEAVE)) * 0.82;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim}} />
      <ClipBeat t={t} />
      <CalendarBeat t={t} />
    </>
  );
};

// MALAYSIA chip (shared) + one amber chip under it: the amount per pupil, with its source
const Over: React.FC<OverlayProps> = (p) => {
  const c = p.proj(MY_CHIP[0], MY_CHIP[1]);
  const k = prog(p.t, 1.2, 1.6, ARRIVE) * (1 - prog(p.t, T.CLIP_FROM - 0.6, T.CLIP_FROM, LEAVE));
  return (
    <>
      <MalaysiaLand {...p} out={T.CLIP_FROM - 0.6} chipAt={MY_CHIP} />
      {k > 0 ? (
        <div style={{position: 'absolute', left: c.x - 220, width: 440, top: c.y + 84, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 8}px)`}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
            <div style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, padding: '5px 14px', whiteSpace: 'nowrap'}}>RM200 SETIAP MURID, 2027</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#F2F0E8', textShadow: '0 2px 8px #050505', whiteSpace: 'nowrap'}}>SUMBER: BELANJAWAN 2027, 9 OKT</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.CLIP_FROM - 0.3, T.CLIP_FROM + 0.4, LEAVE)) + 0.2 * prog(t, T.CLIP_FROM, T.CLIP_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const bap: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 230}, // politics + money: Stealth (paksi-deliver §1)
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'C',
    kicker: 'KEPADA MENTERI PENDIDIKAN, 25 NOV',
    big: [{w: 'PM: IBU BAPA TAK DATANG,'}, {w: 'JANGAN BAGI RM200', s: 'a'}], // Fable stills #3: attribution inside the big line
    bigSize: 96,
    sub: 'Bantuan Awal Persekolahan diserah di sekolah, bukan dihantar ke rumah.',
    hero: {kind: 'image', src: 'radar/bap/anwar.jpg', w: 1200, top: 330},
  },
  dur: DUR,
  date: '25//NOV//2026',
  tag: 'BANTUAN AWAL PERSEKOLAHAN 2027',
  headSize: 50,
  head: [
    [{w: 'PM: kalau ibu bapa', s: 'b'}],
    [{w: 'tak datang ke sekolah,', s: 'b'}],
    [{w: 'jangan bagi RM200.', s: 'a'}],
  ],
  brief: 'Kata beliau kepada Menteri Pendidikan.', // date is in the stamp and the clip kicker
  pill: 'UCAPAN PM',
  sources: ['Video ucapan PM, YouTube Anwar Ibrahim (25 Nov 2026)', 'berita.rtm.gov.my (25 Nov 2026)', 'Belanjawan 2027 (9 Okt 2026)', 'Bernama (5 Jan 2026)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'BAP'],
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
    beats: [{...KNOWN, from: T.SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: VIDEO UCAPAN PM, YOUTUBE ANWAR IBRAHIM (25 NOV 2026), RTM (25 NOV 2026, PENGECUALIAN), BELANJAWAN 2027 (9 OKT 2026), BERNAMA (5 DAN 9 JAN 2026), KPM MELALUI RTM (3 OKT 2026). IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24}, // MALAYSIA chip lands
    {at: 1.3, sfx: 'tick', vol: 0.18}, // amount chip
    {at: T.CLIP_FROM, sfx: 'cut', vol: 0.24},
    {at: T.CLIP_FROM + T.B_IN - 0.05, sfx: 'cut', vol: 0.14}, // the visible cut between the two segments, under the speech
    {at: T.CAL_FROM, sfx: 'cut', vol: 0.24},
    {at: T.CAL_FROM + 0.7, sfx: 'tick', vol: 0.18}, // 5 Jan marked
    {at: T.CAL_FROM + T.FLIP_AT, sfx: 'whoosh', vol: 0.2}, // page flips to 2027
    {at: T.CAL_FROM + T.FLIP_AT + 0.6, sfx: 'tick', vol: 0.18}, // 4 Jan marked
    {at: T.CAL_FROM + T.P2_STAMP_AT, sfx: 'stamp', vol: 0.26}, // hero SFX: BELUM DIUMUMKAN
    {at: T.SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarBap = makeRadar(bap);
