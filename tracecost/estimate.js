'use strict';
function estimate(usage, rates, attempts, successes) {
  const count = n => Number.isSafeInteger(n) && n >= 0;
  if (usage.length !== 3 || !usage.every(count) || rates.length !== 3 ||
      !rates.every(n => Number.isFinite(n) && n >= 0) || !count(attempts) ||
      !attempts || !count(successes) || successes > attempts) throw RangeError('Invalid workload');
  const spend = usage.reduce((total, tokens, i) => total + tokens * rates[i], 0) * attempts / 1e6;
  if (!Number.isFinite(spend)) throw RangeError('Cost exceeds numeric range');
  return { spend, perSuccess: successes === 0 ? null : spend / successes };
}
if (typeof module !== 'undefined') module.exports = estimate;
