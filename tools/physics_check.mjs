// Self-check for studio/src/components/three/physics.ts. Run: node tools/physics_check.mjs (Node 22.18+ strips TS types).
import assert from 'node:assert/strict';
import {physicsErrors, fall} from '../studio/src/components/three/physics.ts';

const boat = (name, at) => ({name, size: [18, 4, 4.4], at});
const span = [0, 10];

// two boats on crossing lines: hulls (9 m half length + 2.2 m half beam + 0.5 m gap) touch at 3.83 s
const crossing = physicsErrors([boat('A', (t) => ({p: [-50 + 10 * t, 0, 0]})), boat('B', (t) => ({p: [0, 0, -50 + 10 * t], yaw: Math.PI / 2}))], span);
assert.equal(crossing.length, 1);
assert.match(crossing[0], /A goes through B at 3\.83 s/);

// side by side 6 m apart (4.4 m wide hulls): clear; 4.6 m apart: inside the 0.5 m clearance
assert.deepEqual(physicsErrors([boat('A', (t) => ({p: [t, 0, 0]})), boat('B', (t) => ({p: [t, 0, 6]}))], span), []);
assert.equal(physicsErrors([boat('A', (t) => ({p: [t, 0, 0]})), boat('B', (t) => ({p: [t, 0, 4.6]}))], span).length, 1);

// one boat parked above the other (different heights): no hit
assert.deepEqual(physicsErrors([boat('A', () => ({p: [0, 0, 0]})), boat('B', () => ({p: [0, 10, 0]}))], span), []);

// a story contact is allowed
assert.deepEqual(physicsErrors([boat('A', () => ({p: [0, 0, 0]})), boat('B', () => ({p: [5, 0, 0]}))], span, {contacts: [['B', 'A']]}), []);

// grounded: floating 1 m over a flat road is caught, sitting on it is not
const car = (y) => ({name: 'car', size: [4.5, 1.5, 1.8], at: (t) => ({p: [t, y, 0]}), ground: () => 0});
assert.match(physicsErrors([car(1)], span)[0], /car floats 1\.0 m/);
assert.deepEqual(physicsErrors([car(0)], span), []);

// mass: a teleport at 5 s is caught, a gentle start is not
assert.match(physicsErrors([{name: 'van', size: [5, 2, 2], at: (t) => ({p: [t < 5 ? 0 : 20, 0, 0]})}], span)[0], /van jerks/);
assert.deepEqual(physicsErrors([{name: 'van', size: [5, 2, 2], at: (t) => ({p: [0.5 * 2 * t * t, 0, 0]})}], span), []);

// fall: let go from 5 m, lands after sqrt(2h/g) = 1.01 s, bounces under a metre, rests
assert.equal(fall(0, 0, 5), 5);
assert.ok(Math.abs(fall(0.5, 0, 5) - (5 - 0.5 * 9.81 * 0.25)) < 1e-9);
assert.ok(fall(1.2, 0, 5) > 0 && fall(1.2, 0, 5) < 1);
assert.equal(fall(3, 0, 5), 0);

console.log('physics ok');
