const $ = (id) => document.getElementById(id);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* память браузера отключена */ } },
};
const MAX = 99;
let lang = store.get('lang') === 'uz' ? 'uz' : 'ru';
let category = 'all';
let ready = false;
const cart = new Map(); // id товара -> количество
try {
  for (const [id, n] of JSON.parse(store.get('cart') || '[]'))
    if (PRODUCTS.some((p) => p.id === id) && Number.isInteger(n) && n > 0) cart.set(id, Math.min(n, MAX));
} catch { /* повреждённая корзина начинается с нуля */ }

const t = (key) => TEXTS[lang][key];
const money = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0' + t('currency');
const lines = () => PRODUCTS.filter((p) => cart.has(p.id)).map((p) => ({ p, n: cart.get(p.id), sum: p.price * cart.get(p.id) }));
const total = () => lines().reduce((s, l) => s + l.sum, 0);
function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

function setCount(id, n) {
  if (n > 0) cart.set(id, Math.min(n, MAX)); else cart.delete(id);
  store.set('cart', JSON.stringify([...cart]));
  ready = false;
  render();
}
function stepper(p) {
  const n = cart.get(p.id);
  const button = (sign, key, next) => {
    const b = el('button', { type: 'button', textContent: sign, onclick: () => setCount(p.id, next) });
    b.setAttribute('aria-label', `${t(key)}: ${p[lang]}`);
    b.dataset.focus = `${key}-${p.id}`;
    return b;
  };
  return el('div', { className: 'step' }, button('−', 'less', n - 1), el('span', { textContent: n }), button('+', 'more', n + 1));
}
function photo(p, alt) { return el('img', { src: 'img/' + p.photo, alt, width: 1024, height: 1024 }); }

function card(p) {
  const act = el('div', { className: 'act' });
  if (cart.has(p.id)) act.append(stepper(p));
  else {
    const b = el('button', { type: 'button', className: 'add', textContent: t('add'), onclick: () => setCount(p.id, 1) });
    b.setAttribute('aria-label', `${t('add')}: ${p[lang]}`);
    b.dataset.focus = `add-${p.id}`;
    act.append(b);
  }
  return el('li', { className: 'item' }, photo(p, p[lang]), el('h3', { textContent: p[lang] }), el('p', { className: 'price', textContent: money(p.price) }), act);
}
function line({ p, sum }) {
  const del = el('button', { type: 'button', className: 'link', textContent: t('remove'), onclick: () => setCount(p.id, 0) });
  del.setAttribute('aria-label', `${t('remove')}: ${p[lang]}`);
  return el('li', { className: 'line' }, photo(p, ''), el('h3', { textContent: p[lang] }), el('span', { className: 'sum', textContent: money(sum) }), stepper(p), del);
}
function message() {
  return [t('hello'), '', ...lines().map((l, i) => `${i + 1}. ${l.p[lang]} × ${l.n} = ${money(l.sum)}`), '',
    `${t('total')}: ${money(total())}`, '', `${t('name')}: ${$('fName').value.trim()}`, `${t('phone')}: ${$('fPhone').value.trim()}`]
    .join('\n').replace(/\u00a0/g, ' ');
}

function render() {
  // После перерисовки возвращаем фокус на ту же кнопку
  const inCart = $('cart').contains(document.activeElement);
  const focus = document.activeElement?.dataset?.focus;

  document.documentElement.lang = lang;
  document.title = `${SHOP.name}: ${t('title')}`;
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
  $('brand').textContent = $('foot').textContent = SHOP.name;
  $('demo').hidden = !SHOP.demo;
  $('lang').setAttribute('aria-label', t('lang'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('theme').setAttribute('aria-label', t(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('closeCart').setAttribute('aria-label', t('close'));

  const count = [...cart.values()].reduce((a, b) => a + b, 0);
  $('count').textContent = count;
  $('count').hidden = !count;
  $('openCart').setAttribute('aria-label', `${t('cart')}: ${count}`);

  $('filters').replaceChildren(...[{ id: 'all', ru: TEXTS.ru.all, uz: TEXTS.uz.all }, ...CATEGORIES].map((c) => {
    const b = el('button', { type: 'button', textContent: c[lang], onclick: () => { category = c.id; render(); } });
    b.setAttribute('aria-pressed', c.id === category);
    b.dataset.focus = `cat-${c.id}`;
    return b;
  }));
  $('grid').replaceChildren(...PRODUCTS.filter((p) => category === 'all' || p.category === category).map(card));

  $('lines').replaceChildren(...lines().map(line));
  $('total').textContent = money(total());
  $('emptyView').hidden = count > 0;
  $('listView').hidden = !count || ready;
  $('readyView').hidden = !count || !ready;
  $('cartTitle').textContent = t(ready && count ? 'ready' : 'cart');
  $('err').textContent = '';
  if (ready) {
    const text = message();
    $('message').textContent = text;
    $('readyText').textContent = t(SHOP.telegram ? 'readyText' : 'readyDemo');
    $('tgLink').hidden = !SHOP.telegram;
    $('tgLink').href = `https://t.me/${SHOP.telegram}?text=${encodeURIComponent(text)}`;
    $('copy').textContent = t('copy');
  }

  if (focus) {
    const root = inCart ? $('cart') : document;
    const id = focus.split('-')[1];
    (root.querySelector(`[data-focus="${focus}"]`) || root.querySelector(`[data-focus="more-${id}"]`) || root.querySelector(`[data-focus="add-${id}"]`) || (inCart ? $('closeCart') : null))?.focus();
  } else if (inCart && !$('cart').contains(document.activeElement)) $('closeCart').focus();
}

document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('lang', lang); render(); }));
$('theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set('theme', next);
  render();
});
$('openCart').addEventListener('click', () => $('cart').showModal());
$('closeCart').addEventListener('click', () => $('cart').close());
$('cart').addEventListener('click', (e) => { if (e.target === $('cart')) $('cart').close(); });
$('toCatalog').addEventListener('click', () => { $('cart').close(); $('catalog').scrollIntoView(); });
$('back').addEventListener('click', () => { ready = false; render(); });
$('clear').addEventListener('click', () => { cart.clear(); store.set('cart', '[]'); ready = false; render(); });
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('message').textContent); $('copy').textContent = t('copied'); }
  catch { getSelection().selectAllChildren($('message')); }
});
$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const fail = (input, key) => { $('err').textContent = t(key); input.setAttribute('aria-invalid', 'true'); input.focus(); };
  [$('fName'), $('fPhone')].forEach((i) => i.removeAttribute('aria-invalid'));
  if (!$('fName').value.trim()) return fail($('fName'), 'errName');
  const digits = $('fPhone').value.replace(/\D/g, '').length;
  if (digits < 9 || digits > 15) return fail($('fPhone'), 'errPhone');
  ready = true;
  render();
  $('cart').scrollTop = 0;
  if (SHOP.telegram) window.open($('tgLink').href, '_blank', 'noopener');
});
render();
