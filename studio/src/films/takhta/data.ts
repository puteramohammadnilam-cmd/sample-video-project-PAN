// FOKUS "Takhta Negeri Sembilan" (Nov 2026). Every string on screen comes from this file.
// Content below is PLACEHOLDER: verify each line against the official statement before render.
// Rule: official statements and acts only. No portraits, no crowns, no commentary words.

export type InstId = 'undang' | 'ydpb' | 'dku' | 'mb' | 'dun' | 'pm' | 'ag' | 'raja' | 'setiausaha';
export type Inst = {id: InstId; name: string; sub: string; group: 'negeri' | 'persekutuan'};
export type Act = {
  id: string;
  date: string;
  year?: string;
  /** body that acted; unset = no plaque lights (the actor is disputed) */
  who?: InstId;
  /** who acted, by title, upper case */
  head: string;
  /** one sentence, 14 words at most */
  act: string;
  /** verbatim, 22 words at most */
  quote?: string;
  source: string;
  /** optional stamp put inside a plaque from this act on */
  stamp?: {on: InstId; text: string};
  /** photo of whoever acted (public/takhta/img), credited on the card */
  photo?: {file: string; name: string; credit: string; pos?: string};
  hold: number;
};

export const HOOK = {kicker: 'FOKUS', line1: 'Isu takhta Negeri Sembilan.', line2: 'Apa kata pihak rasmi?', sub: 'Sejak April 2026. Kenyataan dan tindakan rasmi sahaja.'};
export const STRUCTURE = {line: 'Di Negeri Sembilan, Undang Yang Empat memilih Yang di-Pertuan Besar.', hold: 6.5};

export const HOOK_PHOTO = {file: 'takhta/img/seri_menanti_top.jpg', label: 'ISTANA LAMA SERI MENANTI, KUALA PILAH', credit: 'ZAHIRULNUKMAN, WIKIMEDIA COMMONS, CC BY 4.0'};

export const LABELS = {
  year: '2026',
  groupNegeri: 'NEGERI SEMBILAN',
  groupPersekutuan: 'PERSEKUTUAN',
  chooses: 'MEMILIH',
  structure: 'ASAS ADAT',
  pending: 'SETERUSNYA',
  coverTitle1: 'ISU TAKHTA',
  coverTitle2: 'NEGERI SEMBILAN',
  coverBox: 'APA KATA PIHAK RASMI?',
};

export const INSTS: Inst[] = [
  {id: 'undang', name: 'Undang Yang Empat', sub: 'Sungai Ujong, Jelebu, Johol, Rembau', group: 'negeri'},
  {id: 'ydpb', name: 'Yang di-Pertuan Besar', sub: 'Tuanku Muhriz', group: 'negeri'},
  {id: 'dku', name: 'Dewan Keadilan dan Undang', sub: 'nasihat hal adat', group: 'negeri'},
  {id: 'mb', name: 'Menteri Besar dan Exco', sub: 'kerajaan negeri', group: 'negeri'},
  {id: 'dun', name: 'Dewan Undangan Negeri', sub: '36 kerusi', group: 'negeri'},
  {id: 'setiausaha', name: 'Setiausaha Kerajaan Negeri', sub: 'pentadbiran', group: 'negeri'},
  {id: 'pm', name: 'Perdana Menteri', sub: 'Kerajaan Persekutuan', group: 'persekutuan'},
  {id: 'ag', name: 'Peguam Negara', sub: 'Jabatan Peguam Negara', group: 'persekutuan'},
  {id: 'raja', name: 'Majlis Raja-Raja', sub: 'Penyimpan Mohor Besar Raja-Raja', group: 'persekutuan'},
];

// Verified 15 Nov 2026 (research/ns_royal_facts.md, pass 2). Dates are event dates.
export const ACTS: Act[] = [
  {id: 'A1', date: '19 APR', head: 'PROKLAMASI 19 APRIL', act: 'Satu proklamasi diumumkan untuk menurunkan Tuanku Muhriz dan menamakan Tunku Nadzaruddin.', source: 'Malaysiakini, 17 dan 18 Sep 2026', hold: 5.8},
  {id: 'A2', photo: {file: 'takhta/img/anwar.jpg', name: 'ANWAR IBRAHIM', credit: 'Setpres RI, 2025, domain awam', pos: '50% 30%'}, date: '5 JUN', who: 'pm', head: 'PERDANA MENTERI', act: 'Putrajaya kekal iktiraf Tuanku Muhriz.', quote: 'Kerajaan Persekutuan kekal mengiktiraf Tuanku Muhriz Tuanku Munawir sebagai Yang di-Pertuan Besar Negeri Sembilan.', source: 'Utusan Malaysia, 5 Jun 2026', hold: 7.2},
  {id: 'A3', date: '13 SEP', who: 'dku', head: 'DEWAN KEADILAN DAN UNDANG', act: 'Dalam sidang khas, DKU nyatakan Tuanku Muhriz kekal Yang di-Pertuan Besar Negeri Sembilan.', source: 'RTM, 14 Sep 2026', hold: 5.8},
  {id: 'A4', date: '16 SEP', who: 'mb', head: 'EXCO KERAJAAN NEGERI', act: 'Exco negeri umum keputusan mengiktiraf proklamasi 19 April dan Tunku Nadzaruddin.', source: 'The Star, 17 Sep 2026; Malaysiakini, 21 Sep 2026', hold: 5.6},
  {id: 'A5', photo: {file: 'takhta/img/dusuki.jpg', name: 'MOHD DUSUKI MOKHTAR', credit: 'Jabatan Peguam Negara', pos: '50% 18%'}, date: '17 SEP', who: 'ag', head: 'JABATAN PEGUAM NEGARA', act: 'MB dan exco tiada kuasa sendiri untuk menurunkan Raja.', quote: 'Jabatan ini telah memberi pandangan awal bahawa Proklamasi bertarikh 19 April 2026 adalah tidak sah.', source: 'RTM dan The Star, 17 Sep 2026', hold: 7.4},
  {id: 'A6', date: '17 SEP', who: 'setiausaha', head: 'SETIAUSAHA KERAJAAN NEGERI', act: 'Pejabat SUK tidak akan mewartakan atau melaksanakan proklamasi itu.', source: 'Malaysiakini, 18 Sep 2026', hold: 5.4},
  {id: 'A7', photo: {file: 'takhta/img/tuanku_muhriz_crop.jpg', name: 'TUANKU MUHRIZ', credit: 'Kedutaan AS Kuala Lumpur, 2018, domain awam', pos: '45% 20%'}, date: '20 SEP', who: 'ydpb', head: 'YANG DI-PERTUAN BESAR', act: 'Lantikan 10 exco dibatalkan atas alasan melanggar sumpah setia. Menteri Besar kekal.', source: 'Malaysiakini, 21 Sep 2026; NST, 26 Sep 2026', stamp: {on: 'mb', text: 'EXCO DIBATALKAN'}, hold: 6.4},
  {id: 'A8', photo: {file: 'takhta/img/syed_danial_crop.jpg', name: 'SYED DANIAL SYED AHMAD', credit: 'EmpAhmadK, 2024, CC0', pos: '50% 25%'}, date: '14 OKT', who: 'raja', head: 'PENYIMPAN MOHOR BESAR RAJA-RAJA', act: 'Raja-Raja Melayu minta isu ini tidak dipolitikkan.', quote: 'Isu ini tidak boleh sama sekali dieksploitasi untuk kepentingan politik.', source: 'The Star, 15 Okt 2026. Terjemahan PAKSI', hold: 6.8},
  {id: 'A9', photo: {file: 'takhta/img/ismail_lasim_face.jpg', name: 'ISMAIL LASIM', credit: 'infografik Bernama via ns.gov.my', pos: '40% 30%'}, date: '14 NOV', who: 'mb', head: 'MENTERI BESAR', act: 'MB sahkan kandungan surat 17 Sep kepada Penyimpan Mohor Besar ditarik balik.', quote: 'Surat itu sudah cukup jelas dan tidak memerlukan penjelasan lanjut.', source: 'Malaysiakini dan FMT, 14 Nov 2026', hold: 7.6},
];

export const PENDING: {rows: {date: string; text: string; state: 'DIJADUAL' | 'BELUM'; tick?: true}[]; hold: number} = {
  rows: [
    {date: '26 NOV', text: 'Sidang DUN dijadual.', state: 'DIJADUAL', tick: true},
    {date: '27 NOV', text: 'Bajet negeri 2027 dijadual dibentang.', state: 'DIJADUAL', tick: true},
    {date: '14 NOV', text: 'MB masih menunggu untuk menghadap. Exco baharu belum dilantik.', state: 'BELUM'},
  ],
  hold: 8.2,
};
export const CLOSING = {line: 'Apa lagi awak nak PAKSI jelaskan tentang isu ini?', premise: 'SIDANG DUN DIJADUAL 26 NOVEMBER', hl: 2, hold: 5.6}; // user's pick, 15 Nov 2026
export const CREDITS =
  'Sumber: kenyataan Jabatan Peguam Negara, Pejabat SUK Negeri Sembilan, Dewan Keadilan dan Undang, Penyimpan Mohor Besar Raja-Raja; laporan Utusan Malaysia, RTM, The Star, NST, FMT, Malaysiakini (Apr hingga 14 Nov 2026). Foto: Setpres RI 2025 (Anwar), Jabatan Peguam Negara, Kedutaan AS Kuala Lumpur 2018 (Tuanku Muhriz), EmpAhmadK 2024, infografik Bernama via ns.gov.my, Zahirulnukman CC BY 4.0. Lambang dan bendera: Wikimedia Commons, domain awam.';
export const HOOK_HOLD = 5.0;
export const CREDITS_HOLD = 8.0;
