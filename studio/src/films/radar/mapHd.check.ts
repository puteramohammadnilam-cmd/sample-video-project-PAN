// Self-check for the map-HD rule (run: tools/check_moverule.sh). It checks the whole camera path, not only the keys.
// Kinabalu's 30 m DEM close patch must fail at the 9 km holds; the same story on the Esri z16 patch (tools/sat_tex.py,
// kbl_close_hd.jpg) must pass the holds, but still fail mid-dive, where the 30 m wide patch is under the camera until the close patch fades in.
import assert from 'node:assert/strict';
import {mapRule} from './Radar';
import {kinabalu} from './stories_kinabalu';

const soft = mapRule(kinabalu);
assert.ok(soft.some((e) => e.includes('kbl_close_relief.jpg is 30.0 m') && !e.includes('moving')), soft.join('\n'));
assert.ok(soft.some((e) => /^t 5\.30 s \(alt 9 km\): kbl_close_relief\.jpg is 30\.0 m/.test(e)), soft.join('\n')); // the 9 km hold after the dive
const hd = mapRule({...kinabalu, patches: kinabalu.patches.map((p) => (p.tex === 'kbl_close_relief.jpg' ? {...p, tex: 'kbl_close_hd.jpg'} : p))});
assert.ok(hd.length > 0, 'the 30 m wide patch under the 2.8 to 5.3 s dive must be caught');
hd.forEach((e) => {
  const m = /^t (\d+\.\d\d) s \(alt [\d.]+ km, moving\): kbl_wide_relief\.jpg is 30\.0 m/.exec(e); // moving only: no failure at the 9 km holds
  assert.ok(m && +m[1] > 2.8 && +m[1] < 5.3, e);
});
// the stock fade is a hair from the 2.5x limit (the wide patch is only 30 m); fading the close patch in late must be flagged hard
const late = mapRule({...kinabalu, hl: {...kinabalu.hl, kbl_close: (t: number) => Math.min(1, Math.max(0, (t - 4.6) / 0.6))}, patches: kinabalu.patches.map((p) => (p.tex === 'kbl_close_relief.jpg' ? {...p, tex: 'kbl_close_hd.jpg'} : p))});
const strong = late.filter((e) => /, moving\): kbl_wide_relief\.jpg is 30\.0 m/.test(e) && +/(\d+\.\d)x stretch/.exec(e)![1] >= 5);
assert.equal(strong.length, 1, late.join('\n'));
console.log(`mapRule ok: ${soft.length} failures on the stock story, ${hd.length} mid-dive on the HD swap, ${late.length} with a late fade`);
[...soft, ...hd, ...late].forEach((e) => console.log(' ', e));
