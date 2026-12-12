// FOKUS PRN MELAKA (15 Nov 2026): five facts, each proved on a 3D chamber of the 28 seats. (A quiz version was
// dropped: the user wants the story told, not asked.)
// Claims: research/fokus_melaka_result_facts.md (SPR chair via Sinar Harian 15 Nov 00:18, Bernama portal, FMT winners list
// 15 Nov 07:46, FMT winners and losers, Sinar on deposits / ages / Pemuda PAS / Azalina) and research/politik_2026-11-14/c_others.md
// (Sarawak dates, SPR via FMT). Blocs are patterns, never party colours: BN solid, PH hatched, PN dashed outline.

export type Bloc = 'BN' | 'PH' | 'PN';
export type Seat = {n: number; name: string; win: Bloc; party?: string; was: Bloc};

/** 2026 winner and 2021 winner by seat. 2021: PH N16 N17 N19 N20 N22, PN N11 N24, BN the rest (Bernama portal, FMT). */
export const SEATS: Seat[] = [
  {n: 1, name: 'Kuala Linggi', win: 'BN', was: 'BN'},
  {n: 2, name: 'Tanjung Bidara', win: 'BN', was: 'BN'},
  {n: 3, name: 'Ayer Limau', win: 'BN', was: 'BN'},
  {n: 4, name: 'Lendu', win: 'BN', was: 'BN'},
  {n: 5, name: 'Taboh Naning', win: 'BN', was: 'BN'},
  {n: 6, name: 'Rembia', win: 'BN', was: 'BN'},
  {n: 7, name: 'Gadek', win: 'BN', was: 'BN'},
  {n: 8, name: 'Machap Jaya', win: 'BN', was: 'BN'},
  {n: 9, name: 'Durian Tunggal', win: 'BN', was: 'BN'},
  {n: 10, name: 'Asahan', win: 'BN', was: 'BN'},
  {n: 11, name: 'Sungai Udang', win: 'BN', was: 'PN'},
  {n: 12, name: 'Pantai Kundor', win: 'BN', was: 'BN'},
  {n: 13, name: 'Paya Rumput', win: 'PN', party: 'PAS', was: 'BN'},
  {n: 14, name: 'Kelebang', win: 'BN', was: 'BN'},
  {n: 15, name: 'Pengkalan Batu', win: 'BN', was: 'BN'},
  {n: 16, name: 'Ayer Keroh', win: 'PH', party: 'DAP', was: 'PH'},
  {n: 17, name: 'Bukit Katil', win: 'PN', party: 'PAS', was: 'PH'},
  {n: 18, name: 'Ayer Molek', win: 'BN', was: 'BN'},
  {n: 19, name: 'Kesidang', win: 'PH', party: 'DAP', was: 'PH'},
  {n: 20, name: 'Kota Laksamana', win: 'PH', party: 'DAP', was: 'PH'},
  {n: 21, name: 'Duyong', win: 'BN', was: 'BN'},
  {n: 22, name: 'Bandar Hilir', win: 'PH', party: 'DAP', was: 'PH'},
  {n: 23, name: 'Telok Mas', win: 'BN', was: 'BN'},
  {n: 24, name: 'Bemban', win: 'PN', party: 'Wawasan', was: 'PN'},
  {n: 25, name: 'Rim', win: 'BN', was: 'BN'},
  {n: 26, name: 'Serkam', win: 'BN', was: 'BN'},
  {n: 27, name: 'Merlimau', win: 'BN', was: 'BN'},
  {n: 28, name: 'Sungai Rambai', win: 'BN', was: 'BN'},
];

const count = (b: Bloc): number => SEATS.filter((s) => s.win === b).length;
export const TALLY: Record<Bloc, number> = {BN: count('BN'), PH: count('PH'), PN: count('PN')};
if (TALLY.BN !== 21 || TALLY.PH !== 4 || TALLY.PN !== 3) throw new Error(`kuiz: tally ${JSON.stringify(TALLY)} is not the SPR 21/4/3`);
if (SEATS.filter((s) => s.win !== s.was).length !== 3) throw new Error('kuiz: expected 3 seats changing hands');

/** Which seats a round lights up once the answer is out. 'flip' turns the changed seats over from the 2021 owner. */
export type Focus = {seats: (s: Seat) => boolean; flip?: true; ring?: true};

export type Round = {
  id: string;
  label: string; // chip beside the beat number
  head: string; // the fact, big, on screen from the line start
  hl?: string[]; // words in `head` boxed in amber
  detail: string; // the supporting sentence under the chamber
  dhl?: string[];
  src: string;
  focus: Focus;
  hold: number; // seconds the beat stays after the chamber lights
};

export const ROUNDS: Round[] = [
  {
    id: 'Q1',
    label: 'PH',
    head: 'Keempat-empat kerusi PH dimenangi DAP.',
    hl: ['DAP'],
    detail: 'PKR bertanding 10 kerusi dan Amanah 7. Dua-dua tak menang satu pun.',
    dhl: ['PKR', 'Amanah'],
    src: 'SPR, FMT 15 Nov',
    focus: {seats: (s) => s.win === 'PH'},
    hold: 7.6,
  },
  {
    id: 'Q2',
    label: 'PN',
    head: 'PN menang 3 kerusi, tapi Bersatu kosong.',
    hl: ['Bersatu kosong'],
    detail: 'PAS menang 2 kerusi dan Parti Wawasan Negara 1. Bersatu bertanding 7 kerusi, semuanya kalah.',
    src: 'SPR, FMT dan Sinar Harian 15 Nov',
    focus: {seats: (s) => s.win === 'PN'},
    hold: 8.0,
  },
  {
    id: 'Q3',
    label: 'BERTUKAR',
    head: 'Berbanding PRN 2021, cuma 3 kerusi bertukar parti.',
    hl: ['3 kerusi'],
    detail: 'Sungai Udang dari PN ke BN, Paya Rumput dari BN ke PN, dan Bukit Katil dari PH ke PN. Bekas Ketua Menteri Adly Zahari kalah di situ.',
    dhl: ['Adly Zahari'],
    src: 'Bernama, FMT 15 Nov',
    focus: {seats: (s) => s.win !== s.was, flip: true},
    hold: 10.2,
  },
  {
    id: 'Q4',
    label: 'KERAJAAN',
    head: 'BN dan PN akan bentuk kerajaan negeri.',
    hl: ['BN dan PN'],
    detail: 'Mereka pegang 24 daripada 28 kerusi, lebih dua pertiga. Ab Rauf Yusoh dicalonkan jadi Ketua Menteri sekali lagi.',
    src: 'SPR; Sinar Harian, Bernama 15 Nov',
    focus: {seats: (s) => s.win !== 'PH', ring: true},
    hold: 8.0,
  },
  {
    id: 'Q5',
    label: 'SETERUSNYA',
    head: 'PRN seterusnya: Sarawak, 12 Disember.',
    hl: ['12 Disember'],
    detail: 'Pahang dan Perak belum ada tarikh diumumkan.',
    src: 'SPR, dilapor FMT',
    focus: {seats: () => false},
    hold: 5.4,
  },
];

/** Beat timing, in seconds from the line start: the fact lands, the chamber lights, the detail follows. */
export const ROUND_T = {card: 0.9} as const;
export const revealAt = (): number => 0.55;
export const roundDur = (r: Round): number => revealAt() + ROUND_T.card + r.hold;

export const HOOK = {
  kicker: 'FOKUS · PRN MELAKA, 14 NOV',
  top: 'Keputusan rasmi SPR:',
  sub: 'Siapa menang, siapa kalah, dan negeri mana pula selepas ini.',
  hl: 'siapa kalah',
};

/** After the quiz: who is talking about Pahang and Perak, the other side, and how long the two mandates run. */
export const NEXT = {
  lead: 'Ada yang dah cakap pasal Pahang dan Perak.',
  puad: {
    who: 'Puad Zarkashi',
    role: 'Bekas pemimpin UMNO, di Facebook, 15 Nov',
    quote: 'Memang patut BN bubarkan DUN Pahang dan Perak selepas ini.',
  },
  saarani: {who: 'MB Perak Saarani Mohamad', role: '8 Apr 2026, sebelum PRN Melaka', quote: 'Secara peribadi, tiada kemungkinan PRN di Perak.'},
  note: 'Terjemahan PAKSI daripada FMT (15 Nov) dan The Vibes (8 Apr)',
  term: {
    lead: 'Kalau tak dibubar awal, PRN Pahang dan Perak paling lewat awal 2028.',
    hl: 'awal 2028',
    states: [
      {name: 'PAHANG', seats: 42, emblem: 'shared/assets/silver_emblem_pahang_pd.png'},
      {name: 'PERAK', seats: 59, emblem: 'shared/assets/silver_emblem_perak_pd.png'},
    ],
    math: 'Kiraan PAKSI: DUN bubar sendiri 5 tahun selepas sidang pertama (Disember 2022), dan PRN mesti dalam 60 hari.',
  },
};

/** Sign-off, no question (user's pick, 15 Nov 2026). */
export const CLOSING = {pre: 'PRN Melaka: selesai.', q: 'Seterusnya Sarawak, 12 Disember.', hl: '12 Disember'};

export const CREDITS =
  'Sumber: SPR (keputusan rasmi via Sinar Harian dan portal Bernama); laporan FMT, Sinar Harian, Bernama, The Vibes. Lambang negeri: Wikimedia Commons, domain awam. Kerusi dilukis mengikut blok, bukan susunan sebenar dewan.';
