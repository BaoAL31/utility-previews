const test = require('node:test');
const assert = require('node:assert/strict');
const estimate = require('../tracecost/estimate.js');
const usage = [50000, 40000, 5000];
test('uncached, cache reads and output priced separately per million', () => {
  const result = estimate(usage, [2, .5, 6], 100, 75);
  assert.equal(result.spend, 15);
  assert.equal(result.perSuccess, .2);
});
test('no successes means no finite cost per success, not zero', () => {
  assert.deepEqual(estimate(usage, [0, 0, 0], 10, 0), { spend: 0, perSuccess: null });
});
test('cheaper tokens may be more expensive per completed job', () => {
  assert.ok(estimate(usage, [1,1,1], 50, 10).perSuccess > estimate(usage, [2,2,2], 50, 50).perSuccess);
});
test('reject invalid input instead of presenting a false ranking', () => {
  for (const bad of [[usage,[1,-1,0],1,1], [usage,[0,0,0],1,2], [[.2,0,0],[1,1,1],1,1], [usage,[0,0,Infinity],1,1], [usage,[1,1,1],0,0]]) assert.throws(() => estimate(...bad));
});
