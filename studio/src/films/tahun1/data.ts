import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Tahun 1 pada umur 6 (27 Nov 2026). Plan: research/plan_tahun1.md + plan_tahun1_advisor.md (Fable).
// Facts: research/fokus_tahun1_facts.md, tahun1_gaps.md, fokus_mentalsekolah_facts.md; verbatim checks in the plan log.
// USER RULE: every on-screen claim carries its SUMBER chip; our own sums and checks are dashed (DIKIRA / SEMAKAN PAKSI).
// Wording: "KPM cadang" (never "pasti"); 2029 is not law and not yet decided (Wong, Dewan Rakyat 26 Nov). No minister named.
// Minors: no children's photos, names or AI kids. Pronouns: anda, kita. Words: anak, murid; never budak.

export const DUR = {H: 9, B: 17, D: 10, L: 13, N: 9, E: 10, M: 12, Q: 8, CR: 5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const SRC = {
  azam: 'SUMBER: KP PENDIDIKAN MOHD AZAM AHMAD, 24 NOV (BERNAMA)',
  azamAct: 'SUMBER: KP PENDIDIKAN, 24 NOV (BERNAMA, UTUSAN MELAYU)',
  azamApps: 'SUMBER: KP PENDIDIKAN, 24 NOV, SETAKAT 30 SEP (BERNAMA)',
  azamAges: 'SUMBER: KPM, 24 NOV (BERNAMA). PILIHAN: 2027 DAN 2028',
  born: 'TAHUN LAHIR DIKIRA PAKSI',
  check: 'SEMAKAN PAKSI, 27 NOV',
  reg: 'SUMBER: KPM (SAYS, 29 JAN 2026)',
  test: 'SUMBER: PM ANWAR, JANUARI 2026 (THE STAR, SAYS)',
  wong: 'SUMBER: WONG KAH WOH, DEWAN RAKYAT, 26 NOV (RTM)',
  fmtJun: 'SUMBER: FMT, 24 JUN 2026',
  calc: 'DIKIRA PAKSI: 73,498 DARIPADA 400,000 IALAH 18%',
  effendi: 'SUMBER: FMT, 27 NOV',
  ali: 'SUMBER: FMT, 27 NOV',
  pm: 'SUMBER: PM ANWAR, DIALOG NEGARA RTM TV1, 25 NOV (RTM)',
  pm2: 'SUMBER: PM ANWAR, 25 NOV (RTM)',
};

/** Closing question: ONE constant, swapped after the user's OK. */
export const ASK = {
  premise: 'Timbalan Menteri kata dia nampak kebimbangan ibu bapa di media sosial.',
  premiseSrc: 'SUMBER: WONG KAH WOH, DEWAN RAKYAT, 26 NOV (RTM)',
  line: 'Apa patut sekolah sediakan dulu untuk murid umur 6?',
  hot: ['Apa', 'patut'],
};

export const COVER = {
  kicker: 'FOKUS, 27 NOV',
  top: 'TAHUN 1 PADA UMUR 6',
  big: '2029',
  line: 'KPM CADANG WAJIB.',
  sub: '2027 dan 2028 masih pilihan. Anak anda lahir tahun bila?',
  credit: 'SUMBER: KP PENDIDIKAN, 24 NOV (BERNAMA)',
};

export const HOOK = {
  kicker: 'TAHUN 1 PADA UMUR 6',
  tag: 'BARU, 24 NOV',
  big: '2029',
  line: 'KPM cadang anak umur 6 tahun wajib masuk Tahun 1 mulai 2029.',
  small: 'Untuk 2027 dan 2028, ia masih pilihan ibu bapa.',
  plate: 'tahun1/fmt_24nov_head_pad.png',
  ratio: 2340 / 700,
  plateSrc: 'TANGKAPAN SKRIN: FMT (BERNAMA), 24 NOV 2026, 6.27 PTG',
};

export type Cell = {year: string; note: string; tone: 'opt' | 'norm' | 'wajib' | 'none'; sub?: string};
export type Row = {born: string; six: Cell; seven: Cell};
export const BOARD = {
  title: 'Anak anda lahir tahun bila?',
  heads: ['LAHIR', 'MASUK PADA UMUR 6', 'MASUK PADA UMUR 7'],
  rows: [
    {born: '2021', six: {year: '2027', note: 'PILIHAN', tone: 'opt', sub: 'Daftar online tamat 31 Mac'}, seven: {year: '2028', note: 'LALUAN BIASA', tone: 'norm'}},
    {born: '2022', six: {year: '2028', note: 'PILIHAN', tone: 'opt'}, seven: {year: '2029', note: 'LALUAN BIASA', tone: 'norm'}},
    {born: '2023', six: {year: '2029', note: 'KPM CADANG WAJIB', tone: 'wajib', sub: 'Belum jadi undang-undang'}, seven: {year: '', note: '', tone: 'none'}},
  ] as Row[],
  focus: 1,
  rule: 'Umur dikira ikut tahun lahir, bukan ikut bulan.',
  hold: 'Kalau anak anda lahir 2022, anda yang pilih: 2028 atau 2029.',
};

export const REG = {
  kicker: 'PENDAFTARAN',
  line1: 'Tarikh daftar untuk sesi 2028 belum diumumkan.',
  line2: 'Untuk sesi 2027, daftar online dibuka 15 Februari hingga 31 Mac 2026, dan kini sudah tutup.',
  line3: 'Untuk sesi 2027 juga, ujian saringan dimansuhkan.',
};

export const LAW = {
  kicker: 'BELUM DIPUTUSKAN',
  line1: 'Tapi ini belum jadi undang-undang.',
  line2: 'KPM kata Akta Pendidikan 1996 perlu dipinda dahulu.',
  plate: 'tahun1/rtm_wong_head.png',
  ratio: 1440 / 330,
  plateSrc: 'TANGKAPAN SKRIN: BERITA RTM, 26 NOV 2026',
  photo: 'tahun1/wong.jpg',
  who: 'WONG KAH WOH, TIMBALAN MENTERI PENDIDIKAN',
  line3: 'Timbalan Menteri kata KPM akan teliti dulu kemudahan, guru dan penerimaan ibu bapa, sebelum putuskan wajib.',
  photoSrc: 'FOTO: BERNAMA MELALUI FMT',
};

export const APPS = {
  kicker: 'PERMOHONAN SESI 2027',
  line1: 'Untuk sesi 2027, KPM terima 73,498 permohonan bagi anak umur 6.',
  n: 73498,
  of: 400000,
  barLabel: 'UNJURAN ASAL: 400,000',
  line2: 'Unjuran asal ialah 400,000.',
  line3: 'Maksudnya, kurang satu perlima daripada unjuran.',
};

export type Voice = {photo: string; who: string; text: string; src: string; credit: string};
export const VOICES = {
  kicker: 'KATA PAKAR DAN PIBGN',
  cards: [
    {photo: 'tahun1/effendi.jpg', who: 'MOHD EFFENDI EWAN MOHD MATORE, AHLI AKADEMIK UKM', text: 'Anak umur 6 perlu belajar sambil bermain. Yang belum bersedia boleh tertekan.', src: SRC.effendi, credit: 'FOTO: FMT'},
    {photo: 'tahun1/alihasan.jpg', who: 'DATUK MOHAMAD ALI HASAN, PRESIDEN PIBGN', text: 'PIBGN sambut baik, tapi minta prasarana dan kemudahan sekolah betul-betul siap dulu.', src: SRC.ali, credit: 'FOTO: FMT'},
  ] as Voice[],
};

export const MENTAL = {
  kicker: 'SATU LAGI BERITA SEKOLAH MINGGU INI',
  photo: 'tahun1/rtm_anwar_dialog.jpg',
  photoSrc: 'FOTO: RTM',
  line1: 'PM sokong cadangan KPM: kesihatan mental diajar dalam sekurang-kurangnya satu subjek sekolah.',
  line2: 'Tarikh mula belum diumumkan.',
  line3: 'Kaunselor terlatih perlu ditambah, tapi PM kata ia perlukan peruntukan besar.',
};

export const CREDITS =
  'Sumber: KP Pendidikan Datuk Dr Mohd Azam Ahmad, taklimat media KPM, 24 Nov 2026 (Bernama melalui FMT, Utusan Melayu Plus). Timbalan Menteri Pendidikan Wong Kah Woh, Dewan Rakyat, 26 Nov 2026 (Berita RTM). PM Anwar Ibrahim, Dialog Negara RTM, 25 Nov 2026 (Berita RTM). FMT, 24 Jun dan 27 Nov 2026. SAYS, Januari 2026.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.line} ${HOOK.small}`),
  L('B', `${BOARD.title} ${BOARD.rule} ${BOARD.hold}`),
  L('D', `${REG.kicker} ${REG.line1} ${REG.line2} ${REG.line3}`),
  L('L', `${LAW.kicker} ${LAW.line1} ${LAW.line2} ${LAW.line3}`),
  L('N', `${APPS.kicker} ${APPS.line1} ${APPS.line2} ${APPS.line3}`),
  L('E', `${VOICES.kicker} ${VOICES.cards.map((c) => c.text).join(' ')}`),
  L('M', `${MENTAL.kicker} ${MENTAL.line1} ${MENTAL.line2} ${MENTAL.line3}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Board cell timing (s from B start): all birth years at 0.4, cells row by row, then 2022 lights.
export const BOARD_T = {years: 0.4, cell0: 2.0, perRow: 1.5, focus: 7.8, rule: 9.2, hold: 11.4};

// Sound: kit stealth 236 (children, policy: calm). Hero = soft tick per cell + the kit's cut sound when row 2022 lights. No hit, no stamp.
export const CUES: Cue[] = [
  {line: 'H', at: 0.3, sfx: 'tick', vol: 0.3},
  ...[0, 1, 2].flatMap((r) => [0, 1].map((c) => ({line: 'B', at: BOARD_T.cell0 + r * BOARD_T.perRow + c * 0.5, sfx: 'tick', vol: 0.2}))),
  {line: 'B', at: BOARD_T.focus, sfx: 'paper_slide', vol: 0.32},
  {line: 'D', at: 0.4, sfx: 'tick', vol: 0.22},
  {line: 'L', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'N', at: 1.6, sfx: 'tick', vol: 0.22},
  {line: 'E', at: 0.4, sfx: 'tick', vol: 0.2},
  {line: 'E', at: 3.6, sfx: 'tick', vol: 0.2},
  {line: 'M', at: 0.3, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
