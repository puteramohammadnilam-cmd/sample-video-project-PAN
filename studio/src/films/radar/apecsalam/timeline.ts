// Seconds and on-screen strings of RADAR "Anwar Salam, Takaichi Jelir Lidah" (23 Nov 2026).
// Sources: The Star 23 Nov 10.23 pm (viral report, reaction sentences), Reuters 19 Nov (Taiwan tension, muted welcome, Kihara), CNBC-TV18 (video).
// Editorial: research/plan_apecsalam_advisor.md (binding). Beat lengths are story seconds.
export const INTRO_S = 3.0;
export const A_S = 5.2; // wide clip once (4.0 s), freeze on palms
export const B_S = 3.8; // close clip at half speed once (1.7 s), tongue freeze <= 1.5 s
export const C_S = 6.4; // The Star reactions
export const D_S = 9.0; // Reuters context, three lines
export const A_FROM = INTRO_S;
export const B_FROM = A_FROM + A_S;
export const C_FROM = B_FROM + B_S;
export const D_FROM = C_FROM + C_S;
export const SUM_FROM = D_FROM + D_S;

export const CLIP_AT = 0.3; // clip starts this long after the beat starts
export const A_CLIP_S = 4.0;
export const B_CLIP_S = 1.7; // close.mp4 frames 0 to 26 at 0.5 speed, ends on the tongue frame
export const FREEZE_A = CLIP_AT + A_CLIP_S;
export const FREEZE_B = CLIP_AT + B_CLIP_S;

export const CHIP = 'SHENZHEN, 19 NOV 2026';
export const CREDIT_VIDEO = 'VIDEO: CNBC-TV18';
export const A_LABEL = 'ANWAR RAPATKAN TAPAK TANGAN';
export const A_LINE = 'Anwar rapatkan tapak tangan dan menyapa Perdana Menteri Jepun, Sanae Takaichi.';
export const B_LABEL = 'TAKAICHI SENYUM DAN JELIR LIDAH';
export const B_LINE = 'Takaichi balas dengan senyuman, sambil jelir lidah.';

export const C_KICK = 'REAKSI NETIZEN, SEPERTI DILAPOR THE STAR';
export const C_ROWS = ['Ramai melihatnya sebagai sisi santai Takaichi.', 'Ada juga yang tanya, sesuai atau tidak untuk seorang pemimpin negara.'];

export const D_KICK = 'DI SIDANG YANG SAMA';
export const D_CHIP = 'REUTERS, 19 NOV';
export const D_LINES = [
  'Hubungan Jepun dan China tegang selepas kenyataan Takaichi tentang Taiwan tahun lalu.',
  'Beliau terima sambutan hambar di China, lapor Reuters.',
  'Tokyo kata China beri layanan biasa, sama seperti kepada pemimpin lain.',
];
export const D_SRC = 'KETUA SETIAUSAHA KABINET JEPUN, MINORU KIHARA, VIA REUTERS';

export const SIGN = 'Itulah saat santai dari Sidang APEC di Shenzhen.';
export const SIGN_SRC = 'SUMBER: THE STAR 23 NOV, REUTERS 19 NOV. VIDEO: CNBC-TV18.';
export const KNOWN_SRC = 'THE STAR, 23 NOV';
export const CREDIT = 'SUMBER: THE STAR (23 NOV), REUTERS (19 NOV). VIDEO: CNBC-TV18. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
