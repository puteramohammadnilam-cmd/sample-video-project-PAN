// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian: Tadbir Urus (19 Nov 2026).
// Facts: research/fokus_tadbir2027_facts.md only (speech paras 27-56, slides Tekad 21 to 29 and 33, The Star 9 Sep 2025). Pronouns: saya, anda, kita (never awak).
import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

export const DUR = {H: 8.5, FD: 8.5, PJ: 13.3, KM: 9, PB: 9, Q: 5.5, CR: 7};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Backdrop plates in order; each fades in at its line (Backdrop.tsx). counter.png only (generated plate, labelled ILUSTRASI in the credits); slides appear only as loupes inside scenes. */
export const PLATES: {src: string; from: LineId}[] = [{src: 'tadbir/gen/counter.png', from: 'H'}];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['TADBIR URUS JOHOR 2027', '1,729 PERMOHONAN FELDA'],
  sub: 'Menteri Besar kata baki permohonan akan diselesaikan.',
  credit: 'FOTO: SIARAN LANGSUNG BELANJAWAN JOHOR 2027',
  photo: 'tadbir/cover_mb.jpg',
};

export type Word = {w: string; s: number};
/** A real clip of the Menteri Besar. words: Whisper medium via tools/words.py on the final cut (s after clip start; "Lord" heard for lot, "reserve" for rizab, "bus" for fast, "penyambung" for penyambungan). */
export type ClipSpec = {file: string; words: Word[]; end: number; v0: number; chip: string; src: string};

export const HOOK = {
  kicker: 'TEKAD 28, BELANJAWAN JOHOR 2027',
  line: '1,729 permohonan lot rumah generasi kedua FELDA akan diselesaikan, kata Menteri Besar.',
  hot: ['1,729'],
  clip: {
    file: 'tadbir/clip_felda.mp4',
    words: [
      {w: '1,729', s: 0}, {w: 'permohonan', s: 2.32}, {w: 'lot', s: 3.06}, {w: 'kediaman', s: 3.32},
      {w: 'generasi', s: 4.68}, {w: 'kedua', s: 5.6}, {w: 'FELDA.', s: 6.0},
    ],
    end: 6.39,
    v0: 0.7,
    chip: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
    src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG BELANJAWAN JOHOR 2027',
  } as ClipSpec,
};

export const FELDA = {
  kicker: 'LOT RUMAH FELDA GENERASI KEDUA',
  a: 'Pada September 2025, 10,363 permohonan lulus dan 7,915 terima hak milik lot.',
  hotA: ['10,363', '7,915'],
  b: 'Menteri Besar kata baki 1,729 akan diselesaikan.',
  hotB: ['1,729'],
  plate: {n: '1,729', label: 'baki permohonan'},
  noDate: 'Tarikh siap tidak dinyatakan.',
  noDateHot: ['tidak', 'dinyatakan.'],
  note: 'FAIL SEKADAR ILUSTRASI',
  src: 'ANGKA 10,363 DAN 7,915: THE STAR, 9 SEP 2025. BAKI 1,729: UCAPAN BELANJAWAN, TEKAD 28',
};

export const LEASE = {
  kicker: 'TEKAD 29, PAJAKAN RUMAH KEDIAMAN',
  clip: {
    file: 'tadbir/clip_pajakan.mp4',
    words: [
      {w: 'Fast', s: 0}, {w: 'track', s: 0.34}, {w: 'penyambungan', s: 1.03}, {w: 'tempoh', s: 1.76}, {w: 'pajakan', s: 2.8},
      {w: 'rumah', s: 3.66}, {w: 'kediaman', s: 4.18}, {w: 'di', s: 5.3}, {w: 'kawasan', s: 5.56}, {w: 'Kampung', s: 6.16},
      {w: 'Rizab', s: 6.76}, {w: 'Melayu', s: 7.22}, {w: 'Bandar.', s: 7.72},
    ],
    end: 7.96,
    v0: 0.5,
    chip: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
    src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG BELANJAWAN JOHOR 2027',
  } as ClipSpec,
  doc: {title: 'SURAT PAJAKAN RUMAH', ext: 'SAMBUNG PAJAKAN'},
  slideLabel: 'SLAID RASMI TEKAD 29, VERBATIM',
  slideFile: 'tadbir/slide046.png',
  src: 'SLAID RASMI BELANJAWAN JOHOR 2027, TEKAD 29',
};

export type Item = {key: string; name: string; rm: string; sub?: string};
export const KAMPUNG = {
  kicker: 'TADBIR URUS KOMUNITI',
  items: [
    {key: 'raya', name: 'Program Raya Sekampung', rm: 'RM16 juta'},
    {key: 'joj', name: 'Jelajah Orang Johor di semua 56 DUN', rm: 'RM8 juta'},
    {key: 'perkeso', name: 'Bantuan caruman Lindung Kendiri PERKESO untuk ketua kampung, setiausaha JPKK, ketua masyarakat dan batin', rm: 'RM302 ribu', sub: 'JPKK ialah jawatankuasa pembangunan dan keselamatan kampung'},
  ] as Item[],
  src: 'UCAPAN BELANJAWAN JOHOR 2027, TEKAD 19, 20 DAN 26. JPKK: SLAID TEKAD 21',
};

export const PBT = {
  kicker: 'PBT DAN DIGITAL',
  items: [
    {key: 'aduan', name: 'Perluas sistem aduan ke semua 16 PBT', rm: 'RM2.6 juta', sub: 'PBT ialah pihak berkuasa tempatan'},
    {key: 'pay', name: 'Tambah modul bayaran JohorPay', rm: 'RM500 ribu'},
    {key: 'geran', name: 'Geran keseimbangan PBT', rm: 'RM30.6 juta'},
  ] as Item[],
  src: 'UCAPAN BELANJAWAN JOHOR 2027, TEKAD 12, 16 DAN 6',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Tadbir Urus selesai.',
  doneHot: ['Tadbir', 'Urus'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, The Star. Video: siaran langsung Belanjawan Johor 2027. Gambar latar kaunter ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.line}`),
  L('FD', `${FELDA.kicker} ${FELDA.a} ${FELDA.b}`),
  L('PJ', `${LEASE.kicker} ${LEASE.doc.title}`),
  L('KM', `${KAMPUNG.kicker} ${KAMPUNG.items.map((x) => `${x.name} ${x.rm}`).join(' ')}`),
  L('PB', `${PBT.kicker} ${PBT.items.map((x) => `${x.name} ${x.rm}`).join(' ')}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth (job names only). Times are seconds after the line start.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 0.5, sfx: 'tick', vol: 0.26},
  {line: 'FD', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'FD', at: 1.0, sfx: 'tick', vol: 0.24},
  {line: 'FD', at: 2.4, sfx: 'tick', vol: 0.24},
  {line: 'FD', at: 4.4, sfx: 'page_turn', vol: 0.3},
  {line: 'FD', at: 6.6, sfx: 'hit', vol: 0.36},
  {line: 'PJ', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PJ', at: 9.5, sfx: 'page_turn', vol: 0.34},
  {line: 'PJ', at: 3.8, sfx: 'hit', vol: 0.34},
  {line: 'KM', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'KM', at: 0.6, sfx: 'pin', vol: 0.3},
  {line: 'KM', at: 2.4, sfx: 'pin', vol: 0.3},
  {line: 'KM', at: 4.3, sfx: 'pin', vol: 0.3},
  {line: 'PB', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PB', at: 0.6, sfx: 'type', vol: 0.26},
  {line: 'PB', at: 2.8, sfx: 'type', vol: 0.26},
  {line: 'PB', at: 5.0, sfx: 'type', vol: 0.26},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
