// DealHunt's behaviour: read the filter state from the URL hash, filter and
// sort the deals, render the grid, and keep the hash in step so a filtered
// view is a link of its own (for example #/?cat=Audio&min=40).
//
//   #/?q=tv&cat=TVs&store=Best+Buy&min=40&sort=discount
//
// window.__shotReady is false while a render is in flight and true once the
// page is on screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { chipRow, dealGrid } from "./views.js";

const app = document.getElementById("app");
const searchBox = document.getElementById("search");
const sortBox = document.getElementById("sort");
const countLine = document.getElementById("count");

const CATEGORIES = ["All", "TVs", "Audio", "Laptops", "Phones", "Tablets", "Gaming", "Home", "Streaming", "Toys"];
const STORES = ["All", "Amazon", "Best Buy", "Target", "Walmart"];
const DISCOUNTS = [
  { value: "0", label: "Any discount" },
  { value: "20", label: "20%+ off" },
  { value: "40", label: "40%+ off" },
  { value: "50", label: "50%+ off" },
];
const SORTS = {
  discount: (a, b) => a.price / a.was - b.price / b.was,
  saving: (a, b) => b.was - b.price - (a.was - a.price),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

function readState() {
  const params = new URLSearchParams(location.hash.replace(/^#\/\?/, ""));
  return {
    q: params.get("q") ?? "",
    cat: params.get("cat") ?? "All",
    store: params.get("store") ?? "All",
    min: Number(params.get("min") ?? "0") || 0,
    sort: SORTS[params.get("sort") ?? "discount"] ? (params.get("sort") ?? "discount") : "discount",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min > 0) params.set("min", String(state.min));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const next = `#/${params.toString() ? `?${params.toString()}` : ""}`;
  if (location.hash !== next) history.replaceState(null, "", next);
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((deal) => {
    if (q && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(q)) return false;
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.min > 0 && Math.round((1 - deal.price / deal.was) * 100) < state.min) return false;
    return true;
  });
  return shown.sort(SORTS[state.sort]);
}

function render() {
  window.__shotReady = false;
  const state = readState();
  searchBox.value = state.q;
  sortBox.value = state.sort;
  const shown = applyFilters(state);
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals · sorted by ${sortBox.options[sortBox.selectedIndex].text.toLowerCase()}`;
  app.innerHTML =
    chipRow("Category", "cat", CATEGORIES.map((c) => ({ value: c, label: c })), state.cat) +
    chipRow("Store", "store", STORES.map((s) => ({ value: s, label: s === "All" ? "All stores" : s })), state.store) +
    chipRow("Discount", "min", DISCOUNTS, String(state.min)) +
    dealGrid(shown);
  window.__shotReady = true;
}

function stateFromControls() {
  const state = readState();
  state.q = searchBox.value;
  state.sort = sortBox.value;
  return state;
}

searchBox.addEventListener("input", () => {
  const state = stateFromControls();
  writeState(state);
  render();
});

sortBox.addEventListener("change", () => {
  const state = stateFromControls();
  writeState(state);
  render();
});

app.addEventListener("click", (event) => {
  const chip = event.target.closest("button.chip");
  if (!chip) return;
  const state = stateFromControls();
  if (chip.dataset.cat !== undefined) state.cat = chip.dataset.cat;
  if (chip.dataset.store !== undefined) state.store = chip.dataset.store;
  if (chip.dataset.min !== undefined) state.min = Number(chip.dataset.min);
  writeState(state);
  render();
});

window.addEventListener("hashchange", render);
render();
