import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Keganasan terhadap wanita (25 Nov 2026, Hari Antarabangsa Penghapusan Keganasan Terhadap Wanita).
// Plan: research/plan_wanita.md + advisor research/plan_wanita_advisor.md (W1..W19, ending (a) chosen by Fable).
// Facts: research/fokus_wanita_artifacts.md (UN brief p9, UN News, Star/Bernama body, Akta 521 BM 2023 s3A), fokus_wanita_verify.md.
// USER RULE: every on-screen claim carries its own SUMBER chip. Our own maths says DIKIRA PAKSI.
// Sensitive: no victim photos, no faces, no injury imagery even illustrative; illustrations say ILUSTRASI. Never blame victims.
// 2025 data year; never show the 2024 estimate on screen (W7). Global numbers say "di seluruh dunia" (W5). Pronouns: anda, kita.

export const DUR = {H: 8.5, U: 10, M: 13.5, E: 22, O: 20, Q: 12.5, CR: 5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const SRC = {
  unnews: 'SUMBER: UN NEWS, 24 NOV 2026',
  brief: 'SUMBER: UNODC DAN UN WOMEN, FEMICIDE BRIEF 2026, 24 NOV',
  unwomen: 'SUMBER: UN WOMEN, MELALUI UN NEWS, 24 NOV 2026',
  pdrm: 'SUMBER: PDRM, MELALUI MENTERI KPWKM, 5 NOV 2026 (RTM)',
  kpwkm: 'SUMBER: MENTERI KPWKM, 5 NOV 2026 (RTM)',
  calc: 'DIKIRA PAKSI: 5,862 ÷ 273 HARI',
  star: 'SUMBER: PEGUAM NOR ZABETHA MUHAMAD NOR, THE STAR (BERNAMA), 25 NOV 2026',
  s3a13: 'SUMBER: AKTA 521, S.3A(1) DAN (3)',
  s3a5: 'SUMBER: AKTA 521, S.3A(5)',
  s3a6: 'SUMBER: AKTA 521, S.3A(6)',
  s3a7: 'SUMBER: AKTA 521, S.3A(7)',
  s3a8: 'SUMBER: AKTA 521, S.3A(8), S.4 DAN S.5',
  kasih: 'SUMBER: KPWKM, MALAYSIA.GOV.MY',
  wao: 'SUMBER: WAO.ORG.MY',
  sos: 'SUMBER: TALIAN KECEMASAN MERS 999',
};

export const COVER = {
  kicker: 'FOKUS, 25 NOV',
  big: '5',
  bigSub: 'SETIAP JAM',
  pre: 'DI SELURUH DUNIA,',
  title: ['WANITA DIBUNUH', 'OLEH PASANGAN', 'ATAU KELUARGA'],
  sub: 'Di Malaysia, PDRM rekod 7,391 kes keganasan rumah tangga pada 2025. Ini bukti yang mangsa perlu simpan.',
  credit: 'DATA: UN NEWS, UNODC, UN WOMEN, 24 NOV 2026. PDRM MELALUI KPWKM, 5 NOV 2026',
};

export const HOOK = {
  kicker: '25 NOV: HARI HAPUSKAN KEGANASAN TERHADAP WANITA',
  dialLabel: 'PURATA SEJAM',
  line1: 'Di seluruh dunia, 5 wanita dan kanak-kanak perempuan dibunuh setiap jam oleh pasangan atau ahli keluarga.',
};

export const REPORT = {
  kicker: 'LAPORAN PBB, 24 NOV 2026',
  plate: 'wanita/brief_key_crop.png',
  ratio: 1501 / 317,
  plateSrc: 'FEMICIDE BRIEF 2026, MUKA SURAT 9',
  line1: 'Itu kira-kira 47,000 mangsa sepanjang 2025, menurut anggaran PBB.',
  line2: 'Di Asia, hanya 16% mangsa keganasan mencari bantuan.',
};

export const MY = {
  kicker: 'DI MALAYSIA',
  from: 7116,
  to: 7391,
  line1: 'PDRM rekod 7,391 kes keganasan rumah tangga pada 2025. Pada 2024, 7,116 kes.',
  line2: 'Januari hingga September 2026: 5,862 kes, kira-kira 21 kes sehari.',
  scope: 'Akta Keganasan Rumah Tangga juga melindungi lelaki dan bekas pasangan.',
};

export type Tab = {id: 'GAMBAR' | 'MESEJ' | 'CATATAN'; line: string};
export const EVID = {
  safetyKicker: 'DALAM BAHAYA?',
  safety: 'Segera minta bantuan polis, Jabatan Kebajikan Masyarakat atau pengawal keselamatan di kawasan rumah.',
  kicker: 'KALAU SELAMAT, SIMPAN BUKTI DARI AWAL',
  head: 'wanita/star_head.png',
  headRatio: 1040 / 410,
  headSrc: 'TANGKAPAN SKRIN: THE STAR, 25 NOV 2026',
  tabs: [
    {id: 'GAMBAR', line: 'Ambil gambar atau video kecederaan. Pastikan muka anda nampak.'},
    {id: 'MESEJ', line: 'Screenshot mesej ugutan. Pastikan nombor pengirim nampak. Jangan edit.'},
    {id: 'CATATAN', line: 'Catat tarikh, masa dan jenis setiap kejadian.'},
  ] as Tab[],
  ill: 'ILUSTRASI',
};

export type OrderRow = {t: string; src: string; plate: number; hot?: string[]};
export const ORDER = {
  kicker: 'PERINTAH PERLINDUNGAN KECEMASAN',
  plates: [
    {file: 'wanita/akta521_s3a1.png', ratio: 1301 / 377, label: 'AKTA 521, S.3A(1), CETAKAN SEMULA AGC 2023'},
    {file: 'wanita/akta521_s3a.png', ratio: 1301 / 433, label: 'AKTA 521, S.3A(5) DAN (6), CETAKAN SEMULA AGC 2023'},
    {file: 'wanita/akta521_s3a7.png', ratio: 1301 / 559, label: 'AKTA 521, S.3A(7), CETAKAN SEMULA AGC 2023'},
    {file: 'wanita/akta521_s3a8.png', ratio: 1301 / 243, label: 'AKTA 521, S.3A(8), CETAKAN SEMULA AGC 2023'},
  ],
  rows: [
    {t: 'Mangsa boleh mohon sendiri kepada pegawai kebajikan masyarakat (JKM).', src: SRC.s3a13, plate: 0, hot: ['sendiri']},
    {t: 'Perintah dikeluarkan dalam 2 jam selepas mohon, jika boleh.', src: SRC.s3a5, plate: 1, hot: ['2', 'jam']},
    {t: 'Laporan polis tidak diperlukan.', src: SRC.s3a6, plate: 1, hot: ['tidak']},
    {t: 'Pendera boleh dilarang menggunakan keganasan, atau memasuki rumah mangsa.', src: SRC.s3a7, plate: 2},
    {t: 'Sah 7 hari. Perlindungan lebih lama dimohon melalui mahkamah.', src: SRC.s3a8, plate: 3, hot: ['7', 'hari.']},
  ] as OrderRow[],
};

/** Ending (Fable): hotline close, no question. Help lines and close merged into one beat. */
export const CLOSE = {
  kicker: 'TALIAN BANTUAN',
  rows: [
    {who: 'TALIAN KASIH, 24 JAM', big: '15999', sub: 'WhatsApp 019-261 5999', src: SRC.kasih},
    {who: 'WOMEN’S AID ORGANISATION (WAO)', big: '03-3000 8858', sub: 'WhatsApp TINA 018-988 8058', src: SRC.wao},
  ],
  sos: 'Kecemasan: 999',
  last: 'Kenal seseorang yang perlukan bantuan? Kongsi nombor ini kepada dia.',
};

export const CREDITS =
  'Sumber: UN News dan UNODC, UN Women, Femicide Brief 2026 (24 Nov 2026). PDRM melalui Menteri KPWKM Datuk Seri Nancy Shukri, 5 Nov 2026 (Berita RTM) dan The Star (Bernama), 25 Nov 2026. Peguam Nor Zabetha Muhamad Nor, The Star (Bernama), 25 Nov 2026. Akta Keganasan Rumah Tangga 1994 (Akta 521), cetakan semula AGC 2023: s.3A, s.4, s.5. Talian Kasih (KPWKM), WAO.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.line1}`),
  L('U', `${REPORT.kicker} ${REPORT.line1} ${REPORT.line2}`),
  L('M', `${MY.kicker} ${MY.line1} ${MY.line2} ${MY.scope}`),
  L('E', `${EVID.safetyKicker} ${EVID.safety} ${EVID.kicker} ${EVID.tabs.map((x) => x.line).join(' ')}`),
  L('O', `${ORDER.kicker} ${ORDER.rows.map((r) => r.t).join(' ')}`),
  L('Q', `${CLOSE.kicker} Talian Kasih 15999, WhatsApp 019-261 5999. WAO 03-3000 8858, WhatsApp TINA 018-988 8058. ${CLOSE.sos} ${CLOSE.last}`),
  L('CR', CREDITS),
];

// Timing inside each line (seconds from the line start).
// H: the ring sweeps one hour; a dot lights at minutes 6, 18, 30, 42, 54 (an average, never labelled as a schedule: W9).
export const SWEEP = {from: 0.4, to: 4.4};
export const markMin = (i: number): number => i * 12 + 6;
export const markAt = (i: number): number => SWEEP.from + ((SWEEP.to - SWEEP.from) * markMin(i)) / 60;
export const H_LINE_AT = 0.7;
export const U_AT = {plate: 0.3, line1: 1.0, line2: 5.0};
export const M_AT = {roll: [0.3, 2.0] as const, line1: 0.6, line2: 5.8, scope: 9.8};
export const E_AT = {safety: 0.4, swap: 6.4, head: 6.7, phone: 7.4, tabs: [8.0, 12.6, 17.2]};
export const O_AT = [0.9, 5.4, 9.6, 11.8, 16.0];
export const Q_AT = {rows: [0.4, 2.2], sos: 4.0, last: 5.6};

// Sound: kit stealth (deaths, abuse: calm). Hero = soft pin on each of the 5 clock marks.
export const CUES: Cue[] = [
  ...[0, 1, 2, 3, 4].map((i) => ({line: 'H', at: markAt(i), sfx: 'pin', vol: 0.3})),
  {line: 'U', at: U_AT.plate, sfx: 'tick', vol: 0.22},
  {line: 'M', at: 0.3, sfx: 'tick', vol: 0.22},
  {line: 'E', at: 0.3, sfx: 'tick', vol: 0.24},
  {line: 'E', at: E_AT.swap, sfx: 'cut', vol: 0.2},
  ...E_AT.tabs.map((at) => ({line: 'E', at, sfx: 'type', vol: 0.2})),
  ...O_AT.map((at) => ({line: 'O', at, sfx: 'hit', vol: 0.24})),
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: Q_AT.last, sfx: 'pin', vol: 0.28},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.4},
];
