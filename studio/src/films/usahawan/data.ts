// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Kerja dan Usahawan (20 Nov 2026).
// Facts: research/fokus_usahawan2027_slides.md and the FINAL beats in research/fokus_usahawan2027_plan.md. Pronouns: saya, anda, kita.
import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

export const DUR = {H: 11.0, GAP: 12.5, PG: 17.0, KJ: 18.5, SG: 9.5, Q: 5.5, CR: 4.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Blurred plates under the scrim, in order; `from` = the line where each one takes over. */
export const PLATES: {src: string; from: LineId}[] = [
  {src: 'kossara/gen/stall.png', from: 'H'},
  {src: 'bkj/gen/desk.png', from: 'GAP'},
  {src: 'bkj/gen/city.png', from: 'PG'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['TAMBAHAN RM100 JUTA TANPA FAEDAH', '3 PERKARA BELUM DIUMUMKAN'],
  sub: 'Belanjawan Johor 2027: kerja dan usahawan.',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Tambahan RM100 juta pembiayaan tanpa faedah untuk usahawan mikro.',
  hotA: ['RM100'],
  b: 'Tapi setakat ini, tiga perkara penting belum diumumkan.',
  hotB: ['tiga'],
  file: 'usahawan/clip.mp4',
  who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG',
};
/** Karaoke (s after line start), Whisper medium on public/usahawan/clip.mp4 via tools/words.py, 20 Nov 2026. */
export const HOOK_WORDS: {w: string; s: number}[] = [
  {w: 'dengan', s: 0.0}, {w: 'penambahan', s: 0.42}, {w: 'dana', s: 1.63}, {w: 'pembiayaan', s: 2.12}, {w: 'tanpa', s: 2.82},
  {w: 'faedah', s: 3.3}, {w: 'sebanyak', s: 4.52}, {w: 'RM100', s: 5.79}, {w: 'juta', s: 6.68},
];
export const HOOK_CLIP_END = 7.9;

export const GAP = {
  kicker: 'SKIM PEMBIAYAAN MIKRO USAHAWAN JOHOR',
  a: 'Skim ini akan diteruskan, dengan dana tambahan bersama institusi kewangan.',
  b: 'Tapi setakat ini, institusi mana, berapa had seorang, dan bila boleh mohon, belum diumumkan.',
  hotB: ['belum', 'diumumkan.'],
  docLabel: 'SLAID RASMI BELANJAWAN JOHOR 2027, SLAID 93',
  cardHead: 'BUTIRAN SKIM',
  rows: ['NAMA INSTITUSI KEWANGAN', 'HAD SEORANG', 'TARIKH MOHON'],
  stamp: 'BELUM DIUMUMKAN',
  slideTag: 'SLAID RASMI 93',
  src: 'SLAID RASMI 93, UCAPAN PERENGGAN 103',
};

export const PROG = {
  kicker: 'PROGRAM LAIN UNTUK USAHAWAN',
  a: 'Selain pembiayaan ini, ada beberapa program lain, lebih kecil.',
  hotA: ['lebih', 'kecil.'],
  head: {tag: 'PEMBIAYAAN', name: 'Pembiayaan mikro tanpa faedah', amt: 'RM100 juta', mil: 100},
  rows: [
    {tag: 'PROGRAM', name: 'PINTAR dan SMART Pemula', amt: 'RM3 juta', mil: 3, who: '1,700 ibu tunggal, wanita B40, belia wanita B40 dan OKU'},
    {tag: 'PROGRAM', name: 'Didik Usahawan Bangsa Johor', amt: 'RM1 juta', mil: 1, who: '5,000 usahawan, 100 siri kursus'},
    {tag: 'PROGRAM', name: 'Protege Usahawan Muda Johor', amt: 'RM500 ribu', mil: 0.5, who: '50 usahawan berumur 18 hingga 40 tahun'},
    {tag: 'PROGRAM', name: 'Perluasan insentif halal, medan niaga PBT', amt: 'RM200 ribu', mil: 0.2, who: 'Bantu penuhi syarat pensijilan halal'},
  ],
  src: 'SLAID RASMI 93, 94, 97, 98 DAN 104',
};

export const KERJA = {
  kicker: 'KERJA DAN LATIHAN',
  a: 'Pro-Mahir Plus dapat RM4 juta untuk tingkatkan kemahiran 1,200 peserta, bagi penempatan kerja bergaji premium.',
  hotA: ['RM4', '1,200'],
  big: 'RM4 juta',
  small: '1,200 peserta',
  note: 'Slaid tidak nyatakan berapa gaji premium.',
  file: 'usahawan/clip2.mp4',
  who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  b: 'JTDC Job Fair dapat RM1.5 juta untuk hubungkan 17,000 pencari kerja dengan majikan di 10 daerah.',
  hotB: ['RM1.5', '17,000', '10'],
  mapLabel: '10 DAERAH DI JOHOR',
  src1: 'SLAID RASMI 63. VIDEO: SIARAN LANGSUNG DUN JOHOR, 19 NOV',
  src2: 'SLAID RASMI 64. PETA: GEOBOUNDARIES',
};
/** Karaoke on public/usahawan/clip2.mp4 (9.7 s), words.py medium; Pro-Mahir split by hand. */
export const KERJA_WORDS: {w: string; s: number}[] = [
  {w: 'Program', s: 0.0}, {w: 'Pembangunan', s: 0.66}, {w: 'Kemahiran', s: 1.68}, {w: 'Johor', s: 2.28}, {w: 'Pro-Mahir', s: 3.51},
  {w: 'Plus', s: 4.9}, {w: 'dengan', s: 6.69}, {w: 'peruntukan', s: 7.0}, {w: 'RM4', s: 8.62}, {w: 'juta', s: 9.18},
];
export const KERJA_CLIP_END = 9.7;

export const SG = {
  kicker: 'KAJIAN JURANG BAKAT DAN KEMAHIRAN',
  a: 'Johor dan Singapura akan kongsi kos kajian jurang bakat dan kemahiran.',
  b: 'Johor akan bayar RM110,000, iaitu separuh.',
  hotB: ['RM110,000,'],
  places: {jb: 'Johor Bahru', wl: 'Woodlands', tj: 'Tambak Johor'},
  chipJ: 'RM110,000',
  chipJSub: 'JOHOR',
  chipS: 'SEPARUH LAGI',
  chipSSub: 'SINGAPURA',
  src: 'SLAID RASMI 62, MENURUT SLAID BELANJAWAN JOHOR',
  credit: 'SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Kerja dan Usahawan selesai.',
  doneHot: ['Kerja', 'Usahawan'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Slaid dan ucapan Belanjawan Johor 2027, siaran langsung DUN Johor. Satelit: Esri, Maxar, Earthstar Geographics. Gambar latar ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.a} ${HOOK.b}`),
  L('GAP', `${GAP.kicker} ${GAP.a} ${GAP.b}`),
  L('PG', `${PROG.kicker} ${PROG.a}`),
  L('KJ', `${KERJA.kicker} ${KERJA.a} ${KERJA.b}`),
  L('SG', `${SG.kicker} ${SG.a} ${SG.b}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth seed 193, job names only.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 5.6, sfx: 'hit', vol: 0.34},
  {line: 'GAP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'GAP', at: 1.2, sfx: 'tear', vol: 0.28},
  {line: 'GAP', at: 2.3, sfx: 'tear', vol: 0.28},
  {line: 'GAP', at: 3.0, sfx: 'page_turn', vol: 0.3},
  {line: 'GAP', at: 5.0, sfx: 'impact', vol: 0.34},
  {line: 'GAP', at: 6.2, sfx: 'impact', vol: 0.34},
  {line: 'GAP', at: 7.4, sfx: 'impact', vol: 0.38},
  {line: 'PG', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PG', at: 1.6, sfx: 'tick', vol: 0.3},
  {line: 'PG', at: 3.3, sfx: 'tick', vol: 0.3},
  {line: 'PG', at: 6.3, sfx: 'tick', vol: 0.3},
  {line: 'PG', at: 9.1, sfx: 'tick', vol: 0.3},
  {line: 'PG', at: 11.9, sfx: 'tick', vol: 0.3},
  {line: 'KJ', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'KJ', at: 2.2, sfx: 'hit', vol: 0.32},
  {line: 'KJ', at: 10.3, sfx: 'whoosh', vol: 0.28},
  {line: 'KJ', at: 11.8, sfx: 'pin', vol: 0.26},
  {line: 'KJ', at: 12.6, sfx: 'pin', vol: 0.26},
  {line: 'KJ', at: 13.4, sfx: 'pin', vol: 0.26},
  {line: 'KJ', at: 14.2, sfx: 'pin', vol: 0.26},
  {line: 'KJ', at: 15.0, sfx: 'hit', vol: 0.34},
  {line: 'SG', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'SG', at: 4.8, sfx: 'impact', vol: 0.34},
  {line: 'SG', at: 6.4, sfx: 'hit', vol: 0.32},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
