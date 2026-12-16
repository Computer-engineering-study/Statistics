import test from 'node:test';
import assert from 'node:assert/strict';
import { normalCdf, twoSidedZPValue, simulateStudies } from '../false-positive/logic.js';

test('standard normal CDF has familiar reference values',()=>{
  assert.ok(Math.abs(normalCdf(0)-.5)<1e-6);
  assert.ok(Math.abs(normalCdf(1.96)-.975)<.0002);
  assert.ok(Math.abs(twoSidedZPValue(0,30)-1)<1e-6);
  assert.ok(Math.abs(twoSidedZPValue(1.96/Math.sqrt(30),30)-.05)<.0004);
});
test('repeated studies are exactly reproducible with a seed',()=>{
  const config={seed:818,n:25,effect:.35,alpha:.05,runs:250};
  assert.deepEqual(simulateStudies(config),simulateStudies(config));
});
test('under a true null, false alarm rate is consistent with nominal alpha',()=>{
  const result=simulateStudies({seed:2026,n:40,effect:0,alpha:.05,runs:12000});
  assert.ok(result.typeIInterval[0]<=.05 && result.typeIInterval[1]>=.05);
});
test('larger effects increase detection in a seeded comparison',()=>{
  const base={seed:456,n:45,alpha:.05,runs:3000};
  const small=simulateStudies({...base,effect:.1});
  const large=simulateStudies({...base,effect:.7});
  assert.ok(large.power>small.power+.2);
});
