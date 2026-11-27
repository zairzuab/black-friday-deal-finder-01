import { deals, discount, money } from './data.js';
import { productArt } from './art.js';

export const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
export const checkLabel = '27 Nov 2026 · 18:48 UTC';
export function verdictClass(deal) {
  return ['Compare first', 'Routine sale'].includes(deal.verdict) ? 'caution' : deal.verdict === 'Reported lowest' ? 'lowest' : '';
}
export function saveButton(deal, saved) {
  const active = saved.has(deal.id);
  return `<button class="save ${active ? 'is-saved' : ''}" data-save="${deal.id}" aria-pressed="${active}" aria-label="${active ? 'Unsave' : 'Save'} ${escape(deal.name)}">${active ? '♥' : '♡'}</button>`;
}
export function dealCard(deal, saved) {
  return `<article class="deal-card" data-deal="${deal.id}">
    <div class="art-panel ${deal.color}"><a href="#/deal/${deal.id}" aria-label="View ${escape(deal.name)}">${productArt(deal.art)}</a><span class="discount">−${discount(deal)}%</span>${saveButton(deal, saved)}</div>
    <div class="card-body"><div class="card-meta"><span>${escape(deal.store)}</span><span>${escape(deal.category)}</span></div>
    <h3><a href="#/deal/${deal.id}">${escape(deal.name)}</a></h3>
    <div class="price-line"><strong>${money(deal.price)}</strong><del>${money(deal.was)}</del><span>Save ${money(deal.was - deal.price)}</span></div>
    <div class="verdict ${verdictClass(deal)}">${deal.verdict === 'Reported lowest' ? '↘' : verdictClass(deal) === 'caution' ? '◷' : '✓'} ${deal.verdict}</div>
    <div class="card-proof"><span>Checked ${checkLabel}</span><a href="${deal.sourceUrl}" target="_blank" rel="noopener noreferrer">Price read: WIRED ↗</a></div>
    <div class="card-links"><a href="#/deal/${deal.id}">Deal & evidence <span>→</span></a><a href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer" aria-label="Shop ${escape(deal.name)} at ${escape(deal.store)}">Store ↗</a></div></div>
  </article>`;
}
export function listShell(state) {
  const categories = [...new Set(deals.map(deal => deal.category))].sort();
  const stores = [...new Set(deals.map(deal => deal.store))].sort();
  return `<section class="intro"><div><p class="eyebrow"><span class="status-dot"></span> THE CONSIDERED BLACK FRIDAY EDIT</p><h1>Good deals.<br class="phone-break"> <em>No guesswork.</em></h1><p>Fewer tabs. Less noise. Real prices, named sources, and a little perspective.</p></div><div class="intro-stamp"><strong>${deals.length}</strong><span>source-checked finds<br>across ${stores.length} stores</span><span class="stamp-arrow">↙</span></div></section>
  <div class="snapshot"><span>✓ <b>Every find has a receipt.</b> Checked ${checkLabel}</span><button data-method>What “checked” means ↗</button></div>
  <section class="discovery" aria-label="Find deals"><aside class="filter-panel"><div class="filter-title"><h2>Make it your edit</h2><button data-reset>Reset</button></div>
    <label class="select-label" for="category">CATEGORY</label><select id="category"><option value="">All categories</option>${categories.map(category => `<option ${state.category === category ? 'selected' : ''}>${escape(category)}</option>`).join('')}</select>
    <label class="select-label" for="store">STORE</label><select id="store"><option value="">All stores</option>${stores.map(store => `<option ${state.store === store ? 'selected' : ''}>${escape(store)}</option>`).join('')}</select>
    <label class="select-label" for="discount">MINIMUM SAVING</label><select id="discount">${[[0,'Any discount'],[20,'20% or more'],[30,'30% or more'],[40,'40% or more']].map(([value,label])=>`<option value="${value}" ${Number(state.discount) === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
    <label class="checkbox"><input id="budget" type="checkbox" ${state.budget ? 'checked' : ''}><span>Under $100</span></label>
    <label class="checkbox"><input id="lows" type="checkbox" ${state.lows ? 'checked' : ''}><span>Reported lows only</span></label>
    <div class="sidebar-note"><span>↗</span><h3>A sale isn’t always a steal.</h3><p>We flag routine prices and cheaper alternatives. A big percentage isn’t the whole story.</p><button data-method>Our price-check notes →</button></div>
  </aside><div class="results"><div class="search-row"><label class="search-box"><span aria-hidden="true">⌕</span><input id="search" type="search" value="${escape(state.query)}" placeholder="Search a product, brand, or store…" aria-label="Search deals"><kbd>/</kbd></label><label class="sort-label"><span>Sort by</span><select id="sort">${[['recommended','Our picks'],['discount','Biggest discount'],['price-low','Price: low to high'],['price-high','Price: high to low']].map(([value,label])=>`<option value="${value}" ${state.sort === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label></div>
    <div class="results-heading"><h2 id="result-title">The good stuff</h2><span id="result-count" aria-live="polite"></span></div><div id="active-filters"></div><div id="deal-grid" class="deal-grid"></div>
    <p class="results-footnote">USD · “Was” = source’s comparison price · Savings rounded · Original illustrative sketches</p>
  </div></section>`;
}
export function detailPage(deal, saved) {
  return `<div class="detail-wrap"><a href="#/" class="back-link">← Back to the edit</a><div class="detail-grid"><div class="detail-visual ${deal.color}"><span class="detail-category">${escape(deal.category)} / THE BLACK FRIDAY EDIT</span>${productArt(deal.art)}<span class="illustration-note">An original goodfind sketch · not a product photo</span></div><section class="detail-info"><div class="detail-top"><span class="verdict ${verdictClass(deal)}">${deal.verdict === 'Reported lowest' ? '↘' : '◷'} ${deal.verdict}</span>${saveButton(deal, saved)}</div><p class="eyebrow">${escape(deal.store)} · SOURCE-CHECKED OFFER</p><h1>${escape(deal.name)}</h1><p class="detail-summary">${deal.summary}</p><div class="detail-price"><strong>${money(deal.price)}</strong><del>${money(deal.was)}</del><span>−${discount(deal)}%</span></div><p class="saving-note">Save ${money(deal.was - deal.price)} against the source’s comparison price.</p><a class="shop-button" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">See deal at ${escape(deal.store)} <span>↗</span></a><p class="shop-note">No added affiliate tracking. Confirm the final price at the store.</p><div class="detail-check"><span class="check-icon">✓</span><div><strong>Price checked ${checkLabel}</strong><a href="${deal.sourceUrl}" target="_blank" rel="noopener noreferrer">Read at ${deal.sourceName} ↗</a><small>Exact check: <time datetime="${deal.checkedAt}">27 Nov 2026, 18:48:32 UTC</time></small></div></div></section></div>
  <div class="detail-bottom"><section class="evidence-panel"><p class="eyebrow">BEYOND THE PERCENTAGE</p><h2>Is it actually a good deal?</h2><p>${deal.evidence}</p><div class="caveat"><b>Before you buy</b><p>${deal.caveat}</p></div><a class="guide-inline-link" href="#/guide">How we check every price ↗</a></section><section class="offer-panel"><p class="eyebrow">${deal.offers ? 'THE SAME PRODUCT, OTHER OPTIONS' : 'KNOW WHAT YOU’RE GETTING'}</p><h2>${deal.offers ? 'A little comparison goes a long way.' : 'The details that matter.'}</h2>${deal.offers ? `<ul class="offer-list">${deal.offers.map(([store,price])=>`<li><span>${escape(store)} ${store===deal.store?'<small>this find</small>':''}</span><strong>${money(price)}</strong></li>`).join('')}</ul><p class="comparison-note">${deal.comparison} Prices read in the same WIRED source.</p>` : `<ul class="spec-list">${deal.specs.map(spec=>`<li>✓ ${escape(spec)}</li>`).join('')}</ul><p class="comparison-note">A sale price is a snapshot, not a reservation. Shipping, tax, and stock were not verified.</p>`}</section></div><div class="detail-end"><span>Keep your standards high. Keep your tabs low.</span><a href="#/">Explore all ${deals.length} finds →</a></div></div>`;
}
