import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Penjawat Awam (19 Nov 2026).
// Facts: research/fokus_pa2027_facts.md (speech para 340; Bernama BM id 2636558 + EN id 2636568; Malay Mail + The Star for past years).
// Pronouns: saya, anda, kita (never awak). No cost, staff count, salary basis or minimum exists for 2027: never estimate one.

export const DUR = {H: 9.0, YR: 9.0, WH: 10.0, Q: 4.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const PLATES: {src: string; from: LineId}[] = [
  {src: 'pa/gen/desk.png', from: 'H'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['PENJAWAT AWAM NEGERI', '2.5 BULAN GAJI'],
  sub: 'Dibayar hujung Disember ini.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Penjawat awam negeri Johor dapat insentif khas 2.5 bulan gaji, hujung Disember ini.', // hook text under the MB clip (H opens on the clip)
  hot: ['2.5', 'bulan', 'gaji,'],
};

export const CLIP = {
  kicker: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  quote: 'dua setengah bulan gaji pada hujung Disember ini', // as spoken, two cuts from live 6658.87-6661.80 + 6678.19-6680.38
  slideLabel: 'SLAID RASMI DALAM SIARAN LANGSUNG',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'pa/clip.mp4',
  slide: 'pa/slide.png',
};

/** Labelled by the budget that announced it (payment months not in the sources for past years). Budget 2026 = 17,454 staff (Malay Mail only, caption only). */
export const YEARS = [
  {year: 'BELANJAWAN 2024', months: 2},
  {year: 'BELANJAWAN 2025', months: 2},
  {year: 'BELANJAWAN 2026', months: 2},
  {year: 'BELANJAWAN 2027', months: 2.5},
];
export const YEARS_TEXT = {
  kicker: 'INSENTIF KHAS SETIAP BELANJAWAN',
  line: 'Tiga belanjawan sebelum ini beri 2 bulan gaji. Belanjawan 2027 beri 2.5 bulan.',
  hot: ['2.5', 'bulan.'],
  unit: 'SATU BLOK, SATU BULAN GAJI',
  base: '12 bulan gaji setahun',
  src: 'DIUMUMKAN: MALAY MAIL 23 NOV 2023, THE STAR 21 NOV 2024, MALAY MAIL 13 NOV 2025, BERNAMA 19 NOV 2026',
};

export const WHO = {
  kicker: 'SIAPA DAPAT APA',
  a: {who: 'Kakitangan Kerajaan Negeri Johor', who2: 'dan penjawat awam Persekutuan yang gajinya dibayar Kerajaan Negeri', gets: '2.5 bulan gaji', when: 'Hujung Disember 2026'},
  b: {who: 'Penjawat awam Persekutuan lain di Johor', who2: '145,648 orang', gets: 'RM500 seorang', when: 'RM300 Disember, RM200 Februari', from: 'Juga daripada Kerajaan Negeri, melalui Bantuan Kasih Johor'},
  note: 'Jumlah kos dan cara kiraan 2.5 bulan gaji belum diumumkan.',
  src: 'UCAPAN BELANJAWAN JOHOR 2027, PERENGGAN 336 DAN 340',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Penjawat Awam selesai.',
  doneHot: ['Penjawat', 'Awam'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan Belanjawan Johor 2027, Bernama, Malay Mail, The Star. Video: siaran langsung Belanjawan Johor 2027. Gambar meja ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a}`),
  L('YR', `${YEARS_TEXT.kicker} ${YEARS_TEXT.line}`),
  L('WH', `${WHO.kicker} ${WHO.a.who} ${WHO.b.who} ${WHO.note}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only (whoosh, impact, hit, type, pin, tick, tear, page_turn). Builders' cues merged here.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 3.7, sfx: 'page_turn', vol: 0.32},
  {line: 'H', at: 0.45, sfx: 'type', vol: 0.2},
  {line: 'YR', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'YR', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'YR', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'YR', at: 1.5, sfx: 'tick', vol: 0.24},
  {line: 'YR', at: 2.0, sfx: 'tick', vol: 0.24},
  {line: 'YR', at: 3.55, sfx: 'stamp', vol: 0.42},
  {line: 'WH', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'WH', at: 1.3, sfx: 'hit', vol: 0.34},
  {line: 'WH', at: 3.0, sfx: 'whoosh', vol: 0.28},
  {line: 'WH', at: 4.0, sfx: 'hit', vol: 0.34},
  {line: 'WH', at: 6.3, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
