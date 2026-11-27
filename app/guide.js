import { checkedAt, sourceName, sourceUrl } from './data.js';

const buyingChecklist = [
  {
    title: 'Match the exact product',
    explanation: 'Check the model number, generation, size, color, and included accessories. A similar name can describe a different product or bundle.'
  },
  {
    title: 'Read the named price source',
    explanation: 'Follow the source link on the deal page. Find the product and named store, then compare the sale amount and comparison amount with this snapshot.'
  },
  {
    title: 'Open the retailer’s product page',
    explanation: 'Use the store link and check the selected variant. If the store now shows a different amount, use the store’s current amount rather than our saved price.'
  },
  {
    title: 'Check the seller and conditions',
    explanation: 'Confirm who sells and ships the item, whether it is new or refurbished, and whether a membership, coupon, trade-in, or subscription is required.'
  },
  {
    title: 'Compare the actual delivered cost',
    explanation: 'Set your delivery location at the retailer. Review shipping, taxes, fees, and any required extras before deciding which offer costs less.'
  },
  {
    title: 'Review the last checkout screen',
    explanation: 'Read the final total, delivery estimate, return policy, and warranty. If anything differs from what you expected, pause before placing the order.'
  }
];

const unverifiedItems = [
  ['Stock', 'We have not reserved an item or confirmed local or online inventory.'],
  ['Shipping', 'Delivery charges, delivery dates, and address restrictions were not checked.'],
  ['Tax', 'Sales tax depends on your location and is not included in this comparison.'],
  ['Checkout total', 'We did not complete a checkout or confirm the final payable amount.'],
  ['Price history', 'We have no independent historical price tracker for these products.'],
  ['Seller terms', 'Marketplace seller details, returns, and warranty eligibility may change.']
];

function checklistMarkup() {
  return buyingChecklist.map((step, index) => `
    <li class="guide-checklist-item">
      <span class="guide-step-number" aria-hidden="true">${index + 1}</span>
      <div>
        <h3>${step.title}</h3>
        <p>${step.explanation}</p>
      </div>
    </li>
  `).join('');
}

function limitationsMarkup() {
  return unverifiedItems.map(([name, explanation]) => `
    <div class="guide-limitation">
      <dt>${name}</dt>
      <dd>${explanation}</dd>
    </div>
  `).join('');
}

export function priceGuidePage() {
  const readableTime = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'long',
    timeStyle: 'long',
    timeZone: 'UTC'
  }).format(new Date(checkedAt));

  return `
    <article class="price-guide" aria-labelledby="guide-title">
      <a class="back-link" href="#/">← Return to the deals</a>
      <header class="guide-header">
        <p class="eyebrow">A LITTLE TRANSPARENCY BEFORE YOU SHOP</p>
        <h1 id="guide-title">How we check every price</h1>
        <p class="guide-lead">
          A price needs context, not just a sale sticker. Here is what our
          evidence supports, what it does not, and what to check yourself.
        </p>
      </header>

      <section class="guide-section" aria-labelledby="evidence-title">
        <h2 id="evidence-title">A source-checked offer is not a checkout-confirmed price.</h2>
        <div class="guide-definitions">
          <section class="guide-definition">
            <h3>Source-checked offer</h3>
            <p>
              We read the product’s sale price and comparison price in a deals
              article that names the store and links to the product. All offers
              in this edit use this level of evidence.
            </p>
          </section>
          <section class="guide-definition">
            <h3>Checkout-confirmed price</h3>
            <p>
              This would require checking the selected product, seller, buying
              conditions, and final total at the retailer for a delivery location.
              We did not do that, so none of these offers carries that claim.
            </p>
          </section>
        </div>
        <p class="guide-source-note">
          Our named source is
          <a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${sourceName} ↗</a>.
          Direct retailer access was inconsistent. We kept the evidence level
          explicit rather than implying that every store confirmed its price.
        </p>
      </section>

      <section class="guide-section" aria-labelledby="time-title">
        <h2 id="time-title">What the check time means</h2>
        <p>
          The timestamp records when we read the source, not when the store
          promised to hold a price. It is not a live refresh indicator or an
          offer-expiry date. Opening this page does not check prices again.
        </p>
        <p class="guide-timestamp">
          This edit was source-checked at
          <time datetime="${checkedAt}">${readableTime}</time>.
        </p>
        <p>
          Each deal links to the evidence and shows the same recorded check time.
          Prices can change after that moment, even while the roundup is still online.
        </p>
      </section>

      <section class="guide-section" aria-labelledby="limits-title">
        <h2 id="limits-title">What is not verified</h2>
        <dl class="guide-limitations">${limitationsMarkup()}</dl>
      </section>

      <section class="guide-section" aria-labelledby="savings-title">
        <h2 id="savings-title">Read the saving with its context</h2>
        <p>
          “Was” is the source’s comparison amount. It is not proof that the store
          previously sold the product at that amount. We calculate the percentage
          saving from the two listed amounts and round it for display.
        </p>
        <p>
          “Reported lowest” attributes a claim to the source; it is not our own
          historical measurement. The other verdicts explain a useful markdown,
          a cheaper alternative, or a better reported past sale on the deal page.
        </p>
        <p>
          Category picks choose the largest percentage markdown in our saved
          data, not the best product, cheapest delivered option, or lowest-ever price.
        </p>
      </section>

      <section class="guide-section" aria-labelledby="checklist-title">
        <h2 id="checklist-title">Verify an offer yourself before buying</h2>
        <ol class="guide-checklist">${checklistMarkup()}</ol>
      </section>
      <aside class="guide-closing">
        <h2>If the price has changed, trust the newer evidence.</h2>
        <p>
          You do not owe a sale your attention. Compare another store, wait for
          a better offer, or skip the purchase if the final cost no longer works.
        </p>
        <a href="#/">Browse the source-checked edit →</a>
      </aside>
    </article>
  `;
}
