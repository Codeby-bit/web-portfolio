// Edit the starting quantities and sample rates here.
const packages = [
  ['Reel editing', 4, 1250],
  ['Video shoot', 1, 3500],
  ['Social post design', 5, 500],
  ['YouTube thumbnail', 0, 600]
];
const find = selector => document.querySelector(selector);
const money = value => value.toLocaleString('en-IN', {
  style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2
});
const fields = packages.map(([title, qty, rate]) => {
  const row = document.createElement('div');
  row.className = 'grid';
  row.innerHTML = `<b>${title}</b>
    <input aria-label="${title} quantity" type="number" min="0" max="999" value="${qty}">
    <input aria-label="${title} rate" type="number" min="0" max="999999" value="${rate}">`;
  find('#services').append(row);
  return [title, ...row.querySelectorAll('input')];
});
function number(input) {
  return Math.max(0, Math.min(Number(input.max), Math.floor(Number(input.value) || 0)));
}
function update() {
  find('#name').textContent = find('#client').value.trim() || 'Untitled project';
  const items = find('#items');
  items.replaceChildren();
  let subtotal = 0;
  for (const [title, quantity, rate] of fields) {
    const count = number(quantity);
    if (!count) continue;
    const price = count * number(rate);
    subtotal += price;
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = title + ' × ' + count;
    const amount = document.createElement('span');
    amount.textContent = money(price);
    line.append(amount);
    items.append(line);
  }
  find('#print').disabled = !items.childElementCount;
  if (!items.childElementCount) items.textContent = 'Set a quantity above zero to start.';
  const discount = subtotal * number(find('#discount')) / 100;
  find('#sub').textContent = money(subtotal);
  find('#saving').textContent = '−' + money(discount);
  find('output').textContent = money(subtotal - discount);
}
find('time').textContent = new Date().toLocaleDateString('en-IN', {dateStyle:'medium'});
document.addEventListener('input', update);
document.addEventListener('focusout', event => {
  if (event.target.type === 'number') event.target.value = number(event.target);
  update();
});
find('#reset').onclick = () => {
  document.querySelectorAll('input').forEach(input => input.value = input.defaultValue);
  update();
};
find('#print').onclick = () => window.print();
update();
