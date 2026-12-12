import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Pelajar dan motosikal (24 Nov 2026). Plan: research/plan_pelajarmotor.md (+ _advisor.md). Facts: research/fokus_pelajarmotor_verify.md.
// USER RULE: every on-screen claim carries its own SUMBER chip. Our own maths says DIKIRA PAKSI.
// Minors: data only. Never "atas motosikal" (rider or pillion not stated), never "mati", "rempit", "budak". Pronouns: anda, kita.

export const DUR = {H: 10, P: 12, A: 11, K: 10, T: 12.5, S: 13, L: 10.5, Q: 6.5, CR: 5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const SRC = {
  nst: 'SUMBER: JSPT BUKIT AMAN MELALUI NST, 23 NOV 2026',
  nstCalc: 'SUMBER: JSPT BUKIT AMAN MELALUI NST. JUMLAH DIKIRA PAKSI',
  kl: 'SUMBER: KETUA POLIS KL DATUK FADIL MARSUS, 24 NOV (KOSMO, UTUSAN)',
  s39: 'SUMBER: AKTA 333, S.39(1) DAN (2)',
  s39_5: 'SUMBER: AKTA 333, S.39(5)',
  s26: 'SUMBER: AKTA 333, S.26(1) DAN (2), TEKS AGC 2023',
  s42: 'SUMBER: AKTA 333, S.42(3)',
  myb2s: 'SUMBER: MENTERI PENGANGKUTAN ANTHONY LOKE, 11 MEI 2026 (BERNAMA, RTM)',
};

/** Closing question: ONE constant, swapped after the user's OK. */
export const ASK = {
  premise: 'MyB2S 2026: sasaran 60,000 pelajar. Untuk 2027: belum ada pengumuman.',
  line: 'Bila patut MyB2S disambung untuk 2027?',
  hot: ['Bila', 'disambung'],
  premiseSrc: 'SUMBER: BERNAMA, RTM, 11 MEI 2026',
};

export const COVER = {
  kicker: 'FOKUS, 24 NOV',
  title: ['PELAJAR SEKOLAH MAUT', 'DALAM KEMALANGAN'],
  hotWord: 'MOTOSIKAL',
  sub: 'Dari Januari 2024 hingga Ogos 2026. Apa kata undang-undang untuk ibu bapa.',
  credit: 'DATA: JSPT BUKIT AMAN MELALUI NST, 23 NOV',
};

export const HOOK = {
  kicker: 'PELAJAR SEKOLAH DAN MOTOSIKAL',
  big: 304,
  line: 'pelajar sekolah maut dalam kemalangan motosikal, dari Januari 2024 hingga Ogos 2026.',
  small: 'Angka maut menurun: 142 pada 2024, 115 pada 2025, 47 setakat Ogos 2026.',
  card: '“304 school students killed in motorcycle crashes since 2024”',
  cardWho: 'NEW STRAITS TIMES, 23 NOV 2026',
};

export type LawRow = {t: string; src: string; plate: string; ratio: number};
export const LAW_P = {
  kicker: 'AKTA PENGANGKUTAN JALAN 1987: UMUR',
  rows: [
    {t: 'Anak bawah 16 tahun tidak boleh bawa motosikal di jalan raya.', src: SRC.s39, plate: 'pelajarmotor/s39_age.png', ratio: 1270 / 335},
    {t: 'Sesiapa yang benarkan boleh didenda sehingga RM2,000 atau penjara sehingga 6 bulan, jika disabitkan.', src: SRC.s39_5, plate: 'pelajarmotor/s39_5.png', ratio: 1270 / 232},
  ] as LawRow[],
};
export const LAW_S = {
  kicker: 'AKTA PENGANGKUTAN JALAN 1987: LESEN',
  rows: [
    {t: 'Bawa motosikal tanpa lesen: penunggang, dan sesiapa yang benarkan, boleh didenda RM300 hingga RM2,000 atau penjara sehingga 3 bulan.', src: SRC.s26, plate: 'pelajarmotor/s26.png', ratio: 1270 / 515},
    {t: 'Jika disabitkan memandu melulu atau berbahaya: hilang kelayakan lesen sekurang-kurangnya 5 tahun.', src: SRC.s42, plate: 'pelajarmotor/s42_3.png', ratio: 1270 / 255},
  ] as LawRow[],
};

export const AGE = {
  kicker: 'UMUR MEREKA YANG MAUT',
  bands: [
    {from: 7, to: 10, n: 7, label: '7 HINGGA 10 TAHUN'},
    {from: 11, to: 14, n: 62, label: '11 HINGGA 14 TAHUN'},
    {from: 15, to: 17, n: 235, label: '15 HINGGA 17 TAHUN'},
  ],
  licenceAt: 16,
  licenceLabel: 'UMUR MINIMUM: 16 TAHUN',
  line1: '69 daripada 304 berumur 14 tahun ke bawah.',
  line2: '235 berumur 15 hingga 17 tahun.',
};

export const HELMET = {
  kicker: 'TOPI KELEDAR',
  total: 304,
  none: 137,
  line1: '137 kematian berlaku dalam kemalangan pelajar yang menunggang tanpa topi keledar.',
  legend: 'SATU TITIK, SATU PELAJAR YANG MAUT',
  line2: 'Kemalangan paling banyak berlaku antara 5 petang hingga 7 malam.',
};

export const PANELS = {
  kicker: 'MAUT TURUN, TANGKAPAN NAIK',
  a: {title: 'SELURUH NEGARA: PELAJAR MAUT', vals: [{y: '2024', n: 142}, {y: '2025', n: 115}, {y: 'JAN-OGOS 2026', n: 47, part: true}], src: SRC.nst},
  b: {title: 'KUALA LUMPUR SAHAJA: PELAJAR BAWAH 17 TAHUN DITAHAN BAWAH SEKSYEN 42', vals: [{y: '2024', n: 52}, {y: '2025', n: 69}, {y: 'JAN-OKT 2026', n: 114, part: true}], src: SRC.kl},
  note: 'Ditahan, belum disabitkan. Garis putus: tahun belum lengkap.',
};

export const MYB2S = {
  kicker: 'LESEN B2 PERCUMA MELALUI SEKOLAH',
  line1: 'MyB2S 2026: sasaran 60,000 pelajar, peruntukan kira-kira RM18.5 juta.',
  line2: 'Tiada permohonan sendiri. Pelajar dipilih melalui saringan data KPM.',
  plate: 'pelajarmotor/rtm_head.png',
  ratio: 860 / 290,
  plateSrc: 'TANGKAPAN SKRIN: BERITA RTM, 11 MEI 2026',
};

export const CREDITS =
  'Sumber: JSPT Bukit Aman melalui New Straits Times, 23 Nov 2026. Ketua Polis Kuala Lumpur Datuk Fadil Marsus melalui Kosmo dan UtusanMelayuPlus, 24 Nov 2026. Akta Pengangkutan Jalan 1987 (Akta 333), teks AGC setakat 15 Okt 2023: s.26, s.39, s.42. Bernama dan Berita RTM, 11 Mei 2026 (MyB2S).';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.big} ${HOOK.line} ${HOOK.small}`),
  L('P', `${LAW_P.kicker} ${LAW_P.rows.map((r) => r.t).join(' ')}`),
  L('A', `${AGE.kicker} ${AGE.line1} ${AGE.line2}`),
  L('K', `${HELMET.kicker} ${HELMET.line1} ${HELMET.line2}`),
  L('T', `${PANELS.kicker} ${PANELS.note}`),
  L('S', `${LAW_S.kicker} ${LAW_S.rows.map((r) => r.t).join(' ')}`),
  L('L', `${MYB2S.kicker} ${MYB2S.line1} ${MYB2S.line2}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth (victims, minors: calm). Hero = soft impact when the age band crosses the licence line.
export const CUES: Cue[] = [
  {line: 'H', at: 0.3, sfx: 'hit', vol: 0.3},
  {line: 'P', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'P', at: 5.2, sfx: 'tick', vol: 0.24},
  {line: 'A', at: 0.6, sfx: 'tick', vol: 0.22},
  {line: 'A', at: 1.6, sfx: 'tick', vol: 0.22},
  {line: 'A', at: 2.6, sfx: 'impact', vol: 0.34},
  {line: 'K', at: 0.6, sfx: 'tick', vol: 0.22},
  {line: 'T', at: 0.6, sfx: 'tick', vol: 0.22},
  {line: 'T', at: 4.6, sfx: 'tick', vol: 0.22},
  {line: 'S', at: 0.5, sfx: 'tick', vol: 0.24},
  {line: 'S', at: 6.2, sfx: 'tick', vol: 0.24},
  {line: 'L', at: 0.5, sfx: 'whoosh', vol: 0.22},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
