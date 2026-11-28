// Bargain Board: search, filter by category/store/discount, sort, and a page
// per deal on hash routes. Everything runs from local files; no network.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { detail, discount, missing, rows, statsLine } from './views.js';

const app = document.getElementById('app');

function unique(field) {
  return [...new Set(deals.map((d) => d[field]))].sort();
}

function controls(state) {
  const cats = unique('category');
  const stores = unique('store');
  const opt = (list, value) => list.map((v) => `<option${v === value ? ' selected' : ''}>${v}</option>`).join('');
  return `<div class="controls">
    <input id="q" type="search" placeholder="Search deals — try “headphones” or “LEGO”" value="${state.q}" aria-label="Search deals">
    <select id="cat" aria-label="Category"><option value="">All categories</option>${opt(cats, state.category)}</select>
    <select id="store" aria-label="Store"><option value="">All stores</option>${opt(stores, state.store)}</select>
    <select id="minoff" aria-label="Minimum discount">
      <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
      <option value="30"${state.minOff === 30 ? ' selected' : ''}>30% off or more</option>
      <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
      <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
    </select>
    <select id="sort" aria-label="Sort">
      <option value="off"${state.sort === 'off' ? ' selected' : ''}>Biggest discount first</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option>
      <option value="verdict"${state.sort === 'verdict' ? ' selected' : ''}>Best verdict first</option>
    </select>
  </div>`;
}

const VERDICT_RANK = { 'new-low': 0, strong: 1, routine: 2, inflated: 3 };

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (discount(d) < state.minOff) return false;
    if (q && !(d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'price') list = [...list].sort((a, b) => a.price - b.price);
  else if (state.sort === 'verdict') list = [...list].sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discount(b) - discount(a));
  else list = [...list].sort((a, b) => discount(b) - discount(a));
  return list;
}

function renderList(state) {
  app.innerHTML = controls(state) + '<div id="stats"></div><div id="list"></div>';
  const redraw = () => {
    const list = applyFilters(state);
    document.getElementById('stats').innerHTML = statsLine(list);
    document.getElementById('list').innerHTML = rows(list);
  };
  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; redraw(); });
  document.getElementById('cat').addEventListener('change', (e) => { state.category = e.target.value; redraw(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; redraw(); });
  document.getElementById('minoff').addEventListener('change', (e) => { state.minOff = Number(e.target.value); redraw(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; redraw(); });
  redraw();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  const search = location.hash.match(/^#\/search\/(.+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Board`;
    app.innerHTML = `<a class="back" href="#/">← Back to all deals</a>` + (found ? detail(found) : missing());
  } else if (search) {
    document.title = `Search: ${decodeURIComponent(search[1])} | Bargain Board`;
    renderList({ q: decodeURIComponent(search[1]), category: '', store: '', minOff: 0, sort: 'off' });
  } else {
    document.title = 'Bargain Board — Black Friday Deal Finder';
    renderList({ q: '', category: '', store: '', minOff: 0, sort: 'off' });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
