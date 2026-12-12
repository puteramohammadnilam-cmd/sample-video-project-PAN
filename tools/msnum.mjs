// Malay number words for narration, plus {{KEY}} filling for template scripts.
const ONES = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];

const below1000 = (n) => {
  const parts = [];
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h) parts.push(h === 1 ? 'seratus' : `${ONES[h]} ratus`);
  if (rest >= 20) parts.push(`${ONES[Math.floor(rest / 10)]} puluh` + (rest % 10 ? ` ${ONES[rest % 10]}` : ''));
  else if (rest >= 12) parts.push(`${ONES[rest - 10]} belas`);
  else if (rest === 11) parts.push('sebelas');
  else if (rest === 10) parts.push('sepuluh');
  else if (rest > 0) parts.push(ONES[rest]);
  return parts.join(' ');
};

export const msWords = (value) => {
  const [intPart, dec] = String(value).split('.');
  let n = Number(intPart);
  if (!Number.isFinite(n)) throw new Error(`not a number: ${value}`);
  const out = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  if (millions) out.push(`${below1000(millions)} juta`);
  if (thousands) out.push(thousands === 1 ? 'seribu' : `${below1000(thousands)} ribu`);
  if (rest || out.length === 0) out.push(rest ? below1000(rest) : 'kosong');
  let words = out.join(' ');
  if (dec) words += ' perpuluhan ' + dec.split('').map((d) => ONES[Number(d)]).join(' ');
  return words;
};

/** Replace {{KEY}} with values; words=true gives Malay words for speech. Throws on missing values. */
export const fill = (text, values, {words = false} = {}) =>
  text.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    const v = values?.[k];
    if (v === null || v === undefined) throw new Error(`missing value for {{${k}}}`);
    return words ? msWords(v) : String(v);
  });

if (process.argv[1]?.endsWith('msnum.mjs')) {
  const cases = {0: 'kosong', 11: 'sebelas', 58.3: 'lima puluh lapan perpuluhan tiga', 419.2: 'empat ratus sembilan belas perpuluhan dua', 1198: 'seribu seratus sembilan puluh lapan', 617258: 'enam ratus tujuh belas ribu dua ratus lima puluh lapan', 100: 'seratus', 3.5: 'tiga perpuluhan lima'};
  for (const [k, want] of Object.entries(cases)) {
    const got = msWords(k);
    if (got !== want) throw new Error(`msWords(${k}) = "${got}", want "${want}"`);
  }
  console.log('msnum self-check ok');
}
