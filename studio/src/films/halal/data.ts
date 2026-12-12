// FOKUS "Halal" (16 Nov 2026 night). Facts: research/fokus_halal_netizen_qa.md, fokus_halal_qa_A/B/C.md, radar_pewarna_facts.md.
// Every on-screen string is final (spec_fokus_halal.md). Line durations are in DUR at the bottom.

export const HOOK = {
  kicker: 'FOKUS HALAL',
  headline: 'Nampak logo halal. Tapi betul ke ia sah?',
  hot: 'sah?',
  sub: 'Isnin 16 Nov, KPDN rampas 27,000 botol pewarna rambut. Kata KPDN, logo halalnya tanpa sijil yang sah.',
  chip: '27,000 BOTOL, TASEK GELUGOR',
  credit: 'FOTO: KOSMO!, LOGO JENAMA DIKABURKAN PAKSI',
};

export const TAG = {q: 'SOALAN', a: 'JAWAPAN'};

export const Q1 = {
  q: 'Siapa boleh beri sijil halal?',
  a: 'Hanya JAKIM, majlis agama Islam negeri atau jabatan agama Islam negeri.',
  plaques: ['JAKIM', 'MAJLIS AGAMA ISLAM NEGERI', 'JABATAN AGAMA ISLAM NEGERI'],
  src: 'TIMBALAN MENTERI DI JPM (HAL EHWAL AGAMA), 4 DIS 2025',
};

export const Q2 = {
  q: 'Wajib ke ada sijil halal?',
  a: 'Tidak. Pensijilan Halal Malaysia bersifat sukarela, kata menteri.',
  b: 'Tapi lesen operasi tak sama dengan sijil halal.',
  src: 'MENTERI DI JPM (HAL EHWAL AGAMA), 5 NOV 2026',
};

export const Q3 = {
  q: 'Rumah sembelihan tiada sijil, maksudnya tak halal?',
  a: 'Tak semestinya.',
  card: 'Kata menteri, tiada SPHM tidak dengan sendirinya membuktikan sembelihan itu tidak halal. Tapi premis itu belum disahkan pematuhannya.',
  line: 'Menteri saran pengguna utamakan sumber yang ada sijil halal.',
  src: 'MENTERI DI JPM (HAL EHWAL AGAMA) VIA BERNAMA DAN UTUSAN, 5 NOV 2026',
};

export const Q4 = {
  q: 'Macam mana nak semak?',
  a: 'Semak status sijil di Portal Halal Malaysia.',
  src: 'MENTERI DI JPM (HAL EHWAL AGAMA), 5 NOV 2026',
  tag: 'CADANGAN PAKSI',
  tip: 'padankan nama syarikat dan produk.',
  shotLabel: 'TANGKAP LAYAR: PORTAL HALAL MALAYSIA, JAKIM',
  case: 'Dalam kes pewarna rambut, sijil halal yang dipapar dalam promosi itu milik syarikat lain, kata KPDN.',
  caseSrc: 'PENGARAH KPDN PULAU PINANG, 16 NOV',
};

export const Q5 = {
  q: 'Siapa ambil tindakan?',
  a: 'KPDN, bawah Akta Perihal Dagangan 2011. Pegawainya boleh periksa barang dan masuk premis, selain rumah kediaman.',
  src: 'AKTA 730, SEKSYEN 3 DAN 40',
};

export const Q6 = {
  q: 'Denda berapa?',
  a: {
    label: 'GUNA LOGO HALAL TANPA SIJIL',
    corp: 'Syarikat: sehingga RM200,000.',
    person: 'Individu: sehingga RM100,000 atau 3 tahun penjara, atau kedua-duanya.',
    chip: 'PERINTAH PERIHAL DAGANGAN (PERAKUAN DAN PENANDAAN HALAL) 2011, AKTA 730 S.29(2)',
  },
  b: {
    label: 'DAKWA HALAL DENGAN NIAT MEMPERDAYA ATAU MENGELIRUKAN',
    corp: 'Syarikat: sehingga RM5 juta.',
    person: 'Individu: sehingga RM1 juta atau 3 tahun penjara, atau kedua-duanya.',
    chip: 'PERINTAH PERIHAL DAGANGAN (TAKRIF HALAL) 2011, AKTA 730 S.28',
    foot: 'Kesalahan berulang didenda lebih tinggi.',
  },
  c: {
    a: 'Kes pewarna rambut masih disiasat. Belum ada pertuduhan dilaporkan, setakat 16 Nov.',
    b: 'Dua tahap denda ini ialah had dalam undang-undang, bukan hukuman kes itu.',
  },
  rollLabel: 'SYARIKAT, SEHINGGA',
};

export const CLOSING = {
  premise: 'Sijil halal bersifat sukarela. Logo halal Malaysia hanya sah kalau ada sijil.',
  ask: 'Apa lagi awak nak PAKSI jelaskan tentang halal?', // user-confirmed 16 Nov 2026
};

export const CREDITS =
  'SUMBER: MENTERI DAN TIMBALAN MENTERI DI JABATAN PERDANA MENTERI (HAL EHWAL AGAMA) VIA BERNAMA, UTUSAN DAN RTM; PENGARAH KPDN PULAU PINANG VIA KOSMO!, BULETIN TV3, BERNAMA DAN BERITA RTM; AKTA PERIHAL DAGANGAN 2011 (AKTA 730), SALINAN KPDN SEBAGAIMANA PADA 11 JANUARI 2022. FOTO: KOSMO! (LOGO JENAMA DIKABURKAN PAKSI). TANGKAP LAYAR: PORTAL HALAL MALAYSIA, JAKIM.';

/** Seconds each beat stays on screen (raised above the spec's approximate figures to meet words/3 + 0.6 s reading time). */
export const DUR = {H: 9.0, Q1: 9.2, Q2: 9.0, Q3: 13.0, Q4: 14.5, Q5: 8.5, Q6a: 8.5, Q6b: 9.5, Q6c: 7.0, Q: 9.0, CR: 9.0};
