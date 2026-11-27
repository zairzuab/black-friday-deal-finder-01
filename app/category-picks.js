import { discount, money } from './data.js';
import { escape } from './views.js';

// Rank by the underlying fraction, not the rounded badge percentage.
// This prevents different markdowns that round alike from becoming false ties.
function savingFraction(deal) {
  return (deal.was - deal.price) / deal.was;
}

function isUsableOffer(deal) {
  return typeof deal.category === 'string'
    && deal.category.length > 0
    && Number.isFinite(deal.price)
    && Number.isFinite(deal.was)
    && deal.price > 0
    && deal.was > deal.price;
}

function winsCategory(candidate, incumbent) {
  const difference = savingFraction(candidate) - savingFraction(incumbent);
  if (difference !== 0) {
    return difference > 0;
  }
  if (candidate.price !== incumbent.price) {
    return candidate.price < incumbent.price;
  }
  // A stable final tie-break makes the strip independent of input ordering.
  return candidate.id < incumbent.id;
}

export function chooseCategoryPicks(offers) {
  const bestByCategory = new Map();
  for (const offer of offers) {
    if (!isUsableOffer(offer)) {
      continue;
    }
    const current = bestByCategory.get(offer.category);
    if (!current || winsCategory(offer, current)) {
      bestByCategory.set(offer.category, offer);
    }
  }
  return [...bestByCategory.values()].sort((left, right) => {
    return left.category.localeCompare(right.category, 'en');
  });
}

function categoryPickMarkup(deal) {
  return `
    <li class="category-pick" data-category-pick="${escape(deal.id)}">
      <a href="#/deal/${escape(deal.id)}">
        <span class="category-pick-category">${escape(deal.category)}</span>
        <h3>${escape(deal.name)}</h3>
        <span class="category-pick-store">${escape(deal.store)}</span>
        <span class="category-pick-price">
          <strong>${money(deal.price)}</strong>
          <span>${discount(deal)}% off</span>
        </span>
        <span class="category-pick-action">Read the deal evidence →</span>
      </a>
    </li>
  `;
}

export function categoryPicksStrip(offers) {
  const picks = chooseCategoryPicks(offers);
  if (picks.length === 0) {
    return '';
  }
  return `
    <section class="category-picks" aria-labelledby="category-picks-title">
      <div class="category-picks-heading">
        <div>
          <p class="eyebrow">ONE STARTING POINT FOR EVERY INTEREST</p>
          <h2 id="category-picks-title">Top pick in each category</h2>
        </div>
        <a href="#/guide">Understand the price checks ↗</a>
      </div>
      <p class="category-picks-explainer">
        Largest percentage saving in each category, across the full edit.
        This strip is independent of your search and filters. Equal savings
        favor the lower price, then the deal ID. Not a lowest-price guarantee.
      </p>
      <ul class="category-picks-track" aria-label="Category discount leaders">
        ${picks.map(categoryPickMarkup).join('')}
      </ul>
    </section>
  `;
}
