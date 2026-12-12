import {LineCurve3, Vector3} from 'three';
import {V3} from '../../components/three/Stage';
import {useBeat} from '../../lib/timeline';

// Where everything sits on the war-room table, and when it moves. Far (-z) = invokes religion more, left (-x) = more government in the economy.
// Spots come from V-Party v2 (V-Dem Institute), 2018: research/fokus_pilihanraya_review.md. Scale: z = -1.95 + (v2parelig + 3.98) * 0.629, x = (v2pariglef + 1) * 2.2.
// The six Malaysian parties nearly tie on economy (only UMNO right and PKR left stand out), so tied plates sit side by side to stay readable: x order is rough, z order is the data.

export const TX0 = -3.0;
export const TX1 = 3.0;
export const TZ = 2.45;

export const PW = 1.0; // plate width, depth, height
export const PD = 0.46;
export const PH = 0.62;

export const PARTIES = [
  {id: 'pas', x: 0.55, z: -1.95, side: 'pn'},
  {id: 'amanah', x: -0.75, z: -1.38, side: 'ph'},
  {id: 'bn', x: 1.55, z: -0.78, side: 'bn'},
  {id: 'bersatu', x: 0.35, z: -0.2, side: 'pn'},
  {id: 'pkr', x: -0.95, z: -0.09, side: 'ph'},
  {id: 'dap', x: 0, z: 1.24, side: 'ph'},
] as const;
export type PartyId = (typeof PARTIES)[number]['id'];

// Amerika: lands beside PAS by label, is lifted over the table to the DAP end by policy; his party stands at its own data spot.
export const US_LABEL: V3 = [1.7, 0, -1.95];
export const US_POLICY: V3 = [-1.15, 0, 1.3];
export const DEM_SPOT: V3 = [1.0, 0, 0.5];
export const US_PATH = new LineCurve3(new Vector3(...US_LABEL), new Vector3(...US_POLICY));
export const HOP_H = 0.95; // clears every plate
// Serbia: lands in the free corner, breaks up; the pieces come back together as PH at PRU14.
export const RS_SPOT: V3 = [1.95, 0, 0.55];
// Brazil: Lula beside PKR by story; his party at its own data spot.
export const BR_STORY: V3 = [-2.05, 0, -0.09];
export const PT_SPOT: V3 = [-1.98, 0, 1.95];

/** Where a plate goes when the table is cleared for Isra*el: straight to its nearest edge, none crossing another. */
export const OFF_TABLE: Record<PartyId, V3> = {
  pas: [0.55, 0, -TZ - 0.5],
  bersatu: [TX1 + 0.6, 0, -0.2],
  amanah: [TX0 - 0.6, 0, -1.38],
  bn: [TX1 + 0.6, 0, -0.78],
  pkr: [TX0 - 0.6, 0, -0.09],
  dap: [0, 0, TZ + 0.5],
};

export const FALL_H = 5.5;
export const FALL_S = Math.sqrt((2 * FALL_H) / 9.81);

/** Film-time seconds of every table event, read off the script so a line length change moves the action with it. */
export type Times = ReturnType<typeof useTimes>;
export const useTimes = () => {
  const {at, fps} = useBeat();
  const s = (id: string, off = 0) => at(id, off) / fps;
  return {
    land: PARTIES.map((_, i) => s('S01', 0.05 + 0.5 * i)),
    us: {land: s('S05', 0.75), hop: [s('S05', 1.6), s('S05', 6.8)] as [number, number], ghostEnd: s('S07'), dem: s('S07a', 0.6), gone: s('S10')},
    rs: {land: s('S11', 0.8), gather: [s('S12', 0.5), s('S12', 2.2)] as [number, number], plate: [s('S12', 2.2), s('S12', 2.6)] as [number, number], gone: s('S13')},
    br: {land: s('S14', 0.7), pt: s('S15', 0.7), gone: s('S16')},
    il: {
      fade: [s('S16', 0.2), s('S16', 1.4)] as [number, number],
      clear: [s('S16', 0.3), s('S16', 3.4)] as [number, number],
      doors: [s('S17', -0.5), s('S17', 0.8)] as [number, number],
      rise: [s('S17', 0.1), s('S17', 1.5)] as [number, number],
      fill: [s('S17', 1.3), s('S17', 2.6), s('S17', 3.9), s('S17', 4.8)],
      sum: s('S18', 0.5),
      raam: s('S20', 0.2),
      backs: s('S21', 0.2),
    },
  };
};
