// FOKUS "KWSP dan Nvidia" v3 (16 Nov 2026). Claim table: research/fokus_kwsp_nvidia_facts.md.
// Key sources: EPF Form 13F-HR for the quarter ended 30 Jun 2026 (SEC, filed 12 Aug 2026, CIK 1600177);
// SEC Form 13F FAQ (3Q 2026 deadline 16 Nov 2026); EPF 2Q 2026 results (The Star, Malay Mail 17 Aug 2026);
// BNM API USD rates (mid of buy and sell); NVDA closes (stockanalysis.com, 13 Nov -2.01% matches FMT/CNBC);
// Every EPF 13F 2017 to 2026 (history); Nasdaq daily closes NVDA, AMD, AVGO, SMH; Semafor 12 Nov (DOJ);
// Nvidia 8-K 11 Nov 2026; Nvidia newsroom 28 Oct 2026 (Q3 call 17 Nov 2 pm PT); FMT 14 Nov 2026 (Wan Saiful).
// All RM figures and the value after 30 Jun are PAKSI's own arithmetic, labelled as such on screen.

export const SHARES = 6848392;
export const VALUE_0630 = 1370294755; // US$, as reported in the 13F (30 Jun 2026 prices)
export const BNM_0630 = 4.0455; // RM per US$1, BNM 30 Jun 2026, mid of buy 4.033 and sell 4.058
export const BNM_1113 = 4.0775; // RM per US$1, BNM 13 Nov 2026, mid of buy 4.065 and sell 4.090
export const FUND_RM = 1.54e12; // EPF investment assets, 30 Jun 2026
export const TABLE_USD = 17423446246; // total value of the 13F table, 68 rows

export const HOOK = {
  headline: 'KWSP pegang 6,848,392 saham Nvidia setakat 30 Jun 2026, ikut laporannya sendiri kepada SEC Amerika.',
  strip: 'BARIS NVIDIA, BORANG 13F KWSP, SEC.GOV. DIFAILKAN 12 OGOS 2026',
  boardLabel: 'NILAI DALAM LAPORAN KWSP',
  usd: 'US$1.37 bilion',
  rm: 'sekitar RM5.5 bilion',
  note: 'KIRAAN PAKSI: KADAR BNM 30 JUN, RM4.05 UNTUK US$1',
};

export const FILING = {
  rows: {file: 'kwspnvda/epf13f_q2_rows.png', w: 1250, h: 488},
};

/** Value of KWSP's Nvidia holding at each quarter end, US$ juta, from every EPF 13F (SEC). No purchase prices exist in 13F. */
export const HISTORY = {
  headline: 'KWSP bukan baru beli. Rekod SEC tunjuk KWSP pegang Nvidia sejak 2017.',
  label: 'NILAI SAHAM NVIDIA KWSP, HUJUNG SETIAP SUKU TAHUN',
  points: [['2017-03', 18.0], ['2017-06', 67.3], ['2017-09', 81.5], ['2017-12', 85.7], ['2018-03', 86.3], ['2018-06', 79.3], ['2018-09', 105.2], ['2018-12', 91.0], ['2019-03', 134.3], ['2019-06', 91.7], ['2019-09', 150.4], ['2019-12', 203.3], ['2020-03', 132.4], ['2020-06', 160.4], ['2020-09', 223.8], ['2020-12', 207.7], ['2021-03', 168.8], ['2021-06', 200.0], ['2021-09', 198.0], ['2021-12', 294.9], ['2022-03', 272.9], ['2022-06', 161.7], ['2022-09', 119.5], ['2022-12', 182.7], ['2023-03', 267.5], ['2023-06', 304.1], ['2023-09', 252.4], ['2023-12', 326.5], ['2024-03', 381.7], ['2024-06', 445.2], ['2024-09', 635.3], ['2024-12', 644.7], ['2025-03', 746.5], ['2025-06', 879.3], ['2025-09', 1036.7], ['2025-12', 1243.3], ['2026-03', 1178.3], ['2026-06', 1370.3]] as [string, number][],
  first: 'MAC 2017: US$18 JUTA',
  last: 'JUN 2026: US$1.37 BILION',
  line: 'Rekod ini cuma nilai pada hujung suku tahun. Harga beli tak didedah.',
  source: 'Borang 13F KWSP di SEC, 2017 hingga 2026. Nilai ikut harga hujung suku.',
};

/** Same date, same form: each fund's own 13F table (SEC), 30 Jun 2026. pct = NVDA value / table total. */
export const COMPARE = {
  headline: 'Dana negara lain pun pegang Nvidia. Ini bahagian Nvidia dalam senarai saham Amerika setiap dana.',
  label: 'BAHAGIAN NVIDIA DALAM SENARAI 13F, 30 JUN 2026',
  rows: [
    {place: 'Malaysia', name: 'KWSP', pct: 7.86, usd: 'US$1.37 BILION, NOMBOR 2 DALAM SENARAI'},
    {place: 'Norway', name: 'NORWAY, NORGES BANK', pct: 6.5, usd: 'US$65.2 BILION, NOMBOR 1 DALAM SENARAI'},
    {place: 'Singapura', name: 'SINGAPURA, TEMASEK', pct: 4.64, usd: 'US$1.73 BILION'},
  ],
  source: 'Borang 13F setiap dana di SEC, 30 Jun 2026. Peratus: kiraan PAKSI.',
};

export const SCALE = {
  headline: 'Tapi seluruh aset pelaburan KWSP RM1.54 trilion. Jadi berapa yang dalam Nvidia?',
  gridLabel: 'SETIAP RM100 ASET PELABURAN KWSP, 30 JUN 2026',
  cellRM: 'SETIAP PETAK: RM1',
  cellSen: 'SETIAP PETAK: 1 SEN',
  global: {cells: 39, label: 'LUAR NEGARA: RM39'},
  local: {label: 'DALAM NEGARA: RM61'},
  nvda: {sen: Math.round((VALUE_0630 * BNM_0630 * 10000) / FUND_RM), label: 'NVIDIA: 36 SEN'},
  caveat: 'Laporan 13F hanya senarai saham tersenarai di Amerika yang KWSP lapor sendiri. Ia bukan semua pelaburan luar negara KWSP.',
  source: 'Aset pelaburan: KWSP, 30 Jun 2026 (The Star, 17 Ogos 2026). Kiraan PAKSI, kadar BNM 30 Jun.',
};

/** Close-to-close change 6 to 13 Nov 2026 (Nasdaq daily closes, checked against stockanalysis). 5 Nov was a sector-wide fall. */
export const MARKET = {
  headline: 'Minggu 6 hingga 13 Nov, saham cip lain naik. Nvidia saja yang jatuh.',
  label: 'PERUBAHAN HARGA SAHAM, 6 HINGGA 13 NOV',
  bars: [
    {name: 'NVIDIA', pct: -12.7},
    {name: 'DANA SAHAM CIP (SMH)', pct: 4.9},
    {name: 'BROADCOM', pct: 18.2},
    {name: 'AMD', pct: 18.9},
  ],
  sector: 'PADA 5 NOV, SEMUA SAHAM CIP JATUH BERSAMA. SEBAB ITU KIRAAN BERMULA 6 NOV.',
  photo: {file: 'cipfokus/jensen_2026-04_stanford.jpg', credit: 'FOTO: ANDERS EIDESVIK, CC BY-SA 4.0'},
  event: 'Dalam minggu itu, CEO Jensen Huang letak jawatan. CEO sementara: Colette Kress.',
  source: 'Harga penutup, Nasdaq. Nvidia, laporan 8-K, 11 Nov 2026.',
};


/** KWSP's 13F share count valued at each close. 30 Jun is the 13F value itself. */
export const VALUE = {
  headline: 'Kalau KWSP masih pegang jumlah saham yang sama, ini nilainya ikut harga penutup.',
  label: 'NILAI 6,848,392 SAHAM NVIDIA',
  nodes: [
    {date: '30 JUN', tag: 'LAPORAN 13F', price: 200.09, bil: VALUE_0630 / 1e9},
    {date: '6 OKT', tag: 'PUNCAK 2026', price: 239.24, bil: (SHARES * 239.24) / 1e9},
    {date: '13 NOV', tag: 'TERENDAH 2026', price: 162.85, bil: (SHARES * 162.85) / 1e9},
  ],
  week: 'BERBANDING 30 JUN: SUSUT KIRA-KIRA US$255 JUTA, SEKITAR RM1 BILION, ATAS KERTAS',
  note: 'KIRAAN PAKSI. ANDAIAN: PEGANGAN TAK BERUBAH SEJAK 30 JUN. HARGA PENUTUP NASDAQ, RM PADA KADAR BNM 13 NOV.',
};

export const PROBE = {
  headline: 'Siasatan di Amerika kini sampai ke Nvidia sendiri.',
  note: 'BUAT MASA INI, TIADA PETUNJUK NVIDIA ATAU HUANG AKAN DIDAKWA SECARA JENAYAH, LAPOR SEMAFOR',
  rows: [
    {who: 'SIASATAN 1: NVIDIA', what: 'Menurut Semafor, Jabatan Kehakiman AS siasat Nvidia atas undang-undang persaingan.', src: 'Semafor, 12 Nov, ikut dua pegawai kerajaan AS'},
    {who: 'SIASATAN 2 DAN 3: MEGASPEED, SUPERMICRO', what: 'Syarikat Singapura dan pembuat pelayan AS. Kedua-duanya berkait wanita yang Huang akui ada hubungan sulit dengannya.', src: 'Semafor, 12 Nov'},
    {who: 'SAMAN PEMEGANG SAHAM', what: 'Tindakan kelas terhadap Nvidia dan Huang di San Jose. Masih dakwaan.', src: 'Difailkan 9 Nov'},
  ],
};

export const NEXT = {
  headline: 'Dua perkara dijangka minggu ini.',
  rows: [
    {date: '16 NOV, WAKTU AMERIKA', text: 'Tarikh akhir laporan 13F KWSP seterusnya, iaitu pegangan pada 30 Sep, sebelum CEO letak jawatan.', src: 'SEC, soalan lazim Borang 13F'},
    {date: '18 NOV, 6 PAGI WAKTU MALAYSIA', text: 'Nvidia umum keputusan suku ketiga, yang pertama di bawah CEO sementara.', src: 'Nvidia, 28 Okt 2026'},
  ],
};

export type Quote = {who: string; when: string; text: string; source: string};

export const MP = {
  headline: 'Ahli Parlimen Tasek Gelugor minta KWSP dedah nilai semasa saham ini.',
  photo: {file: 'kwspnvda/wansaiful_mkini_2026-01_crop.jpg', credit: 'FOTO: MALAYSIAKINI'},
  quote: {who: 'WAN SAIFUL WAN JAN, AHLI PARLIMEN TASEK GELUGOR', when: '14 NOV 2026', text: 'Saya mahu KWSP terangkan nilai semasa pegangan dalam Nvidia, harga beli asal, dan sama ada ia rugi hari ini.', source: 'Kenyataan, dilapor FMT 14 Nov 2026. Terjemahan PAKSI'} as Quote,
  calm: 'Wan Saiful juga kata pencarum tak perlu panik, sebab dividen ikut prestasi semua pelaburan KWSP.',
  pending: 'SETAKAT PAGI 16 NOV, PAKSI BELUM JUMPA JAWAPAN KWSP',
};

export const CLOSING = {q: 'Siapa patut semak pelaburan luar negara KWSP?', premise: '39% ASET PELABURAN KWSP DI LUAR NEGARA, 30 JUN 2026'}; // user's pick, 16 Nov 2026

export const CREDITS =
  'Sumber: Borang 13F di SEC (KWSP 2017 hingga 2026, Norges Bank, Temasek), harga penutup Nasdaq, KWSP, Nvidia, Semafor, FMT, Bank Negara Malaysia. Nilai ringgit, peratus dan nilai selepas 30 Jun ialah kiraan PAKSI.';

/** Seconds each beat stays on screen. Line ids: H, D, C, S, X, V, U, N, M, Q, CR. */
export const DUR = {H: 7.5, D: 11.5, C: 11.0, S: 13.5, X: 12.0, V: 12.5, U: 16.0, N: 9.5, M: 13.0, Q: 6.5, CR: 8.0};
