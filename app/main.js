// Price Lantern — a Black Friday deal finder that runs from static files.
// Hash routes (no network, no build step):
//   #/                       the board: search + filters + sort, all live
//   #/?category=Audio        the board, pre-filtered (used by screenshots)
//   #/?v=new-low             the board, showing only NEW LOW deals
//   #/deal/<id>              one deal, with its verdict evidence and the
//                            same product's price at other stores
//
// The board state lives in the URL hash, so a filtered view is a link you
// can share, and the back button works. window.__shotReady is false while
// a page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { deals } from "./data.js";
import { dealPage, listPage, missingPage, percentOff, saveDollars } from "./views.js";

const app = document.getElementById("app");

const STORES = [...new Set(deals.map((d) => d.store))].sort();
const TOTAL_SAVED = Math.round(deals.reduce((sum, d) => sum + (d.was - d.price), 0));
const COUNTS = {
  total: deals.length,
  newLow: deals.filter((d) => d.verdict === "new-low").length,
  fresh: deals.filter((d) => String(d.checked).startsWith("2026-11-28")).length,
  stores: STORES,
  categories: new Set(deals.map((d) => d.category)).size,
  totalSaved: TOTAL_SAVED,
};

function readState() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = hash.split("?");
  const params = new URLSearchParams(query);
  const searchParams = new URLSearchParams(location.search);
  return {
    path,
    q: params.get("q") ?? searchParams.get("q") ?? "",
    category: params.get("category") ?? searchParams.get("category") ?? "All categories",
    store: params.get("store") ?? searchParams.get("store") ?? "All stores",
    minOff: Number(params.get("min") ?? searchParams.get("min") ?? 0),
    verdict: params.get("v") ?? searchParams.get("v") ?? "all",
    sort: params.get("sort") ?? searchParams.get("sort") ?? "discount",
  };
}

function verdictPasses(d, verdict) {
  if (verdict === "new-low") return d.verdict === "new-low";
  if (verdict === "strong-plus") return d.verdict === "new-low" || d.verdict === "strong";
  if (verdict === "routine") return d.verdict === "routine";
  return true;
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category !== "All categories" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (!verdictPasses(d, state.verdict)) return false;
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || a.price - b.price,
    saving: (a, b) => saveDollars(b) - saveDollars(a),
    price: (a, b) => a.price - b.price,
    name: (a, b) => a.title.localeCompare(b.title),
  };
  return [...shown].sort(by[state.sort] ?? by.discount);
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All categories") params.set("category", state.category);
  if (state.store !== "All stores") params.set("store", state.store);
  if (state.minOff) params.set("min", String(state.minOff));
  if (state.verdict !== "all") params.set("v", state.verdict);
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", `#/${query ? `?${query}` : ""}`);
}

function bindControls(state) {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minOff = document.getElementById("minOff");
  const verdict = document.getElementById("verdict");
  const sort = document.getElementById("sort");
  const clear = document.getElementById("clear");
  const clear2 = document.getElementById("clear2");
  const refresh = () => {
    state.q = q.value;
    state.category = category.value;
    state.store = store.value;
    state.minOff = Number(minOff.value);
    state.verdict = verdict.value;
    state.sort = sort.value;
    writeHash(state);
    render(false);
  };
  q.addEventListener("input", refresh);
  category.addEventListener("change", refresh);
  store.addEventListener("change", refresh);
  minOff.addEventListener("change", refresh);
  verdict.addEventListener("change", refresh);
  sort.addEventListener("change", refresh);
  const reset = () => {
    Object.assign(state, { q: "", category: "All categories", store: "All stores", minOff: 0, verdict: "all", sort: "discount" });
    writeHash(state);
    render(false);
  };
  clear?.addEventListener("click", reset);
  clear2?.addEventListener("click", reset);
}

function render(resetScroll = true) {
  window.__shotReady = false;
  const state = readState();
  const dealMatch = state.path.match(/^deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Price Lantern`;
    app.innerHTML = found
      ? dealPage(found, deals.filter((d) => d.category === found.category))
      : missingPage();
  } else {
    document.title = "Price Lantern — Black Friday Deal Finder";
    app.innerHTML = listPage(applyFilters(state), state, COUNTS);
    bindControls(state);
  }
  if (resetScroll) window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", () => render());
render();
