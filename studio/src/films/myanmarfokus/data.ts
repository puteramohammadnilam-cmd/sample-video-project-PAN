import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Myanmar: Turkiye belum sedia, 11,208 masih di depoh (24 Nov 2026). Plan: research/plan_myanmarfokus.md.
// Facts: research/fokus_myanmar_facts.md, _clip.md, _artifacts.md, myanmarfokus_netizen_qa.md.
// Stance: Malaysia-first. Critics brief and grey, the PM last and amber. "kata PM" / "kata Zahid" on every claim.
// "rakyat Myanmar" for repatriation numbers (not "Rohingya" unless the source says so). Pronouns: kami, anda, kita.

export const DUR = {H: 9.5, T: 11.5, A: 13.6, R: 15.5, D: 11, C: 9.5, G: 17.2, Q: 6.5, CR: 4.5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question: ONE constant so the main thread can swap it after the user's OK. */
export const ASK = {
  premise: 'Turkiye belum bersedia. 11,208 rakyat Myanmar di depoh kita, setakat 31 Okt.',
  line: 'Siapa patut tanggung kos depoh mereka?',
  hot: ['Siapa', 'tanggung'],
};

export const COVER = {
  kicker: 'FOKUS, 24 NOV',
  title: ['10,000 ROHINGYA KE', 'TURKIYE: BELUM'],
  hotWord: 'BERSEDIA',
  sub: 'Kata PM di Dewan Rakyat, 24 Nov. Kemas kini laporan kami 20 Nov.',
  photo: 'myanmarfokus/cover_still.jpg',
  credit: 'FOTO: FMT (SIARAN DEWAN RAKYAT), 24 NOV',
};

// H: our own 20 Nov board replays, then the update row flips amber.
export const HOOK = {
  kicker: 'KEMAS KINI: RADAR PAKSI, 20 NOV',
  oldTag: 'KATA ZAHID, 20 NOV',
  oldRows: ['DARI MALAYSIA', 'KE TURKIYE', '10,000 PELARIAN ROHINGYA'],
  newRow: 'TURKIYE BELUM BERSEDIA',
  stamp: 'KATA PM, 24 NOV',
  big: '10,000 Rohingya ke Turkiye: belum bersedia menimbangkan, kata PM.',
  hot: ['belum', 'bersedia', 'menimbangkan,'],
  small: '20 Nov, kami lapor kata Zahid: Turkiye setuju. Turkiye kemudian nafikan.',
};

export const RAIL = {
  kicker: 'APA BERLAKU DALAM 4 HARI',
  rows: [
    {d: '20 NOV', t: 'Zahid kata Turkiye setuju terima 10,000 Rohingya. Hantaran Facebook itu kemudian dipadam.', src: 'THE RAKYAT POST, 22 NOV'},
    {d: '21 NOV', t: 'Pusat anti-disinformasi Turkiye nafikan dakwaan itu.', src: 'DMM TURKIYE, DI X'},
    {d: 'SELEPAS ITU', t: 'Setiausaha akhbar Zahid kata usaha itu masih diteruskan.', src: 'THE RAKYAT POST, 22 NOV'},
  ],
  plate: 'myanmarfokus/rakyatpost_head.png',
  plateRatio: 1040 / 300,
  plateSrc: 'TANGKAPAN SKRIN: THE RAKYAT POST, 22 NOV',
  // DMM's X post itself could not be fetched: typeset card from Malaysiakini's English translation (22 Nov), labelled.
  dmmQuote: '“The claims ... that 10,000 Rohingya will be resettled in Turkiye are unfounded.”',
  dmmWho: 'PUSAT MEMERANGI DISINFORMASI (DMM) TURKIYE, DI X, 21 NOV',
  dmmSrc: 'PETIKAN TERJEMAHAN INGGERIS: MALAYSIAKINI, 22 NOV',
};

export type Word = {w: string; s: number};
export type ClipSpec = {file: string; endImg: string; len: number; src: {w: number; h: number}; crop: {x0: number; y0: number; x1: number; y1: number}; words: Word[]; label: string};

// Filled from research/fokus_myanmar_clip.md (words.py on the final clip files).
// clip_q1: FMT short Dibz68dDM9M 25.40-37.10 s (Dewan Rakyat feed). Whisper medium via words.py; Turki/menanggung per captions.
export const CLIP_A: ClipSpec = {file: 'myanmarfokus/clip_q1.mp4', endImg: 'myanmarfokus/clip_q1_end.jpg', len: 12.52, src: {w: 1080, h: 1920}, crop: {x0: 0, y0: 200, x1: 1080, y1: 850}, words: [{w: 'Tetapi', s: 0.0}, {w: 'pihak', s: 0.44}, {w: 'Turki', s: 0.68}, {w: 'secara', s: 1.44}, {w: 'rasminya', s: 1.9}, {w: 'belum', s: 3.14}, {w: 'bersedia', s: 3.68}, {w: 'menimbangkan.', s: 4.54}, {w: 'Atas', s: 6.1}, {w: 'alasan', s: 6.54}, {w: 'Turki', s: 7.0}, {w: 'sekarang', s: 7.6}, {w: 'menanggung', s: 7.78}, {w: 'lebih', s: 9.34}, {w: 'daripada', s: 9.7}, {w: 'empat', s: 10.12}, {w: 'juta', s: 10.52}, {w: 'pelarian.', s: 10.96}], label: 'ANWAR IBRAHIM, DEWAN RAKYAT, 24 NOV'};
// clip_q4: FMT short DfkmhNlLlLY ~47.7-62.6 s. words.py; ICJ (Whisper 'ECG') and keutamaannya per captions/notes.
export const CLIP_G: ClipSpec = {file: 'myanmarfokus/clip_q4.mp4', endImg: 'myanmarfokus/clip_q4_end.jpg', len: 16.2, src: {w: 1080, h: 1920}, crop: {x0: 0, y0: 200, x1: 1080, y1: 850}, words: [{w: 'Keputusan', s: 0.16}, {w: 'kita', s: 1.18}, {w: 'mengundang', s: 1.56}, {w: 'itu', s: 2.16}, {w: 'sebelum', s: 2.44}, {w: 'keputusan', s: 3.18}, {w: 'ICJ,', s: 3.74}, {w: 'yang', s: 4.5}, {w: 'itu', s: 4.62}, {w: 'pertama.', s: 4.74}, {w: 'Yang', s: 6.04}, {w: 'kedua,', s: 6.22}, {w: 'kita', s: 6.84}, {w: 'ada', s: 6.86}, {w: 'masalah', s: 7.02}, {w: 'dalam', s: 7.46}, {w: 'negara.', s: 7.76}, {w: 'Dalam', s: 9.01}, {w: 'memutuskan', s: 9.24}, {w: 'dasar,', s: 10.12}, {w: 'keutamaannya', s: 11.53}, {w: 'adalah', s: 12.32}, {w: 'memelihara', s: 12.74}, {w: 'kepentingan', s: 13.54}, {w: 'negara.', s: 14.52}], label: 'ANWAR IBRAHIM, DEWAN RAKYAT, 24 NOV'};

export const ANWAR_A = {
  under: '',
  hot: [] as string[],
  src: 'KLIP: FMT (SIARAN DEWAN RAKYAT), 24 NOV',
};

// R: hero route map. Plate = public/myanmarfokus/map_region.jpg, equirectangular lon 20..128, lat 48..-10 (2160x1160).
export const MAP = {file: 'myanmarfokus/map_region.jpg', lon0: 20, lon1: 128, lat0: 48, lat1: -10};
export const ROUTES = {
  kickerWide: 'KE TURKIYE',
  wideLine: 'Ke Turkiye: belum bersedia menimbangkan, kata PM.',
  kicker: 'KE MYANMAR: YANG SUDAH BERGERAK',
  rows: [
    {n: 10476, t: 'rakyat Myanmar sudah dibawa pulang atas kos Myanmar, kata PM.'},
    {n: 1500, t: 'lagi: kapal diluluskan untuk 6 hingga 7 Disember.'},
    {n: 5303, t: 'lagi naik pesawat pada Disember.'},
  ],
  flightChip: 'KOS PENERBANGAN: MYANMAR, KATA PM',
  illus: 'LALUAN ILUSTRASI',
  src: 'SUMBER: PM DI DEWAN RAKYAT, 24 NOV (KLIP DAN LAPORAN FMT)',
  labels: {MY: 'MALAYSIA', MM: 'MYANMAR', TR: 'TURKIYE'},
};

export const DEPOT = {
  kicker: 'YANG MASIH DI DEPOH',
  big: 11208,
  line: 'rakyat Myanmar di depoh imigresen kita, setakat 31 Okt.',
  r1: '6,294 daripadanya Rohingya.',
  outKick: 'DI LUAR DEPOH',
  r2: '133,400 Rohingya berdaftar dengan UNHCR, setakat 30 Sep.',
  r2src: 'ANGKA UNHCR, DIPETIK KDN',
  src: 'JAWAPAN BERTULIS KDN, DEWAN RAKYAT 16 NOV (THE STAR)',
  plate: 'myanmarfokus/star_kdn.png',
  plateRatio: 1040 / 415,
};

export const CRITICS = {
  kicker: 'SELEPAS KEPUTUSAN ICJ',
  rows: [
    {d: '19 NOV', t: 'Mahkamah Keadilan Antarabangsa (ICJ) putuskan Myanmar lakukan genosid terhadap Rohingya.', src: 'AL JAZEERA, 19 NOV', plate: 'myanmarfokus/aj_icj.png', ratio: 1040 / 345},
    {d: '21 NOV', t: 'SUHAKAM gesa hentikan segera penghantaran pulang pencari suaka dan pelarian ke Myanmar.', src: 'KENYATAAN MEDIA SUHAKAM 77/2026', plate: 'myanmarfokus/suhakam_line.png', ratio: 1040 / 315},
  ],
};

export const GOV = {
  kicker: 'KATA PM DI DEWAN RAKYAT',
  line: '',
  hot: [] as string[],
  photo: 'myanmarfokus/meeting.jpg',
  photoCap: 'ANWAR DAN MIN AUNG HLAING, PUTRAJAYA, 8 OKT',
  photoCredit: 'FOTO: BERNAMA, MELALUI FMT'
};

export const CREDITS =
  'Sumber: Siaran Dewan Rakyat, 24 Nov 2026. FMT, Sinar Harian, Kosmo (24 Nov). The Rakyat Post (22 Nov). Kenyataan DMM Turkiye di X, 21 Nov (terjemahan Malaysiakini, 22 Nov). Jawapan bertulis KDN, 16 Nov, melalui The Star. Kenyataan Media SUHAKAM 77-2026. Al Jazeera, 19 Nov (ICJ). RADAR PAKSI, 20 Nov. Foto: Bernama melalui FMT.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.big} ${HOOK.small}`),
  L('T', `${RAIL.kicker} ${RAIL.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('A', `${CLIP_A.label} ${CLIP_A.words.map((x) => x.w).join(' ')}`),
  L('R', `${ROUTES.kickerWide} ${ROUTES.wideLine} ${ROUTES.kicker} ${ROUTES.rows.map((r) => r.n + ' ' + r.t).join(' ')} ${ROUTES.flightChip}`),
  L('D', `${DEPOT.kicker} ${DEPOT.big} ${DEPOT.line} ${DEPOT.r1} ${DEPOT.outKick} ${DEPOT.r2}`),
  L('C', `${CRITICS.kicker} ${CRITICS.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('G', `${GOV.kicker} ${CLIP_G.words.map((x) => x.w).join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit tactical (tense, procedural). Hero = the soft flip when the BELUM SEDIA row lands. SFX under speech <= 0.3.
export const CUES: Cue[] = [
  {line: 'H', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'H', at: 1.2, sfx: 'tick', vol: 0.24},
  {line: 'H', at: 1.9, sfx: 'tick', vol: 0.24},
  {line: 'H', at: 3.0, sfx: 'hit', vol: 0.34},
  {line: 'T', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'T', at: 3.6, sfx: 'tick', vol: 0.24},
  {line: 'T', at: 6.6, sfx: 'tick', vol: 0.24},
  {line: 'T', at: 9.6, sfx: 'hit', vol: 0.3},
  {line: 'A', at: 0.2, sfx: 'whoosh', vol: 0.22},
  {line: 'R', at: 0.4, sfx: 'whoosh', vol: 0.26},
  {line: 'R', at: 1.2, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 4.6, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 8.0, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 11.4, sfx: 'hit', vol: 0.32},
  {line: 'D', at: 0.6, sfx: 'impact', vol: 0.38},
  {line: 'D', at: 4.2, sfx: 'tick', vol: 0.24},
  {line: 'D', at: 6.6, sfx: 'tick', vol: 0.24},
  {line: 'C', at: 0.4, sfx: 'tick', vol: 0.2},
  {line: 'C', at: 4.2, sfx: 'tick', vol: 0.2},
  {line: 'G', at: 0.2, sfx: 'whoosh', vol: 0.22},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
