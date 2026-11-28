// Views: the HTML strings for the deal list and a single deal. Views never
// fetch anything; they only turn the deals in data.js into markup.

import { deals } from './data.js';

export function discount(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

const VERDICT_LABEL = {
  'new-low': 'New low',
  strong: 'Strong deal',
  routine: 'Routine sale',
  inflated: 'Inflated usual price',
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function card(d) {
  const off = discount(d);
  return `<li class="card">
    <span class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict] || d.verdict}</span>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <div class="meta">${esc(d.store)} · ${esc(d.category)}</div>
    <div class="price-row"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${off}%</span></div>
    <div class="meta">${esc(d.why)}</div>
    <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    <div class="checked">Checked ${esc(d.checked.slice(0, 16).replace('T', ' '))} UTC · ${esc(d.source)}</div>
  </li>`;
}

export function rows(list) {
  if (list.length === 0) return '<p class="empty">No deals match those filters. Try clearing the search or a filter.</p>';
  return `<ul class="deals">${list.map(card).join('')}</ul>`;
}

export function statsLine(list) {
  const avg = list.length ? Math.round(list.reduce((s, d) => s + discount(d), 0) / list.length) : 0;
  const best = list.reduce((b, d) => (discount(d) > discount(b) ? d : b), list[0]);
  return `<p class="stats"><span><b>${list.length}</b> deals of ${deals.length}</span><span>average discount <b>${avg}%</b></span>${best ? `<span>biggest cut <b>-${discount(best)}%</b> ${esc(best.title)}</span>` : ''}</p>`;
}

export function detail(d) {
  const off = discount(d);
  return `<article class="detail">
    <span class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict] || d.verdict}</span>
    <h2>${esc(d.title)}</h2>
    <div class="meta">${esc(d.store)} · ${esc(d.category)}</div>
    <div class="price-row"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${off}% — save ${money(d.was - d.price)}</span></div>
    <dl>
      <dt>Why this verdict</dt><dd>${esc(d.why)}</dd>
      <dt>Checked</dt><dd>${esc(d.checked.slice(0, 16).replace('T', ' '))} UTC</dd>
      <dt>Price read at</dt><dd>${esc(d.source)}</dd>
      <dt>Store link</dt><dd><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.url)}</a></dd>
    </dl>
    <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener">Buy at ${esc(d.store)} ↗</a>
  </article>`;
}

export function missing() {
  return '<p class="empty">That deal is not on the board.</p>';
}
