import test from 'node:test';
import assert from 'node:assert/strict';
import {simulateRCTs} from '../shared/rct.js';

test('randomized two-arm trial streams reproduce with the same seed',()=>{
  const a=simulateRCTs({seed:927,participantsPerArm:35,effect:.4,runs:300});
  assert.deepEqual(a,simulateRCTs({seed:927,n:35,participantsPerArm:35,effect:.4,runs:300}));
});
test('under the null, the two-arm randomized test is calibrated near alpha',()=>{
  const x=simulateRCTs({seed:927,participantsPerArm:40,effect:0,alpha:.05,runs:10000});
  assert.ok(x.typeIInterval[0]<=.05&&x.typeIInterval[1]>=.05);
});
test('a real effect increases trial power over no effect',()=>{
  const base={seed:611,participantsPerArm:45,alpha:.05,runs:2500};
  const noEffect=simulateRCTs({...base,effect:0}),help=simulateRCTs({...base,effect:.65});
  assert.ok(help.power>noEffect.power+.2);
});
