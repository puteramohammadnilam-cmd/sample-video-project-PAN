// Seconds and on-screen strings of RADAR "2 Kosmetik Dilarang Dijual, Lelaki Didenda RM10,000" (Mon 23 Nov 2026).
// Facts: research/radar_kosmetik_facts.md + plan_kosmetik.md (verbatim re-fetch 23 Nov). Fable fixes binding: plan_kosmetik_advisor.md,
// stills_kosmetik_advisor.md (cut the NPRA list, law card, approval beat and the first action line: 55 s to about 40 s).
// Sources: KKM statement via Bernama (FMT BM 17:51) + FMT EN 17:37 (products, stop using); The Star 23 Nov 6.18 pm (Ipoh case, JKN Perak).
// Never: "diharamkan"/"haram", "2 krim", "hari ini", "jual"/"penjual" for the Ipoh man, prices, pens, "fasa 3".
import {wordsOf} from '../sbpkk/Beats';

const readS = (words: number, extra = 0.6) => Math.round((words / 3 + extra) * 20) / 20;

// ---------- strings ----------
export const A_KICK = 'KENYATAAN KKM, DILAPOR 23 NOV';
export const PLATES = [
  {name: 'Toporin-Hydra Sensitive Cream', tag: 'KKM KESAN: MICONAZOLE', line: 'Miconazole ialah ubat. Ia tidak dibenarkan dalam kosmetik.'},
  {name: 'Wan Fu Shuang Lotion', tag: 'KKM KESAN: IMAZALIL', line: 'Imazalil ialah racun kulat. Guna berulang atau lama berpotensi jejaskan fungsi hati.'},
];
export const STAMP = 'DILARANG DIJUAL';
export const A_ACT = 'Ada produk ini di rumah? Berhenti guna.';

export const C_BRIDGE = 'KES LAIN, DILAPORKAN 23 NOV';
export const C_KICK = 'MAHKAMAH MAJISTRET IPOH, 10 NOV';
export const C_LINE_1 = 'Seorang lelaki mengaku salah memiliki Retatrutide, produk pelangsing tidak berdaftar.';
export const C_LINE_2A = 'Dia didenda ';
export const C_LINE_2HIT = 'RM10,000';
export const C_LINE_2B = ', atau 3 bulan penjara.';
export const C_CREDIT = 'TANGKAPAN SKRIN THE STAR, 23 NOV';

export const D_KICK_HIT = 'KES IPOH:';
export const D_KICK = ' KESALAHAN SEUMPAMA SEBELUM INI';
export const D_TILES = ['2018', '2024', '2025'];
export const D_TILE_NOW = 'KES INI';
export const D_LINE = 'Dia pernah disabitkan tiga kali sebelum ini bagi kesalahan seumpama, kata JKN Perak.';

export const F_KICK_1 = 'SEBELUM BELI';
export const F_LINE_1A = 'Semak status produk di ';
export const F_LINE_1HIT = 'QUEST3+ NPRA.';
export const F_KICK_2 = 'NAMPAK UBAT TIDAK BERDAFTAR DIJUAL?';
export const F_LINE_2 = 'Lapor KKM: 03-7841 3200.';

export const ASK = 'Bila patut KKM dedahkan di mana produk ini dijual?'; // user OK 23 Nov (picked over Fable's sign-off fallback)
export const SUM_KNOWN = [{text: 'KKM arah dua kosmetik ini berhenti dijual serta-merta.', src: 'KKM, DILAPOR 23 NOV'}];
export const SUM_UNKNOWN = ['Di mana dua kosmetik ini dijual: tidak dinyatakan KKM.'];
export const CREDIT = 'SUMBER: KKM MELALUI BERNAMA DAN FMT (23 NOV), THE STAR (23 NOV, JKN PERAK). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';

// ---------- seconds (about 3 words a second for the lines that must be read) ----------
export const HOLD = 3.0; // calm intro: whole Malaysia lit as one, still
export const A_FROM = 3.6;
export const A1_S = Math.max(6.6, readS(wordsOf(...PLATES.map((p) => `${p.name} ${p.line}`)), 0.8)); // plates + their lines
export const A2_S = Math.round((0.4 + wordsOf(A_ACT) / 3 + 1.5) * 20) / 20; // stamps, then the stop-using line read in full with 1.5 s to spare
export const A_S = A1_S + A2_S;
export const C_FROM = A_FROM + A_S;
export const C_S = Math.max(5.4, readS(wordsOf(C_LINE_1, C_LINE_2A + C_LINE_2HIT + C_LINE_2B), 0.9));
export const D_FROM = C_FROM + C_S;
export const D_LINE_AT = 1.4; // tiles land 0.2 to 1.2 s, then the line
export const D_S = Math.round((D_LINE_AT + wordsOf(D_LINE) / 3 + 1.5) * 20) / 20;
export const F_FROM = D_FROM + D_S;
export const F_LINE2_AT = 1.6; // second kicker at 1.5 s, its line at 1.6 s
export const F_S = Math.round((F_LINE2_AT + wordsOf(F_KICK_2, F_LINE_2) / 3 + 1.5) * 20) / 20;
export const SUM_FROM = F_FROM + F_S;
export const STAMP_AT = A_FROM + A1_S; // story seconds of the first DILARANG DIJUAL stamp (hero SFX); the second lands 0.15 s later
export const STAMP_GAP = 0.15;
export const STAMP_SFX = 'kupas/sfxn/stamp.mp3'; // hero sound outside the sound kit (last two: tick2, paper_slide)
