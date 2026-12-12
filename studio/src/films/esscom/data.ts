// FOKUS "Saman RM190 juta ESSCOM" (18 Nov 2026), v3 story order (v2 after review (design pass, fact check, slop sniff, ~23:50).
// Civil trial in progress at the Tawau High Court (sub judice): fair, accurate court report. Her evidence is hers ("kata",
// "menurutnya"); next to it the government counsel's suggestions, her answer, what she conceded, and the husband's lock-up
// record evidence (both halves). One BELUM DIBUKTIKAN stamp; one "Pembelaan belum didengar" line (unknowns board).
// RM190 juta is the combined figure of the consolidated suits ("saman gabungan"), never hers alone.
// Restraint: "diarah buka pakaian", "dipukul"; no drawn body, no re-enactment, no children's names or ages, no officer names.
// Claim table: research/fokus_esscom_claims.md.

export const COVER = {
  kicker: 'MAHKAMAH TINGGI TAWAU',
  big: ['SAMAN GABUNGAN', 'RM190 JUTA'],
  line: 'Didakwa bunuh, kemudian dibebaskan.',
  sub: 'Seorang daripada mereka kata dia dipukul semasa reman.',
};

export const PHOTO = {file: 'esscom/mahkamah_tawau.jpg', credit: 'FOTO: MAHKAMAH TAWAU, CEPHOTO, UWE ARANAS (CC BY-SA 3.0)'};

/** v3 (user: "first time hearing this ... cannot quite understand"): the story in time order, chapters 1 to 6. */
export const HOOK = {
  kicker: 'MAHKAMAH TINGGI TAWAU, 18 NOV 2026',
  headline: 'Didakwa bunuh, kemudian dibebaskan. Kini saman RM190 juta.',
  hot: ['RM190', 'juta.'],
  sub: 'Seorang daripada mereka kata dia dipukul semasa reman.',
};

export type Chapter = {n: number; short: string; title: string; date: string; lines: string[]; src: string};
export const CH: Record<'C1' | 'C2' | 'C3' | 'C5', Chapter> = {
  C1: {n: 1, short: 'BUNUH', title: 'PEMBUNUHAN', date: '13 JAN 2023', lines: ['Pemandu e-hailing Nurman Bakaratu, 61, dibunuh di Tawau.'], src: 'SUMBER: MALAY MAIL, 25 JAN 2024'},
  C2: {
    n: 2,
    short: 'TANGKAP',
    title: 'LAPAN DITANGKAP',
    date: 'JAN DAN FEB 2023',
    lines: ['Polis tahan dan dakwa lapan orang: bekas ketua perisikan ESSCOM, enam anggota polis dan seorang orang awam, Vivien Fabian.', 'ESSCOM ialah pasukan keselamatan Pantai Timur Sabah.'],
    src: 'SUMBER: MALAY MAIL 25 JAN 2024, SINAR HARIAN 18 NOV 2026',
  },
  C3: {
    n: 3,
    short: 'MENGAKU',
    title: 'BEKAS ISTERI MENGAKU',
    date: 'JAN 2024',
    lines: [
      'Dalam perbicaraan, bekas isteri mangsa mengaku dia menikam mangsa dengan gunting, lapor Malay Mail.',
      'Pendakwaan tarik balik kes. Pada 25 Jan 2024, kesemua lapan dilepas dan dibebaskan.',
      'Pada 14 Apr 2025, dia dipenjara 20 tahun selepas mengaku salah menyebabkan kematian.',
    ],
    src: 'SUMBER: MALAY MAIL, 25 JAN 2024 DAN 14 APR 2025',
  },
  C5: {
    n: 4,
    short: 'SAMAN',
    title: 'SAMAN',
    date: '2024 HINGGA 2026',
    lines: [
      'Antara yang dibebaskan, termasuk Vivien, saman kerajaan, polis dan Jabatan Peguam Negara.',
      'Mereka dakwa ditangkap, ditahan dan didakwa secara salah.',
      'Saman gabungan RM190 juta dibicarakan di Mahkamah Tinggi Tawau sejak Ogos 2026.',
    ],
    src: 'SUMBER: MALAY MAIL 20 OGOS 2024, FMT 18 NOV 2026, NST 5 OGOS 2026',
  },
};
export const CH6 = {n: 5, short: 'MAHKAMAH', title: 'KETERANGAN 18 NOV'};
export const ROLES = {label: '8 TERTUDUH', esscom: 'BEKAS KETUA PERISIKAN ESSCOM', polis: 'POLIS', awam: 'ORANG AWAM', freed: 'DILEPAS DAN DIBEBASKAN'};
export const TAWAU = {lon: 117.89, lat: 4.24, label: 'TAWAU', state: 'SABAH', seal: 'shared/assets/emblem_sabah_pd.png'};

export type Beat = {headline: string; groups: {label: string; src?: string; rows: string[]; amber?: boolean}[]};

/** 3D beat W: the room from the corner, plates PLAINTIF and DEFENDAN; who sues whom, in one card. */
export const WHO: Beat = {
  headline: 'Di mahkamah, 18 Nov.',
  groups: [],
};

/** 3D beat A: the witness stand. Her oral evidence only; varied openers. */
export const SAID: Beat = {
  headline: 'Vivien beri keterangan tentang reman di IPD Tawau, 2023.',
  groups: [
    {
      label: 'KATANYA DI MAHKAMAH',
      src: 'SINAR HARIAN, 18 NOV',
      rows: [
        'Dia kata pegawai wanita arahkan dia buka pakaian.',
        'Menurutnya, pegawai lelaki tampar telinganya dan pegawai wanita pukul belakangnya kira-kira 10 hingga 15 kali.',
      ],
    },
  ],
};
export const STAND = {big: 'KANDANG SAKSI', small: 'Vivien, saksi plaintif ke-14'};
export const UNPROVEN = 'BELUM DIBUKTIKAN';

/** 3D beat B: the defence table. The government counsel's suggestions and her answer. */
export const CROSS: Beat = {
  headline: 'Peguam kerajaan beri cadangan berbeza.',
  groups: [
    {label: 'CADANGAN PEGUAM KERAJAAN', src: 'SINAR HARIAN', rows: ['Polis tidak guna paksaan fizikal atau mental.', 'Dakwaan itu direka dan dibesar-besarkan untuk sokong saman.']},
    {label: 'JAWAPANNYA', rows: ['Vivien tidak setuju.'], amber: true},
  ],
};
export const COUNSEL = {big: 'PEGUAM KANAN PERSEKUTUAN', small: 'Pihak kerajaan dan polis'};

/** 3D beat C: what she conceded, and the husband's lock-up record evidence (both halves). */
export const RECORD: Beat = {
  headline: 'Apa yang direkod setakat ini.',
  groups: [
    {label: 'DIA AKUI DALAM SOAL BALAS', src: 'SINAR HARIAN', rows: ['Dia tidak mengadu kepada majistret pada 29 Jan 2023.']},
    {
      label: 'KATA SUAMINYA DI MAHKAMAH',
      src: 'NST, 17 NOV',
      rows: ['Rekod lokap 4 Feb 2023 catat aduannya sakit badan dan lebam di bahu.', 'Rekod itu tidak catat bengkak muka, siapa yang pukul, atau arahan buka pakaian, akuinya.'],
    },
  ],
};
export const PLATES = {plaintiff: 'PLAINTIF', defendant: 'DEFENDAN'};
export const HONESTY = 'ILUSTRASI PAKSI, BUKAN BILIK SEBENAR';

export const KNOWN = {
  kicker: 'BELUM DIKETAHUI',
  rows: ['Pembelaan belum didengar.', 'Tarikh sambung bicara belum disahkan dalam laporan 18 Nov.', 'Keputusan laporan polis yang dia buat di Penjara Tawau.'],
};

/** Closing question: user-approved 18 Nov 2026, word for word; the captions carry the same line. */
export const ASK = 'Siapa patut siasat layanan tahanan semasa reman?';
export const CLOSING = {premise: 'Tiada respons PDRM dalam laporan yang kami baca, setakat 18 Nov.', ask: ASK, hot: 'Siapa'};

export const SOURCES = 'Sumber: Sinar Harian, FMT, NST, Malay Mail';

/** Seconds each beat stays on screen. */
export const DUR = {H: 5.5, C1: 5.5, C2: 9, C3: 13, C5: 11, A: 11.5, B: 9.5, C: 14.5, K: 7, Q: 6.5, CR: 3};
/** Seconds before the next 3D beat when its text has left and the camera starts its move. */
export const HANDOFF = 0.9;
