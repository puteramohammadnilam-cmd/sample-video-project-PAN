// JKM InfoBencana, official API (api/data-dashboard-table-pps.php + pusat-buka.php), re-pulled 18 Nov 2026 20:58 MYT (Kuala Selangor 1,173 at 20:42 became 1,162).
// Snapshots: research/banjirsel_jkm/pps_2042.json, pusat_2042.json. RE-PULL right before the final render and update this file.
// Gombak: Balai Raya Kampung Kenanga (20 mangsa, opened 29 Oct) is a Tanah Runtuh centre in pusat-buka, so it is NOT counted here.
export const PPS_PULLED = 'DITARIK 18 NOV, 8.58 MALAM';
export const PPS_ROWS: {label: string; text: string; ctx?: boolean}[] = [
  {label: 'KUALA LANGAT', text: '1 PPS, belum ada mangsa.'},
  {label: 'GOMBAK', text: '1 PPS, 17 mangsa.'},
  {label: 'SEPANG', text: 'Tiada PPS dibuka.'},
  {label: 'KUALA SELANGOR, TIADA DALAM AMARAN INI', text: '7 PPS, 1,162 mangsa.', ctx: true},
];
