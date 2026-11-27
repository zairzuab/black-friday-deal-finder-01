export const checkedAt = '2026-11-27T18:48:32Z';
export const sourceUrl = 'https://www.wired.com/story/best-black-friday-deals-11-27-2026/';
export const sourceName = 'WIRED · Black Friday roundup';
// All amounts are USD. “Was” is the comparison price printed by the source,
// not a claim that the retailer previously sold the item at that price.
export const deals = [
  {
    id: 'sony-xm6', name: 'Sony WH-1000XM6', category: 'Audio', store: 'Best Buy', price: 348, was: 458,
    url: 'https://www.bestbuy.com/product/sony-wh1000xm6-best-wireless-noise-canceling-headphones-black/J7XSRH5RCF/sku/6620467',
    art: 'headphones', color: 'sage', verdict: 'Reported lowest', rank: 1,
    summary: 'A quieter commute. A better soundtrack.',
    evidence: 'WIRED calls $348 the lowest price ever for this model. That is a source-reported low, not an independently measured price history.',
    caveat: 'Black model linked. Confirm the selected color and final price before paying.',
    specs: ['Over-ear headphones', 'Active noise cancellation', 'Folding travel design'],
    offers: [['Best Buy', 348], ['Walmart', 348], ['Amazon', 348]],
    comparison: 'WIRED lists $348 at all three stores; Amazon’s comparison price is $460, while Best Buy and Walmart show $458.'
  },
  {
    id: 'roborock-qrevo', name: 'Roborock Qrevo 2 Pro', category: 'Home', store: 'Roborock', price: 450, was: 800,
    url: 'https://us.roborock.com/products/roborock-qrevo-2-pro', art: 'vacuum', color: 'peach', verdict: 'Reported lowest', rank: 2,
    summary: 'Let the floor take care of itself.',
    evidence: 'WIRED describes $450 as the lowest price you will find this model for and lists the same price at Amazon. No independent historical chart was available.',
    caveat: 'Verify the Qrevo 2 Pro variant. Availability and shipping depend on your address.',
    specs: ['Robot vacuum and mop', 'Extendable mop arm', 'App-controlled cleaning'],
    offers: [['Roborock', 450], ['Amazon', 450]], comparison: 'The roundup lists the same $450 offer at Roborock and Amazon.'
  },
  {
    id: 'airpods-pro', name: 'Apple AirPods Pro 3', category: 'Audio', store: 'Walmart', price: 149, was: 249,
    url: 'https://www.walmart.com/ip/AirPods-nbsp-Pro-nbsp-3/17835006350?', art: 'earbuds', color: 'lavender', verdict: 'Strong markdown', rank: 3,
    summary: 'Small earbuds. A substantial $100 saving.',
    evidence: 'WIRED lists Walmart and Amazon at $149, versus $249 at Apple. This supports a competitive current price; it does not establish an all-time low.',
    caveat: 'Check the seller, new condition, and product generation at Walmart.',
    specs: ['Wireless earbuds', 'Noise cancellation', 'Charging case'], offers: [['Walmart', 149], ['Amazon', 149], ['Apple', 249]],
    comparison: 'Both Walmart and Amazon are listed $100 below Apple in the source.'
  },
  {
    id: 'bose-qc', name: 'Bose QuietComfort · 2nd Gen', category: 'Audio', store: 'Bose', price: 199, was: 359,
    url: 'https://www.bose.com/p/headphones/bose-quietcomfort-headphones-2nd-gen/QC2G-HEADPHONEARN.html', art: 'headphones', color: 'sand', verdict: 'Strong markdown', rank: 4,
    summary: 'Noise cancellation, without the premium ticket.',
    evidence: 'WIRED lists $199 at Bose and Amazon against a $359 comparison price. A meaningful markdown, but no all-time-low evidence is supplied.',
    caveat: 'This is the second-generation QuietComfort, not the Ultra model.', specs: ['Over-ear headphones', 'Active noise cancellation', 'Comfort-focused design']
  },
  {
    id: 'dell-xps', name: 'Dell XPS 13 (2026)', category: 'Computing', store: 'Dell', price: 550, was: 750,
    url: 'https://www.dell.com/en-us/shop/dell-laptops/spd/xps13dx13260#configure-anchor', art: 'laptop', color: 'blue', verdict: 'Strong markdown', rank: 5,
    summary: 'A compact laptop with a lighter price tag.',
    evidence: 'WIRED lists the entry 8 GB configuration at $550, down from $750. The 16 GB version is a different, more expensive configuration.',
    caveat: '8 GB memory and 256 GB storage. Do not confuse this offer with the 16 GB configuration.', specs: ['13-inch laptop', '8 GB memory', '256 GB storage']
  },
  {
    id: 'azul', name: 'Azul board game', category: 'Games', store: 'Amazon', price: 22, was: 40,
    url: 'https://www.amazon.com/Plan-Games-Azul-Board-Game/dp/B077MZ2MPW/', art: 'game', color: 'blue', verdict: 'Strong markdown', rank: 6,
    summary: 'A colorful excuse to put your phone down.',
    evidence: 'WIRED shows Amazon at $22 and Asmodee and Walmart at $32. The $40 figure is the source’s comparison price, not the lowest competing offer.',
    caveat: 'Check that the listing is the full base game, not an expansion or mini version.', specs: ['Tile-laying board game', 'Physical base game', 'Family game night'],
    offers: [['Amazon', 22], ['Asmodee', 32], ['Walmart', 32]], comparison: 'Amazon is $10 below the other two offers listed in the roundup.'
  },
  {
    id: 'moccamaster', name: 'Moccamaster KBGT', category: 'Kitchen', store: 'Walmart', price: 241, was: 359,
    url: 'https://www.walmart.com/ip/Moccamaster-KBGT-Automatic-Drip-Stop-Coffee-Maker-40-oz-Thermal-Carafe-Stone-Grey/967377411', art: 'coffee', color: 'peach', verdict: 'Strong markdown', rank: 7,
    summary: 'Good coffee is a daily return on investment.',
    evidence: 'WIRED lists $241 at Walmart and Amazon, compared with $359 at the Moccamaster shop. No historical low is asserted.',
    caveat: 'Stone Grey, 40 oz thermal carafe model linked. Check color-specific pricing and seller.', specs: ['Drip coffee maker', 'Thermal carafe', '40 oz capacity']
  },
  {
    id: 'keychron', name: 'Keychron C1 Pro 8K', category: 'Computing', store: 'Keychron', price: 44, was: 55,
    url: 'https://www.keychron.com/products/keychron-c1-pro-8k-qmk-wired-mechanical-keyboard', art: 'keyboard', color: 'sage', verdict: 'Useful saving', rank: 8,
    summary: 'A small upgrade for every working day.',
    evidence: 'WIRED lists $44 at Keychron and Walmart versus $55. This is a 20% saving against the cited comparison price, not a verified record low.',
    caveat: 'Wired model. Switch and build options may change the price.', specs: ['Wired mechanical keyboard', 'QMK support', '8K model']
  },
  {
    id: 'aura-carver', name: 'Aura Carver Mat', category: 'Home', store: 'Aura', price: 139, was: 179,
    url: 'https://auraframes.com/digital-frames/color/carver-mat', art: 'frame', color: 'lavender', verdict: 'Useful saving', rank: 9,
    summary: 'Give your favorite photos somewhere to live.',
    evidence: 'WIRED lists the Carver Mat at $139 from both Aura and Amazon, against $179. It notes the standard Carver is on sale at the same price.',
    caveat: 'Choose Carver Mat, not the standard Carver. Confirm frame color.', specs: ['Digital photo frame', 'Mat-style border', 'Wi-Fi photo sharing']
  },
  {
    id: 'away-carry', name: 'Away Softside Carry-On', category: 'Travel', store: 'Away', price: 168, was: 225,
    url: 'https://www.awaytravel.com/products/softside-carry-on-coast-blue#product-features', art: 'suitcase', color: 'blue', verdict: 'Compare first', rank: 12,
    summary: 'More room for the trip. Less on the ticket.',
    evidence: 'WIRED lists $168 direct from Away, but a lower $135 Amazon offer. The direct-store discount is real in the source, but it is not the best listed price.',
    caveat: 'Coast Blue product linked. Compare colors, stock, shipping, and the $135 Amazon listing before buying.', specs: ['Softside carry-on', 'Coast Blue linked', 'Wheeled luggage'],
    offers: [['Amazon', 135], ['Away', 168]], comparison: 'Amazon is listed $33 lower. Variants and stock may differ; check both before buying.'
  },
  {
    id: 'instax', name: 'Fujifilm Instax Mini Evo', category: 'Cameras', store: 'B&H Photo', price: 200, was: 235,
    url: 'https://www.bhphotovideo.com/c/product/1774544-REG/fujifilm_instax_mini_evo_black.html', art: 'camera', color: 'sand', verdict: 'Compare first', rank: 13,
    summary: 'Print the moments worth keeping.',
    evidence: 'WIRED lists B&H at $200, with Adorama and Amazon at $199. The $35 markdown is supported, but shopping elsewhere saves another dollar.',
    caveat: 'Black camera linked. Film is an ongoing extra cost.', specs: ['Hybrid instant camera', 'Black finish', 'Preview before printing'],
    offers: [['Adorama', 199], ['Amazon', 199], ['B&H Photo', 200]], comparison: 'B&H is $1 higher than the other two listed stores.'
  },
  {
    id: 'fitbit', name: 'Fitbit Inspire 3', category: 'Fitness', store: 'Amazon', price: 70, was: 100,
    url: 'https://amazon.com/Fitbit-Management-Intensity-Tracking-Included/dp/B0B5FCYMFD?', art: 'tracker', color: 'sage', verdict: 'Useful saving', rank: 10,
    summary: 'A simpler way to keep moving.',
    evidence: 'WIRED lists $70 at Amazon compared with $100 at Google Store. This supports a competitive offer, but the article supplies no record-low history.',
    caveat: 'Older-generation tracker. Review optional subscription features and selected color.', specs: ['Fitness tracker', 'Sleep tracking', 'Up to 10-day battery per source']
  },
  {
    id: 'typhur', name: 'Typhur Sync Gold · dual', category: 'Kitchen', store: 'Typhur', price: 150, was: 200,
    url: 'https://www.typhur.com/products/sync-gold-dual', art: 'thermometer', color: 'sand', verdict: 'Useful saving', rank: 11,
    summary: 'Take the guesswork out of the holiday roast.',
    evidence: 'WIRED lists the two-probe Sync Gold at $150 from Typhur and Amazon, with a $200 comparison price. No historical low is claimed.',
    caveat: 'Dual-probe version linked. Other kits may be priced differently.', specs: ['Wireless meat thermometer', 'Two probes', 'Wi-Fi connectivity']
  },
  {
    id: 'dell-monitor', name: 'Dell 27 Plus 4K · S2725QS', category: 'Computing', store: 'Dell', price: 218, was: 300,
    url: 'https://www.dell.com/en-us/shop/dell-27-plus-4k-monitor-s2725qs/apd/210-brnd/monitors-monitor-accessories', art: 'monitor', color: 'lavender', verdict: 'Useful saving', rank: 9,
    summary: 'More detail. A little less desk-budget.',
    evidence: 'WIRED lists $218 from Dell and Amazon versus $300. That supports the markdown, but not a claim of a new price low.',
    caveat: 'S2725QS model. This is not the USB-port-equipped S2725DC.', specs: ['27-inch monitor', '4K resolution', 'S2725QS model']
  },
  {
    id: 'kindle', name: 'Amazon Kindle (2024)', category: 'Computing', store: 'Amazon', price: 120, was: 150,
    url: 'https://www.amazon.com/dp/B0CNV9F72P', art: 'reader', color: 'peach', verdict: 'Routine sale', rank: 15,
    summary: 'A discount, yes. A record low, no.',
    evidence: 'WIRED lists $120 against $150 but says this Kindle was $104 at Prime Day, after a summer price increase. Today is $16 above that reported earlier sale.',
    caveat: '2024 base Kindle, not Paperwhite. Check storage, color, and lock-screen ad options.', specs: ['6-inch e-reader', '2024 base model', 'Not the Paperwhite']
  }
].map(deal => ({ ...deal, checkedAt, sourceUrl, sourceName }));
export const discount = deal => Math.round((1 - deal.price / deal.was) * 100);
export const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value);
