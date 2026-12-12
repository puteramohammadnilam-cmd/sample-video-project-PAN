import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// SEMAK FAKTA "Kerap keluar Akaun 3, pinjaman rumah ditolak?" (post Sabtu 28 Nov 2026, user pick #15).
// Plan: research/plan_akaun3.md + plan_akaun3_advisor.md (Fable, 9 MUST applied). Facts: research/akaun3_facts.md.
// Verdict BELUM DISAHKAN, never PALSU. Claim is one Threads post via Kosmo. Bank lines name Public Bank only.
// No CCRIS, no DSR number, no LPPSA claim, no claim that the KWSP statement lists withdrawals. Pronouns: anda, kita.

export const DUR = {H: 8.5, C: 10.4, F: 15.5, N: 5.6, A: 10.5, Q: 7.6, CR: 5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const SRC = {
  check: 'SEMAKAN PAKSI, 28 NOV, 7 PAGI',
  kosmo: 'SUMBER: KOSMO, 27 NOV',
  pbb: 'SUMBER: PUBLIC BANK, SENARAI DOKUMEN PINJAMAN',
  bnm: 'SUMBER: BANK NEGARA, 20 SEP 2016. TERJEMAHAN PAKSI',
  mof: 'SUMBER: KEMENTERIAN KEWANGAN, DEWAN RAKYAT, 9 JUL 2026 (BERITA HARIAN)',
};

export const COVER = {
  kicker: 'SEMAK FAKTA',
  tag: 'DAKWAAN TULAR',
  big: 'DITOLAK?',
  line1: 'Keluar Akaun 3,',
  line2: 'bank tolak pinjaman rumah?',
  sub: 'Kami semak dakwaan yang tular di Threads.',
  credit: SRC.kosmo,
};

export const HOOK = {
  q: 'Keluar Akaun 3, bank tolak pinjaman rumah?',
  tag: 'DAKWAAN TULAR',
  notif: {app: 'PENGELUARAN', title: 'Akaun 3', body: 'RM50 berjaya dikeluarkan'},
  rain: 6,
  loan: {app: 'PINJAMAN RUMAH', title: 'Permohonan anda', body: 'DITOLAK'},
  stamp: 'BELUM DISAHKAN',
  sub: 'Kami belum jumpa pengesahan atau penafian rasmi.',
  turn: 'Tapi ada bank yang minta penyata KWSP anda.',
};
// Hook timing (s from H start). Verdict stamp lands at 2.0 s.
export const HOOK_T = {rain0: 0.15, rainGap: 0.17, loan: 1.25, stamp: 2.0, sub: 2.5, turn: 4.9};

export const CLAIM = {
  kicker: 'DAKWAAN INI DATANG DARI MANA?',
  head: {file: 'akaun3/kosmo_head.png', ratio: 1120 / 240, label: 'TANGKAPAN SKRIN: KOSMO, 27 NOV 2026, 9.33 MLM'},
  line1: 'Sumbernya satu hantaran Threads, dengan screenshot WhatsApp.',
  claim: {file: 'akaun3/kosmo_claim.png', ratio: 1040 / 220, label: 'TANGKAPAN SKRIN: KOSMO, 27 NOV 2026'},
  why: 'Hantaran itu dakwa permohonan ditolak sebab kerap keluar Akaun 3, dan tiada simpanan lain.',
  line2: 'Kosmo tidak namakan bank itu.',
};

export type Tab = {head: string; body: string; src: string; calc?: boolean; dashed?: boolean; hot?: string[]};
export const FILE = {
  kicker: 'YANG RASMI',
  title: 'Apa yang bank memang semak?',
  folder: 'FAIL PINJAMAN RUMAH',
  tabs: [
    {head: 'PENDAPATAN', body: 'Public Bank senaraikan penyata KWSP sebagai satu pilihan bukti pendapatan.', src: SRC.pbb, hot: ['penyata', 'KWSP']},
    {head: 'KEMAMPUAN BAYAR', body: 'Bank Negara: gaji bersih anda, selepas belanja keperluan dan hutang lain, mesti cukup untuk bayar pinjaman.', src: SRC.bnm, hot: ['cukup']},
    {head: 'KERAP KELUAR AKAUN 3?', body: 'Belum ada sumber rasmi yang sahkan atau nafikan.', src: SRC.check, calc: true, dashed: true, hot: ['Belum']},
  ] as Tab[],
};
// File timing (s from F start): title, folder, then one tab every ~4.1 s.
export const FILE_T = {title: 0.1, folder: 0.6, tab0: 1.3, tabGap: 4.6};

export const NUM = {
  kicker: 'ISU INI SENTUH RAMAI',
  line: 'Itu jumlah ahli dan wang yang sudah dikeluarkan dari Akaun 3, setakat 31 Mei 2026.',
};

export const ACT = {
  kicker: 'SEBELUM ANDA MOHON PINJAMAN RUMAH',
  steps: ['Sediakan bukti pendapatan: slip gaji atau penyata KWSP.', 'Kira berapa banyak gaji anda pergi bayar hutang setiap bulan.', 'Tanya bank dokumen apa yang mereka perlukan.'],
  note: 'PANDUAN UMUM, BUKAN NASIHAT KEWANGAN',
};

/** Closing question: ONE constant, swapped after the user's OK. Fable pick (B sharpened). */
export const ASK = {
  premise: 'Dakwaan ini baru tular semalam. Kami belum jumpa jawapan rasmi.',
  premiseSrc: SRC.check,
  line: 'Siapa perlu jelaskan apa yang bank tengok dalam penyata KWSP anda?',
  hot: ['Siapa', 'perlu'],
};

export const CREDITS =
  'Sumber: Kosmo, 27 Nov 2026 (dakwaan di Threads). Public Bank, senarai dokumen pinjaman (dibaca 28 Nov 2026). Bank Negara Malaysia, kenyataan media 20 Sep 2016. Kementerian Kewangan, jawapan bertulis Dewan Rakyat 9 Jul 2026 (Berita Harian). Telefon dan fail dalam video ini ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.q} ${HOOK.stamp}. ${HOOK.sub} ${HOOK.turn}`),
  L('C', `${CLAIM.kicker} ${CLAIM.line1} ${CLAIM.why} ${CLAIM.line2}`),
  L('F', `${FILE.title} ${FILE.tabs.map((x) => `${x.head}. ${x.body}`).join(' ')}`),
  L('N', `${NUM.line}`),
  L('A', `${ACT.kicker} ${ACT.steps.join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth 242. Hero = whoosh as each file tab slides out + blip on the verdict stamp (last two posts: type, impact).
export const CUES: Cue[] = [
  ...Array.from({length: HOOK.rain}, (_, i): Cue => ({line: 'H', at: HOOK_T.rain0 + i * HOOK_T.rainGap, sfx: 'notif', vol: 0.16})),
  {line: 'H', at: HOOK_T.loan, sfx: 'stamp_hard', vol: 0.44},
  {line: 'H', at: HOOK_T.stamp, sfx: 'blip', vol: 0.5},
  {line: 'H', at: HOOK_T.turn, sfx: 'tick', vol: 0.24},
  {line: 'C', at: 0.2, sfx: 'paper_slide', vol: 0.3},
  {line: 'C', at: 3.4, sfx: 'tick', vol: 0.22},
  {line: 'C', at: 8.0, sfx: 'tick', vol: 0.22},
  ...FILE.tabs.map((_, i): Cue => ({line: 'F', at: FILE_T.tab0 + i * FILE_T.tabGap, sfx: 'whoosh', vol: 0.3})),
  {line: 'N', at: 0.2, sfx: 'counter', vol: 0.26},
  ...ACT.steps.map((_, i): Cue => ({line: 'A', at: 0.5 + i * 2.6, sfx: 'tick', vol: 0.22})),
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
