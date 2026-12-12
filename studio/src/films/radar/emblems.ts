import REG from './emblems.json';
import SHAPES from './emblem_shapes.json';

// Every negeri and negara PAKSI shows gets its emblem (user, 24 Oct 2026, after @insidegeopolitics).
// emblems.json comes from tools/emblems.py: file in public/shared/assets (silver: the seal's pre-baked silver copy), the most
// inland lat/lon, two flag colours for the ring.
// Malaysia is the Jalur Gemilang's crescent and star, never the Jata Negara.

export type Emblem = {file: string; silver: string; kind: 'emblem' | 'flag'; lat: number; lon: number; fitKm: number; flagFile: string | null; ring: [string, string]; wikidata: string};
/** Outer rings of the place's land, [lat, lon] points (tools/emblems.py, tiny islands dropped). */
export type Rings = [number, number][][];

const reg = REG as unknown as Record<string, Emblem>;

/** Fails the render for an unknown place, so a missing emblem never ships silently. */
export const emblem = (place: string): Emblem => {
  const e = reg[place];
  if (!e) throw new Error(`No emblem for "${place}": add a PLACES row in tools/emblems.py and run it. Known: ${Object.keys(reg).join(', ')}`);
  return e;
};

export const shapeOf = (place: string): Rings => (SHAPES as unknown as Record<string, Rings>)[place] ?? [];
