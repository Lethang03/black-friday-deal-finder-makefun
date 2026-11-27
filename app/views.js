// Price Lantern — HTML for the list and the deal pages. Every value is
// escaped before it reaches the page. Prices are formatted in US dollars;
// the discount and the dollars saved are computed from price and was, never
// stored, so a wrong "was" cannot hide behind a typed-in percentage.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveDollars = (d) => Math.round((d.was - d.price) * 100) / 100;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const VERDICT = {
  "new-low": { label: "NEW LOW", title: "New low — the lowest price any source has tracked for this product." },
  strong: { label: "STRONG DEAL", title: "Strong deal — a real cut of 25% or more, or a large dollar saving." },
  routine: { label: "ROUTINE SALE", title: "Routine sale — a genuine cut, but a small one. Buy it if you wanted it anyway." },
};

export const CATEGORIES = [
  "Audio", "TVs", "Laptops", "Gaming", "Smart Home", "Home & Kitchen",
  "Phones", "Wearables", "Tablets & E-Readers", "Beauty", "Fashion", "Toys",
];

export function dealCard(d) {
  const v = VERDICT[d.verdict];
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span><span class="verdict ${escape(d.verdict)}" title="${escape(v.title)}">${v.label}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveDollars(d))} · checked ${day(d.checked)}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a>
  <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Why this verdict?</a></p>
</article>`;
}

export function listPage(deals, state, counts) {
  const catOptions = ["All categories", ...CATEGORIES]
    .map((c) => `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${escape(c)}</option>`)
    .join("");
  const storeOptions = ["All stores", ...counts.stores]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  const minOptions = [["0", "Any discount"], ["25", "25% off or more"], ["40", "40% off or more"], ["50", "50% off or more"]]
    .map(([v, label]) => `<option value="${v}"${String(state.minOff) === v ? " selected" : ""}>${label}</option>`)
    .join("");
  const sortOptions = [["discount", "Biggest % off"], ["saving", "Biggest $ saving"], ["price", "Lowest price"], ["name", "Name A–Z"]]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${label}</option>`)
    .join("");
  const cards = deals.map(dealCard).join("\n");
  return `<section class="hero">
  <h1>Black Friday, checked.</h1>
  <p class="lede">44 real Black Friday deals, each price-checked at its store on 27 November 2026 — with an honest verdict on every one: <strong>new low</strong>, <strong>strong deal</strong>, or <strong>routine sale</strong>. No inflated "was" prices, no guesses.</p>
  <ul class="stats">
    <li><strong>${counts.total}</strong> deals checked</li>
    <li><strong>${counts.newLow}</strong> new lows</li>
    <li><strong>${counts.stores.length}</strong> stores</li>
    <li><strong>${counts.categories}</strong> categories</li>
    <li><strong>${usd(counts.totalSaved)}</strong> total savings</li>
  </ul>
</section>
<section class="controls" aria-label="Search and filter deals">
  <label class="search">Search <input id="q" type="search" placeholder="Try “AirPods”, “OLED”, “Dyson”…" value="${escape(state.q)}"></label>
  <label>Category <select id="category">${catOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="minOff">${minOptions}</select></label>
  <label>Sort by <select id="sort">${sortOptions}</select></label>
  <button id="clear" type="button">Clear filters</button>
</section>
<p class="result-count" role="status">${deals.length === counts.total ? `Showing all ${deals.length} deals.` : `Showing ${deals.length} of ${counts.total} deals.`}</p>
<section class="grid" aria-label="Deals">${cards || `<p class="empty">No deal matches those filters. <button id="clear2" type="button">Clear the filters</button> and try again.</p>`}</section>
<section class="method">
  <h2>How a deal earns its verdict</h2>
  <dl>
    <dt><span class="verdict new-low">NEW LOW</span></dt><dd>The lowest price any source has tracked for the product — an all-time low, confirmed by a deals outlet on Black Friday itself.</dd>
    <dt><span class="verdict strong">STRONG DEAL</span></dt><dd>A real cut of 25% or more, or a large dollar saving on a current model — worth buying on the discount alone.</dd>
    <dt><span class="verdict routine">ROUTINE SALE</span></dt><dd>A genuine sale with a small cut, or a cut from an inflated reference price. Buy it only if you wanted it anyway.</dd>
  </dl>
  <p>Every price was read at the store or in a deals source that named the store, on 27 November 2026 between 23:00 and 23:45 UTC. Prices change fast on Black Friday — check the store page before you buy. Deals whose price or link could not be confirmed were left off this board entirely.</p>
</section>`;
}

export function dealPage(d, siblings) {
  const v = VERDICT[d.verdict];
  const others = siblings
    .filter((x) => x.id !== d.id)
    .slice(0, 3)
    .map((x) => `<li><a href="#/deal/${encodeURIComponent(x.id)}">${escape(x.title)}</a> — ${escape(x.store)}, ${usd(x.price)} (${percentOff(x)}% off)</li>`)
    .join("");
  return `<p class="back"><a href="#/">&larr; All ${siblings.length} ${escape(d.category)} deals</a></p>
<article class="detail">
  <p class="card-top"><span class="cat">${escape(d.category)}</span><span class="verdict ${escape(d.verdict)}" title="${escape(v.title)}">${v.label}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="store big">${escape(d.store)}</p>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveDollars(d))}.</p>
  <h2>Why this verdict?</h2>
  <p>${escape(d.evidence)}</p>
  <dl class="facts">
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — ${usd(saveDollars(d))} saved</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Where the price was read</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a></p>
  <p class="note">Prices move during Black Friday — the store page is the final word. This board lists only deals whose price and link were confirmed on 27 November 2026.</p>
</article>
<section class="more"><h2>More in ${escape(d.category)}</h2><ul>${others}</ul></section>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all 44 deals</a>.</p>`;
}
