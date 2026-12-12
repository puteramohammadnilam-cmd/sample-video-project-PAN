import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS Tutup kedai waktu solat Jumaat di Kuala Terengganu (20 Nov 2026). Facts + claim table: research/fokus_poaytiong_facts.md.
// 3R: on-record statements only, neutral colours for every speaker. Pronouns: saya, anda, kita.

export const DUR = {H: 4.5, S: 14, R: 9, V: 8, P: 8, X: 12, Q: 7.5, CR: 5.5};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question: ONE constant so the main thread can swap it. Alt if the by-law text is published: "Bila patut MBKT tunjukkan surat yang dipertikaikan itu?" */
export const ASK = {premise: 'Skop dalam surat: dipertikaikan. Teks penuh: tidak disebut dalam laporan.', line: 'Bila patut MBKT siarkan teks penuh peraturan ini?', hot: ['Bila']};
/** Re-check right before render. */
export const REPLY_TIME = '7\u00a0pagi';

export const COVER = {kicker: 'FOKUS, 20 NOV', title: ['SIAPA KENA', 'TUTUP?'], sub: 'Kuala Terengganu, setiap Jumaat, 12.30 hingga 2.30 petang.'};

export const HOOK = {kicker: 'KUALA TERENGGANU, SETIAP JUMAAT', a: '12.30 hingga 2.30 petang.', b: 'Siapa kena tutup?', hot: ['tutup?']};

export const STREET = {
  kicker: 'IKUT MBKT, 10 JAN 2024',
  tiles: [
    {name: 'Pasar raya milik Islam', status: 'TUTUP', kind: 'shut'},
    {name: 'Restoran milik Islam', status: 'TUTUP', kind: 'shut'},
    {name: 'Kedai makan bukan Islam yang ada pekerja Islam', status: 'TUTUP', kind: 'shut'},
    {name: 'Restoran pekerja wanita', status: 'Mohon kelulusan khas', kind: 'shut'},
    {name: 'Hotel', status: 'Dikecualikan (Kosmo)', kind: 'open'},
    {name: 'Kedai makan bukan Islam, tiada pekerja Islam', status: 'BUKA', kind: 'open', tag: 'Khoo dakwa sebaliknya'},
  ] as {name: string; status: string; kind: 'shut' | 'open'; tag?: string}[],
  src: 'SINAR HARIAN, KOSMO',
};

export const RULE = {
  kicker: 'PERATURAN LAMA',
  d1: '9 Dis 2014: diumumkan (The Star)',
  d2: '10 Jan 2024: MBKT jelaskan (Sinar Harian)',
  who: 'DATUK BANDAR MBKT, ROSLI LATIF',
  quote: 'Kedai itu perlu ditutup dan membenarkan pekerja Islam pergi menunaikan solat Jumaat.',
  src: 'FOTO: SINAR HARIAN, 10 JAN 2024',
};

export const VERSIONS = {
  kicker: 'DUA VERSI',
  a: {k: 'IKUT MBKT, 10 JAN 2024', v: 'Pasar raya dan premis makanan milik Islam, dan kedai makan bukan Islam yang ada pekerja Islam.'},
  b: {k: 'DAKWAAN KHOO POAY TIONG (FMT, 20 NOV)', v: 'Surat MBKT sebut semua premis.'},
  open: 'Surat itu belum kami lihat.',
  hot: ['belum', 'kami', 'lihat.'],
  src: 'SINAR HARIAN. FMT, 20 NOV 2026',
};

export const PENALTY = {
  kicker: 'DENDA',
  a: {k: 'KOMPAUN, MBKT 10 JAN 2024', v: 'Sehingga RM1,000 atau lesen dibatal.'},
  b: {k: 'LAPORAN 20 NOV 2026', v: 'Sehingga RM2,000 atau penjara setahun.'},
  open: 'Nama undang-undang kecil: tidak disebut dalam laporan.',
  hot: ['tidak', 'disebut', 'dalam', 'laporan.'],
  src: 'SINAR HARIAN. KOSMO, FMT, 20 NOV 2026',
};

export const REACT = {
  kicker: 'SELEPAS 20 NOV',
  a: 'Wakil PKR dan Amanah gesa Khoo mohon maaf.',
  who: 'KHOO POAY TIONG, AHLI PARLIMEN KOTA MELAKA',
  quote: 'Saya hanya persoal penguatkuasaan, bukan solat Jumaat.',
  note: '21 Nov, di Facebook: beliau mohon maaf atas pilihan kata dan nada hantarannya.',
  whoB: 'PEGAWAI KHAS MENTERI BESAR TERENGGANU',
  b: 'Dapatkan pengesahan rasmi mengenai pelaksanaan semasa.',
  src: 'FMT, KOSMO, SINAR HARIAN, 20 DAN 21 NOV 2026',
};

export const CREDITS = 'Sumber: Sinar Harian, 10 Jan 2024. The Star, 9 Dis 2014. Kosmo, FMT dan Malaysiakini, 20 Nov 2026. FMT, 21 Nov 2026. Foto: Sinar Harian.';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('H', `${HOOK.a} ${HOOK.b}`),
  L('S', `${STREET.kicker} ${STREET.tiles.map((t) => t.name + ' ' + t.status).join(' ')}`),
  L('R', `${RULE.d1} ${RULE.d2} ${RULE.quote}`),
  L('V', `${VERSIONS.a.v} ${VERSIONS.b.v} ${VERSIONS.open}`),
  L('P', `${PENALTY.a.v} ${PENALTY.b.v} ${PENALTY.open}`),
  L('X', `${REACT.a} ${REACT.quote} ${REACT.note} ${REACT.b}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth (job names only). Shutter drops = hit, rise = whoosh.
export const CUES: Cue[] = [
  {line: 'H', at: 0.15, sfx: 'whoosh', vol: 0.3},
  {line: 'S', at: 0.3, sfx: 'whoosh', vol: 0.26},
  {line: 'S', at: 1.3, sfx: 'hit', vol: 0.3},
  {line: 'S', at: 2.9, sfx: 'hit', vol: 0.3},
  {line: 'S', at: 4.5, sfx: 'hit', vol: 0.3},
  {line: 'S', at: 6.1, sfx: 'tick', vol: 0.26},
  {line: 'S', at: 7.7, sfx: 'tick', vol: 0.26},
  {line: 'S', at: 9.3, sfx: 'tick', vol: 0.26},
  {line: 'S', at: 12.0, sfx: 'whoosh', vol: 0.34},
  {line: 'R', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 1.8, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 3.4, sfx: 'page_turn', vol: 0.3},
  {line: 'V', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'V', at: 2.0, sfx: 'tick', vol: 0.26},
  {line: 'V', at: 4.8, sfx: 'hit', vol: 0.34},
  {line: 'P', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 2.0, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 4.8, sfx: 'hit', vol: 0.34},
  {line: 'X', at: 0.4, sfx: 'tick', vol: 0.26},
  {line: 'X', at: 3.4, sfx: 'page_turn', vol: 0.3},
  {line: 'X', at: 8.2, sfx: 'tick', vol: 0.26},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'Q', at: 3.2, sfx: 'impact', vol: 0.4},
  {line: 'CR', at: 1.7, sfx: 'pin', vol: 0.5},
];
