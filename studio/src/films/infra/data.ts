import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Jalan, Air, Elektrik dan Banjir (19 Nov 2026).
// Facts: research/fokus_infra2027_facts.md (speech paras ~213-265; slides 204-248). Satellite: public/infra/sat.json (Esri).
// Pronouns: saya, anda, kita. Slides name almost no places: say so, never invent sites. No outcome animations (no drain "draining").

export const DUR = {H: 7.5, JL: 8.5, AI: 11.5, BS: 9.5, EL: 11.0, BJ: 13.5, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const PLATES: {src: string; from: LineId}[] = [
  {src: 'infra/gen/road.png', from: 'H'},
  {src: 'infra/gen/lra.png', from: 'AI'},
  {src: 'infra/gen/substation.png', from: 'EL'},
  {src: 'infra/gen/road.png', from: 'BJ'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['JALAN, AIR, ELEKTRIK', 'DAN BANJIR'],
  sub: 'Apa ada untuk jalan, air, elektrik dan banjir.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Hampir 27,000 km jalan di Johor diselenggara dengan RM697.2 juta melalui peruntukan MARRIS pada 2027.',
  hot: ['RM697.2', 'juta'],
  km: 27000,
  kmLabel: 'HAMPIR, KM JALAN DISELENGGARA',
  src: 'SLAID RASMI 204: PERUNTUKAN MARRIS',
  label: 'ILUSTRASI',
};

export type Row = {name: string; big: string; sub?: string; slide?: number};

export const ROAD = {
  kicker: 'JALAN',
  line: 'Ada juga peruntukan untuk jalan kampung, jalan utama, jambatan dan lampu jalan.',
  rows: [
    {name: 'Naik taraf dan lebar jalan kampung', big: 'RM50 juta', slide: 205},
    {name: 'Bina dan naik taraf jalan utama', big: 'RM35 juta', slide: 206},
    {name: 'Jambatan, lebar jalan dan lampu jalan', big: 'RM28.9 juta', sub: 'Jambatan dan lebar jalan RM17.9 juta, lampu jalan RM11 juta', slide: 208},
  ] as Row[],
  src: 'SLAID RASMI 205 HINGGA 209',
};

export const WATER = {
  kicker: 'AIR',
  line: 'RM20 juta untuk naik taraf tiga loji rawatan air.',
  hot: ['RM20', 'juta'],
  plants: ['Gunung Pulai', 'Sultan Ismail', 'Kahang'],
  quote: 'Tujuannya bekalan air bersih yang mencukupi, stabil dan berterusan, kata slaid rasmi.',
  sat: 'infra/sat.json', // only sites located with confidence get a satellite view
  satCredit: 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  src: 'SLAID RASMI 218',
};

export const BUS = {
  kicker: 'BAS',
  line: 'Bas Muafakat Johor diteruskan, percuma untuk warganegara Malaysia.',
  hot: ['percuma'],
  rows: [
    {name: 'Bas Muafakat Johor', big: 'RM31 juta', sub: '62 laluan di 16 PBT', slide: 210},
    {name: 'Bas perantara JB Sentral ke RTS Bukit Chagar', big: 'RM1.5 juta', slide: 212},
  ] as Row[],
  src: 'SLAID RASMI 210 DAN 212',
};

export const POWER = {
  kicker: 'ELEKTRIK',
  line: 'TNB belanja RM187.4 juta untuk 33 projek elektrik di Johor, untuk lebih 93,000 pengguna.',
  hot: ['TNB', '33', 'projek'],
  split: [
    {n: 2, label: 'pencawang baharu'},
    {n: 31, label: 'projek naik taraf'},
  ],
  gap: 'Tapak projek tidak dinamakan. Slaid hanya sebut seluruh Johor.',
  src: 'SLAID RASMI 223, UCAPAN PERENGGAN 239',
};

export const FLOOD = {
  kicker: 'BANJIR',
  line: 'Empat peruntukan banjir terbesar, jumlahnya RM153.7 juta.',
  hot: ['RM153.7', 'juta.'],
  rows: [
    {name: 'Pengurusan banjir oleh PBT', big: 'RM89.1 juta', slide: 231},
    {name: 'Selenggara sungai, parit dan kolam takungan', big: 'RM48.4 juta', slide: 230},
    {name: 'Longkang di kawasan hotspot banjir', big: 'RM8.3 juta', slide: 232},
    {name: 'Rancangan tebatan banjir', big: 'RM7.9 juta', slide: 233},
  ] as Row[],
  values: [89.1, 48.4, 8.3, 7.9],
  gap: 'Tujuh peruntukan banjir lain berjumlah RM25 juta. Senarai projek tidak dinyatakan.',
  src: 'SLAID 230 HINGGA 233, UCAPAN PERENGGAN 245 HINGGA 255',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Jalan, Air, Elektrik dan Banjir selesai.',
  doneHot: ['Jalan,', 'Air,', 'Elektrik', 'Banjir'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027. Imej satelit: Esri, Maxar, Earthstar Geographics. Gambar jalan, loji air dan pencawang ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a}`),
  L('JL', `${ROAD.kicker} ${ROAD.line}`),
  L('AI', `${WATER.kicker} ${WATER.line}`),
  L('BS', `${BUS.kicker} ${BUS.line}`),
  L('EL', `${POWER.kicker} ${POWER.line} ${POWER.gap}`),
  L('BJ', `${FLOOD.kicker} ${FLOOD.line} ${FLOOD.gap}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'H', at: 5.4, sfx: 'impact', vol: 0.4},
  {line: 'JL', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'JL', at: 1.6, sfx: 'type', vol: 0.2},
  {line: 'JL', at: 3.7, sfx: 'hit', vol: 0.3},
  {line: 'JL', at: 4.8, sfx: 'hit', vol: 0.3},
  {line: 'JL', at: 5.9, sfx: 'hit', vol: 0.3},
  {line: 'AI', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'AI', at: 1.0, sfx: 'tick', vol: 0.22},
  {line: 'AI', at: 2.0, sfx: 'pin', vol: 0.3},
  {line: 'AI', at: 3.5, sfx: 'pin', vol: 0.3},
  {line: 'AI', at: 5.0, sfx: 'pin', vol: 0.3},
  {line: 'BS', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'BS', at: 0.8, sfx: 'whoosh', vol: 0.3},
  {line: 'BS', at: 4.2, sfx: 'hit', vol: 0.3},
  {line: 'BS', at: 5.4, sfx: 'pin', vol: 0.3},
  {line: 'BS', at: 6.2, sfx: 'hit', vol: 0.3},
  {line: 'EL', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'EL', at: 1.4, sfx: 'pin', vol: 0.3},
  {line: 'EL', at: 1.9, sfx: 'pin', vol: 0.3},
  {line: 'EL', at: 5.8, sfx: 'stamp', vol: 0.36},
  {line: 'BJ', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'BJ', at: 1.9, sfx: 'hit', vol: 0.36},
  {line: 'BJ', at: 3.4, sfx: 'hit', vol: 0.28},
  {line: 'BJ', at: 4.9, sfx: 'hit', vol: 0.28},
  {line: 'BJ', at: 6.4, sfx: 'hit', vol: 0.28},
  {line: 'BJ', at: 7.0, sfx: 'stamp', vol: 0.34},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
