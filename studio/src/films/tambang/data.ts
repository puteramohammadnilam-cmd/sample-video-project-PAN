// FOKUS "Bahan api jet dan tambang" (15 Nov 2026). Claims: research/jetfuel_facts.md + research/jetfuel_data.md.
// Key sources: The Star 15 Nov 2026 7.19 pm (MAG CEO Nasaruddin, said Fri 13 Nov at AAPA AP70); US EIA monthly jet fuel
// (US Gulf Coast spot, EER_EPJK_PF4_RGC_DPGm, US$/gal x 42); BNM API USD rates (mid of buy and sell);
// Malay Mail 6 Nov 2026 (Transport Ministry written reply, 5 Nov); FMT 31 Mar 2026 (Loke, then Transport Minister;
// he resigned with effect 10 Nov 2026). RM per barrel is PAKSI's own arithmetic, labelled as such on screen.
// Edit this file to change content and timing; line durations are in DUR at the bottom.

export const HOOK = {
  kicker: 'FOKUS',
  headline: 'Bahan api jet dijangka kekal mahal sepanjang 2027.',
  boardLabel: 'JANGKAAN CEO MAG UNTUK 2027',
  boardValue: 'US$178 hingga US$186',
  boardUnit: 'SETONG',
};

export const LITRE = {value: 'SATU TONG IALAH 159 LITER'};

/** Monthly averages, Jan 2025 to Oct 2026. Jet fuel: EIA US$/gal x 42. USD: BNM mid rate, monthly mean. */
export const MONTHS = ['JAN 2025', 'FEB 2025', 'MAC 2025', 'APR 2025', 'MEI 2025', 'JUN 2025', 'JUL 2025', 'OGO 2025', 'SEP 2025', 'OKT 2025', 'NOV 2025', 'DIS 2025', 'JAN 2026', 'FEB 2026', 'MAC 2026', 'APR 2026', 'MEI 2026', 'JUN 2026', 'JUL 2026', 'OGO 2026', 'SEP 2026', 'OKT 2026'];
export const JET_USD = [98.57, 95.09, 86.9, 82.99, 80.98, 87.95, 94.25, 85.01, 87.74, 90.47, 94.84, 82.53, 85.3, 95.0, 155.27, 164.98, 165.61, 127.76, 142.93, 156.41, 184.3, 188.29];

export const CHART = {
  headline: 'Setahun lepas, setong sekitar US$90. Bulan lepas, US$188.',
  label: 'HARGA SETONG, PURATA BULANAN',
  /** index of Mar 2026, first full month after the war began in late Feb */
  warIdx: 14,
  warNote: 'HUJUNG FEB 2026: KONFLIK ASIA BARAT BERMULA',
  fromIdx: 9, // Okt 2025
  toIdx: 21, // Okt 2026
  source: 'Data: EIA Amerika Syarikat, harga pasaran Teluk AS',
};

export const RINGGIT = {
  headline: 'Bahan api dibeli dalam dolar AS. Ringgit sekarang lebih kuat sikit berbanding setahun lepas.',
  label: 'RM UNTUK US$1, KADAR BNM',
  rows: [
    {date: '14 NOV 2025', value: 4.12},
    {date: '13 NOV 2026', value: 4.08},
  ],
};

export const RMBBL = {
  headline: 'Jadi dalam ringgit pun, harga setong naik dua kali ganda.',
  label: 'SETONG DALAM RINGGIT',
  from: {date: 'OKT 2025', value: 381},
  to: {date: 'OKT 2026', value: 768},
  note: 'KIRAAN PAKSI: HARGA US$ DARAB KADAR BNM',
};

export const COST = {
  headline: 'Bahan api ialah 30 hingga 40 peratus kos operasi syarikat penerbangan.',
  lo: 30,
  hi: 40,
  fuelLabel: 'BAHAN API',
  restLabel: 'KOS LAIN',
  source: 'Kementerian Pengangkutan, jawapan Parlimen, 5 Nov 2026',
};

export type Quote = {who: string; when: string; text: string; source: string};

export const MAG = {
  headline: 'Tahun ini, MAG naikkan tambang 20 hingga 30 peratus, melalui surcaj bahan api atau tambang.',
  /** real article crop (public/tambang/star_fares.png, 1040 x 542): headline block, then the paragraph on fares */
  card: {file: 'tambang/star_fares.png', w: 1040, h: 542, marks: [[438, 476], [494, 532]] as [number, number][], credit: 'TANGKAPAN SKRIN THE STAR, 15 NOV 2026'},
};

export const MARGIN = {
  headline: 'Kata MAG, margin untung tahun ini kurang sikit daripada 1 peratus.',
  usual: {label: 'BIASANYA', value: '2% hingga 3%'},
  now: {label: 'TAHUN INI', value: 'Bawah 1%'},
  card: {file: 'tambang/star_margin.png', w: 1040, h: 232, marks: [[68, 110], [124, 160]] as [number, number][], credit: 'TANGKAPAN SKRIN THE STAR, 15 NOV 2026, CEO KUMPULAN MAG'},
};

export const GOVT = {
  headline: 'Kenapa kerajaan tak hadkan semua tambang? Ini jawapan menteri pada Mac.',
  quote: {who: 'ANTHONY LOKE, MENTERI PENGANGKUTAN KETIKA ITU', when: '31 MAC 2026', text: 'Kalau kita campur tangan dan kawal harga sampai syarikat penerbangan tak boleh tampung kos, mereka mungkin batalkan penerbangan.', source: 'FMT, 31 Mac 2026. Terjemahan PAKSI'} as Quote,
  note: 'Loke letak jawatan sebagai Menteri Pengangkutan pada 10 November 2026.',
};

export const HELP = {
  headline: 'Yang ada sekarang, untuk musim perayaan dan pelajar.',
  rows: [
    {big: 'RM499', title: 'Tambang maksimum sehala, musim perayaan', body: 'Semenanjung ke Sabah, Sarawak dan Labuan, 4 hari sebelum perayaan, termasuk Krismas. Untuk yang layak, tak termasuk cukai dan yuran.'},
    {big: 'FLYsiswa', title: 'Subsidi tiket untuk pelajar', body: 'IPTA, politeknik, kolej komuniti, matrikulasi dan institut pendidikan guru.'},
  ],
  source: 'Kementerian Pengangkutan, jawapan Parlimen, 5 Nov 2026 (Malay Mail)',
};

export const CLOSING = {q: 'Laluan mana lagi patut dapat had RM499?', premise: 'HAD RM499 SEKARANG: MUSIM PERAYAAN, SEMENANJUNG KE SABAH, SARAWAK, LABUAN'}; // user's pick, 15 Nov 2026

export const CREDITS =
  'Sumber: The Star (15 Nov 2026), Malay Mail (6 Nov 2026), FMT (31 Mac 2026), data harga bahan api jet EIA Amerika Syarikat, kadar pertukaran Bank Negara Malaysia. Harga setong dalam ringgit ialah kiraan PAKSI. Tong ialah lukisan PAKSI.';

/** Seconds each beat stays on screen. Line ids: H, C, R, RM, K, M, MG, G, D, Q, CR. */
export const DUR = {H: 6.0, C: 12.0, R: 8.6, RM: 8.0, K: 8.2, M: 10.0, MG: 10.0, G: 12.0, D: 15.5, Q: 6.5, CR: 8.0};
