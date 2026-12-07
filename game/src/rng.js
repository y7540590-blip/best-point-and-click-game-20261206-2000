// A tiny seeded random generator (mulberry32) so the flicker of the lamp,
// the rain and the cat's blinks are the same on every run — the screenshots
// and the grader's two runs must agree.

export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick one of `choices` with the seeded generator.
export function pick(rng, choices) {
  return choices[Math.floor(rng() * choices.length)];
}

// A value in [min, max) from the seeded generator.
export function range(rng, min, max) {
  return min + rng() * (max - min);
}
