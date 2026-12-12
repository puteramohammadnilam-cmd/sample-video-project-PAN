// Melaka's 28 state seats and the 2021 winner of each (SPR results, PRN Melaka 2021: BN 21, PH 5, PN 2).
// Rembia (N06) was won by BN in 2021; its assemblyman later joined PAS. Board positions are an illustrative
// north-west to south-east arrangement, not electoral boundaries.
export type Bloc = 'BN' | 'PH' | 'PN';
export type Seat = {code: string; name: string; won2021: Bloc; row: number; col: number};

const NAMES = [
  'Kuala Linggi', 'Tanjung Bidara', 'Ayer Limau', 'Lendu', 'Taboh Naning', 'Rembia', 'Gadek', 'Machap Jaya', 'Durian Tunggal', 'Asahan',
  'Sungai Udang', 'Pantai Kundor', 'Paya Rumput', 'Kelebang', 'Pengkalan Batu', 'Ayer Keroh', 'Bukit Katil', 'Ayer Molek', 'Kesidang', 'Kota Laksamana',
  'Duyong', 'Bandar Hilir', 'Telok Mas', 'Bemban', 'Rim', 'Serkam', 'Merlimau', 'Sungai Rambai',
];
const PH = new Set([16, 17, 19, 20, 22]);
const PN = new Set([11, 24]);
// rows of the board: [first column, number of tiles]
const ROWS: [number, number][] = [[0, 3], [0, 5], [1, 5], [1, 6], [2, 5], [3, 4]];

export const SEATS: Seat[] = (() => {
  const out: Seat[] = [];
  let n = 1;
  ROWS.forEach(([c0, len], row) => {
    for (let k = 0; k < len; k++, n++) {
      out.push({code: `N${String(n).padStart(2, '0')}`, name: NAMES[n - 1], won2021: PH.has(n) ? 'PH' : PN.has(n) ? 'PN' : 'BN', row, col: c0 + k});
    }
  });
  return out;
})();

// self-check: the board must match the official 2021 tally
const tally = SEATS.reduce((m, s) => ({...m, [s.won2021]: (m[s.won2021] ?? 0) + 1}), {} as Record<Bloc, number>);
if (SEATS.length !== 28 || tally.BN !== 21 || tally.PH !== 5 || tally.PN !== 2) throw new Error(`seat table mismatch: ${JSON.stringify(tally)}`);
