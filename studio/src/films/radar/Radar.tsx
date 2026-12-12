import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, W} from '../../lib/theme';
import {KitSpec, kitCues, sfxFile} from '../../lib/sfxKit';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, blurFor, prog, speedOf} from '../../lib/motion';
import {BeatMap, Warp, fromStart, nearestWithin, useBeatMap, warpOf} from '../../lib/beats';
import {Flash, Grain, useShake} from '../../components/fx';
import {DirBlur} from '../../components/motion/DirBlur';
import {FollowPill} from '../../components/silent/Follow';
import {SeriesLabel, SeriesTag} from '../../components/SeriesLabel';
import {CamKey, CamPose, Globe, Patch, camAt, camGround, projector, screenMetres} from './globe';
import TEX_META from '../../../public/radar/tex_meta.json';
import {COVER_S, CoverCard, CoverCardSpec} from './coverCard';
import {Announce, BulletinSpec, END_S, EndCard, Scrim, annK, bulletinMap, titleAtOf} from './bulletin';
import {AMBER, Badge, BadgeImg, Barcode, DateStamp, HeadLine, MONO, Pin, Plane, RadarSweep, Reticle, Scope, Seal, Seg, SonarRing, TORN_DROP, Tag, TEXT_W, TEXT_X, TornCard, badgeScale, decode, ramp, span} from './ui';
import {emblem, shapeOf} from './emblems';
import {Territory, TerritoryStyle} from './territory';
import {Locator, LocatorMap, LocatorTop, locatorOn} from './fxLocator';
import {MissionMap, MissionTop, missionCues, missionHud, missionRule} from './mission/fxMission';
import type {Summary} from './summary/types';
import {SummaryLayer, askOf, countErr, minSOf, screenPlaces, summaryCues, summaryK, summarySpan} from './summary/fxSummary';
import {mapFrameOk, mapLayoutProblems} from './summary/MapFacts';

// NEW STORIES (default since 17 Oct 2026): motion: 'grammar', look: 'v2', label and coverCard; template stories_sawit_v2.tsx.
// PAKSI RADAR engine: a 16 s seamless loop in the @netwatchglobal1 format (one continuous map move, text block in the
// 52–75 % band, signature sound, no voice). Each story only supplies its words, map, camera keys and evidence card.

export const DUR = 16;
const MUSIC_S = 16; // the signature loop's length; longer stories repeat it on the bar line
/** Shared beats (seconds) for a story of `dur` seconds. The camera's last key must equal its first so the loop is invisible. */
/** d: text delay (s) for stories that open on a cold-open layer before the headline. */
const timeline = (dur: number, d = 0) => ({tag: 0.25 + d, head: [0.35 + d, 1.35 + d], rule: [0.9 + d, 1.6 + d], body: [1.9 + d, 3.1 + d], pill: 3.05 + d, src: dur - 3, out: [dur - 0.7, dur - 0.15], follow: dur - 4.1}) as const;
type TL = ReturnType<typeof timeline>;

type LatLon = [number, number];
export type Proj = (lat: number, lon: number, altKm?: number) => {x: number; y: number; visible: boolean};
export type OverlayProps = {t: number; frame: number; proj: Proj; cover: number};
export type BadgeSpec = {lat: number; lon: number; on: [number, number][]; label: string; big?: string; unit?: string; sub: string; dx?: number; dy?: number; img?: BadgeImg; slam?: boolean; icon?: string};
export type PinSpec = {lat: number; lon: number; from: number; to: number; label: string; sub?: string; side?: 'left' | 'right'; tone?: 'amber' | 'ink'; icon?: string; /** pin sub-label size, default 22 */ subPx?: number};
/** Territory seal on a negeri or negara (emblems.json label, e.g. 'Kedah', 'Indonesia'): its emblem on its own land while it is
 * on screen (user, 24 Oct 2026). lat/lon override the most-inland point; name overrides the ring text (default: place). */
export type SealSpec = {place: string; from: number; to: number; lat?: number; lon?: number; name?: string; size?: number; tag?: string;
  /** 'seal' (default): ring badge only. Territory designs cover the whole land (25 Oct 2026): 'fill' (IG), 'drape', 'stamp', 'holo'. */
  style?: 'seal' | TerritoryStyle;
  /** territory styles: land fill colour instead of the flag's first colour (so two lit countries can differ) */
  fill?: string;
  /** orbit: nudge the label chip by px (default 0, hangs under the emblem) */
  chipDx?: number; chipDy?: number};
/** A plane icon along `path` (lat/lon waypoints) between `from` and `to`; `tag` pops beside it at `tagAt`. */
export type FlightSpec = {path: LatLon[]; from: number; to: number; tag?: string; tagAt?: number; note?: string; tagSide?: 'left' | 'right'; hero?: boolean; formation?: boolean; fighter?: boolean; hold?: number};
/** Ground height in km at a lat/lon (states.ts diveRelief). ground: the true ground, which every screen element (pins, badges,
 * seals, flights, locator, overlays) stands on. lift: a smooth ground for the camera target, so the camera doesn't bob over ridges. */
export type Relief = {ground: (lat: number, lon: number) => number; lift: (lat: number, lon: number) => number};
/** Mission briefing on a dive (mission/fxMission.tsx): live readouts during the dive (camera height, scale bar, coordinates
 * counting in), a landing title card (rule, place name, one data line) and, tone 'full', a crosshair and a lock-on on the
 * target. tone 'calm' (deaths, disasters, victims): readouts and title card only. SFX are added from the spec. */
export type Mission = {
  tone: 'full' | 'calm';
  target: [number, number]; // lat, lon of the story's place
  land: number; // story seconds: dive lands → title card + lock-on
  area?: string; // LOKASI reads this instead of coordinates, for crime stories where exact numbers would read as the scene
  place: string; // 'GUNUNG KINABALU'
  region: string; // 'SABAH'
  time: string; // '1 NOV, 09:14 WAKTU TEMPATAN'
  hud?: [number, number]; // readout window (s); default: start of the dive into `land` → land + 0.6
  /** Title card data line keeps only the region (no ground height, coordinates or time): for stories whose time is already on screen. Unset = as before. */
  plain?: boolean;
};
export type Story = {
  /** Sound kit, new posts only (4 Nov 2026): every cue, built-in ones too, comes from the Tactical or Stealth pool. Unset = the original sounds. */
  kit?: KitSpec;
  dur?: number; // seconds, default 16. Keep it ≤28 s: every RADAR hit ran 16–28 s, nothing at 33–45 s passed 17K views (Studio, 16 Oct 2026)
  /** 'grammar' (new shorts from 16 Oct 2026): headline and tag on screen from frame 0 (textDelay ignored, `top` drawn behind
   * the text block), speed blur on fast camera moves, card moves and slams, house easing (lib/motion) on the text block,
   * pins, badges and cards, and every camera move checked against the slow-camera rule. Unset = the original look. */
  motion?: 'grammar';
  /** 'v2' (key-visual review 17 Oct 2026, new shorts only): sans 800 headline (one amber word), brief of 15 words or fewer
   * (checked), no barcode, pill or "Ringkas:" in the text block, type floor (28 px read, 22 px labels). The map layer is
   * unchanged on purpose (lit region, amber pins, stamps stay). Pair with `coverCard`. Unset = the original text block. */
  look?: 'v2';
  /** 'tall' (prototype 30 Okt 2026, new posts only): the empty lower frame goes to the story. The v2 text block drops
   * TALL_DROP px (still clear of TikTok's caption), so the map/3D stage grows; the series tag shows full for the intro, then
   * shrinks to a chip under the scope (the full tag stays on the cover card for the grid). Unset = the v2 layout. */
  stage?: 'tall';
  /** 'calm' (user, 28 Okt 2026: "the intro is super rushed, sloppy with the map and emblem"): checked like the slow-camera
   * rule. Every seal stays up ≥ SEAL_MIN_S over a camera that is not zooming or panning, and every pin gets ≥ PIN_STILL_S fully
   * shown over a still camera. New RADARs set it; unset = no intro check (older stories). */
  intro?: 'calm';
  /** RADAR LITE BERITA (user, 6-7 Dis 2026): Netwatch fly-in from space, orbit over the country (and a dive + orbit on the state
   * when the story is a state). The text block is the whole story: title (head) and ONE full summary paragraph (brief, up to
   * LITE_BRIEF_MAX words, shown sentence by sentence: liteBlocks), then the sources. No closing question; no summary needed (if one is set it must
   * have no question and a source on every fact). The text block sits higher (LITE_TEXT_TOP). Template stories_lite.tsx. */
  lite?: true;
  /** lite SIARAN (user, 7 Dis 2026, MW vibe; Fable spec): 'LAPORAN RINGKASAN <topic>' announced over the live map at ANN
   * (after the landing, before the title), the title block enters at titleAt, and the last END_S is TAMAT SIARAN over the
   * dimmed map with a hard cut to black (bulletin.tsx). Use liteDur(brief, liteStart(s)) + END_S for dur. */
  bulletin?: BulletinSpec;
  /** New RADARs from 7 Nov 2026: the follow pill's handle at the 22 px label floor (LABEL_PX). Unset = 19 px, as posted. */
  floor?: true;
  /** Locator dive (default for new RADARs from 30 Okt 2026, fxLocator.tsx): the zoom carries "where" instead of empty terrain.
   * Place ladder under the date, district ring and target box on the ground (the box can become the next scene's frame),
   * known-place anchors with a measured line, and the story's pins drawn sharp (no speed blur). Setting it also turns on the
   * no-empty-move check (moveRule): every big camera move must carry something that changes on screen. Pair with a sharp
   * satellite patch (tools/sat_tex.py) that fades in mid-dive (Patch `show`). Unset = the original map layer, no check. */
  locator?: Locator;
  /** Mission briefing layer on the dive into `mission.land` (readouts, title card, lock-on). */
  mission?: Mission;
  /** Night look, 0..1 over story time (Globe `night`). */
  night?: (t: number) => number;
  /** Hillshade strength 0..1 on relief patches (Globe `shade`, 13 Dec 2026): each dive level's baked shade map lights the
   * slopes so mountains read as 3D, not a flat photo. Needs shade maps in the patches (new dives get them; old ones:
   * tools/state_tex.py shade <slug>). Unset = the unlit look. */
  shade?: number;
  /** Aerial-perspective haze 0..1 (Globe `haze`, 13 Dec 2026): ground beyond the camera target fades to warm dark grey on tilted
   * views, so the map has depth and the area behind the header chips calms down; the target and pins stay crisp. Unset = none. */
  haze?: number;
  /** 'dense' (Globe `mesh`, 13 Dec 2026): relief patches get square-celled meshes ~6x denser, so ridges and summits follow the height
   * map instead of 100-200 m facets. Unset = the old 360 x 300 mesh. */
  mesh?: 'dense';
  /** 'hd' (user, 1 Nov 2026: "the map must be much clearer, HD quality"): checked (mapRule) along the whole camera path, every 0.1 s
   * and at every key, not only at the keys. The finest patch shown under the target must resolve the screen: its real ground
   * metres per pixel (source data or texture, whichever is coarser, from public/radar/tex_meta.json) at most MAP_STRETCH screen
   * pixels while the camera holds or drifts, MOVE_STRETCH inside a big move (a dive must not cross a soft patch). Build close
   * patches with tools/sat_tex.py (Esri imagery, 2.4 m at z16) or tools/state_tex.py dive; a 30 m DEM hillshade or 10 m
   * Sentinel-2 goes mushy under a close dive. New RADARs set it. */
  map?: 'hd';
  /** True-scale relief under the patches (dives with height maps): the camera frames the lifted ground and screen elements sit
   * on it; with map 'hd', mapRule also checks the camera stays CLEAR_KM above the ground under it. Unset = sea-level maths. */
  relief?: Relief;
  /** look 'v2': a designed cover card as the FIRST COVER_S (0.3 s), then the story (moved to the front 17 Oct 2026: the user
   * found the end card odd when the video loops). Pick frame 0 in TikTok's cover picker; the story shifts by COVER_S. */
  coverCard?: CoverCardSpec;
  date: string;
  tag: string;
  head: Seg[][];
  headSize?: number;
  brief: string;
  brief2?: {at: number; text: string}; // v2: the brief retypes to this line from `at` (e.g. an appeal once the story beats start)
  pill: string;
  sources: string[]; // full links, shown at the end (not clickable, but on screen)
  barcode: string[];
  patches: Patch[];
  cam: CamKey[];
  hl: Record<string, (t: number) => number>; // per mask file
  fillAlt?: [number, number]; // see Globe; default suits a state-sized region
  badges: BadgeSpec[];
  pins: PinSpec[];
  seals?: SealSpec[];
  flights?: FlightSpec[];
  /** Closing evidence card (paper TornCard). A story closes on a card, a summary, or both (summaryRule). */
  card?: {from: number; to: number; credit: string; Body: React.FC<{t: number; frame: number}>};
  /** Closing summary beats over the map (summary/types.ts: panel, map, log, known), the question on the last beat. */
  summary?: Summary;
  photo?: {from: number; to: number; src: string; tag: string; credit: string; h?: number; reticle?: [number, number]}; // torn-paper photo beat before the card; h = card height; reticle = gunsight at (x, y) fractions
  chase?: {flight: number; from: number; to: number}; // camera rides on a flight's plane between from and to
  sweep?: {at: number; lat: number; lon: number; blips: LatLon[]}; // radar sweep that picks up blips
  hits?: number[]; // seconds: screen shake + flash
  music?: {src: string; start: number; vol?: number}; // a licensed track from public/shared/music instead of the RADAR loop; start = seconds into the file
  overlay?: React.FC<OverlayProps>; // story-specific layer drawn over the map (columns, streams, counters…)
  underlay?: React.FC<OverlayProps>; // story layer drawn on the map but under pins and badges (weather, atmosphere)
  top?: React.FC<OverlayProps>; // topmost layer, over the text block (cold opens); with motion 'grammar' it sits behind the text block
  front?: React.FC<OverlayProps>; // drawn above the closing summary and the text block's dark floor (e.g. answer chips under the question); unset = nothing
  scene3d?: React.FC<{t: number; frame: number}>; // real three.js objects inside the globe scene
  textDelay?: number; // seconds the text block waits (for a cold open); ignored with motion 'grammar'. Delayed headlines had the worst retention (16–28 %)
  label?: SeriesTag; // grid label under the scope while the headline shows (new posts from 16 Oct 2026); pick the in-app cover inside that window
  /** Beat sync to the sound the user adds in TikTok (memory paksi-beat-sync): map = public/beats/<map>.json from tools/beatmap.py,
   * start = where the sound starts in the song if not the map's own start. Story time is warped so hits, impact cues (stamps),
   * badge slams and card/photo in and out land on the nearest beat (±0.2 s), and camera keys that start a dive land on a bar
   * line (±0.6 s); everything between follows, so overlays and SFX stay in sync. Unset = no warp. */
  beats?: {map: string; start?: number};
  cues: {at: number; sfx: string; vol: number}[];
};

const baseCues = (TL: TL, g = false, v2 = false) => [
  {at: 0, sfx: 'ping', vol: 0.75},
  {at: 0.1, sfx: 'whoosh', vol: 0.45},
  ...(g ? [] : [{at: TL.head[0], sfx: 'decode', vol: 0.32}]), // grammar: the headline is already on screen, nothing decodes
  {at: TL.body[0], sfx: 'type', vol: 0.3},
  ...(v2 ? [] : [{at: TL.pill, sfx: 'blip', vol: 0.35}]), // v2: no source pill
  {at: TL.src, sfx: 'decode', vol: 0.28},
  ...(g ? [] : [{at: TL.out[0], sfx: 'decode', vol: 0.25}]),
];

/** SFX for the card beats, given when the card comes in (tear in, typing, band impact, tear out). */
export const cardCues = (from: number, to: number) => [
  {at: from - 0.05, sfx: 'tear', vol: 0.55},
  {at: from + 0.5, sfx: 'type', vol: 0.35},
  {at: from + 3.9, sfx: 'impact', vol: 0.55},
  {at: to - 0.15, sfx: 'tear', vol: 0.4},
];

const ease01 = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const DEG = Math.PI / 180;

/** Point at fraction p along a lat/lon polyline (distance-weighted, longitude scaled by latitude). */
const along = (path: LatLon[], p: number): LatLon => {
  const seg = path.slice(1).map(([la, lo], i) => Math.hypot(la - path[i][0], (lo - path[i][1]) * Math.cos(((la + path[i][0]) / 2) * (Math.PI / 180))));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = Math.min(1, Math.max(0, p)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, d / seg[i]) : 0;
      return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
    }
    d -= seg[i];
  }
  return path[path.length - 1];
};

// ---------- motion grammar helpers (only used when Story.motion === 'grammar') ----------

/** Lands with ARRIVE over `inS`, leaves with LEAVE over `outS`. */
const inOut = (t: number, a: number, b: number, inS = 0.5, outS = 0.35) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
/** Blur radius (px) for a 1-D position function of time. */
const blurOf = (pos: (t: number) => number, t: number, fps: number) => blurFor(speedOf(pos, t, fps), fps);
const TEXT_DROP = 40;
/** The closing window the text block gives way to: the photo (else card or summary) start to the card or summary end; with
 * both a card and a summary, one window over the two. */
const closeSpan = (s: Story): [number, number] => {
  const wins = [...(s.card ? [[s.card.from, s.card.to] as [number, number]] : []), ...(s.summary?.beats.length ? [summarySpan(s.summary)] : [])];
  return [s.photo?.from ?? Math.min(...wins.map((w) => w[0])), Math.max(...wins.map((w) => w[1]))];
};
/** Text block exit before the photo/card/summary (gone before it lands) and return after it (lands once it has left). */
const closes = (s: Story) => !!(s.card || s.photo || s.summary?.beats.length); // lite stories close on the text block itself
const textGone = (s: Story, t: number) => {
  if (!closes(s)) return 0;
  const [a, b] = closeSpan(s);
  return prog(t, a - 0.3, a - 0.05, LEAVE) * (1 - prog(t, b + 0.05, b + 0.5, ARRIVE));
};
/** The original look's hide over the same window. */
const textHide = (s: Story, t: number) => {
  if (!closes(s)) return 0;
  const [a, b] = closeSpan(s);
  return span(t, a - 0.12, b + 0.25, 0.18);
};

/** Screen speed of the map: how fast ground points ~300 px around the camera target move (pans, dives, chases). ground: their
 * height (km), so relief stories measure the lifted ground. */
const mapBlur = (poseAt: (t: number) => CamPose, t: number, fps: number, ground: Relief['ground'] = () => 0) => {
  const p = poseAt(t);
  const d = Math.min(20, (p.alt * 0.0837) / 111); // degrees ≈ 300 px at this altitude (FOV 30, 1920 px tall)
  const dl = d / Math.max(0.2, Math.cos(p.lat * DEG));
  const now = projector(p);
  const pts = ([[p.lat + d, p.lon], [p.lat - d, p.lon], [p.lat, p.lon + dl], [p.lat, p.lon - dl]] as LatLon[]).map(([la, lo]): [number, number, number] => [la, lo, ground(la, lo)]).filter(([la, lo, h]) => now(la, lo, h).visible);
  if (!pts.length) return {x: 0, y: 0};
  const cache = new Map<number, ReturnType<typeof projector>>();
  const P = (tt: number) => cache.get(tt) ?? cache.set(tt, projector(poseAt(tt))).get(tt)!;
  const mean = (axis: 'x' | 'y') => pts.reduce((sum, [la, lo, h]) => sum + speedOf((tt) => P(tt)(la, lo, h)[axis], t, fps), 0) / pts.length;
  return {x: blurFor(mean('x'), fps), y: blurFor(mean('y'), fps)};
};

/** Slow-camera rule (feedback-slower-camera): dives/climbs of 4x or more take ≥2.4 s, any other move ≥2 s. */
/** A camera segment is a big move when it zooms MOVE_ZOOM times or more, or pans at least MOVE_PAN frame widths (to a new
 * view). Slower drifts under the story (feedback-moving-background) are wanted and not checked. */
const MOVE_ZOOM = 2;
const MOVE_PAN = 1;
const MOVE_GAP_S = 0.3; // a hand-off gap this short is fine (one element out, the next in)
const within = (t: number, a: number, b: number) => t >= a && t <= b;
/** Shared by moveRule and mapRule: the camera segment a to b zooms MOVE_ZOOM times or more, or pans MOVE_PAN frame widths. */
const bigMove = (a: CamKey, b: CamKey) => {
  const km = Math.hypot((b.lat - a.lat) * 111, (b.lon - a.lon) * 111 * Math.cos(a.lat * DEG));
  return Math.max(a.alt / b.alt, b.alt / a.alt) >= MOVE_ZOOM || km >= MOVE_PAN * 0.3 * Math.min(a.alt, b.alt);
};
/** locator: no empty camera move. During every big move something on screen must change with it: a pin, seal, badge, flight,
 * locator ring/box/anchor, or a card/photo/summary beat over the map (story overlays are not seen here: anchor such beats with a locator
 * element). Gaps up to MOVE_GAP_S are allowed. */
export const moveRule = (s: Story & {locator: Locator}): string[] =>
  s.cam.slice(1).flatMap((b, i) => {
    const a = s.cam[i];
    if (!bigMove(a, b)) return [];
    const hud = s.mission ? missionHud(s.mission, s.cam) : null; // live height, scale and coordinates change every frame
    const on = (t: number) =>
      (hud ? within(t, hud[0], hud[1]) : false) ||
      s.pins.some((p) => within(t, p.from, p.to)) ||
      (s.seals ?? []).some((sl) => within(t, sl.from, sl.to)) ||
      s.badges.some((bd) => bd.on.some(([x, y]) => within(t, x, y))) ||
      (s.flights ?? []).some((f) => within(t, f.from, f.to)) ||
      (s.card ? within(t, s.card.from, s.card.to) : false) ||
      (s.summary?.beats ?? []).some((sb) => within(t, sb.from, sb.to)) ||
      (s.photo ? within(t, s.photo.from, s.photo.to) : false) ||
      locatorOn(s.locator, t);
    const gaps: string[] = [];
    let start = -1;
    for (let t = a.t; t <= b.t + 1e-6; t += 0.05) {
      const empty = !on(t);
      if (empty && start < 0) start = t;
      if ((!empty || t + 0.05 > b.t + 1e-6) && start >= 0) {
        const end = empty ? b.t : t;
        if (end - start > MOVE_GAP_S) gaps.push(`camera move ${a.t}–${b.t} s shows only the map from ${start.toFixed(2)} to ${end.toFixed(2)} s (add a pin, anchor, ring or box)`);
        start = -1;
      }
    }
    return gaps;
  });

/** One source pixel may cover up to this many screen pixels and still read sharp (Esri z16 at a 9 km dive is 0.95). */
const MAP_STRETCH = 1.5;
/** Inside a big camera move the speed blur hides some softness, so the patch may be a little coarser there. */
const MOVE_STRETCH = 2.5;
const MAP_STEP_S = 0.1;
const META: Record<string, {srcM: number; w: number}> = TEX_META;
const roundT = (t: number) => Math.round(t * 1e6) / 1e6;
/** relief: the camera stays at least this far above the ground right under it (km). */
const CLEAR_KM = 0.5;
type MapHit = {t: number; seg: number; tex: string; ratio: number; msg: string; missing?: string};
/** map 'hd': along the whole camera path (every MAP_STEP_S and every key), the finest patch drawn under the target (box holds
 * it, `show` past half) vs the screen pixel. Holds and drifts allow MAP_STRETCH, big moves MOVE_STRETCH. One message per camera
 * segment and texture: the worst sample. With relief, the camera (lifted target, alt back along the tilt) must also stay
 * CLEAR_KM above the true ground under it: one message per segment, the lowest sample. */
export const mapRule = (s: Story): string[] => {
  const keys = s.cam;
  const t0 = keys[0].t;
  const times = [...new Set([...Array.from({length: Math.round((keys[keys.length - 1].t - t0) / MAP_STEP_S) + 1}, (_, i) => t0 + i * MAP_STEP_S), ...keys.map((k) => k.t)].map(roundT))].sort((a, b) => a - b);
  const samples = times.map((t) => {
    const seg = Math.max(0, Math.min(keys.length - 2, keys.filter((k) => k.t <= t + 1e-9).length - 1)); // a key time belongs to the segment it starts
    const [a, b] = [keys[seg], keys[seg + 1]];
    const moving = !!b && t > a.t + 1e-6 && t < b.t - 1e-6 && bigMove(a, b);
    return {t, seg, moving, pose: camAt(keys, t, s.motion === 'grammar' ? CAMERA : undefined)};
  });
  const hits = samples.flatMap(({t, seg, moving, pose}): MapHit[] => {
    const under = s.patches.filter(({box: [lo0, la0, lo1, la1], show}) => pose.lon >= lo0 && pose.lon <= lo1 && pose.lat >= la0 && pose.lat <= la1 && (!show || (s.hl[show]?.(t) ?? 0) > 0.5));
    const p = under[under.length - 1];
    if (!p) return [];
    const m = META[p.tex];
    if (!m) return [{t, seg, tex: p.tex, ratio: Infinity, msg: '', missing: `${p.tex} has no entry in public/radar/tex_meta.json (build it with tools/sat_tex.py or tools/radar_tex.py)`}];
    const ground = Math.max(m.srcM, ((p.box[2] - p.box[0]) * 111320 * Math.cos(pose.lat * DEG)) / m.w);
    const screen = screenMetres(pose.alt);
    const stretch = ground / screen;
    const max = moving ? MOVE_STRETCH : MAP_STRETCH;
    if (stretch <= max) return [];
    const alt = Number(pose.alt.toFixed(pose.alt < 10 ? 1 : 0));
    return [{t, seg, tex: p.tex, ratio: stretch / max, msg: `t ${t.toFixed(2)} s (alt ${alt} km${moving ? ', moving' : ''}): ${p.tex} is ${ground.toFixed(1)} m per pixel on a ${screen.toFixed(1)} m screen pixel, ${stretch.toFixed(1)}x stretch (max ${max}); use a sharper patch (tools/sat_tex.py, tools/state_tex.py dive) or hold higher`}];
  });
  const worst = new Map<string, MapHit>();
  hits.filter((h) => !h.missing).forEach((h) => {
    const k = `${h.seg}|${h.tex}`;
    if (!worst.has(k) || h.ratio > worst.get(k)!.ratio) worst.set(k, h);
  });
  const relief = s.relief;
  const low = new Map<number, {t: number; gap: number; msg: string}>();
  if (relief) samples.forEach(({t, seg, pose}) => {
    const c = camGround({...pose, lift: relief.lift(pose.lat, pose.lon)});
    const ground = relief.ground(c.lat, c.lon);
    const gap = c.km - ground;
    if (gap >= CLEAR_KM || (low.get(seg)?.gap ?? Infinity) <= gap) return;
    const alt = Number(pose.alt.toFixed(pose.alt < 10 ? 1 : 0));
    low.set(seg, {t, gap, msg: `t ${t.toFixed(2)} s (alt ${alt} km, tilt ${(pose.tilt ?? 0).toFixed(0)}°): camera is ${c.km.toFixed(2)} km up over ${ground.toFixed(2)} km of ground, ${gap.toFixed(2)} km clear (needs ≥${CLEAR_KM}); hold higher or tilt less`});
  });
  const clear = [...low.values()].sort((a, b) => a.t - b.t).map((l) => l.msg);
  return [...new Set(hits.flatMap((h) => (h.missing ? [h.missing] : []))), ...[...worst.values()].sort((a, b) => a.t - b.t).map((h) => h.msg), ...clear];
};

/** map 'hd': a dive's speed blur grows with its zoom rate, so a whole-state dive (Sabah 2,144 km to 9 km, 238x) in 2.5 s
 * smears the sharp imagery into mush (state-dive demo, 1 Nov 2026). Each dive/climb of 4x or more takes ≥ DIVE_S_PER_LN · ln(zoom)
 * (old Kinabalu 19x in 2.5 s read fine; 238x needs 4.1 s). */
const DIVE_S_PER_LN = 0.75;
export const diveRule = (keys: CamKey[]): string[] =>
  keys.slice(1).flatMap((b, i) => {
    const a = keys[i];
    const zoom = Math.max(a.alt / b.alt, b.alt / a.alt);
    const need = DIVE_S_PER_LN * Math.log(zoom);
    return zoom >= 4 && b.t - a.t < need - 1e-6 ? [`cam ${a.t}–${b.t} s zooms ${zoom.toFixed(0)}x in ${(b.t - a.t).toFixed(1)} s; needs ≥${need.toFixed(1)} s or the speed blur smears the map`] : [];
  });

const camRule = (keys: CamKey[]) =>
  keys
    .slice(1)
    .map((b, i) => {
      const a = keys[i];
      const d = b.t - a.t;
      const zoom = Math.max(a.alt / b.alt, b.alt / a.alt);
      const moves = a.lat !== b.lat || a.lon !== b.lon || zoom > 1.001 || (a.tilt ?? 0) !== (b.tilt ?? 0) || (a.head ?? 0) !== (b.head ?? 0);
      if (zoom >= 4 && d < 2.4) return `cam key ${i}→${i + 1} (${a.t}–${b.t} s) dives/climbs ${zoom.toFixed(0)}x in ${d.toFixed(2)} s; needs ≥2.4 s`;
      if (moves && d < 2) return `cam key ${i}→${i + 1} (${a.t}–${b.t} s) moves in ${d.toFixed(2)} s; needs ≥2 s`;
      return '';
    })
    .filter(Boolean);

/** Calm-intro rule (Story.intro 'calm'): emblems and pins are shown on a still map long enough to read. */
const SEAL_MIN_S = 2.6; // seal window, so it is fully up for ~1.6 s between its 0.7 s rise and 0.35 s fall
const PIN_STILL_S = 1.2; // a pin is fully shown over a still camera for at least this long
const STILL_ZOOM_PER_S = 1.08; // a camera segment zooming slower than this per second counts as still
const STILL_PAN_PER_S = 0.08; // ... and panning less than this many frame widths per second
const segAt = (keys: CamKey[], t: number): [CamKey, CamKey] | undefined => {
  const i = keys.findIndex((k, j) => j > 0 && k.t > t);
  return i > 0 ? [keys[i - 1], keys[i]] : undefined;
};
const stillAt = (keys: CamKey[], t: number) => {
  const seg = segAt(keys, t);
  if (!seg) return true; // before the first key or after the last: the camera holds
  const [a, b] = seg;
  const d = Math.max(1e-6, b.t - a.t);
  const zoomRate = Math.pow(Math.max(a.alt / b.alt, b.alt / a.alt), 1 / d);
  const km = Math.hypot((b.lat - a.lat) * 111, (b.lon - a.lon) * 111 * Math.cos(a.lat * DEG));
  const frameW = 0.3 * Math.min(a.alt, b.alt); // frame width in km (FOV 30, 1080 of 1920 px)
  const turns = (a.tilt ?? 0) !== (b.tilt ?? 0) || (a.head ?? 0) !== (b.head ?? 0);
  return zoomRate <= STILL_ZOOM_PER_S && km / frameW / d <= STILL_PAN_PER_S && (!turns || d >= 4);
};
const introRule = (s: {cam: CamKey[]; seals?: SealSpec[]; pins: PinSpec[]}): string[] => {
  const steps = (a: number, b: number) => Array.from({length: Math.max(0, Math.round((b - a) / 0.05)) + 1}, (_, i) => a + i * 0.05);
  const sealErr = (s.seals ?? []).flatMap((sl) => {
    const out: string[] = [];
    if (sl.to - sl.from < SEAL_MIN_S - 1e-6) out.push(`seal ${sl.place} is up ${(sl.to - sl.from).toFixed(1)} s (needs ≥${SEAL_MIN_S} s)`);
    if (steps(sl.from, sl.to - 0.05).some((t) => !stillAt(s.cam, t))) out.push(`camera moves while the ${sl.place} seal is up (hold the map still under it)`);
    return out;
  });
  const pinErr = s.pins.flatMap((p) => {
    const shown = steps(p.from + 0.5, p.to - 0.25).filter((t) => stillAt(s.cam, t)).length * 0.05;
    return shown + 1e-6 < PIN_STILL_S ? [`pin ${p.label} is fully shown on a still map for ${shown.toFixed(1)} s (needs ≥${PIN_STILL_S} s)`] : [];
  });
  return [...sealErr, ...pinErr];
};

/** Story camera at story time t: the keyed path, the chase ride and, with relief, the target lifted on the smooth ground (so
 * the WebGL camera, projector and speed blur all frame the lifted map). */
export const poseOf = (s: Story) => {
  const g = s.motion === 'grammar';
  const chase = s.chase && s.flights ? s.flights[s.chase.flight] : undefined;
  const flyAt = (t: number): CamPose => {
    const keyed = camAt(s.cam, t, g ? CAMERA : undefined);
    if (!chase || !s.chase) return keyed;
    const e = g ? CAMERA : ease01;
    const w = e(ramp(t, s.chase.from, s.chase.from + 0.6)) * (1 - e(ramp(t, s.chase.to - 0.6, s.chase.to)));
    const [la, lo] = along(chase.path, easeInOut(ramp(t, chase.from, chase.to)));
    return {...keyed, lat: keyed.lat + (la - keyed.lat) * w, lon: keyed.lon + (lo - keyed.lon) * w};
  };
  const relief = s.relief;
  return (t: number): CamPose => {
    const p = flyAt(t);
    return relief ? {...p, lift: relief.lift(p.lat, p.lon)} : p;
  };
};
/** Screen projector at a pose; with relief every lat/lon (pins, badges, seals, flights, locator, overlays) stands on the true ground. */
export const projOf = (pose: CamPose, relief?: Relief): Proj => {
  const base = projector(pose);
  return relief ? (lat, lon, altKm = 0) => base(lat, lon, altKm + relief.ground(lat, lon)) : base;
};

/** Story.summary: a story closes on a card, a summary or both (not overlapping). Beats sorted, apart and inside the story; each
 * lasts at least its component's minimum (with the question on the last); item counts in each component's range; a closing
 * question; map beats keep every place in frame (mapFrameOk, ground-aware) at the beat's start and end. */
const sec = (x: number) => Number(x.toFixed(2));
export const summaryRule = (s: Story, dur = s.dur ?? DUR): string[] => {
  const sm = s.summary;
  if (!sm) return s.card || s.lite ? [] : ['story has neither card nor summary (add one to close the story)'];
  const {beats} = sm;
  if (!beats.length) return ['summary has no beats'];
  const poseAt = poseOf(s);
  const [a, z] = summarySpan(sm);
  const card = s.card && s.card.from < z && s.card.to > a ? [`card ${sec(s.card.from)}–${sec(s.card.to)} s overlaps the summary ${sec(a)}–${sec(z)} s`] : [];
  const ask = s.lite
    ? [...(sm.ask.trim() ? ['lite: no closing question (summary ask must be empty)'] : []), ...beats.flatMap((b, i) => (b.kind === 'panel' ? b.rows : b.kind === 'known' ? b.known : []).some((r) => !r.src) ? [`lite: beat ${i} has a fact without src`] : [])]
    : sm.ask.trim() ? [] : ['summary ask (the closing question) is empty'];
  const each = beats.flatMap((b, i) => {
    const name = `beat ${i} (${b.kind} ${sec(b.from)}–${sec(b.to)} s)`;
    const prev = beats[i - 1];
    const need = minSOf(b, askOf(sm, i));
    const counts = countErr(b);
    const frame = b.kind !== 'map' || counts.length ? [] : [b.from, b.to].flatMap((t) => {
      const proj = projOf(poseAt(t), s.relief);
      const hidden = b.places.filter((p) => !proj(p.lat, p.lon).visible).map((p) => p.name);
      if (hidden.length) return [`${name} at ${sec(t)} s: ${hidden.join(', ')} behind the globe`];
      const screen = screenPlaces(b.places, proj);
      const off = mapFrameOk(screen).map((e) => `${name} at ${sec(t)} s: ${e} (move the camera or pick nearer places)`);
      // 4 places + a time stamp often can't lay out without chips colliding (MapFacts probe: 38/300 clean); fail instead of overlapping
      return off.length ? off : mapLayoutProblems(screen, {ask: !!askOf(sm, i), contoh: sm.contoh, time: b.time}).map((e) => `${name} at ${sec(t)} s: ${e} (fewer places or a wider view)`);
    });
    return [
      ...(b.to <= b.from ? [`${name} ends before it starts`] : []),
      ...(prev && b.from < prev.to - 1e-6 ? [`${name} starts before beat ${i - 1} ends at ${sec(prev.to)} s (sort the beats, no overlap)`] : []),
      ...(b.from < 0 || b.to > dur + 1e-6 ? [`${name} is outside the story (0–${dur} s)`] : []),
      ...(b.to - b.from < need - 1e-6 ? [`${name} lasts ${(b.to - b.from).toFixed(2)} s; needs ≥${need.toFixed(2)} s`] : []),
      ...counts.map((e) => `${name}: ${e}`),
      ...frame,
    ];
  });
  return [...card, ...ask, ...each];
};

// ---------- beat sync (only used when Story.beats is set) ----------

const SNAP_S = 0.2; // story beats land on the nearest music beat within this
const DIVE_SNAP_S = 0.6; // a camera key that starts a dive lands on the nearest bar line within this
const DIVE_ZOOM = 1.5; // next key at least this much closer = a dive
/** Frame zones a seal must stay clear of (px): date stamp bottom, series tag left edge and bottom, text block top. */
const SEAL_CLEAR = {dateBottom: 300, tagX: 660, tagBottom: 560, textTop: 958};
const SLAM_LAND_S = 0.25; // a slam badge lands this long after its window opens (badgeScale: k * 2.2 = 1, k over 0.55 s)
const WARP_RATE: [number, number] = [0.8, 1.25]; // video/story speed between two anchors; outside this reads as a speed change
const STAMP_SFX = 'impact'; // stamps and slams sound with this cue

/** Story → video time warp that puts the story's beats on the music's. Anchors are tried most visible first; one is
 * skipped if it would change speed beyond WARP_RATE or break the slow-camera rule. */
export const radarWarp = (s: Story, m: BeatMap, dur: number): Warp => {
  const dives = s.cam.filter((k, i) => i > 0 && s.cam[i + 1] && s.cam[i + 1].alt * DIVE_ZOOM <= k.alt).map((k) => k.t);
  const onBeat = (t: number): [number, number[], number] => [t, m.beats, SNAP_S];
  const wants: [number, number[], number][] = [
    ...dives.map((t): [number, number[], number] => [t, m.downbeats, DIVE_SNAP_S]),
    ...(s.hits ?? []).map(onBeat),
    ...s.cues.filter((c) => c.sfx === STAMP_SFX).map((c) => onBeat(c.at)),
    ...s.badges.filter((b) => b.slam).flatMap((b) => b.on.map(([a]) => onBeat(a + SLAM_LAND_S))),
    ...[s.photo?.from, s.card?.from, s.card?.to, s.photo?.to, ...(s.summary?.beats ?? []).map((sb) => sb.from), s.summary?.beats.at(-1)?.to].filter((t): t is number => t !== undefined).map(onBeat),
  ];
  const strictCam = camRule(s.cam).length === 0;
  const fits = (pairs: [number, number][]) => {
    const rates = pairs.slice(1).map(([a, x], i) => (x - pairs[i][1]) / (a - pairs[i][0]));
    if (rates.some((r) => r < WARP_RATE[0] || r > WARP_RATE[1])) return false;
    const w = warpOf(pairs);
    return !strictCam || camRule(s.cam.map((k) => ({...k, t: w.toVideo(k.t)}))).length === 0;
  };
  const pairs = wants.reduce<[number, number][]>(
    (acc, [t, grid, win]) => {
      const v = nearestWithin(grid, t, win);
      if (v === undefined || t <= 0 || t >= dur || acc.some(([a]) => Math.abs(a - t) < 1e-6)) return acc;
      const next = [...acc, [t, v] as [number, number]].sort((a, b) => a[0] - b[0]);
      return fits(next) ? next : acc;
    },
    [[0, 0], [dur, dur]],
  );
  return warpOf(pairs);
};

const V2_BRIEF_MAX = 15;
const LITE_BRIEF_MAX = 40; // lite: one summary paragraph, at most ~5 lines at LITE_PARA_PX (Fable v3, 7 Dis 2026)
export const LITE_TEXT_TOP = 920; // lite: the text block's top (title + paragraph must end above TikTok's caption, y ~1500)
export const LITE_MAP_SHIFT = 110; // lite: map layer moves up this far so the subject sits between the date row and the text; `top` layers are not shifted
const LITE_PARA_PX = 36; // lite: paragraph size (v2 was 32: too small on a phone)
const LITE_SRC_PX = 26; // lite: sources size; they wrap at spaces only
const LITE_TAG_CHIP: [number, number] = [1.2, 1.8]; // lite: the series tag shrinks to a chip early and parks top left, under the date
export const LITE_BLOCK_AT = 2.4; // lite: the paragraph's first sentence appears here (title read first)
const LITE_READ_WPS = 3.2; // lite: each next sentence appears once the one before is read
const LITE_HOLD = 1.0; // lite: hold after the last sentence is read, before the sources
const wc = (x: string) => x.split(/\s+/).filter(Boolean).length;
/** lite: the paragraph as sentence blocks, each shown whole at `at` (no typing: Fable v3, the typewriter read cheap and slow). */
export const liteBlocks = (brief: string, start = LITE_BLOCK_AT): {text: string; at: number}[] =>
  brief.split(/(?<=\.)\s+(?=[A-Z0-9])/).reduce<{text: string; at: number}[]>((acc, text) => {
    const prev = acc[acc.length - 1];
    return [...acc, {text, at: prev ? prev.at + wc(prev.text) / LITE_READ_WPS : start}];
  }, []);
/** lite SIARAN: the title enters at titleAt, the first sentence LITE_BLOCK_AT - 0.4 after it (the title is read first). */
export const liteStart = (s: {bulletin?: BulletinSpec}): number => (s.bulletin ? titleAtOf(s.bulletin) + LITE_BLOCK_AT - 0.4 : LITE_BLOCK_AT);
/** lite: story length = last sentence read + hold + the 3 s of sources. */
export const liteDur = (brief: string, start = LITE_BLOCK_AT): number => {
  const b = liteBlocks(brief, start);
  const last = b[b.length - 1];
  return Math.round((last.at + wc(last.text) / LITE_READ_WPS + LITE_HOLD + 3) * 20) / 20;
};
const SUMMARY_DIM = 0.25; // the map dims this much under a summary (a card dims it 0.6)
const LITE_DIM = 0.35; // lite: the orbit stays visible above the panel (Fable, 7 Dis 2026: the frozen-looking panel hid it)
/** stage 'tall': how far the text block drops, and when the series tag shrinks to a chip (scale TAG_CHIP_SCALE). */
export const TALL_DROP = 150;
const TAG_CHIP: [number, number] = [3.0, 3.6];
const TAG_CHIP_SCALE = 0.5;
/** stage 'tall': callouts right of x 840 sit below this y, clear of the tag chip. */
export const TAG_CHIP_CLEAR = 480;
const dropOf = (s: Story) => (s.stage === 'tall' ? TALL_DROP : 0);
const V2_TEXT_W = 830; // clear of TikTok's right rail
/** look 'v2' text block: tag with an amber bar, sans 800 headline, a short brief typed by words, sources at the end. */
const TextBlockV2: React.FC<{s: Story; TL: TL; t: number; frame: number; fps: number}> = ({s, TL, t, frame, fps}) => {
  const g = s.motion === 'grammar';
  const hide = g ? textGone(s, t) : textHide(s, t);
  const out = g ? 1 : 1 - ramp(t, TL.out[0], TL.out[1]);
  const vis = (1 - hide) * (out > 0 ? 1 : 0);
  if (vis <= 0.01 || (s.bulletin && t >= TL.out[1])) return null; // SIARAN: the text cuts out for TAMAT SIARAN
  const tAt = s.bulletin ? titleAtOf(s.bulletin) : 0; // SIARAN: the title block waits for the announcement
  const on = (a: number) => (s.bulletin ? prog(t, tAt + a * 0.25, tAt + a * 0.25 + 0.45, ARRIVE) : g ? 1 : prog(t, a, a + 0.5, ARRIVE)); // grammar: on screen from frame 0
  const b2 = s.brief2 && t >= s.brief2.at ? s.brief2 : undefined;
  const words = (b2 ? b2.text : s.brief).split(/\s+/);
  const typed = b2 ? ramp(t, b2.at, b2.at + 0.8) : ramp(t, TL.body[0], TL.body[1]);
  const showSrc = t >= TL.src;
  const box: React.CSSProperties = {position: 'absolute', left: TEXT_X, top: s.lite ? LITE_TEXT_TOP : 990 + dropOf(s), width: V2_TEXT_W, opacity: vis};
  const body = (
    <>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.ink, opacity: on(TL.tag)}}>
        <span style={{width: 8, height: 28, background: AMBER}} />
        {s.tag}
      </div>
      <div style={{marginTop: 16}}>
        {s.head.map((line, i) => {
          const k = on(TL.head[0] + i * 0.14);
          return (
            <div key={i} style={{fontFamily: SANS, fontWeight: 800, fontSize: s.headSize ?? 88, lineHeight: s.lite ? 1.04 : 1.0, letterSpacing: s.lite ? '-0.01em' : -2.5, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
              {line.map((sg, j) => (
                <span key={j} style={{color: sg.s === 'a' ? AMBER : C.ink, fontWeight: sg.s === 'r' ? 600 : 800}}>
                  {j > 0 ? ' ' : ''}
                  {sg.w}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 22}}>
        {showSrc ? (
          <div style={{fontFamily: MONO, fontSize: s.lite ? LITE_SRC_PX : 22, lineHeight: 1.3, wordBreak: s.lite ? 'normal' : 'break-all', color: '#D9D8D2', opacity: g ? 1 - prog(t, TL.out[0], TL.out[1], LEAVE) : undefined}}>
            <span style={{color: AMBER, fontWeight: 800, fontSize: s.lite ? LITE_SRC_PX + 2 : 24}}>Sumber:</span>
            {s.sources.map((u, i) => (
              <div key={u} style={{marginTop: 6}}>{decode(u, Math.min(ramp(t, TL.src + 0.1 + i * 0.15, TL.src + 0.75 + i * 0.15), out), frame, 43 + i)}</div>
            ))}
          </div>
        ) : s.lite ? (
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: LITE_PARA_PX, lineHeight: 1.3, color: '#D8D7D1'}}>
            {liteBlocks(s.brief, liteStart(s)).map((b, i) => (
              <span key={i} style={{opacity: prog(t, b.at, b.at + 0.45, ARRIVE)}}>{i > 0 ? ' ' : ''}{b.text}</span>
            ))}
          </div>
        ) : (
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: '#D8D7D1', opacity: typed > 0 ? 1 : 0}}>{words.slice(0, Math.ceil(words.length * typed)).join(' ')}</div>
        )}
      </div>
    </>
  );
  if (!g) return <div style={box}>{body}</div>;
  return (
    <DirBlur y={blurOf((tt) => textGone(s, tt) * TEXT_DROP, t, fps)} style={{...box, transform: `translateY(${hide * TEXT_DROP}px)`}}>
      {body}
    </DirBlur>
  );
};

const TextBlock: React.FC<{s: Story; TL: TL; t: number; frame: number; fps: number}> = (props) => (props.s.look === 'v2' ? <TextBlockV2 {...props} /> : <TextBlockV1 {...props} />);

const TextBlockV1: React.FC<{s: Story; TL: TL; t: number; frame: number; fps: number}> = ({s, TL, t, frame, fps}) => {
  const g = s.motion === 'grammar';
  const hide = g ? textGone(s, t) : textHide(s, t);
  const out = g ? 1 : 1 - ramp(t, TL.out[0], TL.out[1]);
  const vis = (1 - hide) * (out > 0 ? 1 : 0);
  if (vis <= 0.01) return null;
  const on = (p: number) => (g ? 1 : p); // grammar: tag, headline and rule are on screen from frame 0
  const typed = ramp(t, TL.body[0], TL.body[1]);
  const showSrc = t >= TL.src;
  const brief = s.brief.slice(0, Math.floor(s.brief.length * typed));
  const box: React.CSSProperties = {position: 'absolute', left: TEXT_X, top: 958, width: TEXT_W, opacity: vis, fontFamily: MONO};
  const body = (
    <>
      <Tag label={s.tag} p={on(Math.min(ramp(t, TL.tag, TL.tag + 0.7), out))} frame={frame} />
      <div style={{position: 'relative', marginTop: 16}}>
        <svg width={18} height={22} style={{position: 'absolute', left: -32, top: 20, opacity: on(ramp(t, TL.head[0], TL.head[0] + 0.2))}}>
          <path d="M0 0 L16 11 L0 22 Z" fill={AMBER} />
        </svg>
        {s.head.map((line, i) => (
          <HeadLine key={i} segs={line} p={on(Math.min(ramp(t, TL.head[0] + i * 0.14, TL.head[1] + i * 0.14), out))} frame={frame} seed={i + 1} size={s.headSize ?? 64} />
        ))}
      </div>
      <div style={{height: 2, background: AMBER, opacity: 0.75, marginTop: 18, width: `${on(ramp(t, TL.rule[0], TL.rule[1])) * 92}%`}} />
      <div style={{marginTop: 18, height: 196, fontSize: 26, lineHeight: 1.36, color: C.ink}}>
        {showSrc ? (
          <div style={{fontSize: 21, lineHeight: 1.3, wordBreak: 'break-all', opacity: g ? 1 - prog(t, TL.out[0], TL.out[1], LEAVE) : undefined}}>
            <span style={{color: AMBER, fontWeight: 800, fontSize: 24}}>{decode('Sumber:', Math.min(ramp(t, TL.src, TL.src + 0.4), out), frame, 41)}</span>
            {s.sources.map((u, i) => (
              <div key={u} style={{marginTop: 6, color: '#D9D8D2'}}>
                <span style={{color: AMBER}}>↗ </span>
                {decode(u, Math.min(ramp(t, TL.src + 0.1 + i * 0.15, TL.src + 0.75 + i * 0.15), out), frame, 43 + i)}
              </div>
            ))}
          </div>
        ) : (
          <div style={{opacity: typed > 0 ? 1 : 0}}>
            <span style={{color: AMBER, fontWeight: 800}}>Ringkas: </span>
            {brief}
            {typed < 1 ? <span style={{display: 'inline-block', width: 14, height: 26, marginLeft: 2, background: AMBER, verticalAlign: -4}} /> : null}
          </div>
        )}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 14, opacity: showSrc ? 0 : ramp(t, TL.pill, TL.pill + 0.2)}}>
        <div style={{border: `2px solid ${AMBER}`, borderRadius: 24, padding: '6px 22px', fontSize: 22, color: C.ink, whiteSpace: 'nowrap'}}>
          Sumber <span style={{color: AMBER}}>|</span> <b>{decode(s.pill, ramp(t, TL.pill, TL.pill + 0.5), frame, 47)}</b>
        </div>
        <Barcode lines={s.barcode} k={1} />
      </div>
    </>
  );
  if (!g) return <div style={box}>{body}</div>;
  return (
    <DirBlur y={blurOf((tt) => textGone(s, tt) * TEXT_DROP, t, fps)} style={{...box, transform: `translateY(${hide * TEXT_DROP}px)`}}>
      {body}
    </DirBlur>
  );
};

export const makeRadar = (s: Story): React.FC<{noMusic?: boolean}> & {dur: number} => {
  const dur = s.dur ?? DUR;
  const g = s.motion === 'grammar';
  const TL0 = timeline(dur, g ? 0 : s.textDelay);
  // SIARAN: the sources and the follow pill finish before TAMAT SIARAN takes the last END_S
  const TL: TL = s.bulletin ? {...TL0, src: dur - END_S - 3, out: [dur - END_S - 0.1, dur - END_S], follow: dur - END_S - 4.1} : TL0;
  const v2 = s.look === 'v2';
  const cues = kitCues([...baseCues(TL, g, v2), ...s.cues, ...(s.mission ? missionCues(s.mission) : []), ...(s.summary ? summaryCues(s.summary) : [])], s.kit);
  const camErr = g ? camRule(s.cam) : [];
  const introErr = s.intro === 'calm' ? introRule(s) : [];
  const moveErr = s.locator ? moveRule({...s, locator: s.locator}) : [];
  const mapErr = s.map === 'hd' ? [...mapRule(s), ...diveRule(s.cam)] : [];
  const briefWords = s.brief.split(/\s+/).filter(Boolean).length;
  const briefMax = s.lite ? LITE_BRIEF_MAX : V2_BRIEF_MAX;
  const lookErr = v2 && briefWords > briefMax ? [`brief has ${briefWords} words; look 'v2' allows ${briefMax} (details go in the card and caption)`] : [];
  const missionErr = s.mission ? missionRule(s.mission, dur, s.cam) : [];
  const summaryErr = summaryRule(s, dur);
  const hud = s.mission ? missionHud(s.mission, s.cam) : undefined;
  const textTop = v2 ? 990 + dropOf(s) : 958; // where TextBlockV2 / V1 start: the mission block sits above it
  const coverS = v2 && s.coverCard ? COVER_S : 0;
  const total = dur + coverS;
  const relief = s.relief;
  const poseAt = poseOf(s);
  const cardK = (t: number) => {
    const c = s.card;
    return !c ? 0 : g ? inOut(t, c.from, c.to) : span(t, c.from, c.to, 0.35);
  };
  const photoK = (t: number) => (s.photo ? (g ? inOut(t, s.photo.from, s.photo.to) : span(t, s.photo.from, s.photo.to, 0.35)) : 0);
  const seals = (s.seals ?? []).map((sl) => ({...sl, e: emblem(sl.place), rings: shapeOf(sl.place)}));
  // Zero-overlap rule: a seal keeps to the clear map stage, under the date stamp, under the series tag and scope (top right,
  // up almost the whole story) and above the text block. Its land point stays its anchor; it only slides as far as it must.
  const sealAt = (x: number, y: number, size = 300) => {
    const r = size / 2;
    const cx = Math.min(Math.max(x, r + 24), W - r - 24);
    const yMax = SEAL_CLEAR.textTop + dropOf(s) - r - 8;
    const underDate = Math.min(Math.max(y, SEAL_CLEAR.dateBottom + r + 8), yMax);
    if (!s.label || s.lite || cx + r <= SEAL_CLEAR.tagX) return {x: cx, y: underDate};
    // beside the tag: slide left of it or down under it, whichever moves the seal less
    const left = {x: SEAL_CLEAR.tagX - r - 8, y: underDate};
    const down = {x: cx, y: Math.min(Math.max(y, SEAL_CLEAR.tagBottom + r + 8), yMax)};
    return Math.hypot(left.x - x, left.y - y) < Math.hypot(down.x - x, down.y - y) ? left : down;
  };
  const sealK = (sl: SealSpec, t: number) => (g ? inOut(t, sl.from, sl.to, 0.7, 0.35) : ramp(t, sl.from, sl.from + 0.7) * (1 - ramp(t, sl.to - 0.35, sl.to)));
  const pinK = (p: PinSpec, t: number) => (g ? inOut(t, p.from, p.to, 0.5, 0.25) : ramp(t, p.from, p.from + 0.5) * (1 - ramp(t, p.to - 0.25, p.to)));
  // grammar: slams keep a linear k (the badge's own drop is the landing curve); other badges land with ARRIVE
  const badgeK = (bd: BadgeSpec, t: number) => Math.max(...bd.on.map(([a, z]) => (g && !bd.slam ? inOut(t, a, z, 0.55, 0.25) : ramp(t, a, a + 0.55) * (1 - ramp(t, z - 0.25, z)))));
  const Film: React.FC<{noMusic?: boolean; warp?: Warp}> = ({noMusic, warp}) => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();
    if (camErr.length) throw new Error(`RADAR motion grammar, slow-camera rule: ${camErr.join('; ')}`);
    if (introErr.length) throw new Error(`RADAR calm intro: ${introErr.join('; ')}`);
    if (moveErr.length) throw new Error(`RADAR locator, no empty camera move: ${moveErr.join('; ')}`);
    if (mapErr.length) throw new Error(`RADAR map HD: ${mapErr.join('; ')}`);
    if (lookErr.length) throw new Error(`RADAR look v2: ${lookErr.join('; ')}`);
    if (missionErr.length) throw new Error(`RADAR mission: ${missionErr.join('; ')}`);
    if (summaryErr.length) throw new Error(`RADAR summary: ${summaryErr.join('; ')}`);
    // beats: the story runs on its own clock (t), warped so its beats land on the music; audio cues follow in video frames
    const t = warp ? warp.toStory(frame / fps) : frame / fps;
    const vf = (st: number) => Math.round((warp ? warp.toVideo(st) : st) * fps);
    const pose = poseAt(t);
    const shake = useShake((s.hits ?? []).map((h) => ({at: vf(h), amp: 26})));
    const proj = projOf(pose, relief);
    const card = cardK(t);
    const photo = photoK(t);
    const sum = summaryK(s.summary, t);
    const cover = Math.max(card, photo, sum); // story map layers, overlays and the label give way under a card, photo or summary
    const centre = proj(pose.lat, pose.lon);
    const hl = Object.fromEntries(Object.entries(s.hl).map(([k, f]) => [k, f(t)]));
    const follow = t - TL.follow;
    const blur = g ? mapBlur(poseAt, t, fps, relief?.ground) : {x: 0, y: 0};
    const drop = dropOf(s);
    const chip = s.lite ? prog(t, LITE_TAG_CHIP[0], LITE_TAG_CHIP[1], CAMERA) : s.stage === 'tall' ? prog(t, TAG_CHIP[0], TAG_CHIP[1], CAMERA) : 0;
    // mission panels hide with the text block (before a photo/card) and under any card
    const hide = Math.max(cover, g ? textGone(s, t) : textHide(s, t));
    const map = (
      <>
        <Globe patches={s.patches} pose={pose} hl={hl} dim={1 - Math.max(0.6 * Math.max(card, photo), SUMMARY_DIM * sum * (s.lite ? LITE_DIM : 1))} night={s.night?.(t)} shade={s.shade} haze={s.haze} mesh={s.mesh} fillAlt={s.fillAlt}>
          {s.scene3d ? <s.scene3d t={t} frame={frame} /> : null}
        </Globe>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 42% at 50% 33%, rgba(5,5,5,0) 45%, rgba(5,5,5,0.75) 100%)'}} />
        {s.underlay ? <s.underlay t={t} frame={frame} proj={proj} cover={cover} /> : null}
        {s.locator ? <LocatorMap t={t} frame={frame} proj={proj} cover={cover} spec={s.locator} /> : null}
        <SonarRing x={centre.x} y={centre.y} t={t} />
        {seals.map((sl) => {
          const sk = sealK(sl, t) * (1 - cover);
          if (sl.style && sl.style !== 'seal') {
            const e = {...sl.e, lat: sl.lat ?? sl.e.lat, lon: sl.lon ?? sl.e.lon, ring: sl.fill ? ([sl.fill, sl.e.ring[1]] as typeof sl.e.ring) : sl.e.ring};
            return <Territory key={sl.place + sl.from} style={sl.style} k={sk} t={t} frame={frame} e={e} rings={sl.rings} proj={proj} name={sl.name ?? sl.place} place={sealAt} tag={sl.tag} chipDx={sl.chipDx} chipDy={sl.chipDy} />;
          }
          const p = proj(sl.lat ?? sl.e.lat, sl.lon ?? sl.e.lon);
          const at = sealAt(p.x, p.y, sl.size);
          return p.visible ? <Seal key={sl.place + sl.from} x={at.x} y={at.y} k={sk} frame={frame} src={sl.e.silver} name={sl.name ?? sl.place} ring={sl.e.ring} flag={sl.e.kind === 'flag'} size={sl.size} /> : null;
        })}
        {(s.locator ? [] : s.pins).map((p) => { /* locator: the pins are drawn sharp in its screen layer */
          const at = proj(p.lat, p.lon);
          const k = pinK(p, t) * (1 - cover);
          return (
            <React.Fragment key={p.label + p.from}>
              {p.tone !== 'ink' ? <SonarRing x={at.x} y={at.y} t={(t - p.from) * 1.6} /> : null}
              {at.visible ? <Pin x={at.x} y={at.y} k={k} t={t} frame={frame} label={p.label} sub={p.sub} side={p.side} tone={p.tone} icon={p.icon} subPx={p.subPx} /> : null}
            </React.Fragment>
          );
        })}
        {(s.flights ?? []).map((f, i) => {
          const k = span(t, f.from, f.to + (f.hold ?? 0.7), 0.3) * (1 - cover);
          if (k <= 0) return null;
          const p = easeInOut(ramp(t, f.from, f.to));
          const trail = Array.from({length: 41}, (_, j) => proj(...along(f.path, (p * j) / 40)));
          const a = proj(...along(f.path, Math.max(0, p - 0.01)));
          const b = proj(...along(f.path, Math.min(1, p + 0.01)));
          const head = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
          return <Plane key={i} pts={trail} head={head} k={k} frame={frame} tag={f.tag} tagK={f.tagAt === undefined ? 0 : ramp(t, f.tagAt, f.tagAt + 0.4)} note={f.note} tagSide={f.tagSide} hero={f.hero} formation={f.formation} fighter={f.fighter} contrail={f.hero ? Array.from({length: 30}, (_, j) => proj(...along(f.path, Math.max(0, p - 0.22 + (0.22 * j) / 29)))) : undefined} />;
        })}
        {s.sweep ? (() => {
          const c = proj(s.sweep.lat, s.sweep.lon);
          return <RadarSweep x={c.x} y={c.y} t={t - s.sweep.at} blips={s.sweep.blips.map(([la, lo]) => proj(la, lo))} />;
        })() : null}
        {s.badges.map((bd) => {
          const b = proj(bd.lat, bd.lon);
          const bk = badgeK(bd, t);
          const badge = b.visible ? <Badge key={bd.label + bd.big} x={b.x + (bd.dx ?? 0)} y={b.y + (bd.dy ?? 0)} k={bk * (1 - cover)} frame={frame} label={bd.label} big={bd.big} unit={bd.unit} sub={bd.sub} img={bd.img} slam={bd.slam} icon={bd.icon} /> : null;
          if (!g || !badge) return badge;
          // grammar: a fast scale (slam drop, pop-in) blurs by the speed of the badge's edge (half its 340 px width)
          const r = blurOf((tt) => badgeScale(badgeK(bd, tt), bd.slam) * 170, t, fps);
          return <DirBlur key={bd.label + bd.big} x={r} y={r} style={{position: 'absolute', inset: 0}}>{badge}</DirBlur>;
        })}
        {s.overlay ? <s.overlay t={t} frame={frame} proj={proj} cover={cover} /> : null}
      </>
    );
    const torn = (kAt: (t: number) => number, el: React.ReactElement) =>
      g ? <DirBlur y={blurOf((tt) => (1 - kAt(tt)) * TORN_DROP, t, fps)} style={{position: 'absolute', inset: 0}}>{el}</DirBlur> : el;
    return (
      <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
        <AbsoluteFill style={{transform: shake}}>
        {(() => {
          const m = g ? <DirBlur x={blur.x} y={blur.y} style={{position: 'absolute', inset: 0}}>{map}</DirBlur> : map;
          // lite: the whole map layer (globe, seals, pins, overlay) rides up so the subject sits above the taller text block
          const bm = s.bulletin ? bulletinMap(s.bulletin, t, dur) : undefined; // SIARAN: dim + desaturate under the announcement and the end card
          return s.lite ? <AbsoluteFill style={{transform: `translateY(${-LITE_MAP_SHIFT}px)${bm ? ` scale(${bm.scale})` : ''}`, filter: bm?.filter}}>{m}</AbsoluteFill> : m;
        })()}
        {g && s.top ? <s.top t={t} frame={frame} proj={proj} cover={cover} /> : null}
        {g && s.locator ? <LocatorTop t={t} frame={frame} proj={proj} cover={cover} spec={{...s.locator, pins: s.pins}} /> : null}
        {s.mission && hud ? <MissionMap t={t} m={s.mission} hud={hud} proj={proj} hide={hide} /> : null}
        <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(5,5,5,${s.lite ? 0.75 : 0.55}) 0px, rgba(5,5,5,0) ${s.lite ? 420 : 380}px, rgba(5,5,5,0) ${820 + drop}px, rgba(5,5,5,0.86) ${1060 + drop}px, #050505 ${1520 + drop}px)`}} />
        {s.bulletin ? (() => {
          const bm = bulletinMap(s.bulletin, t, dur);
          return (
            <>
              <Scrim a={bm.scrim} band={bm.band} />
              <Announce b={s.bulletin} t={t} frame={frame} fps={fps} />
            </>
          );
        })() : null}
        <TextBlock s={s} TL={TL} t={t} frame={frame} fps={fps} />
        <div style={{position: 'absolute', left: TEXT_X, top: 222}}>
          <DateStamp date={s.date} frame={frame} p={1} />
        </div>
        <div style={{position: 'absolute', right: 64, top: 200, opacity: follow > 0 && follow < 3.2 ? 0 : 1}}>
          <Scope t={t} />
        </div>
        <div style={{position: 'absolute', right: 56, top: 236}}>{follow > 0 && follow < 3.2 ? <FollowPill t={follow} dur={3.2} floor={s.floor} /> : null}</div>
        {s.label ? (
          <div style={{position: 'absolute', ...(s.lite ? {left: TEXT_X - 8, top: 300} : {right: 64, top: 344}), transform: chip > 0 ? `scale(${1 - (1 - TAG_CHIP_SCALE) * chip})` : undefined, transformOrigin: s.lite ? 'top left' : 'top right'}}>
            <SeriesLabel tag={s.label} kicker={1 - chip} opacity={ramp(t, TL.tag, TL.tag + 0.5) * (1 - cover) * (1 - ramp(t, TL.src - 0.4, TL.src)) * (s.bulletin ? 1 - annK(t) : 1)} />
          </div>
        ) : null}
        {s.mission && hud ? <MissionTop t={t} m={s.mission} hud={hud} poseAt={poseAt} fps={fps} relief={relief} textTop={textTop} hide={hide} /> : null}
        {s.photo
          ? torn(
              photoK,
              <TornCard k={photo} credit={s.photo.credit} frame={frame} h={s.photo.h} eased={g}>
                <Img src={staticFile(`shared/assets/${s.photo.src}`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.15)', transformOrigin: s.photo.reticle ? `${s.photo.reticle[0] * 100}% ${s.photo.reticle[1] * 100}%` : '50% 50%', transform: `scale(${1.02 + 0.13 * ramp(t, s.photo.from, s.photo.to)})`}} />
                {s.photo.reticle ? <Reticle x={940 * s.photo.reticle[0]} y={(s.photo.h ?? 1040) * s.photo.reticle[1]} t={t - s.photo.from - 0.3} /> : null}
                <div style={{position: 'absolute', left: 40, top: 40, background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 26, padding: '4px 12px'}}>{s.photo.tag}</div>
              </TornCard>,
            )
          : null}
        {s.summary ? <SummaryLayer sm={s.summary} t={t} proj={proj} /> : null}
        {s.front ? <s.front t={t} frame={frame} proj={proj} cover={cover} /> : null}
        {s.card
          ? torn(
              cardK,
              <TornCard k={card} credit={s.card.credit} frame={frame} eased={g}>
                <s.card.Body t={t - s.card.from} frame={frame} />
              </TornCard>,
            )
          : null}
        {s.bulletin ? <EndCard t={t} dur={dur} frame={frame} fps={fps} /> : null}
        </AbsoluteFill>
        {!g && s.top ? <s.top t={t} frame={frame} proj={proj} cover={cover} /> : null}
        {!g && s.locator ? <LocatorTop t={t} frame={frame} proj={proj} cover={cover} spec={{...s.locator, pins: s.pins}} /> : null}
        <Flash at={(s.hits ?? []).map(vf)} strength={0.4} />
        <Grain opacity={0.1} />
        {noMusic ? null : s.music ? (
          <Audio src={staticFile(`shared/music/${s.music.src}`)} trimBefore={Math.round(s.music.start * fps)} volume={(f) => (s.music?.vol ?? 0.6) * Math.min(1, f / 6, (dur * fps - f) / 30)} />
        ) : Array.from({length: Math.ceil(dur / MUSIC_S)}, (_, i) => (
              <Sequence key={`m${i}`} from={i * MUSIC_S * fps} durationInFrames={Math.round(Math.min(MUSIC_S, dur - i * MUSIC_S) * fps)}>
                <Audio src={staticFile('radar/music.mp3')} volume={(f) => 0.5 * Math.min(1, (f + i * MUSIC_S * fps) / 3, (dur * fps - f - i * MUSIC_S * fps) / 6)} />
              </Sequence>
            ))}
        {cues.map((c, i) => (
          <Sequence key={i} from={vf(c.at)}>
            <Audio src={staticFile(sfxFile(c.sfx, `radar/sfxn/${c.sfx}.wav`))} volume={c.vol} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  };
  // look v2: the cover card is the first COVER_S (silent); the story plays after it in a Sequence, so its own clock,
  // cues and music all start at the story's frame 0
  const withCover = (Story: React.FC<{noMusic?: boolean}>): React.FC<{noMusic?: boolean}> => {
    if (!coverS || !s.coverCard) return Story;
    const spec = s.coverCard;
    const Covered: React.FC<{noMusic?: boolean}> = (props) => {
      const {fps} = useVideoConfig();
      const coverF = Math.round(coverS * fps);
      return (
        <AbsoluteFill style={{background: C.bg}}>
          <Sequence durationInFrames={coverF}>
            <CoverCard spec={spec} label={s.label} patches={s.patches} fillAlt={s.fillAlt} />
          </Sequence>
          <Sequence from={coverF}>
            <Story {...props} />
          </Sequence>
        </AbsoluteFill>
      );
    };
    return Covered;
  };
  if (!s.beats) return Object.assign(withCover(Film), {dur: total});
  const beats = s.beats;
  const BeatFilm: React.FC<{noMusic?: boolean}> = ({noMusic}) => {
    const m = useBeatMap(beats.map);
    // the sound starts at video 0, under the cover card, so the story's 0 sits coverS into the song
    const warp = useMemo(() => (m ? radarWarp(s, fromStart(m, (beats.start ?? m.start) + coverS), dur) : undefined), [m]);
    return warp ? <Film noMusic={noMusic} warp={warp} /> : null;
  };
  return Object.assign(withCover(BeatFilm), {dur: total});
};
