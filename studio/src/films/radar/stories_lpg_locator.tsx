import {prog} from '../../lib/motion';
import {Story, makeRadar} from './Radar';
import {lpgTall} from './stories_lpg_tall';
import {Locator} from './fxLocator';
import SEPANG from './lpg/sepang_ring.json';

// TEMPLATE for the locator dive (approved as the default for new RADARs 30 Okt 2026; not for posting). The LPG RADAR on stage
// 'tall' + hero contrast + `locator`, built as a before/after against RadarLpgTall. Only the intro (0 to 4 s) changes.
// A new story copies the LOC block, the OPEN view, the two satellite patches and the hl lines below; the rest of the Story
// fields are in stories_lpg.tsx. Data for a new place: district ring from research/geo/mys_adm2_full.geojson, Selangor-style
// masks with tools/radar_tex.py mask (mys_adm1_full), patches with tools/sat_tex.py (z12 wide, z14 close; run from an empty
// folder with plain python3). The engine checks every big camera move for content (moveRule).
// 1. the opening view frames Sepang district in the stage band (was centred west of it, the destination under the text);
// 2. place ladder MALAYSIA / SELANGOR / SEPANG / SUNGAI PELEK types on as the dive passes each scale;
// 3. the Sepang district outline (geoBoundaries ADM2, full detail: 131 points) draws, then a target box around Sungai Pelek; both grow with the dive,
//    and the box corners then become the frame of the 3D illustration (the dive ends inside the box);
// 4. anchor KLIA (after the seal clears) with a measured dashed line from Sungai Pelek; when KLIA leaves the frame it becomes
//    an edge chip with the distance and the line follows it;
// 5. satellite all the way down (no grey-relief to photo pop): a z12 patch under the opening view, then a z14 patch (about
//    10 m a pixel; sel15 is about 70) fades in mid-dive (Patch `show`) so the arrival shows real fields, roads and KLIA.
// KLIA distance: KLIA reference point 2.7433, 101.6981 to Sungai Pelek town 2.65, 101.7167 = 10.6 km (great circle).

const OPEN = {lat: 2.8, lon: 101.74, alt: 225, tilt: 6, head: 0};
const SUNGAI_PELEK: [number, number] = [2.65, 101.7167];
/** One satellite look for the whole dive: a z12 patch (about 38 m a pixel) that covers the opening frame, then a z14 patch
 * (about 10 m) that fades in mid-dive and covers every frame from alt 80 down (edges checked with a projection script). */
const WIDE_BOX: [number, number, number, number] = [101.3, 2.0, 102.2, 3.35];
const SAT_BOX: [number, number, number, number] = [101.5, 2.45, 101.9, 2.95];
/** The 3D illustration's frame on stage 'tall' (LpgCanvas box 360 to 1220, under ILUSTRASI 3D at y 330). */
const STAGE_RECT: [number, number, number, number] = [64, 380, 1016, 1100];

const LOC: Locator = {
  ladder: [
    {name: 'MALAYSIA', at: 0.2},
    {name: 'SELANGOR', at: 0.5},
    {name: 'SEPANG', at: 1.1},
    {name: 'SUNGAI PELEK', at: 1.8},
  ],
  ring: {pts: SEPANG as [number, number][], from: 1.0, to: 2.6}, // out before the close-up: the Selangor border (finer data) carries the river line from there
  box: {at: SUNGAI_PELEK, km: 4, from: 1.8, to: 4.6, into: {at: 3.3, rect: STAGE_RECT}},
  anchors: [
    {name: 'KLIA', at: [2.7433, 101.6981], from: 1.3, to: 4.0, dist: '11 KM DARI\nSUNGAI PELEK', origin: {at: SUNGAI_PELEK, from: 1.9}},
  ],
  until: 4.0,
};

export const lpgLocator: Story = {
  ...lpgTall,
  cam: [{t: 0, ...OPEN}, {t: 1.2, ...OPEN}, ...lpgTall.cam.slice(2)],
  // Sentinel-2 cloudless 2016, EOX, CC BY 4.0; Selangor masks rasterised from geoBoundaries ADM1 full detail (mys_adm1_full)
  patches: [
    ...lpgTall.patches,
    {tex: 'sepang_wide.jpg', box: WIDE_BOX, maskA: 'sepang_wide_sel.png'},
    {tex: 'sepang_sat.jpg', box: SAT_BOX, maskA: 'sepang_sel.png', show: 'sepang_sat'},
  ],
  hl: {...lpgTall.hl, 'sepang_wide_sel.png': lpgTall.hl['sel15_sel.png'], 'sepang_sel.png': lpgTall.hl['sel15_sel.png'], sepang_sat: (t) => prog(t, 1.6, 2.4)},
  locator: LOC,
};
export const RadarLpgLocator = makeRadar(lpgLocator);
