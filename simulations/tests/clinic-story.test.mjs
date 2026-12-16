import test from 'node:test';
import assert from 'node:assert/strict';
import {casePrevalence,protocols,clinicPosterior,simulateClinic} from '../02-probability/clinic.js';

test('clinic simulations replay the same patient flow for the same seed',()=>{
  const options={seed:204207,prevalence:casePrevalence.rare,protocol:'balanced',size:2000};
  assert.deepEqual(simulateClinic(options),simulateClinic(options));
});
test('every generated patient appears in exactly one cell of the confusion table',()=>{
  const result=simulateClinic({seed:9,prevalence:casePrevalence.outbreak,protocol:'specific',size:1000});
  assert.equal(result.tp+result.fp+result.fn+result.tn,1000);
  assert.equal(result.records.length,1000);
});
test('same protocol has a different positive predictive value when prevalence changes',()=>{
  const {sensitivity,specificity}=protocols.balanced;
  const rare=clinicPosterior(casePrevalence.rare,sensitivity,specificity);
  const outbreak=clinicPosterior(casePrevalence.outbreak,sensitivity,specificity);
  assert.ok(rare<.1);
  assert.ok(outbreak>rare*4);
});
test('high-specificity test sharply reduces false positives in a rare-condition story',()=>{
  const base={seed:314,prevalence:casePrevalence.rare,size:100000};
  const routine=simulateClinic({...base,protocol:'balanced'});
  const confirm=simulateClinic({...base,protocol:'specific'});
  assert.ok(confirm.fp<routine.fp*.2);
});
