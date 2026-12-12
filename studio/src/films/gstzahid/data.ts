import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Zahid: BN terus kembalikan GST jika menang (23 Nov 2026). Facts: research/fokus_gst_*.md. Notes: research/plan_gstfokus_advisor.md.
// Never "janji"/"ikrar" for Zahid, never "kerajaan lawan Zahid", never "jawab"/"balas" for Anwar. Pronouns: saya, anda, kita.

export const DUR = {H: 9.2, L: 7, A: 9.5, R: 7, C: 11, M: 14, U: 7.5, Q: 5.5, CR: 4.5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question: ONE constant so the main thread can swap it. Alt: 'Barang apa patut kekal 0% jika GST kembali?' (hot ['apa']). */
export const ASK = {
  premise: 'BN belum umum kadar GST yang dicadangkan.',
  line: 'Bila patut BN umum kadar GST yang dicadangkan?',
  hot: ['Bila'],
};

export const COVER = {
  kicker: 'FOKUS, 23 NOV',
  title: ['ZAHID: BN TERUS', 'KEMBALIKAN '],
  hotWord: 'GST',
  sub: 'Kalau BN menawan Putrajaya semula. Kadar belum disebut.',
  credit: 'FOTO: AISYAH BASARUDDIN, SINAR HARIAN',
};

export const HOOK = {
  kicker: 'AHMAD ZAHID HAMIDI, PENGERUSI BN. PERHIMPUNAN AGUNG MCA, AHAD 22 NOV',
  quote: '“Saya dan rakan-rakan BN berazam kalau kita menawan Putrajaya semula, kita terus kembalikan GST!”',
  hot: ['terus', 'kembalikan', 'GST!”'],
  under: 'Beliau juga Timbalan Perdana Menteri. Kadar GST tidak disebut.',
  photoCredit: 'FOTO: AISYAH BASARUDDIN, SINAR HARIAN',
  chip: 'PETIKAN: SINAR HARIAN',
  plateCredit: 'TANGKAPAN SKRIN NEWSWAV (SINAR HARIAN), 22 NOV',
};

export const BEFORE = {
  kicker: 'APA ZAHID KATA SEBELUM INI',
  rows: [
    {d: 'DIS 2025, BN', t: 'GST dituntut selepas PRU16. SST diberi ruang dulu.'},
    {d: '11 SEP 2026, PERHIMPUNAN AGUNG UMNO', t: 'GST pada kadar lebih munasabah. Tiada angka diberi.'},
  ],
};

export const ANWAR = {
  kicker: 'PERDANA MENTERI ANWAR IBRAHIM. DEWAN RAKYAT, KHAMIS 12 NOV',
  lead: 'Sepuluh hari sebelum ucapan Zahid:',
  q1: '“Saya berkeras tak mahu GST.”',
  hot1: ['berkeras'],
  q2: '“Bila pendapatan rakyat keseluruhannya meningkat RM4,000 minimum dan kita kena GST, itu munasabah.”',
  under: 'Tiada tarikh disebut.',
  chip: 'PENYATA RASMI DEWAN RAKYAT, 12 NOV',
};

export const REASON = {
  kicker: 'ALASAN MASING-MASING',
  left: {n: 'ZAHID', t: 'Lebih 170 negara sudah laksana GST, Malaysia masih SST.', chip: 'Terjemahan, The Star'},
  right: {n: 'ANWAR', t: 'SST cukai kepada peniaga, GST cukai kepada semua.', chip: 'Dewan Rakyat, 12 Nov'},
};

export const LEDGER = {
  kicker: 'KADAR DAN BARANG ASAS',
  gstHead: 'GST DULU',
  gstSub: '1 Apr 2015 hingga 31 Mei 2018',
  sstHead: 'SST SEKARANG',
  rateLabel: 'KADAR',
  gstRate: '6%',
  sstRate: 'Cukai jualan 5% atau 10%. Cukai perkhidmatan 6% atau 8%.',
  basicLabel: 'BARANG ASAS, 0% DALAM DUA-DUA SISTEM',
  basic: 'Beras, gula, tepung, minyak masak',
  note: 'Ini GST lama, bukan cadangan baharu BN.',
  gazChip: 'GST DULU: P.U.(A) 272/2014, BERAS 10.06',
  mofChip: 'SST SEKARANG: KEMENTERIAN KEWANGAN, 1 JUL 2025',
};

export const MONEY = {
  kicker: 'KUTIPAN SETIAP CUKAI',
  axis: 'RM bilion, angka nominal',
  bars: [
    {n: 'GST 2017', v: 'kira-kira RM44 bilion', m: 44},
    {n: 'SST 2025', v: 'RM55.9 bilion', m: 55.9},
    {n: 'SST 2027', v: 'RM73.3 bilion (anggaran)', m: 73.3},
  ],
  l1: 'Ikut saiz ekonomi: era GST hampir 3% KDNK. SST 2027 dianggar 3.2%.',
  c1: 'TINJAUAN FISKAL, KEMENTERIAN KEWANGAN',
  l2: 'IMF, Feb 2026: GST antara pilihan untuk tambah hasil. Luaskan SST ialah pilihan kedua.',
  c2: 'TERJEMAHAN, LAPORAN IMF',
  plateChip: 'TINJAUAN FISKAL 2027, JADUAL 2 (RM JUTA)',
};

export const UNSAID = {
  kicker: 'YANG BELUM DIUMUM',
  lines: [
    'BN belum umum kadar GST yang dicadangkan.',
    'Senarai barang 0% juga belum ada.',
    'PRU16 mesti diadakan selewat-lewatnya Februari 2028.',
  ],
  hot: 'belum',
};

export const CREDITS =
  'Sumber: Sinar Harian melalui Newswav dan Malaysiakini (22 Nov 2026). The Star (21 Dis 2025, 11 Sep 2026, 23 Nov 2026). Penyata Rasmi Dewan Rakyat, 12 Nov 2026. Kementerian Kewangan: Tinjauan Fiskal 2027, siaran 9 Jun 2025. P.U.(A) 272/2014. IMF Article IV, Feb 2026. Foto: Aisyah Basaruddin, Sinar Harian; Wikimedia Commons; Sekretariat Kabinet RI (CC BY 4.0).';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.quote} ${HOOK.under}`),
  L('L', `${BEFORE.kicker} ${BEFORE.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('A', `${ANWAR.kicker} ${ANWAR.lead} ${ANWAR.q1} ${ANWAR.q2}`),
  L('R', `${REASON.kicker} ${REASON.left.t} ${REASON.right.t}`),
  L('C', `${LEDGER.kicker} ${LEDGER.note}`),
  L('M', `${MONEY.kicker} ${MONEY.l1} ${MONEY.l2}`),
  L('U', `${UNSAID.kicker} ${UNSAID.lines.join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only. One hero (impact) when the last kutipan bar lands.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 3.0, sfx: 'hit', vol: 0.32},
  {line: 'L', at: 0.6, sfx: 'tick', vol: 0.26},
  {line: 'L', at: 3.4, sfx: 'tick', vol: 0.26},
  {line: 'A', at: 0.3, sfx: 'whoosh', vol: 0.28},
  {line: 'A', at: 2.2, sfx: 'hit', vol: 0.32},
  {line: 'A', at: 5.0, sfx: 'type', vol: 0.28},
  {line: 'R', at: 0.9, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 3.6, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 0.5, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 1.0, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 3.0, sfx: 'tick', vol: 0.26},
  {line: 'C', at: 7.0, sfx: 'page_turn', vol: 0.3},
  {line: 'M', at: 1.8, sfx: 'tick', vol: 0.26},
  {line: 'M', at: 2.6, sfx: 'tick', vol: 0.26},
  {line: 'M', at: 3.4, sfx: 'impact', vol: 0.4},
  {line: 'M', at: 4.2, sfx: 'page_turn', vol: 0.28},
  {line: 'U', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'U', at: 2.4, sfx: 'tick', vol: 0.26},
  {line: 'U', at: 4.2, sfx: 'hit', vol: 0.3},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.4, sfx: 'pin', vol: 0.5},
];
