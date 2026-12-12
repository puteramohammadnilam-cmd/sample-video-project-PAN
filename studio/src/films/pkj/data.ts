// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian: Perumahan Kasih Johor (19 Nov 2026).
// Facts: speech paras 160-171 (ucapan PDF pp 31-32), official slides 146-156 (research/fokus_pkj2027_slides.md),
// netizen Q&A research/fokus_pkj2027_netizen_qa_A.md and _B.md. Pronouns: saya, anda, kita (never awak).

export const DUR = {H: 8.5, CL: 10.5, HS: 13.0, RL: 11.0, AP: 8.0, BL: 14.0, Q: 5.0, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** The four PKJ cash aids, 2027 (speech paras 162-165, slides 147-150: all "secara one-off"). alloc in RM juta. */
export type Aid = {key: string; side: 'milik' | 'sewa'; name: string; rm: string; n: string; alloc: string; slide: number};
export const AIDS: Aid[] = [
  {key: 'beli', side: 'milik', name: 'Bantuan beli rumah pertama', rm: 'RM5,000', n: '15,000 orang', alloc: 'RM75 juta', slide: 147},
  {key: 'masuk', side: 'milik', name: 'Bantuan masuk rumah pertama', rm: 'RM2,000', n: '6,000 orang', alloc: 'RM12 juta', slide: 148},
  {key: 'sewa', side: 'sewa', name: 'Bantuan sewa rumah', rm: 'RM2,500', n: '10,000 orang', alloc: 'RM25 juta', slide: 149},
  {key: 'deposit', side: 'sewa', name: 'Bantuan deposit sewa rumah', rm: 'RM1,000', n: '10,000 orang', alloc: 'RM10 juta', slide: 150},
];
export const SIDE_LABEL = {milik: 'NAK BELI RUMAH', sewa: 'MASIH MENYEWA'};

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['RUMAH PERTAMA', 'RM5,000 SEKALI BAYAR'],
  sub: 'Syarat tahun ini, dan bantuan untuk penyewa.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Nak beli rumah pertama di Johor? Kerajaan negeri bagi RM5,000, sekali bayar.',
  hotA: ['RM5,000,'],
  b: 'Ada tiga lagi bantuan, termasuk untuk yang masih menyewa.',
  hotB: ['tiga'],
  label: 'ILUSTRASI',
};

export const CLIP = {
  kicker: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  quote: 'Setiap Bangsa Johor juga mengimpikan untuk memiliki rumah sendiri. PKJ, bantuan beli rumah pertama sebanyak RM5,000.', // as spoken (clip 9.52 s, Whisper)
  doc: 'SLAID RASMI BELANJAWAN JOHOR 2027',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'pkj/clip.mp4',
};

export const HOUSE = {
  kicker: 'PERUMAHAN KASIH JOHOR 2027',
  line: 'Empat bantuan, semuanya sekali bayar, jumlahnya RM122 juta.',
  hot: ['RM122', 'juta.'],
  src: 'SLAID RASMI 147 HINGGA 150, TEKS UCAPAN PERENGGAN 162 HINGGA 165',
  label: 'ILUSTRASI',
};

export const RULES = {
  kicker: 'SYARAT PUSINGAN 2026',
  line: 'Ini syarat yang diumumkan Februari lalu untuk pusingan 2026.',
  items: ['Menetap di Johor', 'Pengundi berdaftar di Johor', 'Pembeli rumah pertama'],
  note: 'Had harga rumah dan had pendapatan berbeza antara laporan, jadi kami tak paparkan.',
  src: 'MOHD JAFNI MD SHUKOR, EXCO PERUMAHAN JOHOR, LAPOR THE STAR, 4 FEB 2026',
};

export const APPLY = {
  kicker: 'CARA MOHON',
  a: 'Syarat dan tarikh mohon untuk 2027 belum diumumkan.',
  b: 'Urus terus dengan PKPJ atau pejabat kerajaan. Tiada ejen atau orang tengah.',
  hotB: ['Tiada', 'ejen'],
  quoteSrc: 'MOHD JAFNI MD SHUKOR, EXCO PERUMAHAN JOHOR, LAPOR THE STAR, 4 FEB 2026',
  pkpj: 'PKPJ ialah Perbadanan Kemajuan Perumahan Negeri Johor. Permohonan disahkan wakil rakyat.',
};

/** Wider housing items (slides 151-155, speech paras 166-170). */
export type Build = {key: string; head: string; big: string; sub: string; slide: number};
export const BUILD: Build[] = [
  {key: 'rmmj', head: 'Rumah Mampu Milik Johor', big: '11,500 unit', sub: '5,500 baharu, 6,000 disiapkan', slide: 151},
  {key: 'ppr', head: 'Naik taraf PPR, RSK dan flat awam', big: 'RM125.1 juta', sub: '15 PPR, 8 RSK, 15,000 unit rumah', slide: 155},
  {key: 'baikpulih', head: 'Naik taraf dan baik pulih rumah', big: 'RM35 juta', sub: '1,600 rumah daif dan 100 rumah belia', slide: 153},
  {key: 'percuma', head: 'Rumah Percuma Kasih Johor', big: 'RM20 juta', sub: '100 rumah untuk asnaf dan miskin dalam eKasih', slide: 152},
  {key: 'asnaf', head: 'Bina baru dan baik pulih rumah asnaf', big: 'RM10.6 juta', sub: '256 penerima', slide: 154},
];
export const BUILD_TEXT = {
  kicker: 'SELAIN BANTUAN TUNAI',
  line: 'Ada juga sasaran dan peruntukan untuk bina dan baiki rumah.',
  src: 'SLAID RASMI 151 HINGGA 155',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Perumahan Kasih Johor selesai.',
  doneHot: ['Perumahan', 'Kasih', 'Johor'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, The Star, Bernama. Video: siaran langsung Belanjawan Johor 2027. Gambar rumah dan kunci ialah ilustrasi.';
