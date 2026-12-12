// Seconds and on-screen strings of RADAR "BAP RM200: ibu bapa mesti datang ke sekolah" (26 Nov 2026).
// Facts: research/bap_rm200_facts.md, research/bap_rm200_reaction.md. Editorial notes (binding): research/plan_bap_advisor.md.
// Speech: official Anwar Ibrahim YouTube upload rsti2OIPDUA (25 Nov 2026), clip a = 11:00.8-11:08.6, clip b = 11:27.3-11:32.0.
// Word starts come from tools/words.py (medium, silence-snapped) on the long pass; "bagi" checked by ear with large-v3 twice.

export const CLIP_FROM = 5.2; // head (10 words) + brief (8 words) have read once; the text block stays up until the summary

// ---------- clip beat (seconds from CLIP_FROM) ----------
export const WIN_IN = 0.45; // window wipe
export const A_IN = 0.4;
export const A_LEN = 7.8; // clip_a.mp4
export const B_IN = A_IN + A_LEN + 0.25; // white cut flash between the two segments
export const B_LEN = 4.7; // clip_b.mp4
export const CLIP_S = Math.round((B_IN + B_LEN + 0.6) * 20) / 20; // last frame held under the why line

export type Word = [string, number, boolean?]; // word, start (s into its clip), amber
export const SAID_A: Word[][] = [
  [['Kita', 0.14], ['minta', 0.26], ['ibu', 1.25], ['bapa', 1.6], ['datang', 1.98, true], ['ke', 2.46, true], ['sekolah.', 2.72, true]],
  [['Kita', 4.23], ['tak', 4.44], ['serah', 4.78], ['wang', 5.92], ['itu', 6.22], ['ke', 7.2], ['rumah.', 7.38]],
];
export const SAID_B: Word[][] = [
  [['Dan', 0.12], ['kalau', 0.54], ['tak', 0.84], ['datang', 1.04], ['ke', 1.34], ['sekolah,', 1.58], ['Fadhlina,', 2.42]],
  [['jangan', 3.24, true], ['bagi', 3.62, true], ['wang', 3.96, true], ['itu.', 4.22, true]],
];
export const LINE_A2_AT = 4.1; // second sentence of clip a replaces the first
export const LINE_B2_AT = 3.1;
export const FADHLINA_AT = 2.35; // chip lands as he says her name

export const KICK = 'UCAPAN PM ANWAR, PUTRAJAYA, 25 NOV';
export const CREDIT_VIDEO = 'VIDEO: ANWAR IBRAHIM'; // YouTube named in the caption and the closing credit
export const GAP_TAG = '19 SAAT KEMUDIAN'; // b starts 19 s after a ends in the speech (11:08.6 to 11:27.3)
export const FADHLINA = 'KEPADA: FADHLINA SIDEK, MENTERI PENDIDIKAN'; // Fable stills #1: bare name read as the speaker's
export const WHY_AT = 3.4;
export const WHY = 'Sebabnya, kata PM: supaya ibu bapa kenal sekolah anak dan jumpa guru.';

// ---------- calendar beat (seconds from CAL_FROM) ----------
export const CAL_FROM = CLIP_FROM + CLIP_S;
export const CAL_KICK = 'BUKAN SYARAT BARU';
export const CAL_KICK2 = 'SESI 2027'; // the 2027 page is about the missing date, not the repeat (Fable #7)
export const P1_LINE = 'Januari lalu, syarat sama untuk RM150.'; // Fable stills #5
export const P1_SRC = 'SUMBER: BERNAMA, 5 JAN 2026';
export const P1_MARK = 'PM: IBU BAPA MESTI DATANG'; // Bernama 5 Jan 2026 "parents must attend"; restated, not announced (Fable #6)
export const FLIP_AT = 4.6;
export const FLIP_S = 0.55;
export const P2_MARK = 'SESI SEKOLAH MULA';
export const P2_STAMP_AT = FLIP_AT + 1.1;
export const P2_STAMP = 'TARIKH BAYAR RM200: BELUM DIUMUMKAN';
export const P2_LINE_AT = FLIP_AT + 1.9;
export const P2_LINE = 'Tak dapat datang? Tanya sekolah anak anda awal.';
export const P2_SRC = 'SUMBER, 4 JAN 2027: KPM, MELALUI RTM, 3 OKT 2026'; // under the page, not under PAKSI's advice (Fable #2)
export const P2_HOLD = 3.6;
export const CAL_S = Math.round((P2_LINE_AT + P2_HOLD + 0.5) * 20) / 20;

export const SUM_FROM = CAL_FROM + CAL_S;
