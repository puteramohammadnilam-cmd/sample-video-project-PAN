// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian 1: Bantuan Kasih Johor (19 Nov 2026).
// Facts: research/fokus_bkj2027_facts.md (speech PDF paras 122-146, 207-208, 336; official slides 111-133).
// Pronouns: saya, anda, kita (never awak). Closing line fixed by the user: "Ikuti kami untuk segmen yang seterusnya."

export const DUR = {H: 9.0, CL: 11.5, RV: 10.5, PP: 10.0, SR: 9.5, BD1: 6.5, BD2: 6.5, BD3: 6.5, EN: 11.0, Q: 5.0, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

export type When = 'DF' | 'F' | 'NA'; // Dis 2026 + Feb 2027 | Feb 2027 only | not stated
export const WHEN_LABEL: Record<When, string[]> = {DF: ['DIS 2026', 'FEB 2027'], F: ['FEB 2027'], NA: ['TARIKH BELUM DINYATAKAN']};

/** One row per BKJ group. rm = per person, total for both payments. n = recipients (slide figure, or speech "lebih" figure). alloc in RM juta (speech). */
export type Group = {key: string; name: string; rm: number; n: number; nLabel: string; alloc: number; when: When; board: 1 | 2 | 3; inPoster: boolean};

export const GROUPS: Group[] = [
  // Board 1: kebajikan dan keluarga
  {key: 'kir', name: 'KIR miskin dan penerima bantuan am', rm: 2000, n: 10861, nLabel: '10,861', alloc: 21.7, when: 'DF', board: 1, inPoster: true},
  {key: 'yatim', name: 'Anak yatim', rm: 500, n: 21323, nLabel: '21,323', alloc: 10.7, when: 'DF', board: 1, inPoster: true},
  {key: 'oku', name: 'Orang kurang upaya (OKU)', rm: 200, n: 61208, nLabel: '61,208', alloc: 12.2, when: 'F', board: 1, inPoster: true},
  {key: 'ibu', name: 'Ibu tunggal berdaftar YPKDT', rm: 200, n: 79822, nLabel: '79,822', alloc: 16.0, when: 'F', board: 1, inPoster: true},
  {key: 'suri', name: 'Suri rumah tidak bekerja', rm: 200, n: 193166, nLabel: '193,166', alloc: 38.6, when: 'F', board: 1, inPoster: true},
  {key: 'ppr', name: 'Penyewa PPR dan RSK', rm: 200, n: 15000, nLabel: '15,000', alloc: 3.0, when: 'F', board: 1, inPoster: true},
  {key: 'veteran', name: 'Veteran ATM, pesara polis dan pesara KEMAS', rm: 200, n: 26543, nLabel: '26,543', alloc: 5.3, when: 'F', board: 1, inPoster: true},
  {key: 'mahasiswa', name: 'Mahasiswa anak Johor, Tingkatan Enam dan Pra-U', rm: 200, n: 112000, nLabel: '112,000', alloc: 22.4, when: 'NA', board: 1, inPoster: true},
  {key: 'kiroa', name: 'KIR Orang Asli', rm: 400, n: 5948, nLabel: '5,948', alloc: 2.4, when: 'DF', board: 1, inPoster: false},
  // Board 2: pekerja dan peniaga
  {key: 'teksi', name: 'Pemandu teksi, e-hailing dan p-hailing berdaftar', rm: 400, n: 45056, nLabel: '45,056', alloc: 18.0, when: 'DF', board: 2, inPoster: true},
  {key: 'bas', name: 'Pengusaha dan pemandu bas dan van sekolah', rm: 400, n: 2596, nLabel: '2,596', alloc: 1.0, when: 'DF', board: 2, inPoster: true},
  {key: 'nelayan', name: 'Nelayan', rm: 400, n: 6199, nLabel: '6,199', alloc: 2.5, when: 'DF', board: 2, inPoster: true},
  {key: 'media', name: 'Pengamal media', rm: 1000, n: 200, nLabel: '200', alloc: 0.2, when: 'DF', board: 2, inPoster: true},
  {key: 'penjaja', name: 'Penjaja dan peniaga kecil berdaftar dengan PBT', rm: 200, n: 24968, nLabel: '24,968', alloc: 5.0, when: 'F', board: 2, inPoster: true},
  {key: 'pasartani', name: 'Usahawan pasar tani dan pasar tani kekal', rm: 200, n: 967, nLabel: '967', alloc: 0.19, when: 'F', board: 2, inPoster: true},
  {key: 'pengawal', name: 'Pengawal keselamatan, pembersih sekolah dan JAIN, pekerja am SWM', rm: 200, n: 15909, nLabel: '15,909', alloc: 3.2, when: 'F', board: 2, inPoster: true},
  {key: 'pelancongan', name: 'Penggiat industri pelancongan', rm: 200, n: 1229, nLabel: '1,229', alloc: 0.245, when: 'F', board: 2, inPoster: true},
  {key: 'homestay', name: 'Pengusaha homestay berdaftar', rm: 200, n: 452, nLabel: '452', alloc: 0.09, when: 'F', board: 2, inPoster: true},
  // Board 3: komuniti dan penjawat awam
  {key: 'federal', name: 'Penjawat awam Persekutuan di Johor', rm: 500, n: 145648, nLabel: '145,648', alloc: 72.8, when: 'DF', board: 3, inPoster: false},
  {key: 'ketuakg', name: 'Ketua kampung, ketua masyarakat Cina dan India', rm: 2000, n: 800, nLabel: '800', alloc: 1.6, when: 'DF', board: 3, inPoster: true},
  {key: 'batin', name: 'Tok Batin, pengerusi JPKKOA dan wakil Orang Asli', rm: 2000, n: 86, nLabel: '86', alloc: 0.172, when: 'DF', board: 3, inPoster: false},
  {key: 'jpkk', name: 'Setiausaha JPKK dan Kampung Baru Cina', rm: 500, n: 790, nLabel: '790', alloc: 0.395, when: 'DF', board: 3, inPoster: true},
  {key: 'syiar', name: 'Penggerak syiar Islam', rm: 500, n: 49598, nLabel: '49,598', alloc: 24.8, when: 'DF', board: 3, inPoster: true},
  {key: 'felda', name: 'Ketua blok FELDA', rm: 200, n: 2545, nLabel: '2,545', alloc: 0.509, when: 'F', board: 3, inPoster: true},
  {key: 'kemas', name: 'Sukarelawan KEMAS', rm: 200, n: 1175, nLabel: '1,175', alloc: 0.235, when: 'F', board: 3, inPoster: true},
  {key: 'rela', name: 'Anggota RELA, APM dan bomba bantuan', rm: 200, n: 1135, nLabel: '1,135', alloc: 0.227, when: 'F', board: 3, inPoster: true},
];

export const TOTAL = {rm: 'RM263.72 juta', people: 'lebih 820,000', src: 'MEDIA DIGITAL JOHOR, 19 NOV'};

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['BANTUAN KASIH JOHOR', 'RM263 JUTA'],
  sub: 'Siapa dapat, berapa, bila.',
  credit: 'FOTO: SIARAN LANGSUNG BELANJAWAN JOHOR 2027',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Poster BKJ yang dikongsi di WhatsApp senaraikan 23 kumpulan.',
  b: 'Senarai penuh dalam ucapan ada 3 kumpulan lagi, bernilai RM75 juta.',
  hot: ['3 kumpulan lagi', 'RM75 juta'],
  missing: ['federal', 'kiroa', 'batin'],
  note: 'Angka dalam poster itu betul. Cuma tak lengkap.',
  posterLabel: 'POSTER DIKONGSI DI WHATSAPP',
};

export const CLIP = {
  kicker: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  quote: 'Fasa 5 dan Fasa 6 akan dilaksanakan bermula Disember tahun ini dan Februari tahun hadapan.', // as spoken (clip), written text says Disember 2026 dan Februari 2027
  doc: 'UCAPAN BELANJAWAN JOHOR 2027, PERENGGAN 123',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'bkj/clip_para123.mp4', // filled once the clip agent returns
};

export const RIVER = {
  kicker: 'KE MANA RM263.72 JUTA',
  line: 'Jumlah BKJ tahun ini RM263.72 juta, untuk lebih 820,000 orang.',
  hot: ['RM263.72 juta', '820,000'],
  named: ['federal', 'suri', 'syiar', 'mahasiswa', 'kir'], // widest streams, in order
  otherLabel: 'Kumpulan lain',
  src: 'JUMLAH: MEDIA DIGITAL JOHOR, 19 NOV. PECAHAN: TEKS UCAPAN',
};

export const PEOPLE = {
  kicker: 'SIAPA PALING RAMAI',
  unit: 'Satu ikon mewakili 1,000 penerima.',
  a: 'Kumpulan paling ramai ialah suri rumah tidak bekerja, 193,166 orang, RM200 seorang.',
  b: 'KIR miskin cuma 10,861 orang, tapi setiap seorang dapat RM2,000.',
  hotA: ['193,166 orang'],
  hotB: ['RM2,000'],
  note: 'IKON DIBUNDARKAN KE 1,000 TERDEKAT',
};

export const SEARCH = {
  kicker: 'SEMAK KUMPULAN ANDA',
  queries: ['suri rumah', 'nelayan', 'mahasiswa'],
  hit: ['suri', 'nelayan', 'mahasiswa'],
  src: 'SLAID RASMI BELANJAWAN JOHOR 2027',
};

export const BOARDS = {
  1: 'KEBAJIKAN DAN KELUARGA',
  2: 'PEKERJA DAN PENIAGA',
  3: 'KOMUNITI DAN PENJAWAT AWAM',
  colHead: ['KUMPULAN', 'SEORANG', 'BILA'],
  src: 'SLAID RASMI DAN TEKS UCAPAN BELANJAWAN JOHOR 2027',
  pause: 'Jeda untuk baca',
} as const;

export const ENVELOPE = {
  kicker: 'DUA BAYARAN, SATU JUMLAH',
  a: 'Bagi kumpulan yang dibayar dua kali, RM\u00a0yang disebut ialah jumlah penuh seorang.',
  example: {who: 'Penjawat awam Persekutuan', dis: 'RM300', feb: 'RM200', total: 'RM500', src: 'BERNAMA, 19 NOV'},
  b: 'Pecahan bayaran kumpulan lain belum diumumkan.',
  c: 'Kumpulan bertanda Februari dibayar sekali sahaja.',
  apply: 'Cara mohon Fasa 5 dan Fasa 6 belum diumumkan.', // pending netizen QA
  label: 'ILUSTRASI',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Bantuan Kasih Johor selesai.',
  doneHot: ['Bantuan', 'Kasih', 'Johor'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, Media Digital Johor, Bernama. Video: siaran langsung Belanjawan Johor 2027.';
