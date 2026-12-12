import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Gambaran Besar (19 Nov 2026).
// Facts: research/fokus_gambaran2027_facts.md (speech paras 12-26, 334; slides 8, 11-14; Utusan/RTM BJ2025; BJ2026 speech PDF; DOSM via RTM; MIDA).
// Pronouns: saya, anda, kita. MB claims stay attributed ("kata Menteri Besar"). Unemployment omitted (MB 2.3% vs DOSM 2.5% conflict).

export const DUR = {H: 10.5, IM: 11.0, AN: 12.0, PB: 10.0, TR: 8.5, EK: 9.5, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export const PLATES: {src: string; from: LineId}[] = [
  {src: 'gambaran/kota_iskandar.jpg', from: 'H'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['BELANJAWAN JOHOR 2027', 'RM3.07 BILION'],
  sub: 'Hasil, belanja dan lebihan RM2.33 juta.',
  credit: 'FOTO: CHONGKIAN, WIKIMEDIA COMMONS, CC BY-SA 4.0',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Hasil Johor dijangka lebih RM3 bilion pada 2026, kali pertama dalam sejarah, kata Menteri Besar.',
  hot: ['RM3', 'bilion'],
};

export const CLIP = {
  kicker: 'SUARA ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  quote: 'Pertama kalinya dalam sejarah negeri, hasil negeri akan mencecah 3 bilion ringgit pada penghujung tahun ini.', // as spoken over the official 'Prestasi Hasil Negeri' slide (live 1694.15-1696.65 + 1697.55-1704.60)
  slideLabel: 'SLAID RASMI PRESTASI HASIL NEGERI, DALAM SIARAN LANGSUNG',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'gambaran/clip.mp4',
};

/** 2027 estimate (speech paras 23-24, slide 12). RM juta. */
export const BALANCE = {
  kicker: 'HASIL DAN BELANJA 2027',
  line: 'Johor jangka kutip RM3.077 bilion pada 2027 dan belanja RM3.075 bilion. Lebihannya cuma RM2.33 juta.',
  hot: ['RM2.33', 'juta.'],
  hasil: {label: 'HASIL', rm: 'RM3,076.9 juta', v: 3076.857},
  belanja: {label: 'BELANJA', rm: 'RM3,074.5 juta', v: 3074.529},
  surplus: {label: 'LEBIHAN', rm: 'RM2.33 juta', v: 2.328},
  share: 'Kalau hasil itu RM100, lebihannya kira-kira 8 sen, kiraan PAKSI.',
  past: [
    {label: 'Belanjawan 2025', rm: 'RM5.12 juta'},
    {label: 'Belanjawan 2026', rm: 'RM4.46 juta'},
    {label: 'Belanjawan 2027', rm: 'RM2.33 juta'},
  ],
  pastHead: 'LEBIHAN YANG DIANGGARKAN',
  src: 'UCAPAN PERENGGAN 23 DAN 24. 2025: UTUSAN. 2026: UCAPAN BELANJAWAN 2026',
};

/** Estimate vs collected. 2025 actual: slide 11 (official). 2026 so far: MB, para 18 (110% of estimate). */
export const ESTIMATE = {
  kicker: 'ANGGARAN DAN KUTIPAN',
  line: 'Dua tahun berturut-turut, hasil Johor melebihi anggaran belanjawan.',
  hot: ['melebihi'],
  rows: [
    {year: '2025', est: 2005, estLabel: 'Anggaran RM2.005 bilion', act: 2680, actLabel: 'Hasil RM2.68 bilion', note: 'slaid rasmi', overLabel: '+RM675 juta'},
    {year: '2026', est: 2551, estLabel: 'Anggaran RM2.55 bilion', act: 2800, actLabel: 'Setakat 19 Nov, RM2.8 bilion', note: 'kata Menteri Besar', overLabel: '+RM250 juta'},
  ],
  context: 'Anggaran hasil 2027, RM3.077 bilion, hampir sama dengan kutipan 2026 yang dijangka Menteri Besar.',
  slide: 'gambaran/slide011.png',
  src: 'UTUSAN 21 NOV 2024, UCAPAN BELANJAWAN 2026, SLAID RASMI 11, UCAPAN PERENGGAN 18',
};

/** Development spending trend, slide 13 (RM juta, share of total spending). */
export const DEV = {
  kicker: 'PERUNTUKAN PEMBANGUNAN',
  line: 'Peruntukan pembangunan naik daripada RM600 juta pada 2023 kepada RM1.53 bilion pada 2027.',
  hot: ['RM1.53', 'bilion'],
  years: [
    {year: '2023', v: 600, label: 'RM600 juta', pct: '34.6%'},
    {year: '2024', v: 650, label: 'RM650 juta', pct: '36.1%'},
    {year: '2025', v: 728, label: 'RM728 juta', pct: '36.4%'},
    {year: '2026', v: 1100, label: 'RM1.1 bilion', pct: '43.2%'},
    {year: '2027', v: 1530.28, label: 'RM1.53 bilion', pct: '49.8%'},
  ],
  pctHead: 'BAHAGIAN DARIPADA JUMLAH BELANJAWAN',
  note: 'Hampir separuh belanjawan 2027 diperuntukkan untuk pembangunan.',
  src: 'SLAID RASMI 13',
};

export const TERAS = {
  kicker: '284 TEKAD, 6 TERAS',
  line: 'Lebih separuh daripada 284 tekad untuk jaringan keselamatan sosial dan orang muda.',
  hot: ['Lebih', 'separuh'],
  finding: '149 daripada 284 tekad, kiraan PAKSI.',
  list: [
    {n: 37, name: 'Tadbir urus kerajaan'},
    {n: 47, name: 'Pembangunan ekonomi'},
    {n: 85, name: 'Jaringan keselamatan sosial'},
    {n: 30, name: 'Kemudahan dan keperluan asas'},
    {n: 21, name: 'Keselamatan, kebersihan dan kelestarian'},
    {n: 64, name: 'Orang muda Johor'},
  ],
  note: 'Slaid rasmi tulis 278 tekad. Kiraan teras dalam ucapan berjumlah 284.',
  src: 'UCAPAN PERENGGAN 26, SLAID RASMI 14',
};

export const ECON = {
  kicker: 'EKONOMI JOHOR',
  line: 'Belanjawan ini dibentang selepas ekonomi Johor tumbuh paling laju antara negeri pada 2025.',
  hot: ['paling', 'laju'],
  items: [
    {big: '8.0%', what: 'Pertumbuhan ekonomi Johor 2025, tertinggi antara negeri', src: 'DOSM, 1 JULAI 2026'},
    {big: 'RM171 bilion', what: 'Saiz ekonomi Johor 2025, hampir 10% ekonomi negara', src: 'DOSM, 1 JULAI 2026'},
    {big: 'RM99.7 bilion', what: 'Pelaburan yang diluluskan, Januari hingga September 2026, tertinggi di Malaysia', src: 'MIDA, 17 NOV 2026'},
  ],
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Gambaran Besar selesai.',
  doneHot: ['Gambaran', 'Besar'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, Ucapan Belanjawan Johor 2026, Utusan, RTM, DOSM, MIDA. Video: siaran langsung Belanjawan Johor 2027. Foto Bangunan Sultan Ismail: Chongkian, Wikimedia Commons, CC BY-SA 4.0.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a}`),
  L('IM', `${BALANCE.kicker} ${BALANCE.line}`),
  L('AN', `${ESTIMATE.kicker} ${ESTIMATE.line}`),
  L('PB', `${DEV.kicker} ${DEV.line}`),
  L('TR', `${TERAS.kicker} ${TERAS.line}`),
  L('EK', `${ECON.kicker} ${ECON.line}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 0.5, sfx: 'type', vol: 0.2},
  {line: 'IM', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'IM', at: 0.6, sfx: 'tick', vol: 0.24},
  {line: 'IM', at: 3.0, sfx: 'whoosh', vol: 0.3},
  {line: 'IM', at: 4.5, sfx: 'hit', vol: 0.36},
  {line: 'IM', at: 6.1, sfx: 'page_turn', vol: 0.3},
  {line: 'IM', at: 6.9, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.02, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.14, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.26, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.38, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.5, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.62, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.74, sfx: 'tick', vol: 0.16},
  {line: 'IM', at: 7.8, sfx: 'pin', vol: 0.3},
  {line: 'AN', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'AN', at: 1.5, sfx: 'pin', vol: 0.28},
  {line: 'AN', at: 2.9, sfx: 'tick', vol: 0.24},
  {line: 'AN', at: 4.5, sfx: 'tick', vol: 0.24},
  {line: 'AN', at: 4.7, sfx: 'hit', vol: 0.34},
  {line: 'AN', at: 6.3, sfx: 'hit', vol: 0.3},
  {line: 'PB', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PB', at: 2.8, sfx: 'tick', vol: 0.22},
  {line: 'PB', at: 3.3, sfx: 'tick', vol: 0.22},
  {line: 'PB', at: 3.8, sfx: 'tick', vol: 0.22},
  {line: 'PB', at: 4.3, sfx: 'tick', vol: 0.22},
  {line: 'PB', at: 4.8, sfx: 'hit', vol: 0.3},
  {line: 'PB', at: 5.2, sfx: 'whoosh', vol: 0.24},
  {line: 'TR', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'TR', at: 0.6, sfx: 'whoosh', vol: 0.24},
  {line: 'TR', at: 2.2, sfx: 'tick', vol: 0.24},
  {line: 'TR', at: 3.5, sfx: 'hit', vol: 0.34},
  {line: 'EK', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'EK', at: 1.9, sfx: 'hit', vol: 0.3},
  {line: 'EK', at: 4.1, sfx: 'hit', vol: 0.3},
  {line: 'EK', at: 6.3, sfx: 'hit', vol: 0.3},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
