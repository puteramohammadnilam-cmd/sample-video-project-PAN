import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Siapa bayar kempen parti? (20 Nov 2026). Facts + claim table: research/fokus_bersama_facts.md.
// Pronouns: saya, anda, kita. Attribute the AMK voice as "Ketua Penerangan AMK Wilayah Persekutuan", never "AMK" alone or "PKR".

export const DUR = {H: 9.5, R: 5.5, B: 13.5, D: 10.5, A: 9.5, RB: 10.5, Q: 6.5, CR: 6.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Re-check right before render ("Belum ada jawapan Bersama setakat <time>"). */
export const REPLY_TIME = '10.30 malam';
/** Closing question: ONE constant so the main thread can swap it. */
export const ASK = {premise: 'Belum ada undang-undang dana politik. RUU dijangka 2027.', line: 'Sebelum 2027, siapa patut dedah dana dahulu?', hot: ['siapa']};

export const COVER = {
  kicker: 'FOKUS, 20 NOV',
  title: ['SIAPA BAYAR', 'KEMPEN PARTI?'],
  sub: 'Calon ada had. Parti tiada.',
  credit: 'FOTO: PENYATA BERSAMA, PRN JOHOR 2026',
};

export const HOOK = {
  kicker: 'PRN MELAKA, 20 NOV',
  a: 'Ketua Penerangan AMK Wilayah Persekutuan gesa Rafizi dedah belanja kempen Bersama di Melaka.',
  hot: ['Rafizi', 'Bersama'],
  who: 'HURAIMI HILMAN, KETUA PENERANGAN AMK WILAYAH PERSEKUTUAN',
  quote: 'AMK tidak mempertikaikan hak mana-mana parti untuk berbelanja bagi tujuan kempen pilihan raya.',
  src: 'KOSMO, 20 NOV 2026, 3.36 PETANG',
};

export const RESULT = {
  kicker: 'KEPUTUSAN PRN MELAKA, 14 NOV',
  a: 'Bersama bertanding 16 kerusi di Melaka.',
  hot: ['16'],
  lost: '15 kerusi: deposit hilang',
  kept: 'Bemban: 22.5%, deposit selamat',
  src: 'MALAYSIAKINI, THE VIBES. FMT, 20 NOV',
};

export const RECORD = {
  kicker: 'REKOD BERSAMA',
  rows: [
    {k: 'JOHOR', v: 'Akaun terbit 17 hari selepas mengundi.', tick: true},
    {k: 'JANJI', v: 'Terbit akaun untuk semua pilihan raya.', tick: false},
    {k: 'MELAKA', v: '16 calon isytihar harta.', tick: true},
    {k: 'AKAUN MELAKA', v: 'Belum ada di laman Bersama setakat 20 Nov. Mengundi 14 Nov.', tick: false},
  ],
  reply: `Belum ada jawapan Bersama kepada gesaan itu setakat ${REPLY_TIME}.`,
  hot: ['Belum', 'ada', 'jawapan'],
  src: 'KATA BERSAMA, 28 JULAI. MALAYSIAKINI. SPR: MENGUNDI JOHOR 11 JULAI',
};

export const DOC = {
  kicker: 'AKAUN BERSAMA SENDIRI',
  label: 'LAMAN BERSAMA.ORG, PENYATA KEWANGAN',
  label2: 'PENYATA BERSAMA, PRN JOHOR, 28 JULAI',
  line: 'Penyata sendiri untuk Johor: jumlah belanja RM796,197.',
  hot: ['RM796,197.'],
  src: 'BERSAMA.ORG/MS/PENYATA-KEWANGAN, DIBACA 20 NOV 2026',
};

export const LAW = {
  kicker: 'AKTA KESALAHAN PILIHAN RAYA 1954',
  label19: 'SEKSYEN 19, CETAKAN SEMULA 2016',
  label23: 'SEKSYEN 23, CETAKAN SEMULA 2016',
  line19: 'Had belanja calon atau ejennya di kerusi DUN: RM100,000.',
  line23: 'Calon wajib lapor belanja dalam 31 hari selepas keputusan diwartakan.',
  src: 'AKTA 5, SPR.GOV.MY',
};

export const BOARD = {
  kicker: 'SIAPA WAJIB APA',
  rows: [
    {k: 'CALON', v: 'Had RM100,000 sekerusi DUN. Wajib lapor kepada SPR.', amber: false},
    {k: 'PARTI', v: 'Semua parti, kerajaan dan pembangkang: Akta ini tiada had belanja. Tiada undang-undang wajibkan dedah wang kempen kepada umum.', amber: true},
    {k: 'UNDANG-UNDANG DANA POLITIK', v: 'RUU dijangka 2027.', amber: false},
  ],
  src: 'AKTA 5. AZALINA, FMT 25 FEB DAN THE STAR 8 SEP 2026',
};

export const CREDITS = 'Sumber: Kosmo, 20 Nov 2026. Bersama.org, Penyata Kewangan, 28 Jul 2026. Akta Kesalahan Pilihan Raya 1954 (Akta 5), seksyen 19 dan 23. Malaysiakini, FMT, The Star.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a} ${HOOK.quote}`),
  L('R', `${RESULT.kicker} ${RESULT.a}`),
  L('B', `${RECORD.kicker} ${RECORD.reply}`),
  L('D', `${DOC.kicker} ${DOC.line}`),
  L('A', `${LAW.kicker} ${LAW.line19} ${LAW.line23}`),
  L('RB', `${BOARD.kicker} ${BOARD.rows.map((r) => r.k + ' ' + r.v).join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 3.2, sfx: 'page_turn', vol: 0.3},
  {line: 'R', at: 0.2, sfx: 'whoosh', vol: 0.26},
  {line: 'R', at: 1.6, sfx: 'tick', vol: 0.24},
  {line: 'R', at: 3.1, sfx: 'hit', vol: 0.34},
  {line: 'B', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'B', at: 1.8, sfx: 'tick', vol: 0.26},
  {line: 'B', at: 3.3, sfx: 'tick', vol: 0.26},
  {line: 'B', at: 7.4, sfx: 'hit', vol: 0.32},
  {line: 'D', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'D', at: 3.0, sfx: 'page_turn', vol: 0.34},
  {line: 'D', at: 6.5, sfx: 'type', vol: 0.3},
  {line: 'A', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'A', at: 4.4, sfx: 'page_turn', vol: 0.32},
  {line: 'RB', at: 0.4, sfx: 'hit', vol: 0.32},
  {line: 'RB', at: 2.8, sfx: 'hit', vol: 0.34},
  {line: 'RB', at: 7.2, sfx: 'impact', vol: 0.4},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.7, sfx: 'pin', vol: 0.5},
];
