// The 10 new SALAM landing points (FMT + SAYS, 17 Nov 2026). Coordinates are real places from OpenStreetMap / Nominatim (18 Nov 2026).
// They mark the town or area named in the reports, not a surveyed cable landing site (the route and sites are not published).
//   Cherating  4.1265086, 103.3924741  village, Kuantan, Pahang
//   Sedili     1.9284664, 104.1084771  Tanjung Sedili, Kota Tinggi, Johor
//   Kuching    1.5597561, 110.3453970  city, Sarawak
//   Matu       2.6743932, 111.5341451  town, Mukah division (Sibu region), Sarawak
//   Samalaju   3.5458139, 113.3121593  Taman Perindustrian Samalaju, Bintulu, Sarawak
//   Kota Kinabalu 5.9780066, 116.0728988  city, Sabah
//   Kudat      6.8824598, 116.8494435  town, Sabah (the other Nominatim hit, 7.23 117.17, is the Banggi island point)
//   Pulau Banggi 7.2316455, 117.1711562  island, Sabah
//   Sandakan   5.8391274, 118.1158598  city, Sabah
//   Tawau      4.2435206, 117.8853310  city, Sabah
export type Landing = {name: string; lat: number; lon: number; side: 'l' | 'r'; dy: number; dx?: number};

export const LANDINGS: Landing[] = [
  {name: 'CHERATING', lat: 4.1265, lon: 103.3925, side: 'r', dy: 0},
  {name: 'SEDILI', lat: 1.9285, lon: 104.1085, side: 'l', dy: 6},
  {name: 'KUCHING', lat: 1.5598, lon: 110.3454, side: 'l', dy: 14},
  {name: 'MATU', lat: 2.6744, lon: 111.5341, side: 'l', dy: 0},
  {name: 'SAMALAJU', lat: 3.5458, lon: 113.3122, side: 'r', dy: 0},
  {name: 'KOTA KINABALU', lat: 5.978, lon: 116.0729, side: 'l', dy: 22},
  {name: 'KUDAT', lat: 6.8825, lon: 116.8495, side: 'l', dy: 10},
  {name: 'PULAU BANGGI', lat: 7.2316, lon: 117.1711, side: 'l', dy: -22},
  {name: 'SANDAKAN', lat: 5.8391, lon: 118.1159, side: 'r', dy: 0},
  {name: 'TAWAU', lat: 4.2435, lon: 117.8853, side: 'r', dy: 0},
];
