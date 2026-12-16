// Small, deterministic simulation primitives shared by the playgrounds.
export function makeRng(seed) {
  let state = (Number(seed) >>> 0) || 1;
  return () => {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function normal01(rng) {
  let u = 0, v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function drawPopulationValue(kind, rng) {
  if (kind === 'uniform') return 20 * rng();
  if (kind === 'normal') return 10 + 3.5 * normal01(rng);
  if (kind === 'bimodal') return (rng() < 0.5 ? 6 : 14) + 1.5 * normal01(rng);
  // Exponential waiting time: deliberately skewed to make the CLT visible.
  return -10 * Math.log(Math.max(Number.EPSILON, 1 - rng()));
}

export function summarize(values) {
  if (!values.length) return { mean: 0, sd: 0, sampleSd: 0 };
  let mean = 0, m2 = 0, n = 0;
  for (const x of values) {
    n += 1;
    const delta = x - mean;
    mean += delta / n;
    m2 += delta * (x - mean);
  }
  return { mean, sd: Math.sqrt(m2 / n), sampleSd: n > 1 ? Math.sqrt(m2 / (n - 1)) : 0 };
}

export function sampleIndices(size, n, rng, replacement) {
  const out = new Array(n);
  if (replacement) {
    for (let i = 0; i < n; i += 1) out[i] = Math.floor(rng() * size);
    return out;
  }
  // Floyd's algorithm draws k distinct population indices in O(k) space/time.
  const chosen = new Set();
  for (let j = size - n; j < size; j += 1) {
    const t = Math.floor(rng() * (j + 1));
    const value = chosen.has(t) ? j : t;
    chosen.add(value);
    out[j - (size - n)] = value;
  }
  return out;
}

export function histogram(values, bins, min, max) {
  const counts = new Array(bins).fill(0);
  const span = max - min || 1;
  for (const v of values) {
    const i = Math.max(0, Math.min(bins - 1, Math.floor(((v - min) / span) * bins)));
    counts[i] += 1;
  }
  return counts;
}

export function quantile(sorted, q) {
  if (!sorted.length) return 0;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}
