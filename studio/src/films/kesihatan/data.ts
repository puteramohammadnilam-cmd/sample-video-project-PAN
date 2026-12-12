// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Kesihatan (19 Nov 2026).
// Facts: research/fokus_kesihatan2027_facts.md (speech paras 172-179, slides 157-164). Pronouns: saya, anda, kita (never awak).
import {Cue, SilentLine} from '../../components/silent/SilentFilm';

export const DUR = {H: 10.0, UP: 15.0, KL: 11.0, HP: 13.0, MG: 10.0, DG: 13.0, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Backdrop plates in order; each fades in at the start of its line. */
export const PLATES: {src: string; from: LineId}[] = [
  {src: 'kesihatan/gen/parcel.png', from: 'H'},
  {src: 'kesihatan/gen/clinic.png', from: 'KL'},
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['UBAT MELALUI POS', 'SEMUA HOSPITAL DAN KLINIK KESIHATAN'],
  sub: 'Dan apa lagi untuk kesihatan, Belanjawan Johor 2027.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  a: 'Ubat melalui pos diperluas ke semua hospital dan klinik kesihatan di Johor, kata Menteri Besar.',
  hotA: ['Ubat', 'melalui', 'pos'],
};

export const CLIP = {
  kicker: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  amount: 'RM3.8 JUTA',
  amountNote: 'peruntukan untuk perluasan ini',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'kesihatan/clip.mp4',
};

/** Ubat Melalui Pos (slide 158, Tekad 49). Rows fill in on a pos consignment label. */
export const UMP = {
  kicker: 'UBAT MELALUI POS, TEKAD 49',
  a: 'Ubat melalui pos di Johor diperluas ke semua hospital dan klinik kesihatan.',
  hotA: ['diperluas'],
  b: 'RM3.8 juta untuk 35,000 pesakit.',
  hotB: ['RM3.8', 'juta'],
  walk: 'TANPA PERLU KE FARMASI',
  head: 'LABEL POS UBAT',
  rows: [
    {k: 'DAFTAR', v: 'Daftar melalui aplikasi MyUBAT atau kaunter farmasi KKM.'},
    {k: 'PILIH', v: 'Pilih Ubat Melalui Pos.'},
    {k: 'KOS POS', v: 'Pos percuma dibiayai Kerajaan Persekutuan melalui MCMC sejak 1 Okt 2026.'},
    {k: 'NOTA', v: 'Hanya sebahagian ubat boleh dipos. KKM yang tentukan.'},
  ],
  src: 'SLAID RASMI 158. RTM 29 SEP 2026, RAKYAT POST 30 SEP 2026, UTUSAN 12 OKT 2026',
};

/** Decanting (slide 157, Tekad 48). */
export const KLINIK = {
  kicker: 'DECANTING, TEKAD 48',
  a: 'Decanting: sebahagian perkhidmatan klinik dipindah ke premis lain supaya klinik tak sesak.',
  b: 'RM5 juta untuk tiga klinik, memanfaatkan 370,000 penduduk.',
  hotB: ['RM5', 'juta'],
  c: 'Mengurangkan kesesakan dan memudahkan akses kepada rawatan susulan ibu dan anak.',
  pins: [
    {name: 'KK Taman Universiti', lat: 1.535, lon: 103.63, side: 'L' as const},
    {name: 'KK Senai', lat: 1.603, lon: 103.642, side: 'R' as const},
    {name: 'KK Mengkibol', lat: 2.03, lon: 103.32, side: 'L' as const},
  ],
  note: 'KEDUDUKAN PIN ANGGARAN. SLAID 157',
};

/** Hospital items (slides 159, 160, 162). Pantri (slide 161) not shown. */
export const HOSPITAL = {
  kicker: 'DI HOSPITAL',
  t1: {no: 'NO. 01', tag: 'TEKAD 50', title: 'Bayaran lokum untuk pegawai perubatan dan paramedik di 3 hospital', note: 'Lokum: doktor dan paramedik yang dibayar ikut syif.', amt: 'RM2.7 juta', sub: 'untuk 500,000 pesakit zon hijau'},
  t2: {no: 'NO. 02', tag: 'SISTEM GILIRAN PINTAR', title: 'Hospital Sultan Ismail', amt: 'RM770 ribu', sub: 'untuk 100,000 pesakit dan penjaga'},
  amb: {tag: 'AMBULANS', amt: 'RM3.3 juta', sub: '4 hospital dan 2 klinik kesihatan'},
  src: 'SLAID 159, 160, 162',
};

/** Mammogram (slide 163, Tekad 54). */
export const SARINGAN = {
  kicker: 'SARINGAN KANSER PAYUDARA, TEKAD 54',
  a: 'RM1 juta untuk saringan mammogram dan ultrasound bagi 4,500 wanita.',
  hotA: ['RM1', 'juta'],
  b: 'Tujuannya mengesan kanser payudara pada peringkat awal.',
  c: 'Syarat dan cara mohon tidak dinyatakan dalam ucapan atau slaid.',
  who: 'KERJASAMA KPJ DAN JABATAN KESIHATAN NEGERI JOHOR',
  legend: 'SATU TITIK MEWAKILI 45 WANITA',
  src: 'SLAID 163',
};

/** Denggi (slide 164, Tekad 55 + NST 16 Nov). */
export const DENGGI = {
  kicker: 'DENGGI DI JOHOR, SETAKAT 15 NOV 2026',
  from: 13366, // 13,641 less the 275 cases of Epi Week 45 (NST)
  to: 13641,
  caseLabel: 'kes denggi, naik 159.4% berbanding tempoh sama 2025',
  deaths: '18',
  deathsLabel: 'kematian',
  attrib: 'EXCO KESIHATAN JOHOR, LING TIAN SOON, LAPOR NST 16 NOV 2026',
  prog: 'Program Johor Bebas Denggi 2027: RM400 ribu untuk 200,000 penduduk di kawasan berisiko tinggi.',
  hotProg: ['RM400', 'ribu'],
  how: 'Pengesanan awal dan kawalan bersasar.',
  src: 'SLAID 164',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Kesihatan selesai.',
  doneHot: ['Kesihatan'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, NST, Bernama, RTM, KKM. Video: siaran langsung Belanjawan Johor 2027. Gambar klinik dan bungkusan ialah ilustrasi.';

const T: Record<LineId, string> = {
  H: `${HOOK.kicker} ${HOOK.a}`,
  UP: `${UMP.kicker} ${UMP.a} ${UMP.b}`,
  KL: `${KLINIK.kicker} ${KLINIK.a} ${KLINIK.b} ${KLINIK.c}`,
  HP: `${HOSPITAL.kicker} ${HOSPITAL.t1.title} ${HOSPITAL.t2.title}`,
  MG: `${SARINGAN.kicker} ${SARINGAN.a} ${SARINGAN.b} ${SARINGAN.c}`,
  DG: `${DENGGI.kicker} ${DENGGI.caseLabel} ${DENGGI.prog} ${DENGGI.how}`,
  Q: `${CLOSING.done} ${CLOSING.line}`,
  CR: CREDITS,
};
export const LINES: SilentLine[] = IDS.map((id) => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text: T[id], viz: 'none'}));

// Sound: kit job names only. Owner merges.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 7.0, sfx: 'hit', vol: 0.32},
  {line: 'UP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'UP', at: 4.2, sfx: 'hit', vol: 0.3},
  {line: 'UP', at: 4.8, sfx: 'type', vol: 0.22},
  {line: 'UP', at: 6.8, sfx: 'type', vol: 0.22},
  {line: 'UP', at: 8.0, sfx: 'type', vol: 0.22},
  {line: 'UP', at: 11.0, sfx: 'type', vol: 0.22},
  {line: 'KL', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'KL', at: 4.4, sfx: 'pin', vol: 0.36},
  {line: 'KL', at: 5.4, sfx: 'pin', vol: 0.36},
  {line: 'KL', at: 6.4, sfx: 'pin', vol: 0.36},
  {line: 'HP', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'HP', at: 1.0, sfx: 'type', vol: 0.3},
  {line: 'HP', at: 5.0, sfx: 'type', vol: 0.3},
  {line: 'HP', at: 9.2, sfx: 'tick', vol: 0.3},
  {line: 'MG', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'MG', at: 3.2, sfx: 'tick', vol: 0.26},
  {line: 'MG', at: 6.2, sfx: 'hit', vol: 0.3},
  {line: 'DG', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'DG', at: 1.0, sfx: 'tick', vol: 0.3},
  {line: 'DG', at: 3.6, sfx: 'hit', vol: 0.34},
  {line: 'DG', at: 4.6, sfx: 'tick', vol: 0.24},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
