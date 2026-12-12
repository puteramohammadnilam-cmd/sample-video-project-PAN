import React from 'react';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {Cover} from '../../components/silent/Cover';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CityMap} from './CityMap';
import {Clip227, Clip600, ClipPerkeso, ColdOpen, EH_AT, GRAB_AT, K600_AT, P35_AT, P50_AT, PH_AT, R227_AT, RM160_AT} from './Clips';
import {BANNER_AT, EARN, Earnings, ITEM_AT, PERKS, POINT_AT, Package, Perks, Reactions, STEP_AT, Status} from './Scenes';
import script from './script.json';

const SCRIPT = script as SilentScript;
const each = (line: string, times: readonly number[], sfx: string, vol: number): Cue[] => times.map((at) => ({line, at, sfx, vol}));

// Cover: PM at the Budget speech, frame from the RM160 juta passage; a phone notification laid over it.
const CoverNotif: React.FC = () => (
  <div style={{position: 'absolute', right: 56, top: 640, width: 450, padding: '18px 22px', borderRadius: 26, background: 'rgba(38,36,30,0.95)', border: '1px solid rgba(255,176,0,0.55)', boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,176,0,0.25)', transform: 'rotate(-3deg)'}}>
    <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>Pendapatan · 2027</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: '#FFB000', letterSpacing: -2, lineHeight: 1.05}}>+RM227</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.ink}}>sebulan · sehingga · e-hailing</div>
  </div>
);
const GigCover: React.FC = () => (
  <Cover
    photo={{src: 'gig/cover_pm.png', credit: 'Foto: rakaman Dewan Rakyat, saluran YouTube rasmi Anwar Ibrahim', focusX: 760, scale: 1.3, top: 140, face: {x: 740, y: 110, w: 250, h: 250}, faceTag: 'Ucapan Belanjawan · 9 Okt'}}
    kicker="E-hailing & p-hailing"
    pre="Pakej RM160 juta:"
    lines={['RIDER DAPAT', 'BERAPA?']}
    overlay={<CoverNotif />}
  />
);
const COVER_S = 0.5;

// Volumes are relative to loudness-normalised clips in public/gig/sfxn (about -16 LUFS). Under speech keep hits at 0.35 or less.
const CUES: Cue[] = [
  {line: 'L01', at: 0, sfx: 'notif', vol: 0.35},
  {line: 'L01', at: GRAB_AT, sfx: 'ping', vol: 0.2},
  {line: 'L01', at: RM160_AT, sfx: 'impact', vol: 0.3},
  {line: 'L02', at: 0, sfx: 'swoosh_up', vol: 0.4},
  {line: 'L02', at: 0.55, sfx: 'impact', vol: 1},
  {line: 'L03', at: 0.2, sfx: 'scooter', vol: 0.3},
  {line: 'L03', at: K600_AT, sfx: 'counter', vol: 0.25},
  ...each('L03', [EH_AT, PH_AT], 'tap', 0.3),
  {line: 'L04', at: 0.1, sfx: 'vibrate', vol: 0.5},
  {line: 'L04', at: BANNER_AT, sfx: 'notif', vol: 0.6},
  ...each('L04', ITEM_AT, 'tap', 0.5),
  {line: 'L05', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L05', at: R227_AT, sfx: 'coins', vol: 0.3},
  {line: 'L06', at: EARN.eh[0], sfx: 'coins', vol: 0.55},
  {line: 'L06', at: EARN.switchAt, sfx: 'tap', vol: 0.6},
  {line: 'L06', at: EARN.ph[0], sfx: 'coins', vol: 0.45},
  {line: 'L07', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'L07', at: P35_AT, sfx: 'ping', vol: 0.25},
  {line: 'L07', at: P50_AT, sfx: 'ping', vol: 0.3},
  {line: 'L08', at: PERKS.ring[0], sfx: 'roll', vol: 0.4},
  {line: 'L08', at: PERKS.life, sfx: 'ping', vol: 0.45},
  {line: 'L08', at: PERKS.bank, sfx: 'register', vol: 0.55},
  {line: 'L09', at: 0.4, sfx: 'paper_slide', vol: 0.5},
  ...each('L09', STEP_AT.slice(0, 2), 'lock', 0.45),
  {line: 'L09', at: STEP_AT[2], sfx: 'mapping', vol: 0.5},
  {line: 'L10', at: 0.4, sfx: 'paper_slide', vol: 0.5},
  ...each('L10', POINT_AT, 'notif', 0.4),
  {line: 'L11', at: -2.56, sfx: 'riser', vol: 0.5},
  {line: 'L11', at: 0, sfx: 'bass_drop', vol: 0.8},
];

const IMPACTS: Impact[] = [
  {line: 'L01', at: RM160_AT, amp: 8, flash: true},
  {line: 'L02', at: 0.55, amp: 16, flash: true},
  {line: 'L05', at: R227_AT, amp: 8, flash: true},
  {line: 'L06', at: EARN.eh[1], amp: 6},
  {line: 'L07', at: P50_AT, amp: 6},
  {line: 'L08', at: PERKS.bank, amp: 6},
  {line: 'L11', at: 0, amp: 16, flash: true},
];

export const GigFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {coldopen: ColdOpen, clip600: Clip600, package: Package, clip227: Clip227, earnings: Earnings, clipperkeso: ClipPerkeso, perks: Perks, status: Status, reactions: Reactions, question: Question},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [
    // music sits far under every speech clip
    {line: 'L01', from: 0, to: 9.95},
    {line: 'L03', from: -0.1, to: 8.1},
    {line: 'L05', from: -0.1, to: 10.45},
    {line: 'L07', from: -0.1, to: 15.0},
    {line: 'L11', from: -0.1, to: 3.5},
  ],
  audioDir: 'gig',
  backdrop: CityMap,
  cover: {component: GigCover, seconds: COVER_S, sfx: 'impact'},
});
export const gigTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
