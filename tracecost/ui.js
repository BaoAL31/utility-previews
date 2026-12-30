'use strict';
const form = document.querySelector('form');
const byId = id => document.getElementById(id);
const value = id => byId(id).valueAsNumber;
const models = ['A', 'B'];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 8 });
const money = n => n > 0 && n < 1e-8 ? '<$0.00000001' : usd.format(n);
for (const id of models) {
  const defaults = id === 'A' ? [0.1, 0.01, 0.5, 48] : [0.15, 0.02, 0.65, 94];
  const fields = ['Input', 'Cache read', 'Output', 'Successes'].map((label, i) =>
    `<label>${label}<input type="number" id="${id}${i}" min="0" step="${i === 3 ? 1 : 'any'}" required value="${defaults[i]}"></label>`);
  byId('models').insertAdjacentHTML('beforeend', `<div class="card"><fieldset><legend>Model ${id}</legend><div class="pair">${fields.join('')}</div><output id="result${id}"></output></fieldset></div>`);
}
function render() {
  const attempts = value('attempts');
  for (const id of models) {
    byId(id + '3').max = String(attempts);
    byId('result' + id).textContent = '';
  }
  byId('detail').textContent = '';
  let results;
  try {
    results = models.map(id => estimate(['input', 'cached', 'output'].map(value),
      [0,1,2].map(i => value(id+i)), attempts, value(id+'3')));
  } catch {
    byId('winner').textContent = 'Check your inputs. Successes cannot exceed attempts.';
    return;
  }
  results.forEach(({spend, perSuccess}, i) => {
    byId('result' + models[i]).textContent = `${money(spend)} total · ` +
      (perSuccess === null ? 'No successes' : `${money(perSuccess)} per success`);
  });
  const [a,b] = results.map(r => r.perSuccess);
  if (a === null || b === null) byId('winner').textContent = 'Both models need a success to compare costs.';
  else if (money(a) === money(b)) byId('winner').textContent = 'Same cost per success at this precision.';
  else {
    const pct = (1 - Math.min(a,b) / Math.max(a,b)) * 100;
    byId('winner').textContent = `Model ${a < b ? 'A' : 'B'} costs ${pct < .1 ? '<0.1' : pct.toFixed(1)}% less per success.`;
    byId('detail').textContent = 'Total spend ÷ successful tasks, including the cost of failed attempts.';
  }
}
form.oninput = render;
form.onreset = () => requestAnimationFrame(render);
form.onsubmit = e => e.preventDefault();
render();
