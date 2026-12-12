// Template (1 Nov 2026, user: "a perfect visual of the whole state, then zoom in seamlessly"): whole-state opening plus a
// seamless dive with true 3D relief, all built by tools/state_tex.py. The camera opens on the whole state at its registry pose (states.json),
// holds for the seal, then dives through the nested dive.json levels (coarse to fine, tone-matched) to the target. map 'hd'
// checks every sample of the dive and its speed (diveRule). Built on the Kinabalu RADAR: only the map layer differs, and the
// dive window is stretched (a 238x whole-Sabah dive needs ~4.1 s) with every later beat slid back by the difference.
import React from 'react';
import {DIVE_HAZE, DIVE_MESH, DIVE_SHADE, DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {WORLD} from './card';
import {OverlayProps, Story, makeRadar} from './Radar';
import {kinabalu} from './stories_kinabalu';
import DIVE from './kinabalu/dive.json';

const PATCHES = divePatches(DIVE as DiveSpec);
const OPEN = stateView('Sabah');
const DIVE_FROM = 2.8; // whole-state hold ends (seal down)
const DIVE_TO = 5.3; // where the Kinabalu dive lands
const LAND = 7.0; // where this dive lands (diveRule: 238x needs 0.75 · ln 238 = 4.1 s)
/** Kinabalu time → this film's time (the dive window stretches, later beats slide), and back. */
const at = (t: number) => (t <= DIVE_FROM ? t : t <= DIVE_TO ? DIVE_FROM + ((t - DIVE_FROM) * (LAND - DIVE_FROM)) / (DIVE_TO - DIVE_FROM) : t + LAND - DIVE_TO);
const back = (t: number) => (t <= DIVE_FROM ? t : t <= LAND ? DIVE_FROM + ((t - DIVE_FROM) * (DIVE_TO - DIVE_FROM)) / (LAND - DIVE_FROM) : t - LAND + DIVE_TO);

const KOverlay = kinabalu.overlay!;
const KCard = kinabalu.card!;
const KBody = KCard.Body;
const Overlay: React.FC<OverlayProps> = (p) => <KOverlay {...p} t={back(p.t)} />;
const Body: React.FC<{t: number; frame: number}> = ({t, frame}) => <KBody t={back(t)} frame={frame} />;
const sabahLit = kinabalu.hl['seasia_sabah.png'];
const loc = kinabalu.locator!;

export const stateDive: Story = {
  ...kinabalu,
  map: 'hd',
  relief: diveRelief(DIVE as DiveSpec), // true-scale 3D ground; pins, anchors and the camera target sit on it
  shade: DIVE_SHADE, // hillshade the relief (dive.json shade maps), so the slopes read as 3D
  haze: DIVE_HAZE, // far ground fades on tilted views: depth, and a calmer map behind the header chips
  mesh: DIVE_MESH, // square-celled relief mesh ~6x denser, so ridges and summits follow the height map
  dur: at(kinabalu.dur!),
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, (t) => sabahLit(back(t))),
  // pan 0.35: the 89 km slide from Sabah's centre to the summit finishes while the camera is still high
  cam: [{t: 0, ...OPEN}, {t: DIVE_FROM, ...OPEN}, ...kinabalu.cam.slice(2).map((k, i) => ({...k, t: at(k.t), ...(i === 0 ? {pan: 0.35} : {})}))],
  pins: kinabalu.pins.map((p) => ({...p, from: at(p.from), to: at(p.to)})),
  locator: {
    ...loc,
    ladder: loc.ladder.map((l) => ({...l, at: at(l.at)})),
    ring: loc.ring && {...loc.ring, from: at(loc.ring.from), to: at(loc.ring.to)},
    box: loc.box && {...loc.box, from: at(loc.box.from), to: at(loc.box.to), into: loc.box.into && {...loc.box.into, at: at(loc.box.into.at)}},
    anchors: loc.anchors.map((a) => ({...a, from: at(a.from), to: at(a.to), origin: a.origin && {...a.origin, from: at(a.origin.from)}})),
    until: at(loc.until),
  },
  overlay: Overlay,
  hits: kinabalu.hits?.map(at),
  card: {from: at(KCard.from), to: at(KCard.to), credit: `${KCard.credit}. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS`, Body},
  cues: kinabalu.cues.map((c) => ({...c, at: at(c.at)})),
};

export const RadarStateDive = makeRadar(stateDive);
