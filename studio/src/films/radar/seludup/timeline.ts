// Seconds and on-screen strings of RADAR Seludup (20 Nov 2026). Every string traces to research/radar_seludup_facts.md.
export const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
export const LAND = DIVE_FROM + 3.7; // whole Selangor to the base, 0.75 * ln(zoom) s
export const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then
export const A_S = 5.2; // the illustration: reading time 14 words
export const B_S = 8.8; // custody rail
export const H_S = 8.6; // the whole operation's figures
export const MAP_S = 8.4; // Sabah, Labuan, onward arrows
export const A_FROM = HERO_FROM;
export const B_FROM = A_FROM + A_S;
export const H_FROM = B_FROM + B_S;
export const MAP_FROM = H_FROM + H_S;
export const SUM_FROM = MAP_FROM + MAP_S;

export const ASK = 'Bila patut MINDEF dedah sama ada ini kali pertama?'; // draft, the user picks before the final render

// beat A: Khaled Nordin's statement (Star, Bernama 19 Nov): five bags and a box found in a routine luggage check, Air Movement Section
export const A_KICK = 'BAHAGIAN PERGERAKAN UDARA';
export const A_LINE_1 = 'Semasa pemeriksaan rutin, ';
export const A_LINE_2 = 'lima beg dan satu kotak';
export const A_LINE_3 = ' nampak mencurigakan.';
export const A_ILU = 'ILUSTRASI';
// beat B: who handled it (Bernama EN 19 Nov 11.46 mlm): RMAF officer, Central Zone Investigation Branch, Bukit Aman NCID, police there 5.20 pm 17 Nov
export const B_KICK = 'MENTERI PERTAHANAN, 19 NOV';
export const B_LINE = 'TUDM sendiri jumpa bagasi ini dan laporkan kepada polis.';
export const B_NODES = ['Pegawai TUDM periksa', 'Penyiasat TUDM', 'Polis narkotik Bukit Aman'];
export const B_CHIP = 'POLIS TIBA 5.20 PETANG';
// beat H: whole operation, police briefing (Star 19 Nov 10.28 mlm; Bernama BM): never tied to the bags
export const H_KICK = 'POLIS: SELURUH OPERASI, 17 NOV';
export const H_ROWS: {big: string; sub: string}[] = [
  {big: '96.64 KG', sub: 'metamfetamina dirampas di Lembah Klang dan Labuan'},
  {big: 'RM4.83 JUTA', sub: 'anggaran nilai'},
  {big: '11 DITAHAN', sub: '5 pegawai TUDM, 6 orang awam'},
];
// beat MAP: Hussein Omar Khan (NCID director), preliminary intelligence: Peninsula to Sabah, then Philippines and Indonesia
export const M_KICK = 'RISIKAN AWAL POLIS';
export const M_LINE = 'Dadah dibawa ke Sabah, kemudian ke Filipina dan Indonesia.';
export const M_KLANG = {label: 'LEMBAH KLANG', sub: 'TANGKAPAN'};
export const M_PLANE = ['PESAWAT TENTERA', '(DIPERCAYAI)'];
export const M_LABUAN = {label: 'LABUAN', sub: 'TANGKAPAN'};
export const M_SABAH = 'DESTINASI: SABAH';
export const M_FILIPINA = 'FILIPINA';
export const M_INDONESIA = 'INDONESIA';

export const SUM_KNOWN = [
  {text: '11 ditahan pada 17 Nov: 5 pegawai TUDM, 6 orang awam.', src: 'POLIS (JSJN), 19 NOV'},
  {text: 'Polis: sindiket aktif sejak Julai, menurut risikan awal.', src: 'POLIS (JSJN), 19 NOV'},
];
export const SUM_UNKNOWN = ['Berapa kali sebelum ini belum didedahkan.'];
export const CREDIT = 'SUMBER: THE STAR (19 NOV, 10.28 MLM, 10.58 MLM), BERNAMA (19 NOV, 11.46 MLM), FMT (19 NOV, 11.06 MLM), BERNAMA BM VIA SIAKAP KELI (20 NOV, 12.02 PG). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
