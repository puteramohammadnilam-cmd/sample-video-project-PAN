// Strings and beat times for RADAR "AS Senarai Hitam 3 Syarikat Beralamat di Malaysia" (Tue 24 Nov 2026).
// Every string traces to research/plan_entitylist.md (claim table) and research/plan_entitylist_advisor.md (binding fixes 1-16).
export type LL = [number, number];

// ---------- places (OSM Nominatim, 24 Nov) ----------
export const EKO: LL = [1.44105, 103.61631]; // Eko Galleria complex, Taman Eko Botani, Iskandar Puteri (complex only, not Blok B or a unit)
export const JOHOR_ADDR: LL[] = [
  EKO, // B0341 and B0342: one complex, one dot
  [1.55471, 103.78781], // Jalan Mutiara Emas 2/5, Taman Mount Austin
  [1.46343, 103.76253], // Square Office Tower, Jalan Wong Ah Fook
  [1.62307, 103.81319], // Bandar Cemerlang (the rule writes "81800, Kota Tinggi")
];

// ---------- beat lengths (story seconds; reading ≤3 words a second) ----------
export const SEAL_TO = 2.8; // Johor seal 0.15 to 2.75 on the still whole-Johor view; dots fully in by 1.45 (held ≥1.2 s still)
export const DOC_FROM = 4.0; // the one intro line (10 words) is up from 0.8: 3.2 s
export const B_S = 7.6; // B1 13 words + tag 6 + three names 7: 26 words
export const C_S = 11.0; // C1 14 + C2 13 + C3 5 = 32 words
export const MAP_FROM = DOC_FROM + B_S + C_S;
export const DIVE_FROM = MAP_FROM + 0.4; // scrim lifts, the dive starts
export const LAND = DIVE_FROM + 4.0; // Johor view alt 1092 to 6.5 is 168x: 0.75 · ln = 3.8 s
export const TAG_S = 6.0; // D2 13 words, then the three table rows
export const E_FROM = LAND + TAG_S;
export const E_S = 9.8; // E1 13 words, then E2 (MSFusion, kept apart) 14 words from +4.6
export const SUM_FROM = E_FROM + E_S;

// ---------- B: the rule, page 2 ----------
export const DOC_KICK = 'BIS, JABATAN PERDAGANGAN AMERIKA';
export const B1A = 'Amerika masukkan 7 syarikat ke ';
export const B1HIT = 'senarai hitam eksport';
export const B1B = ', tiga beralamat di Malaysia.';
export const B1_TAG = 'ENTITY LIST, SENARAI KAWALAN EKSPORT AS';
export const NAMES = ['MSFusion Sdn Bhd', 'PT Megaspeed International', 'Speedmatrix Sdn Bhd'];
export const DOC_TAG = 'DOKUMEN PRA-TERBIT, FEDERAL REGISTER, TERBIT 25 NOV';

// ---------- C: why, what it does, what it is not ----------
export const C1 = 'Sebabnya: risiko cip dan komputer canggih dilencongkan kepada pengguna atau kegunaan yang tak dibenarkan.';
export const C2A = 'Kesannya: hantar barang kawalan eksport Amerika kepada mereka perlu lesen, dan ';
export const C2HIT = 'lazimnya ditolak';
export const C2B = '.';
export const C3 = 'Ini penilaian risiko, bukan pertuduhan.';

// ---------- D: Johor, then Eko Galleria ----------
export const SEAL_TAG = '5 DARIPADA 7 ALAMAT DI JOHOR';
export const SEAL_TAG2 = '2 LAGI DI KUALA LUMPUR DAN KLANG';
export const D2 = 'Dua unit dalam Blok B Eko Galleria, Iskandar Puteri, disenaraikan untuk ketiga-tiga syarikat.';
export const ROWS = ['radar/entitylist/row_ms.png', 'radar/entitylist/row_pt.png', 'radar/entitylist/row_sp.png'];
export const ROWS_TAG = 'PETIKAN SENARAI AS: ALAMAT SEPERTI DISENARAIKAN';

// ---------- E: who Speedmatrix is (MSFusion kept apart: nothing links it beyond the rule) ----------
export const E_KICK = 'MITI, 13 NOV; REUTERS, 24 NOV';
export const E1A = 'Speedmatrix ialah sekutu Megaspeed, firma Singapura yang ';
export const E1HIT = 'disiasat Amerika';
export const E1B = '. Megaspeed kata perniagaannya sah.';
export const E2_AT = 4.6;
export const E2_KICK = 'EDGEPROP, 1 SEP 2025 DAN 9 SEP 2026';
export const E2A = 'MSFusion pula beli 52.5 ekar tanah di Kota Tinggi ';
export const E2HIT = 'untuk pusat data';
export const E2B = ', lapor EdgeProp.';

// ---------- summary ----------
export const SUM_KNOWN = [{text: 'Semakan MITI dan Kastam sedang berjalan.', src: 'MITI, 13 NOV'}];
export const SUM_UNKNOWN = ['Hasilnya belum diumumkan, setakat 24 Nov.'];
export const ASK = 'Bila patut MITI jelaskan status semakan cip dengan Kastam?'; // fix 15: "hasil" presumed a result; awaits the user's OK
export const CREDIT =
  'SUMBER: BIS, JABATAN PERDAGANGAN AMERIKA (FR DOC 2026-23999, 23 NOV); MITI VIA FMT DAN THE STAR (13 DAN 14 NOV); REUTERS VIA THE STAR (24 NOV). LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LOKASI: OPENSTREETMAP';
