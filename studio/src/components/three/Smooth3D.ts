import {createContext} from 'react';

// Smooth-3D pass (13 Dis 2026, Fable 5.2 review of the ink-line sets): opt-in upgrades for 3D scenes, all off by default so
// every older film renders pixel-identical. A scene reads this context outside its canvas and provides it again inside
// (R3F v8 does not carry React context into the canvas).
//   path     camera moves keep their speed through a passing key and ease distance in log space (takeRules smoothPose):
//            no stop-go at every key, no late rush at the end of a dive
//   stable   lines under LINE_FLOOR px are drawn at the floor with less opacity (same ink, no sub-pixel crawl), and the four
//            tone steps get anti-aliased edges. (Alpha-to-coverage on line caps was tried: it puts bright dots on the joints
//            of translucent lines, so it is not used.)
//   density  repeated line sets that pass `spacing` fade out when their lines would sit closer than a few pixels (no moire)
//   round    wheels and hubs get ROUND_SEG facets instead of 20 (kit/geo), so close-up tyres are round, not polygons
//   shutter  pictures per frame for a camera shutter (components/three/Shutter); 0 = off. Costs render time.
export type Smooth3DOpts = {path?: boolean; stable?: boolean; density?: boolean; round?: boolean; shutter?: number};
export const Smooth3D = createContext<Smooth3DOpts>({});
/** DEFAULT for new 3D scenes since 13 Dec 2026 (user-approved, all five incl. shutter): wrap the film or story hero in
 *  <Smooth3D.Provider value={SMOOTH_DEFAULT}>. The canvas must provide it again inside ThreeCanvas, pass the path to
 *  poseAt / assertCamera / assertLabels and mount <Shutter> (ref cipfokusv2 GateStage, radar/lpg LpgCanvas). Shutter makes
 *  moving frames 2 to 3 times slower to render; held frames cost nothing extra. Older films leave it unset. */
export const SMOOTH_DEFAULT: Smooth3DOpts = {path: true, stable: true, density: true, round: true, shutter: 6};
export const LINE_FLOOR = 1.4; // px
