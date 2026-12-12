// Seconds and on-screen strings of RADAR 10,000 Rohingya ke Turkiye (20 Nov 2026). Every string traces to research/radar_rohingyatr_facts.md.
// Source of the event: Bernama BM, PUTRAJAYA 20 Nov, 3.59 petang ("dalam kenyataan hari ini"); Kosmo 20 Nov 2.30 ptg; The Star 20 Nov 2.34 ptg.
export const SEAL_TO = 2.75; // both seals up 0.15 to 2.75 on the still world view (calm intro)
export const LINE_AT = [0.9, 2.5] as const; // the dashed "BELUM BERMULA" line draws in
export const S_FROM = 3.0; // beat 1: Zahid's statement (real Bernama page, photo)
export const S_S = 5.6;
export const I_FROM = S_FROM + S_S; // beat 2: IGP, 15 Jun
export const I_S = 5.4;
export const B_FROM = I_FROM + I_S; // beat 3: the departure board (hero, split-flap)
export const B_S = 7.6;
export const H_FROM = B_FROM + B_S; // beat 4: 10,000 squares against the register
export const H_S = 6.2;
export const SUM_FROM = H_FROM + H_S;

export const ASK = 'Siapa patut tanggung kos program ini?'; // draft (v2 plan), the user approves before the final render
export const PREMISE = 'Kos dan siapa bayar: belum diumumkan.';

// beat 1
export const S_KICK = 'KENYATAAN ZAHID, DILAPORKAN 20 NOV';
export const S_LINE_A = 'Kabinet setuju, kata Zahid.';
export const S_LINE_B = 'Latihan TVET 3 hingga 6 bulan.';
export const S_ROLE = 'Pengerusi Jawatankuasa Kabinet Mengenai Pekerja Asing';
export const S_CAP = 'TANGKAPAN SKRIN BERNAMA, 20 NOV, 3.59 PTG';
export const S_PHOTO_CREDIT = 'FOTO: BERNAMA, 6 NOV';
// beat 2: IGP Mohd Khalid Ismail, press conference 15 Jun (The Star 15 Jun 2026)
export const I_KICK = 'KATA KETUA POLIS NEGARA, 15 JUN (THE STAR)';
export const I_TAG = 'DAHULU, SETIAP TAHUN';
export const I_BIG = '7,000 hingga 8,000';
export const I_SUB = 'pelarian Rohingya keluar ke negara ketiga.';
export const I_NOW = 'Kini terhenti atau sangat perlahan.'; // drawn with one amber word in Beats.tsx
// beat 3: the board (rows settle one by one)
export const B_KICK = 'KATA ZAHID, DILAPORKAN 20 NOV';
export const B_ROWS: {text: string; hot?: boolean}[] = [
  {text: 'DARI MALAYSIA'},
  {text: 'KE TURKIYE'},
  {text: '10,000 PELARIAN ROHINGYA'},
  {text: 'TVET 3 HINGGA 6 BULAN'},
  {text: 'TARIKH BELUM DIUMUMKAN', hot: true},
  {text: 'KOS BELUM DIUMUMKAN', hot: true},
];
// beat 4: 10,000 of 225,740 (UNHCR Malaysia page: 225,740 refugees and asylum-seekers registered as of Aug 2026)
export const REGISTER = 219472;
export const H_BIG = '4.6 peratus';
export const H_LINE = 'daripada 219,472 pelarian dan pencari suaka di Malaysia.';
export const H_LEG = '1 PETAK 1,000 ORANG. ANGKA KERAJAAN, SETAKAT APRIL 2026';

export const SUM_KNOWN = [
  {text: 'Zahid umum: Kabinet setuju, Turkiye setuju terima 10,000 pelarian Rohingya.', src: 'KATA ZAHID, BERNAMA 20 NOV'},
];
export const SUM_UNKNOWN = [PREMISE, 'Kenyataan Turkiye: belum dilaporkan.'];
export const CREDIT = 'SUMBER: BERNAMA (20 NOV, 3.59 PTG), KOSMO (20 NOV, 2.30 PTG), THE STAR (15 JUN, 20 NOV), THE SUN (ANGKA KERAJAAN, SETAKAT APRIL 2026). FOTO: BERNAMA (LAWATAN KE TURKIYE, 6 NOV). LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. PETA RELIEF: TERRARIUM, AWS OPEN DATA';
