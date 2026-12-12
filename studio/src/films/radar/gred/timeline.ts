// Seconds and on-screen strings of RADAR Gred (20 Nov 2026). Every string traces to research/radar_gred_facts.md (claim table).
export const HOLD = 2.9; // still whole-Malaysia view while the outline draws and the chip lands (calm intro)
export const LINE1_AT = 3.0;
export const HERO_FROM = 4.0;
export const A_S = 5.0; // real circular, page 1
export const B_S = 7.8; // three lanes
export const C_S = 8.4; // checklist
export const HERO_S = A_S + B_S + C_S;
export const A_FROM = HERO_FROM;
export const B_FROM = A_FROM + A_S;
export const C_FROM = B_FROM + B_S;
export const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Apa patut JPA jelaskan dahulu?'; // draft, the user picks before the final render

// open (JPA circular 17 Nov 2026 p1; Kosmo 20 Nov)
export const OPEN_KICK = 'SURAT EDARAN JPA, 17 NOV';
export const OPEN_LINE = ['Gred 9, 10 dan 12 boleh dinaikkan pangkat, ', 'kata JPA.'];
// beat A: circular para 2
export const A_KICK = 'TEKS SURAT EDARAN';
export const A_LINE = ['Untuk skim yang naik pangkat hanya ', 'bila ada kekosongan jawatan.'];
// beat B: Jadual para 3(c)
export const B_KICK = 'JADUAL SURAT EDARAN JPA';
export const B_LINE = ['Dua syarat tempoh ', 'untuk setiap gred.'];
export const B_COLS = ['TAHUN DALAM GRED', 'TAHUN BERKHIDMAT'];
export const LANES = [
  {from: 'GRED 9', to: 'GRED 10', gate: ['8', '8']},
  {from: 'GRED 10', to: 'GRED 12', gate: ['8', '16']},
  {from: 'GRED 12', to: 'GRED 13', gate: ['6', '22']},
];
// beat C: para 3 (a), (b), (d), (e), (f)
export const C_KICK = 'SEMUA GRED';
export const C_LINE = ['Tidak automatik. ', 'Ikut merit yang ditetapkan.'];
export const TICKS: {text: string; sub?: string}[] = [
  {text: 'Dalam SSPA, sudah disahkan'},
  {text: 'Prestasi 85% ke atas', sub: 'TIGA TAHUN TERKINI DAN TAHUN AKHIR'},
  {text: 'Diperaku ketua jabatan, ketua perkhidmatan'},
  {text: 'Tiada hukuman tatatertib'},
];
export const DOC_CHIP = 'SURAT EDARAN KETUA PENGARAH PERKHIDMATAN AWAM, 17 NOV 2026 (JPA.GOV.MY)';

export const SUM_KNOWN = [
  {text: 'Belanjawan 2027 sebut 12,000 pegawai.', src: 'BERNAMA, 9 OKT'},
  {text: 'Pegawai memangku setahun dahulu, baru dipertimbang naik pangkat.', src: 'SURAT EDARAN JPA, 17 NOV'},
];
export const SUM_UNKNOWN = ['Berapa yang lulus dan kenaikan gaji: tidak disebut dalam surat edaran.'];
export const CREDIT = 'SUMBER: SURAT EDARAN KETUA PENGARAH PERKHIDMATAN AWAM, 17 NOV 2026 (JPA.GOV.MY). BERNAMA (9 OKT). IMEJ SATELIT: ESRI';
