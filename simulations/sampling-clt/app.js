import { makeRng, drawPopulationValue, summarize, sampleIndices, histogram, quantile } from '../shared/core.js';

const $ = (id) => document.getElementById(id);
const ui = {
  population: $('population'), sampleSize: $('sampleSize'), replications: $('replications'), replacement: $('replacement'), seed: $('seed'),
  sampleSizeOut: $('sampleSizeOut'), replicationsOut: $('replicationsOut'), scenarioHint: $('scenarioHint'), populationTitle: $('populationTitle'), populationCaption: $('populationCaption'),
  populationChart: $('populationChart'), meansChart: $('meansChart'), populationTooltip: $('populationTooltip'), populationMeanMetric: $('populationMeanMetric'), seMetric: $('seMetric'), seDetail: $('seDetail'), empiricalSeMetric: $('empiricalSeMetric'), coverageMetric: $('coverageMetric'),
  lastMean: $('lastMean'), lastMeanUnit: $('lastMeanUnit'), sampleEquation: $('sampleEquation'), sampleTray: $('sampleTray'), drawStatus: $('drawStatus'), progressBar: $('progressBar'), progressText: $('progressText'), noRuns: $('noRuns'), saveComparison: $('saveComparison'), comparisonBody: $('comparisonBody'),
  insightTitle: $('insightTitle'), insightText: $('insightText'), mathChip: $('mathChip'), meansMin: $('meansMin'), meansMax: $('meansMax'), meansAxisLabel: $('meansAxisLabel'), populationMin: $('populationMin'), populationMax: $('populationMax'), populationAxisLabel: $('populationAxisLabel'), populationCount: $('populationCount'), populationTooltip: $('populationTooltip'), drawOne: $('drawOne'), runBatch: $('runBatch'),
};

const SIZE = 24000;
const BIN_COUNT = 42;
const labels = {
  exponential: { short: 'Exponential waits', title: 'The queue · individual waits', hint: 'Most customers wait briefly; a few wait much longer. The population has a long right tail.', caption: 'Each mark is a customer’s actual waiting time. The display trims the lowest and highest 0.5% for readability; tail values still count in every calculation.', unit: 'minutes' },
  uniform: { short: 'Uniform process', title: 'Packaging line · fill deviations', hint: 'Values across the range are equally likely. No centre is more common than another.', caption: 'A flat population is a useful contrast: sample means may look more bell-shaped even though individual values are not. Display trims the outer 0.5% at either end.', unit: 'units' },
  normal: { short: 'Normal process', title: 'Sensor bench · measurement error', hint: 'Small errors are common; large errors are rare and symmetric around the target.', caption: 'The source population is already bell-shaped. Its sample means stay normal even at small n. Display trims the outer 0.5% at either end.', unit: 'units' },
  bimodal: { short: 'Two-shift process', title: 'Factory floor · two machine shifts', hint: 'Two production shifts run at different settings. Individual readings cluster around two centres.', caption: 'A two-peaked population is deliberately non-normal. Averaging draws from both shifts smooths those peaks. Display trims the outer 0.5% at either end.', unit: 'units' },
};

let population = [];
let populationSorted = [];
let popStats = { mean: 0, sd: 0 };
let sampleRng = makeRng(1);
let populationKind = '';
let populationSeed = '';
let results = [];
let drawCount = 0;
let lastSample = [];
let lastSampleMean = null;
let busy = false;
let currentProgress = 0;
let snapshots = [];
let activeConfig = null;
let displayMin = 0;
let displayMax = 1;
let resizeObserver;

function currentSeed() {
  const parsed = Number.parseInt(ui.seed.value, 10);
  return Number.isFinite(parsed) ? (parsed >>> 0) || 1 : 1;
}
function makePopulation(kind, seed) {
  const rng = makeRng(seed ^ 0x6d2b79f5);
  population = new Array(SIZE);
  for (let i = 0; i < SIZE; i += 1) population[i] = drawPopulationValue(kind, rng);
  populationSorted = [...population].sort((a, b) => a - b);
  popStats = summarize(population);
  displayMin = quantile(populationSorted, 0.005);
  displayMax = Math.max(displayMin + 1e-9, quantile(populationSorted, 0.995));
  populationKind = kind;
  populationSeed = String(seed);
  renderPopulation();
  updateMetrics();
}
function configKey() { return [ui.population.value, ui.sampleSize.value, ui.replacement.checked ? 'r' : 'nr', currentSeed()].join('|'); }
function configure({ forcePopulation = false, clear = true } = {}) {
  const seed = currentSeed();
  if (forcePopulation || populationKind !== ui.population.value || populationSeed !== String(seed)) makePopulation(ui.population.value, seed);
  if (clear) {
    results = []; drawCount = 0; lastSample = []; lastSampleMean = null; currentProgress = 0;
    activeConfig = { key: configKey(), kind: ui.population.value, n: Number(ui.sampleSize.value), replacement: ui.replacement.checked, seed };
    sampleRng = makeRng(seed ^ 0xa511e9b3);
    renderTray(); renderMeans(); updateMetrics(); updateProgress(); setStatus('READY TO DRAW', false);
  }
  updateControlsText(); updateLessonCopy();
}
function updateControlsText() {
  ui.sampleSizeOut.value = `n = ${ui.sampleSize.value}`;
  ui.replicationsOut.value = `${ui.replications.value} runs`;
  const meta = labels[ui.population.value];
  ui.scenarioHint.textContent = meta.hint;
  ui.populationTitle.textContent = meta.title;
  ui.populationCaption.textContent = meta.caption;
  ui.populationCount.textContent = `N = ${SIZE.toLocaleString()} SIMULATED UNITS`;
  ui.populationMin.textContent = `${displayMin.toFixed(1)}`;
  ui.populationMax.textContent = `${displayMax.toFixed(1)}+`;
  ui.populationAxisLabel.textContent = ui.population.value === 'exponential' ? 'INDIVIDUAL WAIT · MINUTES' : 'INDIVIDUAL MEASUREMENT · UNITS';
  ui.meansAxisLabel.textContent = ui.population.value === 'exponential' ? 'SAMPLE MEAN · MINUTES' : 'SAMPLE MEAN · UNITS';
  $('lastMeanUnit').textContent = meta.unit;
}
function updateLessonCopy() {
  const n = Number(ui.sampleSize.value);
  if (n <= 1) {
    ui.insightTitle.textContent = 'At n = 1, you are still looking at individuals.';
    ui.insightText.textContent = 'The “sample mean” is just one customer’s wait. It inherits the population’s shape and spread. Increase n to start averaging away the extremes.';
  } else if (n < 10) {
    ui.insightTitle.textContent = 'A few observations begin to smooth the tail.';
    ui.insightText.textContent = 'Long waits still matter, but they are averaged with several shorter waits. Repeat enough times to see where sample means collect.';
  } else if (n < 30) {
    ui.insightTitle.textContent = 'The averages are becoming more orderly.';
    ui.insightText.textContent = 'The source remains skewed. What changes is the distribution of averages: more draws cluster near the population mean and extreme sample means become less common.';
  } else {
    ui.insightTitle.textContent = 'The Central Limit Theorem is becoming visible.';
    ui.insightText.textContent = 'Even though individual waits are right-skewed, means of larger independent samples are more nearly normal. The distribution narrows at the rate σ / √n.';
  }
  ui.mathChip.textContent = ui.replacement.checked && n >= SIZE ? 'SE(x̄) = σ / √n' : ui.replacement.checked ? 'SE(x̄) = σ / √n' : 'SE(x̄) = (σ / √n) × finite-population correction';
}
function getTheoreticalSE() {
  const n = Number(activeConfig?.n ?? ui.sampleSize.value);
  let se = popStats.sd / Math.sqrt(n);
  const replacement = activeConfig?.replacement ?? ui.replacement.checked;
  if (!replacement && n < SIZE) se *= Math.sqrt((SIZE - n) / (SIZE - 1));
  return se;
}
function actualSample() {
  const n = Number(activeConfig?.n ?? ui.sampleSize.value);
  const replacement = activeConfig?.replacement ?? ui.replacement.checked;
  const idx = sampleIndices(SIZE, n, sampleRng, replacement);
  return idx.map((i) => population[i]);
}
function addSample(values) {
  const stats = summarize(values);
  results.push(stats.mean);
  drawCount += 1;
  lastSample = values;
  lastSampleMean = stats.mean;
}
function setStatus(text, isRunning) {
  ui.drawStatus.innerHTML = `<span></span> ${text}`;
  ui.drawStatus.classList.toggle('running', isRunning);
}
function renderTray() {
  if (!lastSample.length) {
    ui.sampleTray.innerHTML = '<div class="empty-tray">Press <b>Draw one sample</b> to pull real customers from the population.</div>';
    ui.lastMean.textContent = '—'; ui.sampleEquation.textContent = 'x̄ = (wait₁ + wait₂ + ··· + waitₙ) / n';
    return;
  }
  const show = lastSample.slice(0, 8);
  ui.sampleTray.innerHTML = show.map((x, i) => `<div class="sample-card" style="--i:${i}"><b>${x.toFixed(1)}</b><small>${labels[activeConfig.kind].unit}</small></div>`).join('') + (lastSample.length > 8 ? `<div class="sample-more">+${lastSample.length - 8} more</div>` : '');
  ui.lastMean.textContent = lastSampleMean.toFixed(2);
  ui.sampleEquation.textContent = `x̄ = mean of ${activeConfig.n} actual ${activeConfig.kind === 'exponential' ? 'customer waits' : 'observations'}`;
}
function updateProgress() {
  ui.progressText.textContent = `${drawCount.toLocaleString()} sample${drawCount === 1 ? '' : 's'} drawn`;
  ui.progressBar.style.width = `${currentProgress}%`;
}
function updateMetrics() {
  const n = Number(activeConfig?.n ?? ui.sampleSize.value);
  const theoretical = getTheoreticalSE();
  const m = summarize(results);
  const within2 = results.length ? results.filter((x) => Math.abs(x - popStats.mean) <= 2 * theoretical).length / results.length : null;
  ui.populationMeanMetric.textContent = `${popStats.mean.toFixed(2)} ${labels[ui.population.value].unit}`;
  ui.seMetric.textContent = theoretical.toFixed(3);
  ui.seDetail.textContent = activeConfig?.replacement === false ? 'includes finite-population correction' : `σ / √${n} · measured population SD`;
  ui.empiricalSeMetric.textContent = results.length > 1 ? m.sampleSd.toFixed(3) : '—';
  ui.coverageMetric.textContent = within2 === null ? '—' : `${(within2 * 100).toFixed(1)}%`;
  ui.saveComparison.disabled = results.length === 0 || busy;
}
function fitCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width * dpr));
  const h = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: rect.width, h: rect.height };
}
function drawAxes(ctx, w, h, pad, ticks, formatter) {
  ctx.strokeStyle = '#20342d'; ctx.lineWidth = 1;
  ctx.fillStyle = '#63766c'; ctx.font = '9px DM Mono, monospace';
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = h - pad.b - t.y * (h - pad.t - pad.b);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(formatter(t.value), pad.l - 7, y);
  }
}
function renderPopulation() {
  if (!population.length) return;
  const { ctx, w, h } = fitCanvas(ui.populationChart);
  const pad = { l: 42, r: 10, t: 8, b: 16 };
  const counts = histogram(population, 52, displayMin, displayMax);
  const maxCount = Math.max(...counts);
  drawAxes(ctx, w, h, pad, [0, .5, 1].map((f) => ({ y: f, value: Math.round(maxCount * f) })), (v) => String(v));
  const chartW = w - pad.l - pad.r, chartH = h - pad.t - pad.b;
  const barW = chartW / counts.length;
  counts.forEach((count, i) => {
    const bh = count / maxCount * chartH;
    const grad = ctx.createLinearGradient(0, h - pad.b - bh, 0, h - pad.b);
    grad.addColorStop(0, '#41c995'); grad.addColorStop(1, '#1e775b');
    ctx.fillStyle = grad;
    ctx.fillRect(pad.l + i * barW + 1, h - pad.b - bh, Math.max(1, barW - 2), bh);
  });
  // A deliberately labeled mean marker grounds the random population in its actual parameter.
  const meanX = pad.l + Math.max(0, Math.min(1, (popStats.mean - displayMin) / (displayMax - displayMin))) * chartW;
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#f4b66b'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(meanX, pad.t); ctx.lineTo(meanX, h - pad.b); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#f4b66b'; ctx.font = '9px DM Mono, monospace'; ctx.textAlign = meanX > w - 65 ? 'right' : 'left';
  ctx.fillText('μ population', meanX + (meanX > w - 65 ? -5 : 5), pad.t + 8);
}
function renderMeans() {
  const { ctx, w, h } = fitCanvas(ui.meansChart);
  const pad = { l: 46, r: 14, t: 12, b: 16 };
  if (!results.length) {
    drawAxes(ctx, w, h, pad, [{ y: 0, value: 0 }, { y: .5, value: 0 }, { y: 1, value: 0 }], (v) => String(v));
    ui.noRuns.hidden = false; ui.meansMin.textContent = '—'; ui.meansMax.textContent = '—'; return;
  }
  ui.noRuns.hidden = true;
  const se = Math.max(getTheoreticalSE(), 0.001);
  const lowObs = Math.min(...results), highObs = Math.max(...results);
  const xMin = Math.min(lowObs, popStats.mean - 4 * se);
  const xMax = Math.max(highObs, popStats.mean + 4 * se);
  const span = (xMax - xMin) || 1;
  const margin = span * 0.035;
  const min = xMin - margin, max = xMax + margin;
  const counts = histogram(results, BIN_COUNT, min, max);
  const chartW = w - pad.l - pad.r, chartH = h - pad.t - pad.b;
  const binWidth = (max - min) / BIN_COUNT;
  const maxEmp = Math.max(...counts);
  const curve = [];
  for (let i = 0; i <= 100; i += 1) {
    const x = min + (max - min) * i / 100;
    const z = (x - popStats.mean) / se;
    const y = results.length * binWidth * Math.exp(-.5 * z * z) / (se * Math.sqrt(2 * Math.PI));
    curve.push({ x, y });
  }
  const maxTheory = Math.max(...curve.map((p) => p.y));
  const yMax = Math.max(maxEmp, maxTheory) * 1.16 || 1;
  drawAxes(ctx, w, h, pad, [0, .5, 1].map((f) => ({ y: f, value: Math.round(yMax * f) })), (v) => String(v));
  const px = (x) => pad.l + (x - min) / (max - min) * chartW;
  const py = (y) => h - pad.b - y / yMax * chartH;
  const barW = chartW / BIN_COUNT;
  counts.forEach((count, i) => {
    const bh = count / yMax * chartH;
    ctx.fillStyle = '#44d59b';
    ctx.globalAlpha = .82;
    ctx.fillRect(pad.l + i * barW + 1, h - pad.b - bh, Math.max(1, barW - 2), bh);
  }); ctx.globalAlpha = 1;
  // The normal curve is a reference only; the histogram always comes from actual simulated sample means.
  ctx.beginPath(); ctx.strokeStyle = '#b9a7ff'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  curve.forEach((p, i) => { if (i === 0) ctx.moveTo(px(p.x), py(p.y)); else ctx.lineTo(px(p.x), py(p.y)); });
  ctx.stroke(); ctx.setLineDash([]);
  const meanX = px(popStats.mean);
  ctx.strokeStyle = '#f4b66b'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
  ctx.beginPath(); ctx.moveTo(meanX, pad.t); ctx.lineTo(meanX, h - pad.b); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#f4b66b'; ctx.font = '9px DM Mono, monospace'; ctx.textAlign = meanX > w - 75 ? 'right' : 'left'; ctx.textBaseline = 'top';
  ctx.fillText('μ', meanX + (meanX > w - 75 ? -4 : 4), pad.t + 2);
  ui.meansMin.textContent = min.toFixed(1); ui.meansMax.textContent = max.toFixed(1);
}
function renderComparisonTable() {
  if (!snapshots.length) {
    ui.comparisonBody.innerHTML = '<tr class="comparison-empty"><td colspan="7">Your saved experiments will appear here.</td></tr>'; return;
  }
  ui.comparisonBody.innerHTML = snapshots.map((s, i) => `<tr><td><span style="color:${i % 2 ? '#b7a3ff' : '#66e2a4'}">${String(i + 1).padStart(2, '0')}</span></td><td>${labels[s.kind].short}</td><td>${s.n}</td><td>${s.runs.toLocaleString()}</td><td>${s.mean.toFixed(2)}</td><td>${s.empirical.toFixed(3)}</td><td>${s.theory.toFixed(3)}</td></tr>`).join('');
}
function drawOne() {
  if (busy) return;
  if (configKey() !== activeConfig?.key) configure({ clear: true });
  addSample(actualSample());
  currentProgress = 100;
  renderTray(); renderMeans(); updateMetrics(); updateProgress();
  setStatus('SAMPLE DRAWN', false);
}
function runBatch() {
  if (busy) return;
  if (configKey() !== activeConfig?.key) configure({ clear: true });
  busy = true; ui.drawOne.disabled = true; ui.runBatch.disabled = true; ui.saveComparison.disabled = true;
  setStatus('DRAWING SAMPLES…', true);
  const target = Math.min(Number(ui.replications.value), 800, 10000 - results.length);
  if (target <= 0) { setStatus('10,000-SAMPLE DISPLAY LIMIT REACHED', false); return; }
  let done = 0;
  const step = () => {
    const stop = Math.min(done + 24, target);
    while (done < stop) { addSample(actualSample()); done += 1; }
    currentProgress = done / target * 100;
    ui.progressBar.style.width = `${currentProgress}%`;
    ui.progressText.textContent = `${done.toLocaleString()} / ${target.toLocaleString()} samples in this batch`;
    if (done < target) requestAnimationFrame(step);
    else {
      busy = false; ui.drawOne.disabled = false; ui.runBatch.disabled = false;
      setStatus('EXPERIMENT COMPLETE', false);
      renderTray(); renderMeans(); updateMetrics(); updateProgress();
    }
  };
  requestAnimationFrame(step);
}
function saveSnapshot() {
  if (!results.length || !activeConfig) return;
  const stats = summarize(results);
  snapshots.unshift({ kind: activeConfig.kind, n: activeConfig.n, runs: results.length, mean: stats.mean, empirical: stats.sampleSd, theory: getTheoreticalSE() });
  snapshots = snapshots.slice(0, 6);
  renderComparisonTable();
}
function setNewSeed() { ui.seed.value = String(Math.floor(Math.random() * 900000000) + 100000000); configure({ forcePopulation: true, clear: true }); }

ui.population.addEventListener('change', () => configure({ forcePopulation: true, clear: true }));
ui.sampleSize.addEventListener('input', updateControlsText);
ui.sampleSize.addEventListener('change', () => configure({ clear: true }));
ui.replications.addEventListener('input', updateControlsText);
ui.replacement.addEventListener('change', () => configure({ clear: true }));
ui.seed.addEventListener('change', () => configure({ forcePopulation: true, clear: true }));
$('newSeed').addEventListener('click', setNewSeed);
$('drawOne').addEventListener('click', drawOne);
$('runBatch').addEventListener('click', runBatch);
$('reset').addEventListener('click', () => configure({ forcePopulation: true, clear: true }));
ui.saveComparison.addEventListener('click', saveSnapshot);

resizeObserver = new ResizeObserver(() => { renderPopulation(); renderMeans(); });
resizeObserver.observe(ui.populationChart.parentElement);
resizeObserver.observe(ui.meansChart.parentElement);
configure({ forcePopulation: true, clear: true });
renderComparisonTable();
