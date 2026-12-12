'use strict';
/**
 * Same-named big things must not share one coordinate. The build's name
 * lookups (Wikivoyage marker, OSM feature) used to hand every Big Apple in a
 * state the first match found, and the generous state boxes let a Victorian
 * row pick up a feature in NSW.
 */

const { test, eq } = require('./run');
const { nearOwnTown } = require('../src/build');

const batlow = { name: 'Big Apple', coords: { lat: -35.489835, lng: 148.154025 } };
const yerrinbool = { name: 'Big Apple', coords: { lat: -34.348504, lng: 150.554299 } };
const cands = [yerrinbool, batlow];

test('a unique name keeps every candidate, as before', () => {
  eq(nearOwnTown(cands, null, false), cands);
});

test('a shared name keeps only the candidate near its own town', () => {
  const batlowTown = { lat: -35.5167, lng: 148.15 };
  eq(nearOwnTown(cands, batlowTown, true), [batlow]);
});

test('a shared name far from every candidate gets none (Bacchus Marsh is not Batlow)', () => {
  const bacchusMarsh = { lat: -37.6747, lng: 144.4381 };
  eq(nearOwnTown(cands, bacchusMarsh, true), []);
});

test('a shared name with no town point gets none rather than a guess', () => {
  eq(nearOwnTown(cands, null, true), []);
});
