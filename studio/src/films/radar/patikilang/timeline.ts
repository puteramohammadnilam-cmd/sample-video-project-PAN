// Seconds and on-screen strings of RADAR PATI, 34 kilang (20 Nov 2026). Every string traces to research/radar_patikilang_facts.md (claim table).
export const HOLD = 3.2; // still whole-Malaysia view while the outline draws and the Meru pin is read (calm intro)
export const HERO_FROM = 4.4;
export const A_S = 9.6; // crowd grid
export const B_S = 6.0; // split board
export const C_S = 8.2; // photo + Klang
export const A_FROM = HERO_FROM;
export const B_FROM = A_FROM + A_S;
export const C_FROM = B_FROM + B_S;
export const SUM_FROM = C_FROM + C_S;

export const ASK = 'Bila patut majikan 34 kilang ini dikenakan tindakan?'; // the user picks before the final render

export const PIN_LABEL = 'Meru, Klang';
export const PIN_SUB = 'SALAH SATU KILANG';

// beat A: Sinar Harian 805514, Lokman (TKP Imigresen Operasi): 34 kilang, 1,702 diperiksa, 519 ditahan; 519 of 1,702 is 30.5 percent
export const CHECKED = 1702;
export const HELD = 519;
export const PER = 10; // 1 figure = 10 orang
export const FIGS = 170; // 1,702 / 10
export const HELD_FIGS = 52; // 519 / 10
export const A_KICK = 'KATA TIMBALAN KP IMIGRESEN (OPERASI), LAPOR SINAR HARIAN';
export const A_LINE_1 = '1,702 warga asing diperiksa di ';
export const A_LINE_2 = '34 kilang.';
export const A_KEY = 'Setiap figura ialah 10 warga asing';
export const A_HELD = 'DITAHAN';
export const A_RATIO = 'Kira-kira 3 daripada 10 yang diperiksa.';
export const A_WHEN = 'RABU 18 HINGGA JUMAAT 20 NOV';
// beat B: Sinar 805514: 42 borang saman saksi kepada majikan dan pemilik premis untuk bantu siasatan
export const B_KICK = 'APA YANG DIKELUARKAN KEPADA MAJIKAN';
export const B_LINE_1 = '42 saman saksi ';
export const B_LINE_2 = 'dikeluarkan kepada majikan dan pemilik premis.';
export const B_L_HEAD = 'PEKERJA';
export const B_L_NUM = '519';
export const B_L_TXT = 'ditahan';
export const B_R_HEAD = 'MAJIKAN, PEMILIK PREMIS';
export const B_R_NUM = '42';
export const B_R_TXT = 'saman saksi';
export const B_R_NOTE = 'Dakwaan: belum dinyatakan.';
// beat C: Sinar 805515 (Op Sasar, kilang memproses paku, Meru, Klang, Jumaat 20 Nov)
export const C_KICK = 'SALAH SATU KILANG, JUMAAT 20 NOV';
export const C_LINE_1 = '131 diperiksa, ';
export const C_LINE_2 = '71 ditahan, semuanya lelaki.';
export const C_CHIPS = ['51 Bangladesh', '19 Nepal', '1 Taiwan'];
export const C_JTKSM = 'Jabatan Tenaga Kerja turut siasat di bawah Akta 446 dan Akta Kerja.';
export const C_CAPTION = 'MERU, KLANG. MUKA TIDAK DIPAPARKAN.';
export const C_CREDIT = 'FOTO: SINAR HARIAN';

export const SUM_KNOWN = [
  {text: 'Tahun ini: lebih 2,000 majikan diambil tindakan.', src: 'LOKMAN, 20 NOV'},
  {text: '34 kilang ini: 42 saman saksi setakat ini.', src: 'LAPOR SINAR HARIAN'},
];
export const SUM_UNKNOWN = ['Dakwaan ke atas majikan: belum dinyatakan.'];
export const CREDIT = 'SUMBER: SINAR HARIAN (20 NOV, 10.05 MLM, ARTIKEL 805514 DAN 805515). FOTO: SINAR HARIAN';
