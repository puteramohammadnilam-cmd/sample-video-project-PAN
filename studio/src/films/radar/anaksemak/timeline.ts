// Seconds and on-screen strings of RADAR Anak / eDKK (Sat 21 Nov 2026). Every string traces to research/radar_anaksistem_facts.md.
// Sources: The Star 21 Nov 12:29 (launch), The Star 17 Aug (background), Utusan 11 Feb (eDKK not open to the public).
export const HOLD = 3.2; // calm intro: whole Malaysia lit, still
export const HERO_FROM = 4.4;
export const A_S = 7.4; // applicant card through the eDKK gate
export const B_S = 9.6; // three rows
export const C_S = 7.0; // 10,452 + three states
export const D_S = 8.0; // parent tip
export const A_FROM = HERO_FROM;
export const B_FROM = A_FROM + A_S;
export const C_FROM = B_FROM + B_S;
export const D_FROM = C_FROM + C_S;
export const SUM_FROM = D_FROM + D_S;

export const ASK = 'Bila patut semakan ini diwajibkan untuk semua taska?'; // user approved (21 Nov)

export const A_KICK = 'DATUK SERI NANCY SHUKRI, MENTERI PEMBANGUNAN WANITA, KELUARGA DAN MASYARAKAT';
export const A_LINE_1 = 'Pengusaha taska kini boleh semak pemohon kerja dalam talian.';
export const A_LINE_2 = 'Dahulu perlu semakan polis berasingan.';
export const A_SRC = 'SABTU 21 NOV, HARI KANAK-KANAK KEBANGSAAN. THE STAR';
export const GATE = 'eDKK';
export const GATE_SUB = 'DAFTAR PESALAH SEKSUAL TERHADAP KANAK-KANAK';
export const CARD_TAG = 'PEMOHON KERJA TASKA';

export const B_ROWS = [
  {head: 'SUDAH DISABITKAN', tag: 'DIPAPARKAN', text: 'Sabitan mahkamah: akan dipaparkan.', tone: 'amber' as const},
  {head: 'MASIH DISIASAT POLIS', tag: 'TIDAK DIPAPARKAN', text: 'Masih dalam siasatan: tidak dipaparkan.', tone: 'ink' as const},
];
export const B_NOTE_HEAD = 'DAFTAR INI';
export const B_NOTE = 'Kebanyakannya kesalahan seksual terhadap kanak-kanak.';
export const B_KICK = 'HASIL SEMAKAN, LAPOR THE STAR';

export const C_KICK = 'SEMUA SEMAKAN eDKK\nOGOS 2025 HINGGA 17 NOV 2026';
export const C_NUM = 10452;
export const C_NOTE = 'Jumlah semua semakan. Pecahan taska tidak diberi.';
export const C_STATES: {place: string; n: number; label: string}[] = [
  {place: 'Selangor', n: 3020, label: 'Selangor'},
  {place: 'Kuala Lumpur', n: 1383, label: 'Kuala Lumpur'},
  {place: 'Sabah', n: 820, label: 'Sabah'},
];

export const D1_KICK = 'JAWAPAN BERTULIS PARLIMEN, FEB 2026. LAPOR UTUSAN';
export const D1_LINE = 'Kerajaan tidak bercadang buka eDKK kepada orang awam, kata Nancy.';
export const D_KICK = 'TIP PAKSI, BUKAN KENYATAAN RASMI';
export const D_LINE = 'Ibu bapa boleh tanya taska: sudah semak eDKK?';

export const SUM_KNOWN = [{text: 'Sistem Anak dinaik taraf, dilancar 21 Nov.', src: 'THE STAR, 21 NOV'}];
export const SUM_UNKNOWN = ['Wajib untuk semua taska: belum ada pengumuman rasmi.'];
export const CREDIT = 'SUMBER: THE STAR (21 NOV, 12.29 TGH; 17 OGOS). UTUSAN (11 FEB). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
