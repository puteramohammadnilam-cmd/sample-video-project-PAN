// FOKUS "AirBorneo: RM209 juta" (15 Nov 2026). Claims: research/fokus_airborneo_facts.md. Key sources: Deputy Transport
// Minister Hasbi Habibollah in the Dewan Rakyat (Bernama, theSun, 12 Oct 2026: RM209 juta a year, 39 routes, fare caps);
// The Star 2 Jan 2026 (takeover); Malay Mail 13 Feb 2025 (price undisclosed); Bernama 12 Oct 2026 (interim deal to 31 Dec);
// DayakDaily 19 Feb 2025 (Loke); FMT 15 Nov 2026 (economist). Not used: 820,000 passengers (FMT only, period unstated).
// Airport coordinates are approximate real positions (Ba'kelalan nudged ~10 km inland so it sits inside the simplified outline).
// Edit this file to change content and timing; the line durations come from DUR at the bottom.

export type Field = {key: string; value: string; sub: string; explain: string};
export type Airport = {id: string; name: string; lat: number; lon: number; hub?: true; /** label offset from the dot in px and text anchor */ lab: [number, number, 'start' | 'end' | 'middle']};
export type Stub = {label: string; value: string; note: string};
export type Side = {who: string; quote: string; source: string};

export const HOOK = {
  kicker: 'FOKUS',
  headline: 'AirBorneo dah jadi milik Sarawak. Kenapa Putrajaya masih bayar?',
  label: 'PENUMPANG',
  amount: 'RM209 JUTA',
  coverTitle: 'Kenapa Putrajaya masih bayar?',
};

// The money trail as boarding-pass fields. `explain` is one sentence, shown at 40 px.
export const FIELDS: Field[] = [
  {key: 'DARI', value: 'PUTRAJAYA', sub: 'Kementerian Pengangkutan', explain: 'Kerajaan Persekutuan peruntuk RM209 juta setahun untuk subsidi ini.'},
  {key: 'KE', value: 'AIRBORNEO', sub: 'milik Kerajaan Sarawak', explain: 'Sarawak ambil alih MASwings sepenuhnya pada 1 Januari 2026.'},
  {key: 'KELAS', value: '39 LALUAN', sub: 'Perkhidmatan Udara Luar Bandar', explain: 'Di Sabah, Sarawak dan Labuan. Tambang asas dihadkan RM30 hingga RM243.'},
  {key: 'SAH HINGGA', value: '31 DIS 2026', sub: 'perjanjian interim', explain: 'Perjanjian baharu dijangka dimeterai sebelum hujung tahun ini.'},
];

// Miri hub and nine rural strips it serves, all labelled RAS on CAAM's route page (caam.gov.my/?p=19017, PSO agreement
// 2019 to 2024, map uploaded Jul 2025). Shown as examples: the current list is 39 routes (Hasbi, Oct 2026) and is not published.
// Coordinates are the airstrips (Ba'kelalan nudged ~5 km inland so it sits inside the simplified outline).
export const AIRPORTS: Airport[] = [
  {id: 'MYY', name: 'Miri', lat: 4.322, lon: 113.987, hub: true, lab: [-16, -2, 'end']},
  {id: 'BBN', name: 'Bario', lat: 3.734, lon: 115.479, lab: [-16, 10, 'end']},
  {id: 'MZV', name: 'Mulu', lat: 4.048, lon: 114.805, lab: [0, 42, 'middle']},
  {id: 'MUR', name: 'Marudi', lat: 4.178, lon: 114.329, lab: [0, 42, 'middle']},
  {id: 'LKH', name: 'Long Akah', lat: 3.3, lon: 114.783, lab: [-16, 8, 'end']},
  {id: 'ODN', name: 'Long Seridan', lat: 3.967, lon: 115.05, lab: [16, -4, 'start']},
  {id: 'LBP', name: 'Long Banga', lat: 3.17, lon: 115.35, lab: [16, 8, 'start']},
  {id: 'BKM', name: "Ba'kelalan", lat: 3.95, lon: 115.6, lab: [14, 44, 'start']},
  {id: 'LWY', name: 'Lawas', lat: 4.849, lon: 115.408, lab: [16, 8, 'start']},
  {id: 'LMN', name: 'Limbang', lat: 4.808, lon: 115.01, lab: [-16, -12, 'end']},
];

export const ROUTES = {
  /** seconds per leg; each route is flown out and back */
  legS: 0.55,
  introS: 1.8,
  tailS: 2.6,
  note: 'Contoh 9 daripada 39 laluan RAS. Senarai CAAM.',
};

export const STUBS: Stub[] = [
  {label: 'SUBSIDI SETAHUN', value: 'RM209 juta', note: 'Jumlah sama dilapor sejak Bajet 2023.'},
  {label: 'HARGA BELI MASWINGS', value: 'Tak didedah', note: 'Premier Sarawak: tak mahal, tak murah, tapi tak boleh dedahkan.'},
  {label: 'TAMBANG ASAS', value: 'RM30–RM243', note: 'Had ikut laluan, sebab ini obligasi perkhidmatan awam.'},
];

export const SIDES: [Side, Side] = [
  {who: 'ANTHONY LOKE, MENTERI PENGANGKUTAN, FEB 2025', quote: 'Tanpa sokongan kerajaan, tiada syarikat penerbangan komersial akan buat operasi ini.', source: 'DayakDaily, 19 Feb 2025. Terjemahan PAKSI'},
  {who: 'FIRDAUSI SUFFIAN, AHLI EKONOMI', quote: 'Ini bukan soal pelaburan itu produktif atau tidak, tapi soal kebajikan rakyat.', source: 'FMT, 15 Nov 2026. Terjemahan PAKSI'},
];
export const SIDES_HEAD = 'KENAPA MASIH BAYAR?';
/** The one rule behind both quotes, shown under them. */
export const SIDES_RULE = 'Kata Loke, subsidi yang sama terpakai kepada mana-mana syarikat penerbangan yang terbang di kawasan luar bandar.';

export const CLOSING = {gate: 'GATE', q: 'Siapa patut tanggung subsidi laluan luar bandar ini?'}; // pending the user's OK

export const CREDITS =
  'Sumber: Dewan Rakyat, jawapan Timbalan Menteri Pengangkutan (dilapor Bernama dan theSun, Okt 2026); laporan The Star, Malay Mail, DayakDaily, FMT (Julai 2023 dan 15 Nov 2026). Peta: garis negeri dipermudah. Pas ini grafik PAKSI, bukan tiket sebenar.';

/** Seconds each beat stays on screen. Line ids: H, F1..F4, M, T, S, Q, CR. */
const FIELD_HOLD = [3.8, 3.8, 3.8, 3.8];
export const TEAR = {introS: 1.4, perStubS: 3.0, tailS: 0.9};
export const FLIP_S = 1.1;
export const SIDE_AT = [1.7, 4.0]; // seconds after the flip starts that each quote prints
export const DUR = {
  H: 4.4,
  F: FIELD_HOLD,
  M: ROUTES.introS + 2 * (AIRPORTS.length - 1) * ROUTES.legS + ROUTES.tailS,
  T: TEAR.introS + STUBS.length * TEAR.perStubS + TEAR.tailS,
  S: 10.5,
  Q: 5.2,
  CR: 8.0,
};
