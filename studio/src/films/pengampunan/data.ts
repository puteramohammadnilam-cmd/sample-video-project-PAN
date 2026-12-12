// FOKUS Minit Lembaga Pengampunan (18 Nov 2026). Angle: the leak dispute only. Nothing from inside the pages is shown or said.
// Facts: research/fokus_pengampunan_facts.md, research/fokus_pengampunan_netizen_qa.md. Claim table: research/fokus_pengampunan_claims.md.

export const COVER = {
  kicker: 'FOKUS POLITIK, 18 NOV',
  title: ['MINIT PENGAMPUNAN', 'NAJIB TERSEBAR'],
  sub: 'Kerajaan belum sahkan ia asli.',
  label: 'KANDUNGAN TIDAK DITUNJUKKAN',
  credit: 'FOTO: MALAY MAIL',
};

export const HOOK = {
  kicker: 'MINIT LEMBAGA PENGAMPUNAN, 18 NOV',
  headline: 'Siapa nyahklasifikasi minit ini?',
  hot: ['Siapa'],
  sub: 'Lima halaman yang dikatakan minit Lembaga Pengampunan tentang Najib dikongsi di Facebook, 18 Nov.',
  label: 'KANDUNGAN TIDAK DITUNJUKKAN',
  credit: 'FOTO: MALAY MAIL, 10 NOV',
};

export const WHO = {
  kicker: 'SIAPA KONGSI',
  line: 'Lapor The Star, Tony Pua, bekas Ahli Parlimen Damansara, kongsi lima halaman itu di Facebook.',
  pages: ['3', '5', '6', '7', '8'],
  pagesLabel: 'HALAMAN BERNOMBOR, KATA THE STAR',
  label: 'KANDUNGAN TIDAK DITUNJUKKAN',
};

export const OUTLETS = {
  kicker: 'DUA LAPORAN, DUA GARIS',
  star: {name: 'THE STAR, 18 NOV, 14:13', text: 'The Star kata Tony Pua dakwa halaman itu minit yang sudah dinyahklasifikasi. The Star sedang minta Jabatan Perdana Menteri dan Kementerian Dalam Negeri sahkan.'},
  kini: {name: 'MALAYSIAKINI, 18 NOV, 12:26', text: 'Malaysiakini dimaklumkan halaman itu dinyahklasifikasi untuk tujuan mahkamah.'},
  gap: 'Dalam dua laporan itu, tak disebut siapa yang nyahklasifikasi.',
};

export const HANSARD = {
  kicker: 'DEWAN RAKYAT, 12 NOV',
  chip: 'HANSARD DR 12.11.2026, MUKA 26. SAIFUDDIN NASUTION, MENTERI DALAM NEGERI.',
  line: 'Saifuddin kata hal itu dalam bidang kuasa Peguam Negara, tapi dia setuju bawa cadangan Muar itu ke Kabinet esoknya.',
};

export const RAIL = {
  kicker: 'DARI DEWAN RAKYAT KE FACEBOOK',
  stops: [
    {d: '12 NOV', t: 'Saifuddin setuju bawa cadangan itu ke Kabinet.'},
    {d: '13 NOV', t: 'Fahmi: proses sedang berjalan, nasihat Peguam Negara diminta.'},
    {d: '18 NOV', t: 'Lima halaman dikongsi di Facebook.'},
    {d: '18 NOV', t: 'UMNO minta penjelasan.'},
  ],
  gap: '5 HARI',
  src: 'HANSARD 12 NOV; KATA FAHMI, LAPOR THE STAR 13 NOV; THE STAR, MALAYSIAKINI 18 NOV',
};

export const LAW = {
  kicker: 'AKTA RAHSIA RASMI 1972, SEKSYEN 2C',
  chip: 'AKTA 88, CETAKAN SEMULA 2006, LOM. PINDAAN SELEPAS ITU BELUM DISEMAK.',
  line: 'Menteri atau pegawai awam yang bertanggungjawab ke atas sesuatu kementerian atau jabatan boleh kelaskan semula suratan, dan ia terhenti jadi rahsia rasmi.',
};

export const REACT = {
  kicker: 'REAKSI UMNO, 18 NOV',
  a: {name: 'ASYRAF WAJDI DUSUKI, SETIAUSAHA AGUNG UMNO', text: 'Asyraf minta kerajaan terangkan proses, asas undang-undang dan siapa yang lulus, lapor Malaysiakini.'},
  b: {name: 'AZALINA OTHMAN SAID, KETUA PENERANGAN UMNO', text: 'Azalina tanya bila keputusan itu dibuat dan siapa yang buat, lapor The Star.'},
};

export const BOARD = {
  kicker: 'SETAKAT 18 NOV',
  yes: 'DISAHKAN',
  no: 'BELUM DISAHKAN',
  yesRows: ['Mahkamah benarkan tahanan rumah, 10\u00A0Nov.', 'Saifuddin setuju bawa cadangan nyahklasifikasi ke Kabinet, 12\u00A0Nov.', 'Fahmi: proses sedang berjalan, 13\u00A0Nov.'],
  noRows: ['Halaman ini asli.', 'Siapa yang nyahklasifikasi.', 'Seluruh minit atau sebahagian.'],
  note: 'Laporan polis tentang halaman ini: tiada dilaporkan media setakat 18\u00A0Nov.',
};

export const CLOSING = {
  premise: 'Kerajaan belum sahkan sama ada halaman ini asli, setakat 18\u00A0Nov.',
  ask: 'Bila patut kerajaan sahkan status minit ini?',
  hot: 'Bila',
};

export const CREDITS =
  'SUMBER: THE STAR, MALAYSIAKINI, FMT, MALAY MAIL (13 DAN 18 NOV 2026). HANSARD DEWAN RAKYAT 12.11.2026. AKTA 88, CETAKAN SEMULA 2006 (LOM). FOTO: MALAY MAIL.';

export const DUR = {H: 8.0, B1: 6.0, B2: 14.5, B3: 10.0, B4: 8.5, B5: 9.5, B6: 10.5, B7: 11.5, Q: 7.0, CR: 3.0};

// Photo credits (22 px mono lines). Asset rules 12 Oct 2026: credit on screen, log in research/pengampunan_src/credits.md.
export const CREDITS_PHOTO = {
  pua: 'FOTO: NIMAALAND, WIKIMEDIA COMMONS, 2019 (CC BY-SA 4.0)',
  saifuddin: 'FOTO: THE STAR',
  fahmi: 'FOTO: U.S. EMBASSY KL, 2023',
  asyraf: 'FOTO: AESHAH KARIM, 2026 (CC0)',
  azalina: 'FOTO: PARLIMEN MALAYSIA, 2022 (CC BY)',
  parlimen: 'LATAR: UWE ARANAS, WIKIMEDIA COMMONS (CC BY-SA 3.0)',
};
export const NAMES = {
  pua: ['TONY PUA', 'BEKAS AHLI PARLIMEN DAMANSARA'],
  saifuddin: ['SAIFUDDIN NASUTION', 'MENTERI DALAM NEGERI'],
  fahmi: ['FAHMI FADZIL'],
};
