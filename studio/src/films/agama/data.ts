import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Edisi Khas Belanjawan Johor 2027, Bahagian Agama dan Komuniti (19 Nov 2026).
// Facts: research/fokus_agama2027_facts.md (speech paras 57-64, 193-212, 240-243; official slides). Pronouns: saya, anda, kita (never awak).
// 3R: official item names only, the same card for every community, no totals or rankings between groups.

export const DUR = {H: 9.5, SA: 9.6, MJ: 7.0, TH: 7.0, IN: 7.0, OA: 7.0, Q: 5.5, CR: 7.0};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** One blurred plate under every scene (real photo, Wikimedia Commons). */
export const PLATES: {src: string; from: LineId}[] = [{src: 'gambaran/kota_iskandar.jpg', from: 'H'}];
export const PHOTO_CREDIT = 'Foto: Chongkian, Wikimedia Commons, CC BY-SA 4.0';

export const COVER = {
  kicker: 'FOKUS EDISI KHAS, 19 NOV',
  title: ['AGAMA DAN KOMUNITI', 'BELANJAWAN JOHOR 2027'],
  sub: 'Apa yang Belanjawan Johor 2027 peruntukkan.',
  credit: PHOTO_CREDIT,
};

export const HOOK = {
  kicker: 'BELANJAWAN JOHOR 2027, 19 NOV',
  line: 'RM191 juta untuk bina 10 buah sekolah agama kerajaan Johor, Fasa 7, termasuk Maahad Johor Lil Banat.',
  hot: ['RM191', 'juta'],
  who: 'ONN HAFIZ GHAZI, MENTERI BESAR JOHOR',
  src: 'DUN JOHOR, 19 NOV. VIDEO: SIARAN LANGSUNG FACEBOOK',
  file: 'agama/clip.mp4',
  lead: 0.5, // clip starts this many seconds after the line start
  /** Karaoke (s after clip start), Whisper medium via tools/words.py on public/agama/clip.mp4. Heard "Bahad", "perintukkan", "Rp191". */
  words: [
    {w: 'Maahad', s: 0.0}, {w: 'Johor', s: 1.24}, {w: 'Lil', s: 1.96}, {w: 'Banat,', s: 2.87},
    {w: 'dengan', s: 3.91}, {w: 'peruntukan', s: 4.4}, {w: 'RM191', s: 5.68}, {w: 'juta.', s: 7.63},
  ],
  clipEnd: 8.35,
};

/** The one card design used for every community and every programme. */
export type Item = {rm: string; title: string; detail: string};

export const SEKOLAH = {
  kicker: 'SEKOLAH AGAMA, SLAID 224',
  slide: 'agama/slide224.png',
  src: 'SLAID RASMI 224 DAN 225. TEKS UCAPAN PERENGGAN 240 DAN 241. BELANJAWAN 2026 PERENGGAN 203',
  items: [
    {rm: 'RM14 juta', title: 'Baik pulih dan naik taraf sekolah agama kerajaan', detail: 'Belanjawan 2026: RM9.66 juta'},
  ] as Item[],
};

export const MASJID = {
  kicker: 'MASJID DAN PERKUBURAN, SLAID 227',
  slide: 'agama/slide227.png',
  src: 'SLAID RASMI 226 DAN 227. TEKS UCAPAN PERENGGAN 242 DAN 243',
  items: [
    {rm: 'RM5 juta', title: 'Naik taraf tanah perkuburan Islam', detail: 'Kemudahan dan akses yang lebih baik'},
  ] as Item[],
};

/** Community sections: exactly 3 cards each, then one real slide for the rest ("+N lagi"). No totals, no comparison. */
export type Community = {kicker: string; src: string; head: string; items: Item[]; rest: {slide: string; n: number; no: number}};

export const TIONGHOA: Community = {
  kicker: 'SLAID 179 HINGGA 184',
  src: 'SLAID RASMI 179 HINGGA 184. TEKS UCAPAN PERENGGAN 195 HINGGA 200',
  head: 'Masyarakat Tionghoa',
  items: [
    {rm: 'RM2.7 juta', title: 'Semarak Muhibah Tahun Baharu Cina', detail: 'Buah limau kepada 134,400 penerima'},
    {rm: 'RM1 juta', title: 'Bantuan Kolej Universiti Selatan', detail: 'RM500 kepada 2,000 pelajar'},
    {rm: 'RM3.4 juta', title: 'Ziarah Kasih Kampung Baru Cina', detail: 'Bakul RM120 dan tunai RM50 kepada 20,000 penerima'},
  ],
  rest: {slide: 'agama/slide183.png', n: 3, no: 183},
};

export const INDIA: Community = {
  kicker: 'SLAID 185 HINGGA 189',
  src: 'SLAID RASMI 185 HINGGA 189. TEKS UCAPAN PERENGGAN 201 HINGGA 205',
  head: 'Masyarakat India',
  items: [
    {rm: 'RM3.2 juta', title: 'Bantuan bakul makanan', detail: '40,000 bakul sempena Deepavali'},
    {rm: 'RM1.2 juta', title: 'Bantuan naik taraf fasiliti SJKT', detail: '71 SJKT'},
    {rm: 'RM500 ribu', title: 'Pembinaan Kompleks Upacara Terakhir', detail: 'Kawasan tengah dan utara Johor'},
  ],
  rest: {slide: 'agama/slide187.png', n: 2, no: 187},
};

export const ORANGASLI: Community = {
  kicker: 'SLAID 190 HINGGA 195',
  src: 'SLAID RASMI 190 HINGGA 195. TEKS UCAPAN PERENGGAN 207 HINGGA 212',
  head: 'Masyarakat Orang Asli',
  items: [
    {rm: 'RM400', title: 'BKJ ketua isi rumah Orang Asli', detail: 'Seorang, dalam dua fasa, Dis 2026 dan Feb 2027'},
    {rm: 'RM2 juta', title: 'Baik pulih rumah daif', detail: '100 unit rumah'},
    {rm: 'RM600 ribu', title: 'Geran pentadbiran kampung', detail: '60 kampung Orang Asli'},
  ],
  rest: {slide: 'agama/slide194.png', n: 3, no: 194},
};

export const CLOSING = {
  series: 'EDISI KHAS BELANJAWAN JOHOR 2027',
  done: 'Bahagian Agama dan Komuniti selesai.',
  doneHot: ['Agama', 'Komuniti'],
  line: 'Ikuti kami untuk segmen yang seterusnya.',
};

export const CREDITS = 'Sumber: Ucapan dan slaid rasmi Belanjawan Johor 2027, 19 Nov 2026. Video: siaran langsung Belanjawan Johor 2027. Foto Kota Iskandar: Chongkian, Wikimedia Commons, CC BY-SA 4.0.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: id === 'CR' ? 'credits' : 'none', text, viz: 'none'});
const itemsText = (xs: Item[]): string => xs.map((x) => `${x.rm} ${x.title} ${x.detail}`).join(' ');

export const LINES: SilentLine[] = [
  L('H', `${HOOK.kicker} ${HOOK.line}`),
  L('SA', `${SEKOLAH.kicker} ${itemsText(SEKOLAH.items)}`),
  L('MJ', `${MASJID.kicker} ${itemsText(MASJID.items)}`),
  L('TH', `${TIONGHOA.head} ${itemsText(TIONGHOA.items)}`),
  L('IN', `${INDIA.head} ${itemsText(INDIA.items)}`),
  L('OA', `${ORANGASLI.head} ${itemsText(ORANGASLI.items)}`),
  L('Q', `${CLOSING.done} ${CLOSING.line}`),
  L('CR', CREDITS),
];

/** Sound (kit stealth, job names only). Card cues sit 0.05 s before each card lands (see CARD_AT in Cards.tsx). */
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'H', at: 0.9, sfx: 'tick', vol: 0.28},
  {line: 'SA', at: 0.1, sfx: 'page_turn', vol: 0.34},
  {line: 'SA', at: 0.9, sfx: 'tick', vol: 0.28},
  {line: 'SA', at: 5.55, sfx: 'pin', vol: 0.32},
  {line: 'MJ', at: 0.1, sfx: 'page_turn', vol: 0.34},
  {line: 'MJ', at: 0.9, sfx: 'tick', vol: 0.28},
  {line: 'MJ', at: 4.15, sfx: 'pin', vol: 0.32},
  ...(['TH', 'IN', 'OA'] as const).flatMap((id): Cue[] => [
    {line: id, at: 0.1, sfx: 'page_turn', vol: 0.34},
    {line: id, at: 0.75, sfx: 'pin', vol: 0.3},
    {line: id, at: 1.65, sfx: 'pin', vol: 0.3},
    {line: id, at: 2.55, sfx: 'pin', vol: 0.3},
    {line: id, at: 3.55, sfx: 'tick', vol: 0.28},
  ]),
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
];
