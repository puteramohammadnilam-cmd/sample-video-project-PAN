// Seconds and on-screen strings of RADAR Penjara sesak, kem PLKN lama (20 Nov 2026). Every string traces to research/radar_plknpenjara_facts.md.
export const HOLD = 2.9; // still whole-Malaysia view while the outline draws (calm intro)
export const HERO_FROM = 4.0;
export const A_S = 8.8; // columns: kicker 9 + line 7 + sentence 6 + labels
export const B_S = 6.6; // 16 camp icons
export const C_S = 6.6; // photo + the plan
export const A_FROM = HERO_FROM;
export const B_FROM = A_FROM + A_S;
export const C_FROM = B_FROM + B_S;
export const SUM_FROM = C_FROM + C_S;

export const ASK = 'Bila patut KDN namakan kem yang terlibat?'; // draft, the user picks before the final render

// beat A: Kosmo (Bernama) + Media Selangor, 20 Nov: 88,609 inmates vs actual capacity 74,751 at 23 Sept, 13,858 over = 18.54%
export const CAP = 74751;
export const INM = 88609;
export const OVER = INM - CAP; // 13,858
export const A_KICK = 'JAWAPAN BERTULIS KDN, DILAPORKAN 20 NOV';
export const A_LINE = 'Penjara sesak. Banduan lebih banyak daripada tempat yang ada.';
export const A_CAP = 'KAPASITI SEBENAR';
export const A_INM = 'BANDUAN, 23 SEPT';
export const A_OVER = 'LEBIH 18.5%';
export const A_RATIO = ['Hampir 119 banduan', 'bagi setiap 100 tempat.'];
// beat B: The Star 16 May 2025 (Bernama interview with Comm-Gen of Prisons): 10 camps admission prisons, 6 reintegration centres
export const B_KICK = 'SUDAH DIGUNAKAN, SETAKAT MEI 2025';
export const B_LINE = 'Bekas kem PLKN sudah pun jadi penjara.';
export const B_ROW1 = '10 PENJARA KEMASUKAN';
export const B_ROW2 = '6 PUSAT REINTEGRASI';
export const B_SRC = 'LAPOR THE STAR, 16 MEI 2025';
// beat C: KDN written reply (Kosmo/Bernama, Media Selangor 20 Nov): lease or buy; three uses
export const C_KICK = 'RANCANGAN KDN';
export const C_LINE_1 = 'KDN rancang ';
export const C_LINE_2 = 'sewa atau beli lebih banyak bekas kem.';
export const C_CHIPS = ['Penjara kluster dadah', 'Penjara satelit', 'Pusat reintegrasi'];
export const C_PHOTO = 'CONTOH BEKAS KEM PLKN: KUALA KUBU BARU, 2 MEI 2024. KDN BELUM NAMAKAN MANA-MANA KEM.';
export const C_CREDIT = 'FOTO: SHAFWAN ZAIDON, MALAY MAIL';

export const SUM_KNOWN = [{text: 'KDN rancang sewa atau beli bekas kem PLKN.', src: 'KDN, DILAPORKAN 20 NOV'}];
export const SUM_UNKNOWN = ['Kem mana, berapa dan kos: belum dinyatakan.'];
export const CREDIT = 'SUMBER: KOSMO DARI BERNAMA (20 NOV, 11.37 PG), MEDIA SELANGOR (20 NOV), FMT (20 NOV), THE STAR (16 MEI 2025). FOTO: SHAFWAN ZAIDON, MALAY MAIL (2 MEI 2024)';
