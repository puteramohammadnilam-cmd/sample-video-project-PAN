// Malaysian resident individual income tax, before vs after Budget 2027 (Kiraan Paksi).
// Rates: Langkah Cukai Belanjawan 2027, Lampiran 1 (current table vs YA2027 table). Relief: Lampiran 2 (RM9,000 -> RM12,000).
// Usage: node tools/taxmy.mjs            -> runs self-check, prints the worked examples
//        node tools/taxmy.mjs <out.json> -> also writes the film's data file
import {writeFileSync} from 'node:fs';

/** [upper bound of band (RM), rate %]; last band open-ended. */
export const BANDS_2026 = [[5000, 0], [20000, 1], [35000, 3], [50000, 6], [70000, 11], [100000, 19], [400000, 25], [600000, 26], [2000000, 28], [Infinity, 30]];
export const BANDS_2027 = [[5000, 0], [20000, 1], [35000, 3], [50000, 6], [70000, 11], [100000, 18], [150000, 24], [400000, 25], [600000, 26], [1000000, 28], [Infinity, 30]];
export const RELIEF = {2026: 9000, 2027: 12000};
export const EPF_RELIEF_CAP = 4000; // KWSP portion of the RM7,000 life-insurance + EPF relief
export const EPF_RATE = 0.11; // employee share
export const REBATE = {limit: 35000, amount: 400}; // individual rebate when chargeable income <= RM35,000

/** Progressive tax on chargeable income, before rebate. */
export const grossTax = (ci, bands) => {
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of bands) {
    if (ci <= lower) break;
    tax += ((Math.min(ci, upper) - lower) * rate) / 100;
    lower = upper;
  }
  return Math.round(tax * 100) / 100;
};

/** Tax payable after the RM400 rebate (never below zero). */
export const taxPayable = (ci, bands) => Math.max(0, grossTax(ci, bands) - (ci <= REBATE.limit ? REBATE.amount : 0));

/** Example employee: single, monthly salary only, claims individual + EPF relief only. */
export const persona = (monthly) => {
  const annual = monthly * 12;
  const epf = Math.min(annual * EPF_RATE, EPF_RELIEF_CAP);
  const ci26 = Math.max(0, annual - RELIEF[2026] - epf);
  const ci27 = Math.max(0, annual - RELIEF[2027] - epf);
  const before = taxPayable(ci26, BANDS_2026);
  const after = taxPayable(ci27, BANDS_2027);
  return {monthly, annual, epf, ci26, ci27, before, after, saving: Math.round((before - after) * 100) / 100};
};

/** Same chargeable-income person, reliefs other than the individual relief unchanged. */
export const byChargeable = (ci26) => {
  const before = taxPayable(ci26, BANDS_2026);
  const after = taxPayable(Math.max(0, ci26 - (RELIEF[2027] - RELIEF[2026])), BANDS_2027);
  return {ci26, before, after, saving: Math.round((before - after) * 100) / 100};
};

// ---------- self-check ----------
const eq = (a, b, msg) => {
  if (Math.abs(a - b) > 0.005) throw new Error(`${msg}: expected ${b}, got ${a}`);
};
eq(grossTax(100000, BANDS_2026), 9400, 'tax on RM100k (2026 table) is the well-known RM9,400');
eq(grossTax(100000, BANDS_2027), 9100, 'RM100k under 2027 table: 19% -> 18% on the 70k-100k slice');
eq(grossTax(150000, BANDS_2027) - grossTax(150000, BANDS_2026), -800, 'rate cuts alone save RM300 + RM500 at RM150k');
eq(taxPayable(25000, BANDS_2026), 0, 'RM25k chargeable: RM300 gross minus RM400 rebate floors at zero');
eq(taxPayable(30000, BANDS_2026), 50, 'RM30k chargeable: RM450 gross minus RM400 rebate');
eq(grossTax(2000000, BANDS_2027) - grossTax(2000000, BANDS_2026), 20000 - 800, 'RM2m: +2% on 1m-2m slice, minus RM800 of cuts');
eq(persona(9000).saving, 790, 'RM9,000/month worked by hand: 8,450 -> 7,660');
const maxSaving = Math.max(...Array.from({length: 1000}, (_, i) => byChargeable((i + 1) * 1000).saving));
if (maxSaving < 1550 || maxSaving > 1700) throw new Error(`max saving ${maxSaving} should be close to the speech's "sehingga 1,600"`);

const examples = [3000, 5000, 9000, 14000].map(persona);
const top = [byChargeable(150000), byChargeable(600000), byChargeable(1000000), byChargeable(2000000)];
console.log('self-check ok; max saving across RM1k–RM1m chargeable:', maxSaving);
console.table(examples);
console.table(top);

if (process.argv[2]) {
  // saving vs chargeable income (current reliefs), RM0–300k in RM2k steps, for the film's curve
  const curve = Array.from({length: 151}, (_, i) => [i * 2000, byChargeable(i * 2000).saving]);
  writeFileSync(process.argv[2], JSON.stringify({examples, top, maxSaving, curve, assumptions: 'Bujang; gaji bulanan × 12; pelepasan individu dan KWSP (11%, had RM4,000) sahaja; rebat RM400 jika pendapatan bercukai ≤ RM35,000.'}, null, 2));
  console.log('wrote', process.argv[2]);
}
