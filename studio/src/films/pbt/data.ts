import type {Cue, SilentLine} from '../../components/silent/SilentFilm';

// FOKUS PBT (peg: Sabtu 21 Nov 2026). Facts: research/fokus_pbt_gaps.md + fokus_pbt_facts.md. Pronouns: saya, anda, kita.
// Scope: Akta 171 = Semenanjung. KL: Datuk Bandar dan lembaga penasihat dilantik, tiada ahli majlis. Sabah dan Sarawak not named.

export const DUR = {B: 12, P: 12.5, R: 12.5, N: 6, D: 5, X: 13, Q: 7.5, CR: 4};
export type LineId = keyof typeof DUR;
export const IDS = Object.keys(DUR) as LineId[];

/** Closing question, OK'd by the user (22 Nov 2026). Same line in both captions. */
export const ASK = {
  premise: 'Di Semenanjung, ahli majlis dilantik kerajaan negeri. Di Kuala Lumpur, tiada ahli majlis langsung.',
  line: 'Siapa patut pilih ahli majlis PBT anda?',
  hot: ['Siapa'],
};

export const COVER = {
  kicker: 'FOKUS, 21 NOV',
  title: ['SIAPA PILIH', 'AHLI MAJLIS', 'ANDA?'],
  sub: 'Kertas undi ketiga hilang, Mac 1965.',
  credit: 'AKTA KERAJAAN TEMPATAN 1976 (AKTA 171). FMT 21 NOV',
};

export const BALLOT = {
  kicker: 'PILIHAN RAYA PBT',
  a: 'Di Semenanjung, anda tidak mengundi ahli majlis yang urus sampah, parkir dan cukai taksiran. Dahulu pengundi bandar ada kertas ketiga untuk itu.',
  hot: ['tidak', 'mengundi', 'kertas', 'ketiga'],
  rows: [
    {who: 'PENGUNDI DI SELANGOR', n: '2 KERTAS', papers: ['PARLIMEN', 'DUN']},
    {who: 'PENGUNDI DI KUALA LUMPUR', n: '1 KERTAS', papers: ['PARLIMEN']},
    {who: 'PENGUNDI BANDAR, SEBELUM 1965: TIGA PILIHAN RAYA', n: '3 KERTAS', papers: ['PARLIMEN', 'DUN', 'MAJLIS']},
  ],
  gone: 'DIGANTUNG MAC 1965',
  src: 'AKTA 171. MAJLIS PEGUAM. FMT 21 NOV',
};

export const PEG = {
  kicker: 'SABTU 21 NOV, DALAM BARISAN NASIONAL',
  a: 'Pemuda MCA gesa pilihan raya PBT.',
  hot: ['gesa'],
  rows: [
    {n: 'LING TIAN SOON', r: 'Ketua Pemuda MCA', q: '“Mereka yang tinggal di Kuala Lumpur… cuma ada sekali saja peluang untuk mengundi, iaitu memilih Ahli Parlimen.”', f: 'ling.jpg', op: '50% 22%'},
    {n: 'AKMAL SALEH', r: 'Ketua Pemuda UMNO', q: '“Pendirian ini bukan pendirian Pemuda BN dan semestinya bukan pendirian pemuda Umno.”', f: 'akmal.jpg', op: '50% 25%'},
  ],
  src: 'FMT BAHASA 21 NOV (KENYATAAN LING DAN FACEBOOK AKMAL)',
};

export const RAIL = {
  kicker: 'TIGA TARIKH',
  rows: [
    {d: 'MAC 1965', t: 'Pilihan raya majlis tempatan digantung, ketika Konfrontasi.', s: 'DEWAN RAKYAT 1 MAC 1965. MAJLIS PEGUAM'},
    {d: '1976', t: 'Akta 171, seksyen 15(1): peruntukan pilihan raya kerajaan tempatan terhenti, di Semenanjung.', s: 'AKTA KERAJAAN TEMPATAN 1976. LOM.AGC.GOV.MY'},
    {d: '14 OGOS 2014', t: 'Pulau Pinang cuba sendiri. Mahkamah Persekutuan, lima hakim: tiada bidang kuasa.', s: 'THE STAR. MALAY MAIL'},
  ],
  plate: 'MENUNGGU HALAMAN AGC',
  src: 'MAJLIS PEGUAM. THE STAR 15 OGOS 2014. MALAY MAIL',
};

export const NUM = {
  kicker: 'AKTA 171, SEKSYEN 10(1)',
  a: 'Kerajaan negeri yang melantik ahli majlis.',
  hot: ['melantik'],
  from: '8', to: '24',
  unit: 'ahli majlis, selain Datuk Bandar atau Yang Dipertua',
  chips: ['DILANTIK PIHAK BERKUASA NEGERI', 'TEMPOH TIDAK LEBIH 3 TAHUN'],
  src: 'AKTA 171, SEKSYEN 10(1)',
};

export const DOC = {
  kicker: 'KUALA LUMPUR',
  a: 'Kuala Lumpur lain: Datuk Bandar dan lembaga penasihat dilantik, tiada ahli majlis.',
  hotA: ['tiada', 'ahli', 'majlis.'],
  cap: 'MENARA DBKL. WIKIMEDIA COMMONS, CC BY-SA 3.0',
  src: 'THE STAR 26 MAC 2008 (DBKL)',
};

export const REASONS = {
  kicker: 'SIAPA KATA APA',
  yes: {h: 'MENYOKONG', rows: [
    {w: 'PEMUDA MCA', t: 'Penduduk Wilayah Persekutuan mengundi sekali sahaja.'},
    {w: 'PULAU PINANG', t: '2012: gubal enakmen sendiri. Mahkamah, 2014: tiada bidang kuasa.'},
  ]},
  no: {h: 'MENOLAK, ATAU BELUM SETUJU', rows: [
    {w: 'UMNO', t: 'Ringkasan FMT: kos tinggi, dan DUN sudah jalankan fungsi itu.'},
    {w: 'MENTERI KPKT', t: 'Dis 2021: kosnya tinggi.'},
    {w: 'KABINET', t: 'Jul 2026: kajian UIAM tidak syor Datuk Bandar KL dipilih.'},
  ]},
  src: 'FMT 21 NOV. THE STAR 15 OGOS 2014 DAN 9 DIS 2021. THE STAR 2 JUL 2026',
};

export const CREDITS =
  'Sumber: Akta Kerajaan Tempatan 1976 (Akta 171), Jabatan Peguam Negara. FMT 21 Nov 2026. The Star, Malay Mail, Majlis Peguam Malaysia. KPKT melalui RTM. Foto: Ling Tian Soon, Bernama melalui FMT. Akmal Saleh, FMT. Menara DBKL, Wikimedia Commons (CC BY-SA 3.0).';

const L = (id: LineId, text: string): SilentLine => ({id, dur: DUR[id], style: 'none', text, viz: 'none'});
export const LINES: SilentLine[] = [
  L('B', `${BALLOT.kicker} ${BALLOT.a}`),
  L('P', `${PEG.kicker} ${PEG.a} ${PEG.rows.map((r) => r.q).join(' ')}`),
  L('R', `${RAIL.kicker} ${RAIL.rows.map((r) => r.d + ' ' + r.t).join(' ')}`),
  L('N', `${NUM.kicker} ${NUM.a}`),
  L('D', `${DOC.kicker} ${DOC.a}`),
  L('X', `${REASONS.kicker} ${[...REASONS.yes.rows, ...REASONS.no.rows].map((r) => r.w + ' ' + r.t).join(' ')}`),
  L('Q', `${ASK.premise} ${ASK.line}`),
  L('CR', CREDITS),
];

// Sound: kit stealth, job names only. Hero: page_turn when the MAJLIS paper lifts away.
export const CUES: Cue[] = [
  {line: 'B', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'B', at: 2.6, sfx: 'tick', vol: 0.26},
  {line: 'B', at: 4.6, sfx: 'tick', vol: 0.26},
  {line: 'B', at: 7.0, sfx: 'page_turn', vol: 0.5},
  {line: 'B', at: 8.4, sfx: 'hit', vol: 0.34},
  {line: 'P', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'P', at: 4.4, sfx: 'hit', vol: 0.3},
  {line: 'P', at: 8.2, sfx: 'hit', vol: 0.3},
  {line: 'R', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 3.2, sfx: 'tick', vol: 0.26},
  {line: 'R', at: 4.4, sfx: 'type', vol: 0.3},
  {line: 'R', at: 8.7, sfx: 'hit', vol: 0.32},
  {line: 'N', at: 0.6, sfx: 'tick', vol: 0.28},
  {line: 'N', at: 2.4, sfx: 'hit', vol: 0.34},
  {line: 'D', at: 0.2, sfx: 'whoosh', vol: 0.28},
  {line: 'X', at: 0.3, sfx: 'tick', vol: 0.26},
  {line: 'X', at: 3.2, sfx: 'tick', vol: 0.26},
  {line: 'X', at: 7.2, sfx: 'hit', vol: 0.3},
  {line: 'Q', at: 0.3, sfx: 'tick', vol: 0.3},
  {line: 'CR', at: 1.2, sfx: 'pin', vol: 0.5},
];
