// FOKUS KLSCAH (17 Nov 2026). Facts: research/fokus_klscah_facts.md. Every on-screen string is final (spec_fokus_klscah.md).

export const COVER = {
  kicker: 'PREMIUM TANAH, KUALA LUMPUR',
  big: 'RM1,000',
  sub: 'Premium tanah Dewan Perhimpunan Cina KL dan Selangor. Anggaran awal RM4.67 juta.',
};

export const HOOK = {
  kicker: 'PREMIUM TANAH, KUALA LUMPUR',
  headline: 'Premium tanah dewan ini RM1,000. Anggaran awalnya RM4.67 juta.',
  hot: ['RM1,000.', 'RM4.67', 'juta.'],
  sub: 'Sewa tanah RM3,151 setahun tetap dibayar.',
  credit: 'FOTO: ANGYS, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
};

export const BILL = {
  kicker: 'APA YANG DILULUSKAN',
  line: 'Jawatankuasa Tanah Wilayah Persekutuan luluskan pajakan baharu hingga 99 tahun, pada 14 September.',
  corner: 'ILUSTRASI, ANGKA DARI EDGEPROP DAN THE SUN',
  rows: [
    {label: 'Anggaran awal', amt: 'RM4.67 juta', tag: 'kira-kira, cara kiraan tidak dinyatakan'},
    {label: 'Premium, sekali bayar', amt: 'RM1,000'},
    {label: 'Sewa tanah', amt: 'RM3,151 setahun'},
    {label: 'Jumlah notis pertama', amt: 'RM5,011', tag: 'termasuk sewa tahun pertama dan caj pentadbiran'},
  ],
  stamp: 'INSTITUSI',
  stampLabel: 'STATUS TANAH',
};

export const HALL = {
  kicker: 'DEWAN INI',
  line: 'Dewan di Jalan Maharajalela ini berusia 103 tahun, dan warisan kebangsaan sejak 2007.',
  credit: 'FOTO: VANO111RU, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
  chip: 'SENARAI WARISAN KEBANGSAAN, JABATAN WARISAN NEGARA',
};

export const TIMELINE = {
  kicker: 'BAGAIMANA IA BERLAKU',
  stops: [
    {d: '17 FEB', t: 'Perdana Menteri lawat dewan, minta Menteri cari jalan penyelesaian.'},
    {d: '14 SEP', t: 'Jawatankuasa Tanah luluskan.'},
    {d: '1 OKT', t: 'Surat kelulusan, premium RM1,000.'},
    {d: '14 NOV', t: 'Diumumkan Hannah Yeoh di majlis ulang tahun ke-103.'},
  ],
  src: 'THE SUN, EDGEPROP, 14 HINGGA 16 NOV',
};

export const MINISTER = {
  kicker: 'KENAPA RM1,000? KATA MENTERI',
  person: 'HANNAH YEOH, MENTERI DI JPM (WILAYAH PERSEKUTUAN)',
  label: 'HUJAH MENTERI',
  from: 'KOMERSIAL',
  to: 'INSTITUSI',
  lines: [
    'Dewan itu sendiri tukar status tanahnya dari komersial ke institusi, kata Hannah Yeoh.',
    'Jadi tanah itu tak boleh dibina kondo atau pusat beli-belah, dan nilainya tak lagi sama.',
    'Dewan ini badan bukan untung, dan rugi kira-kira RM400,000 setahun, katanya.',
  ],
  src: 'SIDANG MEDIA 16 NOV DAN KENYATAAN 17 NOV, VIA FMT, THE EDGE, SINAR HARIAN',
};

export const QUESTIONS = {
  kicker: 'APA YANG DIPERSOAL',
  persons: ['DATUK ALIFF FIRDAUS ABDUL HADI, KETUA PEMUDA UMNO WILAYAH PERSEKUTUAN', 'AHMAD AMZAD HASHIM, PAS'],
  board: ['KENAPA RM4.67 JUTA JADI RM1,000?', 'BADAN LAIN, KADAR SAMA?', 'SYARAT DAN KLAUSA PERLINDUNGAN?'],
  lines: [
    'Ketua Pemuda UMNO Wilayah Persekutuan minta penjelasan kenapa RM4.67 juta jadi RM1,000.',
    'Dia juga tanya sama ada masjid, surau dan sekolah agama dapat kadar sama, dan minta garis panduan rasmi untuk semua kaum.',
    'PAS pula minta syarat dan klausa perlindungan tanah itu didedahkan.',
  ],
  src: 'KENYATAAN 16 DAN 17 NOV, VIA SINAR HARIAN DAN FMT',
};

export const KNOWN = {
  kicker: 'SETAKAT 17 NOV',
  known: ['Premium RM1,000, pajakan hingga 99 tahun.', 'Status tanah: institusi.'],
  unknown: [
    'Cara RM4.67 juta dikira: belum dinyatakan.',
    'Garis panduan premium rendah: belum diumumkan.',
    'Sama ada badan lain pernah dapat kadar sama: belum dinyatakan.',
  ],
};

export const CLOSING = {
  premise: 'Kriteria premium rendah belum diumumkan setakat 17 Nov.',
  ask: 'Bila patut Jawatankuasa Tanah dedahkan kriteria premium ini?', // DRAFT: user approves before final render
  hot: 'Bila',
};

export const CREDITS =
  'SUMBER: THE SUN, EDGEPROP, THE EDGE, FMT, SINAR HARIAN (14 HINGGA 17 NOV 2026). SENARAI WARISAN: JABATAN WARISAN NEGARA. FOTO: ANGYS, VANO111RU (WIKIMEDIA COMMONS, CC BY-SA 4.0). ILUSTRASI BIL: PAKSI.';

export const DUR = {H: 7.0, B1: 11.5, B2: 8.0, B3: 10.5, B4: 14.5, B5: 15.0, B6: 12.0, Q: 6.5, CR: 3.5};
