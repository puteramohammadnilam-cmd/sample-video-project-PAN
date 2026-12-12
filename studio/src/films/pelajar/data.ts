import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Pelajar (19 Nov 2026).
// Facts: research/fokus_pelajar2027_facts.md (speech paras 266-300; slides 265-282). Pronouns: saya, anda, kita.
// Per-head figures are PAKSI's own division, labelled "kiraan PAKSI". B40 wording is the slides' own.

export const DUR = {H: 7.0, SK: 9.0, SP: 7.5, IP: 11.5, AP: 7.5, Q: 4.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const PLATES: {src: string; from: LineId}[] = [
  {src: 'pelajar/gen/bag.png', from: 'H'},
  {src: 'pelajar/gen/hostel.png', from: 'IP'},
];

/** Life rail across the top (this film only): marker moves to the stage of the current chapter. */
export const RAIL = {
  stages: ['SEKOLAH', 'SPM', 'UNIVERSITI'],
  at: {H: -1, SK: 0, SP: 1, IP: 2, AP: 2, Q: 2} as Record<string, number>,
};

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['SEKOLAH, SPM, UNIVERSITI', 'BANTUAN JOHOR 2027'],
  sub: 'Apa ada untuk pelajar, dan siapa layak.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Ada anak sekolah atau nak masuk universiti tahun depan? Ini bantuan Johor untuk pelajar.',
  hot: ['pelajar.'],
  label: 'ILUSTRASI',
};

export type Item = {key: string; name: string; big: string; who: string; slide: number; detail?: string};

export const SCHOOL = {
  kicker: 'SEKOLAH',
  line: 'Dua bantuan utama untuk murid sekolah, jumlahnya RM44.6 juta.',
  hot: ['RM44.6', 'juta.'],
  items: [
    {key: 'bts', name: 'Back to School', big: 'RM16.8 juta', who: 'Sehingga 112,000 murid keluarga B40', detail: 'Kelengkapan persekolahan', slide: 276},
    {key: 'asnaf', name: 'Sokongan pendidikan anak asnaf', big: 'RM27.8 juta', who: 'Sehingga 100,000 penerima', slide: 278},
  ] as Item[],
  src: 'SLAID RASMI 277 DAN 278',
};

// Budget 2026 Back to School (189,000 B40 + asnaf pupils, RM28.8 j, The Star 20 Nov 2025) is NOT comparable: 2027 splits asnaf into its own line. Dropped from screen.

export const SPM = {
  kicker: 'SPM 2027',
  line: 'Untuk 44,000 calon SPM 2027, ada makan tengah hari, kit alat tulis dan tuisyen.',
  hot: ['44,000'],
  items: [
    {key: 'lunch', name: 'Makan tengah hari', big: 'RM3 juta', who: '44,000 calon', slide: 280},
    {key: 'kit', name: 'Kit alat tulis', big: 'RM900 ribu', who: '44,000 calon', slide: 281},
    {key: 'tuisyen', name: 'Tuisyen SPM Maju Johor', big: 'RM600 ribu', who: '3,000 calon', slide: 282},
  ] as Item[],
  src: 'SLAID RASMI 281 HINGGA 283',
};

export const IPT = {
  kicker: 'UNIVERSITI',
  line: 'Tiga bantuan utama untuk pelajar B40 yang masuk IPT.',
  hot: ['B40'],
  items: [
    {key: 'daftar', name: 'Bantuan pendaftaran IPT', big: 'RM500 seorang', who: '10,000 pelajar baharu B40', slide: 268},
    {key: 'laptop', name: 'Bantuan laptop siswa', big: '5,000 laptop', who: 'Pelajar B40, diploma dan ijazah', detail: 'RM12.5 juta', slide: 269},
    {key: 'pinjaman', name: 'Skim pinjaman pelajaran IPT', big: 'RM16.5 juta', who: 'Hampir 2,300 pelajar B40', slide: 267},
  ] as Item[],
  more: 'Juga ada biasiswa RM7 juta untuk universiti terkemuka dunia, dan RM1.4 juta untuk subsidi tiket penerbangan dan bas percuma bagi 3,000 pelajar.',
  src: 'SLAID RASMI 267 HINGGA 271',
};

export const APPLY = {
  kicker: 'CARA MOHON',
  a: 'Tarikh mohon untuk 2027 belum diumumkan.',
  b: 'Tahun ini, bantuan pendaftaran IPT RM500 dimohon melalui portal Yayasan Pelajaran Johor.',
  hot: ['Yayasan', 'Pelajaran', 'Johor.'],
  shot: 'pelajar/ypj_portal.png', // real page screenshot if captured; scene falls back to the URL card
  url: 'bantuan-ypj.com',
  src: 'THE RAKYAT POST, 21 OGOS 2026',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Pelajar selesai.',
  doneHot: ['Pelajar'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, The Rakyat Post. Gambar beg sekolah dan meja asrama ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a}`),
  L('SK', `${SCHOOL.kicker} ${SCHOOL.line}`),
  L('SP', `${SPM.kicker} ${SPM.line}`),
  L('IP', `${IPT.kicker} ${IPT.line}`),
  L('AP', `${APPLY.kicker} ${APPLY.a} ${APPLY.b}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 1.8, sfx: 'pin', vol: 0.3},
  {line: 'H', at: 2.8, sfx: 'pin', vol: 0.3},
  {line: 'H', at: 3.8, sfx: 'pin', vol: 0.3},
  {line: 'SK', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'SK', at: 3.0, sfx: 'tick', vol: 0.22},
  {line: 'SK', at: 3.4, sfx: 'tick', vol: 0.22},
  {line: 'SK', at: 3.8, sfx: 'tick', vol: 0.22},
  {line: 'SK', at: 4.2, sfx: 'tick', vol: 0.22},
  {line: 'SK', at: 5.4, sfx: 'hit', vol: 0.32},
  {line: 'SK', at: 5.6, sfx: 'page_turn', vol: 0.3},
  {line: 'SK', at: 6.6, sfx: 'tick', vol: 0.24},
  {line: 'SP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'SP', at: 2.2, sfx: 'tick', vol: 0.26},
  {line: 'SP', at: 3.8, sfx: 'tick', vol: 0.26},
  {line: 'SP', at: 5.4, sfx: 'impact', vol: 0.3},
  {line: 'IP', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'IP', at: 2.4, sfx: 'tick', vol: 0.26},
  {line: 'IP', at: 5.2, sfx: 'hit', vol: 0.32},
  {line: 'IP', at: 7.6, sfx: 'page_turn', vol: 0.3},
  {line: 'AP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'AP', at: 3.9, sfx: 'type', vol: 0.22},
  {line: 'AP', at: 5.2, sfx: 'hit', vol: 0.3},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
