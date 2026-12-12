// Closing summary beats for RADAR (1 Nov 2026, user: "all should implement depends on the detail of the story... sometimes we
// need to put all style so people can understand better"). Four styles, chained in Story.summary; the closing question rides
// only on the last beat. Pick by what the story has:
//   log   - events with a clear time order (raids, accidents, a day of statements)
//   map   - facts that belong to different places (site, police station, council office)
//   known - what officials confirmed vs what is still unknown (accountability, ongoing probes)
//   panel - plain APA / SIAPA / BILA / BERAPA facts (anything else; the calm-tone default)
//   scale - amounts on one rail drawn to true scale, low to high (pay, prices, fares)

export type Cue = {at: number; sfx: string; vol: number};
/** Props every summary component takes. t = seconds since its beat started; ask = the closing question (last beat only);
 * contoh = mark as a fake demo. Without ask the component lays out its facts alone (no empty question slot). */
export type SummaryCommon = {t: number; ask?: string; contoh?: boolean};
export type PanelData = {title?: string; rows: {k: string; v: string; src?: string}[]; status?: string};
/** Story data in lat/lon; the engine projects each place to the screen (ground-aware) for the component. */
export type MapPlace = {lat: number; lon: number; name: string; fact: string; src?: string};
export type MapData = {places: MapPlace[]; time?: string};
export type MapScreenPlace = Omit<MapPlace, 'lat' | 'lon'> & {x: number; y: number};
export type LogData = {entries: {time: string; text: string; live?: boolean}[]; sources?: string};
export type KnownData = {known: {text: string; src: string}[]; unknown: string[]; head?: string}; // head: confirmed panel header, default DISAHKAN
/** rows low to high; hot = the amber row. */
export type ScaleData = {rows: {value: number; big: string; text: string; hot?: boolean}[]};

/** One beat of Story.summary, in story seconds. */
export type SummaryBeat =
  | ({kind: 'panel'; from: number; to: number} & PanelData)
  | ({kind: 'map'; from: number; to: number} & MapData)
  | ({kind: 'log'; from: number; to: number} & LogData)
  | ({kind: 'known'; from: number; to: number} & KnownData)
  | ({kind: 'scale'; from: number; to: number} & ScaleData);
/** ask: the closing question, shown on the last beat. credit: small source/credit line while the summary is up. */
/** lift: raise the whole summary this many px (a story that adds its own row under the question). */
export type Summary = {beats: SummaryBeat[]; ask: string; credit?: string; contoh?: boolean; lift?: number};
