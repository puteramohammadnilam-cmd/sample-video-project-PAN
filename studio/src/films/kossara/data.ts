// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Kos Sara Hidup (19 Nov 2026).
// Facts: research/fokus_kossara2027_facts.md only. Pronouns: saya, anda, kita (never awak).
import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

export const DUR = {H: 11.0, JK: 12.5, CP: 12.0, LP: 9.5, LD: 10.2, BS: 13.0, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Blurred plates under the scrim, in order; `from` = the line where each one takes over. */
export const PLATES: {src: string; from: LineId}[] = [
  {src: 'kossara/gen/stall.png', from: 'H'},
  {src: 'bkj/gen/desk.png', from: 'CP'},
  {src: 'bkj/gen/city.png', from: 'BS'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['JUALAN KASIH 748 LOKASI', 'REBAT CUKAI PETAK 5%'],
  sub: 'Dua perkara yang menyentuh poket anda.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  q: 'Beli barang dapur di Jualan Kasih?',
  hotQ: ['Jualan', 'Kasih?'],
  a: 'Jualan Kasih Johor akan ada di 748 lokasi pada 2027, kata Menteri Besar.',
  hotA: ['748'],
  file: 'kossara/clip_jualan.mp4',
  who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
};
/** Karaoke (s after line start), Whisper medium on public/kossara/clip_jualan.mp4 via tools/words.py, 19 Nov 2026. */
export const HOOK_WORDS: {w: string; s: number}[] = [
  {w: '336', s: 0.0}, {w: 'kepada', s: 1.74}, {w: '748', s: 2.43}, {w: 'lokasi', s: 5.1}, {w: 'dengan', s: 5.76}, {w: 'peruntukan', s: 6.4},
  {w: 'sebanyak', s: 7.12}, {w: '30', s: 7.84}, {w: 'juta', s: 8.78}, {w: 'ringgit.', s: 9.16},
];
export const HOOK_CLIP_END = 9.5;

export const JUALAN = {
  kicker: 'JUALAN KASIH JOHOR',
  a: 'Satu kombo harga RM15 sahaja.',
  hotA: ['RM15'],
  items: ['seekor ayam', 'sepapan telur', 'dua liter minyak masak'],
  b: 'Setiap bulan di setiap kawasan DUN, pada minggu kedua.',
  hotB: ['minggu', 'kedua.'],
  c: 'Pada 2027, 748 lokasi meliputi kesemua 56 DUN.',
  hotC: ['748', '56'],
  docLabel: 'SLAID RASMI BELANJAWAN JOHOR 2027, SLAID 108',
  src: 'THE STAR, 30 OKT 2025 (JUALAN BULANAN DAN COMBO RM15). SLAID RASMI 108 (748 LOKASI, 56 DUN)',
};

export const REBAT = {
  kicker: 'CUKAI PETAK 2027',
  who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  file: 'kossara/clip_rebat.mp4',
  explain: 'Cukai petak ialah cukai untuk pemilik unit strata, seperti apartmen dan kondominium.',
  hotExplain: ['strata,'],
  compare: 'Belanjawan 2026 beri rebat 10%. Belanjawan 2027, 5%.',
  hotCompare: ['10%.', '5%.'],
  docLabel: 'SLAID RASMI BELANJAWAN JOHOR 2027, SLAID 28',
  src: 'SLAID RASMI 28. UCAPAN BELANJAWAN JOHOR 2026 DAN 2027',
};
/** Karaoke on public/kossara/clip_rebat.mp4 (6.6 s), words.py medium. */
export const REBAT_WORDS: {w: string; s: number}[] = [
  {w: 'lima', s: 0.0}, {w: 'peratus', s: 0.28}, {w: 'bagi', s: 1.52}, {w: 'cukai', s: 2.34}, {w: 'petak,', s: 2.93},
  {w: 'sebelum', s: 3.3}, {w: '31', s: 4.0}, {w: 'Mei', s: 4.54}, {w: '2027.', s: 5.77},
];
export const REBAT_CLIP_END = 6.6;

export const PROSES = {
  kicker: 'LESEN TIDAK BERISIKO',
  a: 'Sekarang kelulusan ambil sampai 7 hari bekerja.',
  hotA: ['7'],
  b: 'Dijanjikan: lulus dalam 24 jam, pembaharuan dalam 1 jam.',
  hotB: ['24', '1'],
  rows: [
    {label: '7 hari bekerja', tag: 'SEKARANG', days: 7},
    {label: '24 jam', tag: 'DIJANJIKAN', days: 1},
    {label: '1 jam', tag: 'PEMBAHARUAN', days: 1 / 24},
  ],
  note: 'Sasaran: suku pertama 2027.',
  src: 'THE STAR, 9 OGOS 2026, EXCO MOHD JAFNI MD SHUKOR. UCAPAN BELANJAWAN 2027',
};

export const DUIT = {
  kicker: 'DUIT UNTUK PENIAGA KECIL',
  a: 'Bayaran lesen tahun pertama dikecualikan untuk penjaja dan peniaga kecil, dengan peruntukan RM1 juta.',
  hotA: ['RM1', 'juta.'],
  cardHead: 'BAYARAN LESEN TAHUN PERTAMA',
  stamp: 'DIKECUALIKAN',
  b: 'RM100 juta pembiayaan tanpa faedah untuk usahawan mikro.',
  hotB: ['RM100'],
  via: 'MELALUI INSTITUSI KEWANGAN',
  loanHead: 'PEMBIAYAAN MIKRO',
  interest: 'FAEDAH',
  src: 'UCAPAN BELANJAWAN JOHOR 2027, PERENGGAN 37 DAN 103. SLAID RASMI 27 DAN 93',
};

export const BANTUAN = {
  kicker: 'BANTUAN SARA HIDUP BULANAN',
  a: 'RM111.7 juta untuk 26,200 ketua isi rumah miskin dan asnaf.',
  hotA: ['RM111.7'],
  from: 'RM200',
  to: 'RM800',
  unit: 'sebulan',
  slide: 'SLAID RASMI 135',
  b: 'Hari Raya asnaf: RM20 juta, sama seperti tahun lalu. Penerima naik daripada 90,439 kepada 110,000.',
  hotB: ['RM20', '110,000.'],
  c: 'Dapur Kasih: RM9 juta, lebih 16,000 keluarga.',
  hotC: ['RM9'],
  src: 'UCAPAN BELANJAWAN JOHOR 2027, PERENGGAN 149. UCAPAN BELANJAWAN 2026 PERENGGAN 145. SLAID RASMI 135',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Kos Sara Hidup selesai.',
  doneHot: ['Kos', 'Sara', 'Hidup'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027 dan 2026, The Star. Video: siaran langsung Belanjawan Johor 2027. Gambar gerai ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.q} ${HOOK.a}`),
  L('JK', `${JUALAN.kicker} ${JUALAN.a} ${JUALAN.b} ${JUALAN.c}`),
  L('CP', `${REBAT.kicker} ${REBAT.explain} ${REBAT.compare}`),
  L('LP', `${PROSES.kicker} ${PROSES.a} ${PROSES.b} ${PROSES.note}`),
  L('LD', `${DUIT.kicker} ${DUIT.a} ${DUIT.b}`),
  L('BS', `${BANTUAN.kicker} ${BANTUAN.a} ${BANTUAN.b} ${BANTUAN.c}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 0.6, sfx: 'tick', vol: 0.28},
  {line: 'JK', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'JK', at: 0.9, sfx: 'tick', vol: 0.3},
  {line: 'JK', at: 1.8, sfx: 'tick', vol: 0.3},
  {line: 'JK', at: 2.7, sfx: 'tick', vol: 0.3},
  {line: 'JK', at: 3.6, sfx: 'hit', vol: 0.36},
  {line: 'JK', at: 5.0, sfx: 'whoosh', vol: 0.28},
  {line: 'JK', at: 6.3, sfx: 'page_turn', vol: 0.3},
  {line: 'CP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'CP', at: 4.6, sfx: 'pin', vol: 0.3},
  {line: 'CP', at: 7.0, sfx: 'page_turn', vol: 0.3},
  {line: 'CP', at: 7.9, sfx: 'impact', vol: 0.3},
  {line: 'CP', at: 9.5, sfx: 'impact', vol: 0.38},
  {line: 'LP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'LP', at: 2.0, sfx: 'tick', vol: 0.3},
  {line: 'LP', at: 4.0, sfx: 'hit', vol: 0.34},
  {line: 'LP', at: 5.6, sfx: 'hit', vol: 0.34},
  {line: 'LD', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'LD', at: 2.6, sfx: 'impact', vol: 0.34},
  {line: 'LD', at: 7.3, sfx: 'tear', vol: 0.3},
  {line: 'BS', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'BS', at: 1.2, sfx: 'tick', vol: 0.28},
  {line: 'BS', at: 4.0, sfx: 'tick', vol: 0.28},
  {line: 'BS', at: 9.2, sfx: 'tick', vol: 0.28},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
