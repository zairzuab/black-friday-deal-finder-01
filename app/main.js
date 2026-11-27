import { deals, discount } from './data.js';
import { listShell, dealCard, detailPage, escape } from './views.js';

import { priceGuidePage } from './guide.js';
import { categoryPicksStrip } from './category-picks.js';

const content = document.querySelector('#content');
const defaults = { query: '', category: '', store: '', discount: 0, budget: false, lows: false, savedOnly: false, sort: 'recommended' };
const state = { ...defaults };
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem('goodfind-saved') || '[]');
  if (Array.isArray(stored)) saved = new Set(stored.filter(id => deals.some(deal => deal.id === id)));
} catch { /* Browsing remains usable when persistent storage is disabled. */ }
let toastTimer;
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}
function updateSavedHeader() {
  document.querySelector('#saved-count').textContent = saved.size;
  document.querySelector('#saved-button').setAttribute('aria-pressed', String(state.savedOnly));
}
function filterDeals() {
  const words = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return deals.filter(deal => {
    const haystack = `${deal.name} ${deal.store} ${deal.category} ${deal.verdict} ${deal.summary} ${deal.specs.join(' ')}`.toLowerCase();
    return words.every(word => haystack.includes(word))
      && (!state.category || deal.category === state.category)
      && (!state.store || deal.store === state.store)
      && discount(deal) >= state.discount
      && (!state.budget || deal.price < 100)
      && (!state.lows || deal.verdict === 'Reported lowest')
      && (!state.savedOnly || saved.has(deal.id));
  }).sort((a, b) => {
    if (state.sort === 'discount') return discount(b) - discount(a) || a.rank - b.rank;
    if (state.sort === 'price-low') return a.price - b.price;
    if (state.sort === 'price-high') return b.price - a.price;
    return a.rank - b.rank;
  });
}
function refreshResults() {
  const found = filterDeals();
  document.querySelector('#result-title').textContent = state.savedOnly ? 'Your saved finds' : 'The good stuff';
  document.querySelector('#result-count').textContent = `${found.length} of ${deals.length} finds`;
  const active = [state.query && `“${state.query}”`, state.category, state.store, state.discount && `${state.discount}%+ off`, state.budget && 'Under $100', state.lows && 'Reported lows', state.savedOnly && 'Saved only'].filter(Boolean);
  document.querySelector('#active-filters').innerHTML = active.length ? `<div class="filter-chips">${active.map(label => `<span>${escape(label)}</span>`).join('')}<button data-reset>Clear all ×</button></div>` : '';
  document.querySelector('#deal-grid').innerHTML = found.length ? found.map(deal => dealCard(deal, saved)).join('') : `<div class="empty-state"><span>⌕</span><h3>No finds this time.</h3><p>Try a broader search or loosen a filter. Good deals shouldn’t be hard to find.</p><button class="shop-button" data-reset>Reset the edit →</button></div>`;
}
function renderRoute() {
  const hash = location.hash || '#/';
  const match = /^#\/deal\/([^/]+)$/.exec(hash);
  if (hash === '#/guide') {
    content.innerHTML = priceGuidePage();
    document.title = 'How we check every price — goodfind';
  } else if (match) {
    const deal = deals.find(deal => deal.id === match[1]);
    content.innerHTML = deal ? detailPage(deal, saved) : `<section class="not-found"><h1>That find isn’t in this edit.</h1><a href="#/">Back to all deals →</a></section>`;
    document.title = deal ? `${deal.name} — goodfind` : 'Find not found — goodfind';
  } else {
    content.innerHTML = listShell(state);
    document.querySelector('.snapshot').insertAdjacentHTML('afterend', categoryPicksStrip(deals));
    document.title = 'goodfind — Less hype. Better deals.';
    refreshResults();
    document.querySelector('#search').addEventListener('input', event => { state.query = event.target.value; refreshResults(); });
    ['category', 'store', 'discount', 'sort', 'budget', 'lows'].forEach(key => {
      document.getElementById(key).addEventListener('change', event => {
        state[key] = event.target.type === 'checkbox' ? event.target.checked : key === 'discount' ? Number(event.target.value) : event.target.value;
        refreshResults();
      });
    });
  }
  updateSavedHeader();
  const guideNavigation = document.getElementById('guide-link');
  guideNavigation.setAttribute('aria-current', hash === '#/guide' ? 'page' : 'false');
}
function openMethod() { document.querySelector('#method-dialog').showModal(); }
document.addEventListener('click', event => {
  if (event.target.closest('[data-method]')) openMethod();
  if (event.target.closest('[data-reset]')) { Object.assign(state, defaults); renderRoute(); }
  const save = event.target.closest('[data-save]');
  if (save) {
    const id = save.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem('goodfind-saved', JSON.stringify([...saved])); } catch { /* Keep an in-memory saved list. */ }
    document.querySelectorAll(`[data-save="${id}"]`).forEach(button => {
      button.setAttribute('aria-pressed', String(saved.has(id)));
      button.classList.toggle('is-saved', saved.has(id));
      button.textContent = saved.has(id) ? '♥' : '♡';
      button.setAttribute('aria-label', `${saved.has(id) ? 'Unsave' : 'Save'} ${deals.find(deal => deal.id === id).name}`);
    });
    updateSavedHeader();
    if (state.savedOnly && document.querySelector('#deal-grid')) refreshResults();
    notify(saved.has(id) ? 'A good find, saved.' : 'Removed from saved finds.');
  }
});
const dialog = document.querySelector('#method-dialog');
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
document.querySelector('#saved-button').addEventListener('click', () => {
  state.savedOnly = !state.savedOnly;
  if (location.hash.startsWith('#/deal/') || location.hash === '#/guide') location.hash = '#/';
  else renderRoute();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName) && !dialog.open) {
    const input = document.querySelector('#search');
    if (input) { event.preventDefault(); input.focus(); }
  }
});
window.addEventListener('hashchange', () => { renderRoute(); window.scrollTo({ top: 0, behavior: 'instant' }); });
renderRoute();
