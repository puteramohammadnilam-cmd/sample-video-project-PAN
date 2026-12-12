// Self-check for the RADAR length cap (run: tools/check_moverule.sh). 30 s and under pass; anything longer is flagged.
import assert from 'node:assert/strict';
import {LENGTH_MAX, lengthRule} from './lengthRule';

assert.equal(LENGTH_MAX, 30);
assert.deepEqual(lengthRule(16), []);
assert.deepEqual(lengthRule(30), []);
assert.equal(lengthRule(30.1).length, 1);
assert.equal(lengthRule(72).length, 1);
console.log('lengthRule ok');
