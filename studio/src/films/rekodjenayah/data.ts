import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Rekod jenayah boleh luput (1 Dis 2026). Plan: research/plan_rekodjenayah.md (+ _advisor.md). Facts: research/rekodjenayah_law.md,
// research/rekodjenayah_qa1.md, _qa2.md. Primary: research/act7/bill2026_BM.pdf (RUU D.R. 27/2026), read 1 Dis.
// USER RULE: every on-screen claim carries its own SUMBER chip. Bill, not law yet: the BELUM chip stays on from frame 0.

export const DUR = {H: 9, W: 14, G: 9, R: 15.5, E: 10.5, D: 12, B: 8.5, L: 12.5, Q: 7, CR: 5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

const RUU = 'RUU D.R. 27/2026';
export const SRC = {
  s13a3a: `SUMBER: ${RUU}, S.13A(3)(a)(i)`,
  s13a2: `SUMBER: ${RUU}, S.13A(2)(b)`,
  sch4: `SUMBER: ${RUU}, JADUAL KEEMPAT (28 UNDANG-UNDANG)`,
  drugUse: 'SUMBER: AKTA 7, JADUAL PERTAMA; RUU, JADUAL KEEMPAT NO. 4',
  kdn: 'SUMBER: KDN DI DEWAN RAKYAT, 10 FEB 2026 (THE STAR, MALAY MAIL)',
  s13a3: `SUMBER: ${RUU}, S.13A(3) DAN (4)`,
  s13b: `SUMBER: ${RUU}, S.13B(1), (2) DAN (4)`,
  s13b3: `SUMBER: ${RUU}, S.13B(3)`,
  s13c: `SUMBER: ${RUU}, S.13C DAN S.13A(5)`,
  rtm: 'SUMBER: BERITA RTM, 1 DIS 2026',
  cl6: `SUMBER: ${RUU}, FASAL 1(2) DAN FASAL 6`,
  cl4: `SUMBER: ${RUU}, FASAL 4 (PINDAAN S.15(1))`,
};

/** Shown on every beat except credits (advisor: never let "2 TAHUN" read as law already). */
export const BELUM = 'RUU, BELUM JADI UNDANG-UNDANG';

/** Closing question: ONE constant, swapped after the user's OK. */
export const ASK = {
  premise: 'Menteri boleh pinda senarai kesalahan yang tak boleh luput melalui Warta.',
  line: 'Siapa patut tentukan kesalahan yang tak boleh luput?',
  hot: ['Siapa', 'patut'],
  premiseSrc: SRC.cl4,
};

export const COVER = {
  kicker: BELUM,
  big: '2 TAHUN',
  title: ['REKOD JENAYAH BOLEH LUPUT,', 'JIKA SATU SABITAN SAHAJA'],
  credit: 'SUMBER: RUU PENDAFTARAN PENJENAYAH (PINDAAN) 2026, D.R. 27/2026',
};

export const HOOK = {
  kicker: 'RUU PINDAAN 2026: REKOD JENAYAH',
  big: '2 TAHUN',
  line: 'Rekod jenayah pertama anda boleh luput selepas 2 tahun bebas jenayah.',
  small: 'Untuk hukuman penjara 3 tahun ke bawah. Ada syarat lain.',
};

export const GATES = {
  kicker: 'SIAPA LAYAK',
  row1: 'Hanya jika anda disabitkan atas satu kesalahan boleh daftar sahaja.',
  row2: 'Kesalahan itu pula tiada dalam Jadual Keempat, iaitu senarai pengecualian.',
  plate: 'rekodjenayah/s13a2.png',
  ratio: 1281 / 418,
  lead: 'Kesalahan tertentu di bawah 28 undang-undang. Antaranya:',
  chips: ['BUNUH', 'ROGOL', 'ROMPAKAN', 'TIPU', 'PECAH AMANAH', 'PENGEDARAN DADAH', 'SENJATA API', 'PEMERDAGANGAN ORANG', 'SEKSUAL KANAK-KANAK', 'PINJAM WANG TANPA LESEN'],
};

export const DRUG = {
  kicker: 'KES DADAH',
  use: 'Guna dadah, seksyen 15: boleh layak, jika itu satu-satunya sabitan anda.',
  trade: 'Pengedaran dadah, seksyen 39B: tidak boleh luput.',
  count: 2632248,
  countLine: 'individu direkodkan bawah Akta 7 sejak 1969, untuk semua jenis kesalahan.',
};

export type Band = {who: string; wait: number; tail?: string};
export const RULER = {
  kicker: 'BERAPA LAMA MENUNGGU',
  head: ['HUKUMAN', 'TEMPOH BEBAS JENAYAH'],
  bands: [
    {who: 'Penjara sehingga 3 tahun', wait: 2},
    {who: 'Penjara lebih 3 hingga 5 tahun', wait: 4},
    {who: 'Penjara lebih 5 hingga 10 tahun', wait: 8},
    {who: 'Denda sehingga RM1 juta', wait: 2, tail: '2, 4 ATAU 8 TAHUN, IKUT JUMLAH'},
    {who: 'Bon atau khidmat masyarakat', wait: 1, tail: '1 TAHUN, SELEPAS SEMUA SYARAT DIPATUHI'},
  ] as Band[],
  start: 'Kiraan bermula hari anda keluar penjara, atau hari denda dibayar penuh.',
  none: 'Penjara lebih 10 tahun atau denda lebih RM1 juta: tiada tempoh dalam RUU.',
};

export const EXAMPLE = {
  kicker: 'CONTOH: PENJARA 1 TAHUN',
  tag: 'ILUSTRASI',
  rows: [['SABITAN', '1 KESALAHAN'], ['HUKUMAN', 'PENJARA 1 TAHUN']] as [string, string][],
  counter: 'TAHUN BEBAS JENAYAH SELEPAS KELUAR',
  line1: 'Dikira tidak pernah disabitkan, bagi segala maksud undang-undang.',
  line2: 'Tapi rekod tidak dipadam. Ia kekal dalam daftar.',
  drawer: 'DAFTAR',
};

export const DISCLOSE = {
  kicker: 'PERLU BERITAHU MAJIKAN?',
  lead: 'Anda tak boleh diwajibkan dedahkan rekod yang sudah luput, kecuali:',
  items: ['Jika anda disiasat atas sesuatu kesalahan.', 'Dalam prosiding mahkamah.', 'Mohon kerja, jawatan atau profesion yang undang-undangnya syaratkan tiada sabitan.'],
};

export const AGAIN = {
  kicker: 'JIKA DISABITKAN LAGI',
  line1: 'Disabitkan lagi atas kesalahan dalam Jadual Pertama Akta 7? Rekod yang luput hidup semula.',
  line2: 'Sabitan dalam tempoh menunggu pula menamatkan kelayakan.',
  stamp: 'HIDUP SEMULA',
};

export const STATUS = {
  kicker: 'BILA BERKUAT KUASA',
  photo: 'radar/fokustudm/star_4232592_saifuddin_1126.jpg',
  who: 'SAIFUDDIN NASUTION ISMAIL\nMENTERI DALAM NEGERI',
  quoteLabel: 'DI DEWAN RAKYAT, 1 DIS:',
  quote: '“Pada masa ini, rekod sabitan jenayah berkenaan kekal dalam daftar selagi ada bulan, bintang dan matahari.”',
  line1: 'Tarikh kuat kuasa akan ditetapkan Menteri melalui Warta.',
  line2: 'Rekod lama yang sudah cukup syarat dan tempoh juga luput pada hari itu.',
};

export const CREDITS =
  'Sumber: Rang Undang-Undang Pendaftaran Penjenayah dan Orang yang Tidak Diingini (Pindaan) 2026, D.R. 27/2026 (parlimen.gov.my): s.13A, 13B, 13C, fasal 1, 4, 6, Jadual Keempat. Akta 7, cetakan semula 2006, Jadual Pertama. Berita RTM dan Bernama, 1 Dis 2026. The Star dan Malay Mail, 10 Feb 2026. Foto: The Star.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.big} ${HOOK.line} ${HOOK.small}`),
  L('W', `${GATES.kicker} ${GATES.row1} ${GATES.row2} ${GATES.lead}`),
  L('G', `${DRUG.kicker} ${DRUG.use} ${DRUG.trade}`),
  L('R', `${RULER.kicker} ${RULER.start}`),
  L('E', `${EXAMPLE.kicker} ${EXAMPLE.line1} ${EXAMPLE.line2}`),
  L('D', `${DISCLOSE.kicker} ${DISCLOSE.lead}`),
  L('B', `${AGAIN.kicker} ${AGAIN.line1} ${AGAIN.line2}`),
  L('L', `${STATUS.kicker} ${STATUS.line1} ${STATUS.line2}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth (law, calm). Hero = stamp on LUPUT (E), second stamp HIDUP SEMULA (B).
export const CUES: Cue[] = [
  {line: 'H', at: 0.3, sfx: 'hit', vol: 0.3},
  {line: 'W', at: 0.5, sfx: 'tick', vol: 0.22},
  {line: 'W', at: 3.6, sfx: 'tick', vol: 0.22},
  {line: 'G', at: 0.5, sfx: 'tick', vol: 0.22},
  {line: 'R', at: 0.6, sfx: 'tick', vol: 0.22},
  {line: 'R', at: 2.0, sfx: 'tick', vol: 0.2},
  {line: 'R', at: 3.4, sfx: 'tick', vol: 0.2},
  {line: 'E', at: 5.0, sfx: 'stamp', vol: 0.42},
  {line: 'E', at: 7.0, sfx: 'drawer', vol: 0.3},
  {line: 'D', at: 0.5, sfx: 'tick', vol: 0.22},
  {line: 'B', at: 1.2, sfx: 'drawer', vol: 0.28},
  {line: 'B', at: 2.6, sfx: 'stamp', vol: 0.38},
  {line: 'L', at: 0.5, sfx: 'tick', vol: 0.22},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
