import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ACCENT} from '../../components/lab/hud';
import {BlocSwatch, WarRoom} from './Board';
import {ARC_AT, Basics, ColdOpen, DATE_AT, DROP, Johor, NSembilan, STATS_AT, STAT_AT, VS, VotesSeats} from './Record';
import {CLAIM, Claims, NOM, Nominated, PN_AT, PnScene, SCEN_AT, Scenarios} from './Now';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

/** Cover overlay: the three blocs with question marks between them. */
const Blocs: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
    {(['BN', 'PH', 'PN'] as const).map((b, i) => (
      <React.Fragment key={b}>
        {i > 0 ? <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 90, color: ACCENT}}>?</span> : null}
        <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
          <BlocSwatch bloc={b} size={130} />
          <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 10px'}}>{b}</span>
        </span>
      </React.Fragment>
    ))}
  </div>
);
const MelakaCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/melaka_river_2023_ccby.jpg', credit: 'Foto: Sharon Hahn Darlin · Wikimedia Commons · CC BY 2.0', focusX: 1500, scale: 1.0, top: -520}}
    kicker="PRN Melaka · 14 Nov 2026"
    pre="Kawan di Putrajaya, lawan di Melaka?"
    lines={['SIAPA DENGAN SIAPA?']}
    overlay={<Blocs />}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/melaka/sfxn (about -16 LUFS).
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'crowd', vol: 0.22},
  ...each('L01', Array.from({length: 28}, (_, i) => DROP(i)).filter((_, i) => i % 3 === 0), 'ballot', 0.3),
  ...each('L01', STAT_AT, 'impact', 0.45),
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 0.9},
  ...each('L03', DATE_AT, 'tick2', 0.4),
  {line: 'L03', at: STATS_AT, sfx: 'counter', vol: 0.4},
  {line: 'L03', at: STATS_AT + 1.05, sfx: 'cash', vol: 0.45},
  {line: 'L04', at: VS.votes, sfx: 'tally', vol: 0.45},
  {line: 'L04', at: VS.seats, sfx: 'tally', vol: 0.45},
  {line: 'L04', at: VS.call, sfx: 'stamp', vol: 0.6},
  {line: 'L05', at: ARC_AT.seats, sfx: 'cascade', vol: 0.4},
  {line: 'L05', at: ARC_AT.counts, sfx: 'chess', vol: 0.6},
  {line: 'L06', at: ARC_AT.seats, sfx: 'cascade', vol: 0.4},
  {line: 'L06', at: ARC_AT.counts, sfx: 'chess', vol: 0.6},
  {line: 'L06', at: ARC_AT.note, sfx: 'chess', vol: 0.5},
  {line: 'L07', at: NOM.plus7, sfx: 'ping', vol: 0.35},
  {line: 'L07', at: NOM.vote, sfx: 'gavel', vol: 0.55},
  {line: 'L07', at: NOM.exit, sfx: 'door_shut', vol: 0.6},
  {line: 'L08', at: CLAIM.bn, sfx: 'chess', vol: 0.5},
  {line: 'L08', at: CLAIM.ph, sfx: 'chess', vol: 0.5},
  {line: 'L08', at: CLAIM.overlap, sfx: 'impact', vol: 0.6},
  {line: 'L09', at: PN_AT.hadi, sfx: 'paper_slide', vol: 0.4},
  {line: 'L09', at: PN_AT.stamp, sfx: 'stamp', vol: 0.7},
  {line: 'L09', at: PN_AT.court, sfx: 'gavel', vol: 0.5},
  ...each('L10', SCEN_AT, 'chess', 0.5),
  {line: 'L11', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L11', at: 0, sfx: 'bass_drop', vol: 0.7},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: STAT_AT[2], amp: 8, flash: true},
  {line: 'L02', at: 0.55, amp: 14, flash: true},
  {line: 'L04', at: VS.call, amp: 8},
  {line: 'L07', at: NOM.exit, amp: 8},
  {line: 'L08', at: CLAIM.overlap, amp: 10, flash: true},
  {line: 'L09', at: PN_AT.stamp, amp: 7},
  {line: 'L11', at: 0, amp: 14, flash: true},
];

export const MelakaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, basics: Basics, votesseats: VotesSeats, johor: Johor, n9: NSembilan, nominated: Nominated, claims: Claims, pn: PnScene, scenarios: Scenarios, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [{line: 'L11', from: -0.1, to: 3.5}],
  audioDir: 'melaka',
  backdrop: WarRoom,
  cover: {component: MelakaCover, seconds: COVER_S, sfx: 'chess'},
});
export const melakaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
