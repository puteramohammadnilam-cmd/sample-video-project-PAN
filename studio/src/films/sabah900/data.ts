import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Sabah RM900 juta (20 Nov 2026, post Sat 21 Nov). Facts + claim table: research/fokus_sabah900_facts.md.
// Pronouns: saya, anda, kita. Mustapha is a federal minister AND PH Sabah chairman: say both.

export const DUR = {H: 7.5, P: 13.5, W: 9, C: 11.5, T: 7, WH: 12.5, Q: 7, CR: 4.5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question: ONE constant so the main thread can swap it. */
export const ASK = {
  premise: 'Anwar, 9 Okt: sebelum hujung tahun. Setakat 20 Nov: masih dalam proses diwartakan, kata Mustapha.',
  line: 'Siapa patut pastikan RM900 juta ini sampai tahun ini?',
  hot: ['Siapa'],
};

export const COVER = {
  kicker: 'FOKUS, 20 NOV',
  title: ['RM900 JUTA', 'BELUM SAMPAI'],
  sub: 'RM600 juta sudah masuk, 12 Jun.',
  credit: 'KEMENTERIAN KEWANGAN (DAILY EXPRESS 9 JUL). FMT 20 NOV',
};

export const HOOK = {
  kicker: 'GERAN KHAS SEMENTARA UNTUK SABAH',
  a: 'RM1.5 bilion dijanjikan. RM600 juta sampai, 12 Jun. RM900 juta belum.',
  hot: ['RM600', 'juta', 'sampai,', 'RM900', 'belum.'],
  paid: 'RM600 juta sampai, 12 Jun',
  wait: 'RM900 juta belum',
  total: 'RM1.5 bilion',
  src: 'DAILY EXPRESS 9 JUL (JAWAPAN KEMENTERIAN KEWANGAN). THE STAR 31 MEI',
};

export const PROMISE = {
  kicker: 'SIAPA KATA APA, DAN BILA',
  rows: [
    {d: '30 MEI', t: 'Anwar umum RM1.5 bilion di Kaamatan, Kota Kinabalu.', s: 'THE STAR'},
    {d: '12 JUN', t: 'RM600 juta sampai.', s: 'KEMENTERIAN KEWANGAN'},
    {d: '11 SEP', t: 'Anwar: baki mungkin akhir Okt atau awal Nov.', s: 'THE VIBES'},
    {d: '9 OKT', t: 'Belanjawan 2027: Anwar kata dibayar sebelum hujung tahun.', s: 'THE STAR'},
    {d: '20 NOV', t: 'Mustapha: RM900 juta dalam proses diwartakan.', s: 'FMT, BERNAMA'},
  ],
  src: 'THE STAR 31 MEI DAN 9 OKT. THE VIBES 11 SEP. FMT 20 NOV (BERNAMA)',
};

export const GAZETTE = {
  kicker: 'PERINTAH GERAN KHAS YANG SEDIA ADA',
  label: 'WARTA KERAJAAN PERSEKUTUAN P.U.(A) 271, 27 OGOS 2025',
  a: 'Warta 2025 sudah tetapkan RM600 juta untuk 2026. Yang baharu ialah RM900 juta.',
  hotA: ['RM600', 'juta', 'RM900', 'juta.'],
  b: 'Baki RM900 juta menunggu perintah baharu, kata Kementerian Kewangan.',
  hotB: ['perintah', 'baharu,'],
  src: 'WARTA P.U.(A) 271. DAILY EXPRESS 9 JUL',
};

export const COLS = {
  kicker: 'GERAN KHAS SABAH SETIAP TAHUN',
  items: [
    {y: '2022', n: 'RM125.6', m: 125.6},
    {y: '2023', n: 'RM300', m: 300},
    {y: '2024', n: 'RM306', m: 306},
    {y: '2025', n: 'RM600', m: 600},
  ],
  y26: '2026',
  paid: 'RM600 juta dibayar, ikut perintah sedia ada',
  wait: 'RM900 juta belum',
  tot: 'RM1.5 bilion',
  claim: 'RM3.019 bilion',
  claimNote: 'Kiraan Sabah untuk 2025 (Masidi). Kaedah belum dipersetujui.',
  notSub: 'Bukan gantian 40%, kata Jabatan Perdana Menteri.',
  src: 'WARTA P.U.(A) 271 (2022 HINGGA 2025). MASIDI, THE STAR 28 APR. JABATAN PM, THE STAR 30 SEP',
};

export const COURT = {
  kicker: 'DI MAHKAMAH',
  rows: [
    {d: '17 OKT 2025', t: 'Mahkamah Tinggi Kota Kinabalu: semakan geran khas 1974 hingga 2021.', s: 'THE VIBES'},
    {d: '29 OKT 2026', t: 'Persekutuan rayu. Mahkamah Rayuan rizab keputusan.', s: 'THE STAR'},
  ],
  src: 'THE VIBES. THE STAR 29 OKT',
};

export const WHO = {
  kicker: 'SIAPA TERLIBAT',
  rows: [
    {n: 'ANWAR IBRAHIM', r: 'Perdana Menteri dan Menteri Kewangan', t: 'Tandatangan perintah geran sebagai Menteri Kewangan.', f: 'anwar.jpg'},
    {n: 'MUSTAPHA SAKMUD', r: 'Menteri persekutuan dan pengerusi PH Sabah', t: 'Harap siap sebelum 4 Dis.', f: 'mustapha.jpg'},
    {n: 'HAJIJI NOOR', r: 'Ketua Menteri Sabah, GRS', t: 'Minta bayaran dipercepat, 11 Sep.', f: 'hajiji.jpg'},
    {n: 'MASIDI MANJUN', r: 'Menteri Kewangan Sabah', t: 'Jangka baki sampai tahun ini, 1 Ogos.', f: 'masidi.jpg'},
  ],
  src: 'THE STAR 9 OKT DAN 1 OGOS. FMT 20 NOV. THE VIBES 11 SEP',
};

export const CREDITS =
  'Sumber: Warta Kerajaan Persekutuan P.U.(A) 271, 27 Ogos 2025. FMT dan Bernama 20 Nov 2026. The Star, The Vibes, Daily Express. Foto: Anwar, Tofeiku (Wikimedia Commons, CC0). Mustapha, Bernama melalui FMT. Hajiji, Kedutaan AS Kuala Lumpur. Masidi, The Star.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a}`),
  L('P', `${PROMISE.kicker} ${PROMISE.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('W', `${GAZETTE.kicker} ${GAZETTE.a} ${GAZETTE.b}`),
  L('C', `${COLS.kicker} ${COLS.notSub}`),
  L('T', `${COURT.kicker} ${COURT.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('WH', `${WHO.kicker} ${WHO.rows.map((r) => r.n + ' ' + r.t).join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 3.4, sfx: 'hit', vol: 0.34},
  {line: 'P', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 2.6, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 4.8, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 7.0, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 9.2, sfx: 'hit', vol: 0.32},
  {line: 'W', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'W', at: 2.6, sfx: 'page_turn', vol: 0.32},
  {line: 'W', at: 5.4, sfx: 'type', vol: 0.3},
  {line: 'C', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 3.4, sfx: 'hit', vol: 0.34},
  {line: 'C', at: 6.0, sfx: 'whoosh', vol: 0.28},
  {line: 'C', at: 8.8, sfx: 'impact', vol: 0.4},
  {line: 'T', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'T', at: 3.6, sfx: 'hit', vol: 0.3},
  {line: 'WH', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'WH', at: 3.0, sfx: 'tick', vol: 0.26},
  {line: 'WH', at: 5.6, sfx: 'tick', vol: 0.26},
  {line: 'WH', at: 8.2, sfx: 'tick', vol: 0.26},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
