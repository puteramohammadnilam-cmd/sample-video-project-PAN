import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Belanjawan Pahang 2027 (20 Nov 2026). Facts: research/fokus_bpahang_facts.md (claim table + gate section).
// Pronouns: saya, anda, kita. No "·", arrows, slashes, dashes or "=" in on-screen text.

export const DUR = {H: 9.5, BG: 10.0, WH: 14.0, MAP: 23.0, Q: 10.0, CR: 5.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question, ONE constant so the main thread can swap it after the user's OK. */
export const ASK = 'Siapa patut bayar kerugian RM866.5 juta ini?';
export const PREMISE = 'Tanah kerajaan: sudah diselesaikan, kata MB. Hutan simpan: siapa peneroka dan tindakan khusus, tidak dinyatakan.';

export const COVER = {
  kicker: 'FOKUS, BELANJAWAN PAHANG 2027',
  big: 'RM1.3 BILION',
  second: '79,400 EKAR. KATA MB.',
  sub: 'Lebihan belanjawan cuma RM5 juta.',
  badge: 'SAIZ SEBENAR, BUKAN LOKASI',
  credit: 'CITRA: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
};

export const HOOK = {
  kicker: 'BELANJAWAN PAHANG 2027, 20 NOV',
  rows: ['RM1.3 bilion.', '79,400 ekar.', 'Kata MB.'],
  clipLabel: 'WAN ROSDY WAN ISMAIL, MENTERI BESAR PAHANG',
  src: 'DUN PAHANG, 20 NOV. VIDEO DAN SLAID: SIARAN LANGSUNG SINAR HARIAN',
  file: 'bpahang/clip.mp4',
};
/** Spoken words (Whisper on the cut file, wording checked against the live captions). s = seconds after clip start. */
export const CLIP_WORDS: {w: string; s: number}[] = [
  {w: 'bagi', s: 0.0}, {w: 'mengekang', s: 0.4}, {w: 'pencerobohan', s: 1.02}, {w: 'tanah', s: 1.66}, {w: 'yang', s: 2.06},
  {w: 'melibatkan', s: 2.26}, {w: 'kerugian', s: 2.78}, {w: 'keseluruhan', s: 3.2}, {w: 'melebihi', s: 4.25}, {w: 'RM1.3', s: 4.8},
  {w: 'bilion', s: 6.28}, {w: 'ringgit.', s: 6.64},
];
export const CLIP_END = 7.3;

export const BUDGET = {
  kicker: 'BELANJAWAN 2027, SECARA RINGKAS',
  hasil: {label: 'Hasil disasar', val: 'RM1.507 bilion'},
  belanja: {label: 'Belanja mengurus', val: 'RM1.502 bilion'},
  lebihan: {label: 'Lebihan', val: 'RM5 juta'},
  line: 'Lebihan ialah hasil tolak belanja mengurus. Belanja pembangunan RM454.4 juta tidak dikira.',
  hot: ['RM5', 'juta'],
  src: 'UCAPAN BELANJAWAN PAHANG 2027, SINAR HARIAN, THE SUN',
};

export const WHO = {
  kicker: 'SIAPA DAPAT APA',
  rows: [
    {who: 'Penjawat awam, bonus dua bulan gaji', big: 'RM58 juta', sub: 'Januari dan Jun 2027. Naik RM10 juta.'},
    {who: 'Penjawat awam, bantuan Aidilfitri', big: 'RM1,500', sub: 'Peruntukan RM12 juta.'},
    {who: 'Pekerja gig berdaftar PERKESO', big: 'RM300', sub: 'Sekali bayar.'},
    {who: 'Wanita, Lindung Kasih Makmur', big: 'RM120', sub: 'Caruman PERKESO, dibayar bagi pihak mereka.'},
  ],
  src: 'KOSMO, BERNAMA, THE STAR, FMT, 20 NOV. NAIK RM10 JUTA: DARIPADA RM48 JUTA TAHUN LEPAS, SAYS 5 DIS 2025',
};

/** 79,400 acres = 40,800 + 38,600 (MB). 1 acre = 4,046.86 m2: 321.3 km2, a square 17.93 km a side (PAKSI sum). */
export const MAP = {
  kicker: 'ANGKA MB, DI ATAS PETA SEBENAR',
  chip: 'SAIZ SEBENAR, BUKAN LOKASI',
  intro: 'Satu petak 18 km kali 18 km. Itu 79,400 ekar.',
  scale: 'Kuantan',
  credit: 'CITRA: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  a: {acres: '40,800 ekar', body: 'Tanah kerajaan dicerobohi. Anggaran ketirisan hasil RM391 juta.', note: 'Kata MB, sudah diselesaikan. Tanah itu diberi milik kepada anak syarikat negeri dan Skim Tanah Rakyat.'},
  b: {acres: '38,600 ekar', body: 'Hutan Simpan Kekal diteroka haram untuk durian Musang King dan kelapa sawit.', note: 'Kerugian nilai royalti balak RM866.5 juta.'},
  total: {big: ['Lebih RM1.3 bilion,', 'kata MB.'], sub: 'Tempoh tidak dinyatakan.', calc: 'Slaid rasmi sebut tiga isu. Yang ketiga perlombongan haram, 158 tangkapan.'},
  src: 'UCAPAN MB DAN SLAID RASMI, SIARAN LANGSUNG 20 NOV. LAPORAN SINAR HARIAN',
};

export const CREDITS = 'Sumber: Ucapan Belanjawan Pahang 2027 dan slaid rasmi dalam siaran langsung 20 Nov 2026, Sinar Harian, Kosmo, Bernama, The Star, FMT, The Sun. Citra satelit: Esri, Maxar, Earthstar Geographics. Petak 18 km ialah saiz sebenar 79,400 ekar, bukan lokasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.rows.join(' ')}`),
  L('BG', `${BUDGET.kicker} ${BUDGET.line}`),
  L('WH', `${WHO.kicker} ${WHO.rows.map((r) => `${r.who} ${r.big} ${r.sub}`).join(' ')}`),
  L('MAP', `${MAP.kicker} ${MAP.intro} ${MAP.a.body} ${MAP.a.note} ${MAP.b.body} ${MAP.b.note} ${MAP.total.big.join(' ')} ${MAP.total.sub}`),
  L('Q', `${PREMISE} ${ASK}`),
  L('CR', CREDITS),
];

// Sound: kit stealth seed 199, job names only.
export const CUES: Cue[] = [
  {line: 'H', at: 0.1, sfx: 'whoosh', vol: 0.25},
  {line: 'H', at: 7.7, sfx: 'impact', vol: 0.4},
  {line: 'H', at: 8.4, sfx: 'hit', vol: 0.3},
  {line: 'H', at: 9.0, sfx: 'hit', vol: 0.3},
  {line: 'BG', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'BG', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'BG', at: 2.2, sfx: 'tick', vol: 0.24},
  {line: 'BG', at: 3.6, sfx: 'hit', vol: 0.34},
  {line: 'WH', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'WH', at: 0.7, sfx: 'tick', vol: 0.24},
  {line: 'WH', at: 3.8, sfx: 'tick', vol: 0.24},
  {line: 'WH', at: 6.4, sfx: 'tick', vol: 0.24},
  {line: 'WH', at: 8.8, sfx: 'tick', vol: 0.24},
  {line: 'MAP', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'MAP', at: 1.6, sfx: 'pin', vol: 0.3},
  {line: 'MAP', at: 3.2, sfx: 'hit', vol: 0.34},
  {line: 'MAP', at: 10.6, sfx: 'hit', vol: 0.34},
  {line: 'MAP', at: 17.0, sfx: 'impact', vol: 0.42},
  {line: 'CR', at: 1.7, sfx: 'pin', vol: 0.5},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'Q', at: 5.2, sfx: 'hit', vol: 0.36},
];
