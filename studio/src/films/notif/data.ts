// FOKUS POLITIK "24 jam dalam notifikasi": data only. Every PLACEHOLDER entry is to be replaced with verified facts.
// Each story's `hold` (seconds) is the length of its slot, so editing the stories re-times the whole film.

export type NotifPhoto = {src: string; w: number; h: number; face: [number, number]; fh: number; credit: string};
export type Stamp = 'BERLAKU' | 'CAKAP';
export type NotifStory = {
  id: string;
  time: string; // 'HH:MM', 24 h
  day: 'Sab' | 'Ahad';
  title: string; // bold line of the notification, keep under ~40 characters so it fits one row
  preview: string; // one line under the title
  who: string; // who said it / what happened
  quote?: string; // verbatim Malay, shown in quotation marks
  big?: string; // the key number, huge in amber
  bigLabel?: string;
  photo?: NotifPhoto;
  stamp: Stamp;
  source: string;
  hold: number;
};

export const HOOK = {
  kicker: 'FOKUS POLITIK',
  line1: '24 JAM,',
  line2: '8 NOTIFIKASI',
  sub: 'Dari Sabtu malam hingga pagi ini. Kami tanda: berlaku, atau cuma cakap.',
  clock: '10:00',
  date: 'Ahad, 15 November',
};

export const PHOTOS = {
  anwar: {src: 'shared/assets/anwar_2025-10_asean_ccby.jpg', w: 532, h: 725, face: [0.49, 0.37], fh: 0.5, credit: 'Anwar: Wikimedia Commons, CC BY'},
} satisfies Record<string, NotifPhoto>;

// Verified 15 Nov 2026: research/politik_2026-11-15/facts.md. Times are each report's publish time (Sinar Harian, FMT),
// shown as when the news landed, not when the event happened; the hook says so. Melaka and AirBorneo get their own FOKUS.
export const STORIES: NotifStory[] = [
  {id: 'n1', time: '23:45', day: 'Sab', title: 'Anwar ucap tahniah kepada BN', preview: 'Hantaran Facebook selepas keputusan Melaka.', who: 'Anwar Ibrahim, Perdana Menteri', photo: PHOTOS.anwar, quote: 'Tahniah kepada Barisan Nasional atas mandat yang diberikan rakyat Melaka.', stamp: 'CAKAP', source: 'Sumber: Sinar Harian, 14 Nov 11.45 malam', hold: 8.6},
  {id: 'n2', time: '00:18', day: 'Ahad', title: 'SPR: BN 21, PH 4, PN 3', preview: 'Keputusan rasmi PRN Melaka, 28 kerusi.', who: 'Pengerusi SPR, Ramlan Harun', big: '71.77%', bigLabel: 'keluar mengundi, iaitu 493,573 orang', stamp: 'BERLAKU', source: 'Sumber: SPR, dilapor Sinar Harian 15 Nov', hold: 8.4},
  {id: 'n3', time: '00:51', day: 'Ahad', title: '26 calon hilang deposit', preview: 'Bersama 15 daripada 16, Bersatu 5 daripada 7.', who: 'Keputusan PRN Melaka', big: '26 / 79', bigLabel: 'calon hilang deposit', stamp: 'BERLAKU', source: 'Sumber: Sinar Harian, 15 Nov', hold: 8.0},
  {id: 'n4', time: '07:19', day: 'Ahad', title: 'PKR bertanding 10, menang 0', preview: 'Amanah 7 kerusi, Bersatu 7. Semuanya kalah.', who: 'Keputusan PRN Melaka', big: '0 / 10', bigLabel: 'kerusi dimenangi PKR', stamp: 'BERLAKU', source: 'Sumber: FMT, 15 Nov', hold: 8.0},
  {id: 'n5', time: '09:23', day: 'Ahad', title: 'Macron ke Malaysia, fokus nadir bumi', preview: 'Lawatan rasmi 2 hari, mula esok.', who: 'Emmanuel Macron, Presiden Perancis', quote: 'Di Malaysia, saya datang terutamanya untuk pelbagaikan bekalan nadir bumi kami.', stamp: 'CAKAP', source: 'Sumber: FMT dan Bernama, 15 Nov. Terjemahan PAKSI', hold: 8.8},
  {id: 'n6', time: '09:37', day: 'Ahad', title: 'Pemuda PAS Kelantan tegur PKR', preview: 'PKR tak menang satu kerusi pun di Melaka.', who: 'Ketua Pemuda PAS Kelantan, Mohd Firdaus Mohamed Nawi', quote: 'Kesemua empat kerusi PH dimenangi DAP, manakala PKR yang presidennya merupakan Perdana Menteri gagal memenangi satu kerusi pun.', stamp: 'CAKAP', source: 'Sumber: Sinar Harian, 15 Nov', hold: 9.2},
  {id: 'n7', time: '09:39', day: 'Ahad', title: 'Anwar di Sidang Kemuncak ASEAN', preview: 'Agenda: Myanmar, Laut China Selatan, jerebu.', who: 'Wisma Putra, dilapor Sinar Harian', big: '3 hari', bigLabel: 'di Manila, 15 hingga 17 November', stamp: 'BERLAKU', source: 'Sumber: Sinar Harian, 15 Nov', hold: 8.2},
  {id: 'n8', time: '10:00', day: 'Ahad', title: 'Puad: Pahang dan Perak pula', preview: 'Bekas pemimpin UMNO, di Facebook.', who: 'Puad Zarkashi', quote: 'Memang patut BN bubarkan DUN Pahang dan Perak selepas ini.', stamp: 'CAKAP', source: 'Sumber: FMT, 15 Nov. Terjemahan PAKSI', hold: 8.6},
];

export const RECAP = {title: 'Ringkasan 24 jam', sub: 'Dari 8 notifikasi:'};

export const CLOSING = {
  kicker: 'Soalan untuk awak',
  q: 'Antara 8 cerita ini, mana awak nak PAKSI kupas lagi?', // pending the user's OK
  reply: 'Balas di ruang komen',
};

export const CREDITS =
  'Sumber: SPR; laporan Sinar Harian, FMT, Bernama. Masa pada skrin ialah masa laporan diterbitkan. Foto Anwar: Wikimedia Commons, CC BY. PRN Melaka dan AirBorneo dikupas dalam video berasingan.';

export const tally = (stories: NotifStory[] = STORIES): {BERLAKU: number; CAKAP: number} => ({
  BERLAKU: stories.filter((s) => s.stamp === 'BERLAKU').length,
  CAKAP: stories.filter((s) => s.stamp === 'CAKAP').length,
});
