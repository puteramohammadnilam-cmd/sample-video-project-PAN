// FOKUS "MediAsas" (16 Nov 2026). Claim table: research/fokus_mediasas_facts.md (STEP 0 RE-CHECK section).
// Primary: BNM MHIT page (bnm.gov.my/MHIT, fetched 16 Nov 2026), BNM MediAsas Pilot FAQ v1 (29 Jul 2026), BNM press release
// 20 Dec 2024 (interim measures). Secondary: The Star / Bernama 16 Nov 2026 (Aznan Abdul Aziz, email interview);
// Malay Mail 9 Oct 2026 (Budget 2027: KWSP Akaun Sejahtera under 55).
// Off screen on purpose: the RM4,000 cap at 60+ (Aznan says RM4,000, BNM's FAQ says RM3,000 for all ages: unresolved),
// Fleksi (caption only), PKS RM200 (caption only), Dana Kesihatan Nasional (separate story).
// v2 (16 Nov, review + netizen Q&A, research/fokus_mediasas_netizen_qa.md): switching line (FAQ A9), pilot panel line (FAQ B17).

export const HOOK = {
  headline: 'Januari 2027, insurans perubatan asas MediAsas dilancar seluruh negara.',
  label: 'ANGGARAN PREMIUM SEBULAN',
  lo: 60,
  hi: 550,
  kicker: 'HARGA ANGGARAN BNM, BELUM MUKTAMAD',
  age: 'UNTUK UMUR MASUK SEHINGGA 70 TAHUN',
};

export type Row = {head: string; body: string; src: string};

/** First things to know (viewer actions inside the first 25 s). */
export const BASICS = {
  headline: 'Dua perkara awak perlu tahu dulu.',
  rows: [
    {head: 'SUKARELA, BUKAN WAJIB', body: 'Dijual syarikat insurans dan takaful, bukan skim insurans sosial.', src: 'BNM, LAMAN MEDIASAS'},
    {head: 'HARGA AKHIR BELUM KELUAR', body: 'BNM akan umum harga akhir masa pelancaran, Januari 2027.', src: 'BNM, LAMAN MEDIASAS'},
  ] as Row[],
  doc: {file: 'mediasas/bnm_mhit_voluntary.png', w: 1040, h: 96, label: 'TANGKAPAN SKRIN BNM.GOV.MY/MHIT, 16 NOV 2026'},
};

export const MONEY = {
  headline: 'Dua lagi soalan yang ramai tanya.',
  rows: [
    {head: 'BOLEH BAYAR GUNA KWSP?', body: 'Ahli KWSP bawah 55 tahun boleh bayar premium guna Akaun Sejahtera.', src: 'BAJET 2027, 9 OKT 2026'},
    {head: 'DAH ADA KAD PERUBATAN?', body: 'Ikut langkah BNM, kenaikan premium dari 2024 hingga 2026 diagihkan sekurang-kurangnya tiga tahun. Boleh tukar ke MediAsas mula Januari, tertakluk underwriting syarikat.', src: 'BNM, 20 DIS 2024; SOALAN LAZIM BNM'},
  ] as Row[],
  doc: {file: 'mediasas/bnm_mhit_interim.png', w: 1040, h: 132, label: 'TANGKAPAN SKRIN BNM.GOV.MY/MHIT, 16 NOV 2026'},
};

/** Hero A: the plan as a card, flipped, with an age toggle that rolls the numbers that change at 60. */
export const CARD = {
  headline: 'Ini perlindungan pelan asasnya, MediAsas Teras.',
  name: 'MEDIASAS TERAS',
  kind: 'KAD PERUBATAN',
  honesty: 'ILUSTRASI PAKSI, BUKAN KAD SEBENAR',
  ages: ['BAWAH 60', '60 KE ATAS'] as const,
  rows: [
    {label: 'HAD SETAHUN', lo: 100, hi: 150, unit: 1000, per: ''},
    {label: 'AWAK BAYAR SENDIRI DI HOSPITAL PANEL', lo: 5, hi: 10, unit: 100, per: 'setiap penyakit atau kecederaan'},
  ],
  life: {label: 'HAD SEUMUR HIDUP', value: 'Tiada'},
  src: 'SOALAN LAZIM RINTIS MEDIASAS, BNM, 29 JUL 2026',
};

/** Hero B: BNM's own example (Pilot FAQ B3), bill RM6,000, at a panel and a non-panel hospital. */
export const EXAMPLE = {
  panel: {
    headline: 'Contoh BNM: bil hospital RM6,000 di hospital panel.',
    sign: 'HOSPITAL PANEL',
    pay: 'AWAK BAYAR RM500',
    rest: 'INSURANS BAYAR RM5,500',
    note: 'TAK PERLU BAYAR DULU. INSURANS BAYAR BAKI TERUS KEPADA HOSPITAL',
  },
  other: {
    headline: 'Bil sama, RM6,000, di hospital bukan panel.',
    sign: 'BUKAN PANEL',
    pay: 'AWAK BAYAR RM1,700',
    rest: 'RM500 + 20% BIL (RM1,200)',
    note: 'BAYAR DULU, KEMUDIAN CLAIM DARIPADA INSURANS',
    cap: 'Bahagian 20% itu maksimum RM3,000 bagi setiap penyakit, untuk umur bawah 60.',
    panelList: 'Senarai hospital panel seluruh negara belum keluar. Masa rintis: 10 hospital di Lembah Klang.',
  },
  src: 'CONTOH DARI SOALAN LAZIM RINTIS MEDIASAS, BNM, 29 JUL 2026',
  honesty: 'ILUSTRASI: HOSPITAL DAN ORANG IALAH LUKISAN PAKSI',
};

export const WAIVE = {
  headline: 'Dalam tiga keadaan ini, bayar sendiri dan 20% itu tak dikenakan.',
  kicker: 'PELAN TERAS SAHAJA',
  rows: ['Rawatan kecemasan', 'Rawatan di fasiliti kesihatan kerajaan', 'Rawatan kanser pesakit luar'],
  note: 'SUMBER: SOALAN LAZIM RINTIS MEDIASAS, BNM',
};

export type Quote = {who: string; when: string; text: string; source: string};

export const AZNAN = {
  headline: 'Premium MediAsas pun boleh naik nanti.',
  photo: {file: 'mediasas/aznan_bnm_bod.png', credit: 'FOTO: BANK NEGARA MALAYSIA'},
  name: 'Aznan Abdul Aziz',
  role: 'TIMBALAN GABENOR BANK NEGARA',
  rows: [
    {head: 'KENAIKAN PREMIUM', body: 'Aznan kata MediAsas tak boleh elak sepenuhnya kenaikan premium, sebab kos rawatan terus naik.', src: 'EMEL KEPADA BERNAMA, THE STAR 16 NOV 2026'},
    {head: 'ADA PENYAKIT SEDIA ADA?', body: 'Dia kata awak tak terus ditolak, tapi premium mungkin lebih tinggi atau rawatan berkaitan dikecualikan.', src: ''},
  ] as Row[],
};

/** The closing question (user-approved 16 Nov 2026). The captions carry the same line. */
export const ASK = 'Bila patut BNM umum langkah premium untuk 2027?';

export const CLOSING = {
  premise: 'Untuk 2027, belum ada langkah baharu diumumkan setakat 16 Nov.',
  q: ASK,
  rail: ['HUJUNG 2026', '2027'] as const,
};

export const CREDITS =
  'Sumber: Bank Negara Malaysia (laman MediAsas, soalan lazim rintis 29 Jul 2026, kenyataan 20 Dis 2024), The Star dan Bernama 16 Nov 2026, Bajet 2027. Foto: Bank Negara Malaysia.';

/** Seconds each beat stays on screen. Line ids: H, A, K, C, P1, P2, W, R, Q, CR. */
export const DUR = {H: 7.5, A: 10.0, K: 16.0, C: 12.0, P1: 7.5, P2: 16.0, W: 8.0, R: 14.5, Q: 9.0, CR: 7.0};
