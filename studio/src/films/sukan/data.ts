// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Sukan (19 Nov 2026).
// Facts: research/fokus_sukan2027_facts.md (speech paras 310-322, official slides 295-297 and 306). Pronouns: saya, anda, kita (never awak).
import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

export const DUR = {H: 9.0, SE: 10.5, MA: 8.0, PD: 9.5, BL: 8.5, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Blurred plates under the scrim, switching at the line named in `from`. Pictures: generated stadium (labelled ILUSTRASI) and the real slides. */
export const PLATES: {src: string; from: LineId}[] = [
  {src: 'sukan/gen/stadium.png', from: 'H'}, // slides as blurred plates showed giant ghost text; slides stay as loupes only
];

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['BOLA SEPAK SUKAN SEA', 'RM40.7 JUTA'],
  sub: 'Apa lagi yang Johor peruntukkan untuk sukan dan orang muda.',
  credit: 'ILUSTRASI',
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  line: 'Johor memperuntukkan RM40.7 juta untuk menganjurkan bola sepak dan futsal Sukan SEA 2027.',
  hot: ['RM40.7', 'juta'],
  label: 'GAMBAR LATAR ILUSTRASI',
};

export const CLIP = {
  kicker: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'sukan/clip.mp4',
  still: 'sukan/clipend.jpg',
  len: 6.3,
  /** Karaoke timings (s after the line start), Whisper medium on public/sukan/clip.mp4 via tools/words.py, 19 Nov 2026 (audio: Penganjuran bola sepak dan futsal Sukan SEA, 40.7 juta ringgit). */
  words: [
    {w: 'Penganjuran', s: 0.0}, {w: 'bola', s: 0.64}, {w: 'sepak', s: 0.94}, {w: 'dan', s: 1.6}, {w: 'futsal', s: 1.9},
    {w: 'Sukan', s: 2.4}, {w: 'SEA,', s: 2.94}, {w: 'RM40.7', s: 3.78}, {w: 'juta', s: 5.74}, {w: 'ringgit.', s: 6.12},
  ] as {w: string; s: number}[],
};

export const SEA = {
  kicker: 'SUKAN SEA KE-34 MALAYSIA 2027',
  line: 'Sukan SEA ke-34 berlangsung 18 hingga 29 September 2027.',
  hot: ['18', 'hingga', '29'],
  month: 'SEPTEMBER 2027',
  from: 18,
  to: 29,
  led: 'SUKAN SEA KE-34     18 HINGGA 29 SEPTEMBER 2027     RM40.7 JUTA     BOLA SEPAK DAN FUTSAL     ',
  board: ['RM40.7', 'JUTA'],
  boardLabel: 'untuk menganjurkan bola sepak dan futsal, menurut slaid belanjawan.',
  slide: 'SLAID RASMI BELANJAWAN 296',
  note: 'Pada Disember 2024, Kementerian Belia dan Sukan sebut Johor tuan rumah acara bola sepak.',
  src: 'TUAN RUMAH: THE STAR, 7 DIS 2024. TARIKH SUKAN: THE STAR, 4 NOV 2026',
};

export const HUB = {
  kicker: 'JOHOR SPORTS HUB, MOUNT AUSTIN',
  sign: ['RM6.8', 'JUTA'],
  signTag: 'NAIK TARAF',
  line: 'Johor Sports Hub di Mount Austin akan dinaik taraf.',
  slide: 'SLAID RASMI BELANJAWAN 297',
  note: 'Slaid itu tak senaraikan kerja yang akan dibuat.',
  src: 'SLAID RASMI 297, TEKS UCAPAN PERENGGAN 312',
};

export type Step = {key: string; name: string; rm: string; juta: number; place: 1 | 2 | 3};
export const PODIUM = {
  kicker: 'ATLET DAN IKON SUKAN JOHOR',
  line: 'Atlet Johor dilatih untuk SUKMA 2028, RM13.5 juta.',
  hot: ['RM13.5', 'juta.'],
  steps: [
    {key: 'pod', name: 'Johor Podium', rm: 'RM13.5 juta', juta: 13.5, place: 1},
    {key: 'amb', name: 'Johor Sports Ambassador dan Johor Youth Icon', rm: 'RM4.4 juta', juta: 4.4, place: 2},
  ] as Step[],
  scale: 'Tinggi tangga ikut jumlah wang.',
  slide: 'SLAID RASMI BELANJAWAN 306',
  src: 'SLAID RASMI 306 DAN 307, TEKS UCAPAN PERENGGAN 321 DAN 322',
};

export const LICENCE = {
  kicker: 'TERAS ORANG MUDA JOHOR',
  line: 'Slaid belanjawan: subsidi lesen motosikal dan kereta, RM1 juta.',
  hot: ['RM1', 'juta.'],
  card: ['SUBSIDI'],
  chip: 'BELIA B40',
  slide: 'SLAID RASMI BELANJAWAN 295',
  name: 'Program ini dinamakan Program Mobiliti Orang Muda Johor B40.',
  apply: 'Cara mohon tidak dinyatakan.',
  src: 'SLAID RASMI 295, TEKS UCAPAN PERENGGAN 310',
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Sukan selesai.',
  doneHot: ['Sukan'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid Belanjawan Johor 2027, The Star. Video: siaran langsung Belanjawan Johor 2027. Gambar stadium ialah ilustrasi.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});

export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.line}`),
  L('SE', `${SEA.kicker} ${SEA.line} ${SEA.board.join(' ')} ${SEA.boardLabel} ${SEA.note}`),
  L('MA', `${HUB.kicker} ${HUB.sign.join(' ')} ${HUB.line} ${HUB.note}`),
  L('PD', `${PODIUM.kicker} ${PODIUM.line}`),
  L('BL', `${LICENCE.kicker} ${LICENCE.line} ${LICENCE.name} ${LICENCE.apply}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth (job names only). Builders' cues are merged here.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 6.5, sfx: 'tick', vol: 0.26},
  {line: 'SE', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'SE', at: 1.0, sfx: 'tick', vol: 0.22},
  {line: 'SE', at: 2.0, sfx: 'tick', vol: 0.22},
  {line: 'SE', at: 3.3, sfx: 'hit', vol: 0.34},
  {line: 'SE', at: 4.1, sfx: 'tick', vol: 0.3},
  {line: 'SE', at: 6.0, sfx: 'page_turn', vol: 0.3},
  {line: 'MA', at: 0.2, sfx: 'whoosh', vol: 0.3},
  {line: 'MA', at: 1.0, sfx: 'impact', vol: 0.3},
  {line: 'MA', at: 4.4, sfx: 'page_turn', vol: 0.3},
  {line: 'PD', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'PD', at: 1.0, sfx: 'impact', vol: 0.3},
  {line: 'PD', at: 1.5, sfx: 'impact', vol: 0.24},
  {line: 'PD', at: 2.0, sfx: 'impact', vol: 0.24},
  {line: 'PD', at: 6.2, sfx: 'page_turn', vol: 0.3},
  {line: 'BL', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'BL', at: 1.0, sfx: 'hit', vol: 0.34},
  {line: 'BL', at: 4.0, sfx: 'page_turn', vol: 0.3},
  {line: 'BL', at: 6.6, sfx: 'tick', vol: 0.26},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
