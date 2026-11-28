// Price Lantern — HTML for the list and the deal pages. Every value is
// escaped before it reaches the page. Prices are formatted in US dollars;
// the discount and the dollars saved are computed from price and was, never
// stored, so a wrong "was" cannot hide behind a typed-in percentage.
//
// v2 adds three things v1 did not have: a verdict filter (show only the
// NEW LOWs, or only strong-or-better deals), a NEW 28 NOV tag on every deal
// whose price was checked on the morning of 28 November, and a same-product
// price comparison — on each card a one-line "also at …" and on each deal
// page a table of the same product's price at every other store that was
// checked, with the cheapest row marked, so a shopper can see at a glance
// whether the store on the card is really the cheapest place to buy it.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveDollars = (d) => Math.round((d.was - d.price) * 100) / 100;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
const isFresh = (d) => String(d.checked).startsWith("2026-11-28");

const VERDICT = {
  "new-low": { label: "NEW LOW", title: "New low — the lowest price any source has tracked for this product." },
  strong: { label: "STRONG DEAL", title: "Strong deal — a real cut of 25% or more, or a large dollar saving." },
  routine: { label: "ROUTINE SALE", title: "Routine sale — a genuine cut, but a small one. Buy it if you wanted it anyway." },
};

export const CATEGORIES = [
  "Audio", "TVs", "Monitors", "PC Parts", "Laptops", "Gaming", "Smart Home", "Home & Kitchen",
  "Phones", "Wearables", "Tablets & E-Readers", "Beauty", "Fashion", "Toys", "Tools",
];

export const VERDICT_FILTERS = [
  ["all", "All verdicts"],
  ["new-low", "NEW LOW only"],
  ["strong-plus", "Strong or better"],
  ["routine", "Routine only"],
];

function alsoAtLine(d) {
  if (!d.alsoAt || !d.alsoAt.length) return "";
  const parts = d.alsoAt.map((a) => `${escape(a.store)} ${usd(a.price)}${a.note ? ` (${escape(a.note)})` : ""}`);
  return `<p class="also">Also at ${parts.join(" · ")}</p>`;
}

export function dealCard(d) {
  const v = VERDICT[d.verdict];
  const fresh = isFresh(d) ? `<span class="fresh" title="Price checked on the morning of 28 November 2026">NEW 28 NOV</span>` : "";
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span><span>${fresh}<span class="verdict ${escape(d.verdict)}" title="${escape(v.title)}">${v.label}</span></span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveDollars(d))} · checked ${day(d.checked)}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  ${alsoAtLine(d)}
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
  const verdictOptions = VERDICT_FILTERS
    .map(([v, label]) => `<option value="${escape(v)}"${state.verdict === v ? " selected" : ""}>${label}</option>`)
    .join("");
  const cards = deals.map(dealCard).join("\n");
  return `<section class="hero">
  <h1>Black Friday, checked.</h1>
  <p class="lede">${counts.total} real Black Friday deals, each price-checked at its store on 27–28 November 2026 — with an honest verdict on every one: <strong>new low</strong>, <strong>strong deal</strong>, or <strong>routine sale</strong>. No inflated "was" prices, no guesses. ${counts.fresh} deals are new today, checked this morning.</p>
  <ul class="stats">
    <li><strong>${counts.total}</strong> deals checked</li>
    <li><strong>${counts.newLow}</strong> new lows</li>
    <li><strong>${counts.fresh}</strong> new today</li>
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
  <label>Verdict <select id="verdict">${verdictOptions}</select></label>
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
  <p>Every price was read at the store or in a deals source that named the store — 44 deals on 27 November 2026 between 23:00 and 23:45 UTC, and 29 more on 28 November around 07:20 UTC. Prices change fast on Black Friday — check the store page before you buy. Deals whose price or link could not be confirmed were left off this board entirely.</p>
  <h2>Same product, other stores</h2>
  <p>Where the same product was checked at more than one store, the card says so ("Also at …") and the deal page shows the full comparison table, with the cheapest store marked. A deal is only the cheapest on the board when the table says it is — a matching price elsewhere is shown, never hidden.</p>
</section>`;
}

function compareTable(d) {
  if (!d.alsoAt || !d.alsoAt.length) return "";
  const rows = [{ store: d.store, price: d.price, note: "this deal", mine: true }, ...d.alsoAt.map((a) => ({ ...a, mine: false }))];
  const cheapest = Math.min(...rows.map((r) => r.price));
  const body = [...rows]
    .sort((a, b) => a.price - b.price)
    .map(
      (r) =>
        `<tr${r.mine ? ` class="mine"` : ""}><td>${escape(r.store)}${r.mine ? " (this deal)" : ""}</td><td>${usd(r.price)}</td><td>${r.price === cheapest ? "Cheapest tracked" : `+${usd(Math.round((r.price - cheapest) * 100) / 100)} vs cheapest`}${r.note && !r.mine ? ` — ${escape(r.note)}` : ""}</td></tr>`,
    )
    .join("");
  return `<h2>Same product at other stores</h2>
<table class="compare">
  <thead><tr><th>Store</th><th>Price</th><th>Compared</th></tr></thead>
  <tbody>${body}</tbody>
</table>
<p class="note">Prices were read on ${day(d.checked)} from the sources named below. A store that matches this price is a real alternative — buy wherever suits you.</p>`;
}

export function dealPage(d, siblings) {
  const v = VERDICT[d.verdict];
  const fresh = isFresh(d) ? `<span class="fresh" title="Price checked on the morning of 28 November 2026">NEW 28 NOV</span>` : "";
  const others = siblings
    .filter((x) => x.id !== d.id)
    .slice(0, 3)
    .map((x) => `<li><a href="#/deal/${encodeURIComponent(x.id)}">${escape(x.title)}</a> — ${escape(x.store)}, ${usd(x.price)} (${percentOff(x)}% off)</li>`)
    .join("");
  return `<p class="back"><a href="#/">&larr; All ${siblings.length} ${escape(d.category)} deals</a></p>
<article class="detail">
  <p class="card-top"><span class="cat">${escape(d.category)}</span><span>${fresh}<span class="verdict ${escape(d.verdict)}" title="${escape(v.title)}">${v.label}</span></span></p>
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
  ${compareTable(d)}
  <p class="note">Prices move during Black Friday — the store page is the final word. This board lists only deals whose price and link were confirmed on 27–28 November 2026.</p>
</article>
<section class="more"><h2>More in ${escape(d.category)}</h2><ul>${others}</ul></section>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all the deals</a>.</p>`;
}
