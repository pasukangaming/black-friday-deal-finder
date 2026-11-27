// Deal Scout — Black Friday 2026.
// A tiny hash-router with no dependencies: list view with live search and
// filters, a "best of the sale" view, a detail view per deal, and a
// "how we check" page. All data comes from deals.js in this folder; the
// page makes no network request of its own.

import { CATEGORIES, DEALS, CHECKED_LABEL, discountPct, savedAmount, money } from "./deals.js";

const view = document.getElementById("view");
const CYBER_MONDAY_END = new Date("2026-11-30T23:59:59-05:00");

const VERDICT_LABEL = { "new-low": "New low", strong: "Strong deal", good: "Good deal" };

const ICONS = {
  audio:
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10H4z" fill="currentColor"/><path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  computing:
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="9" y1="20" x2="15" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  tvs:
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="2" y="5" width="20" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  "smart-home":
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" fill="currentColor"/></svg>',
  "gaming-toys":
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 8h10a5 5 0 014.9 6l-.8 3.5a2 2 0 01-3.7.6L16 16h-8l-1.4 2.1a2 2 0 01-3.7-.6L2.1 14A5 5 0 017 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 11v3M5.5 12.5h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  home:
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" fill="currentColor"/></svg>',
  "wearables-phones":
    '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="10.5" y1="18.5" x2="13.5" y2="18.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

function storeClass(store) {
  return store.toLowerCase().replaceAll(" ", "");
}

function stateFromHash() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/");
  return { page: parts[0] || "", arg: parts[1] ? decodeURIComponent(parts[1]) : "" };
}

function countdownText() {
  const now = new Date();
  const diff = CYBER_MONDAY_END - now;
  if (diff <= 0) return "Cyber Monday has ended — most of these prices have expired.";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return `Cyber Monday ends in <b>${days}d ${hours}h ${mins}m</b> — these prices were checked ${esc(CHECKED_LABEL.toLowerCase().replace("checked ", ""))}.`;
}

function statsBar() {
  const totalSaved = DEALS.reduce((sum, d) => sum + savedAmount(d), 0);
  const biggest = Math.max(...DEALS.map((d) => discountPct(d)));
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  return `<div class="stats">
    <div class="stat"><b>${DEALS.length}</b><span>Deals checked</span></div>
    <div class="stat"><b>${newLows}</b><span>New lows</span></div>
    <div class="stat"><b>${biggest}%</b><span>Biggest cut</span></div>
    <div class="stat"><b>$${Math.round(totalSaved).toLocaleString("en-US")}</b><span>Total savings</span></div>
  </div>`;
}

function hero() {
  return `<section class="hero">
    <h1>Real Black Friday deals. <span class="hl">Checked by hand.</span></h1>
    <p class="lede">25 deals from Amazon, Best Buy and Walmart — every price read at the store or in a deals source that names the store on Nov 27, 2026, with the usual price, the saving and an honest verdict on whether it is really a deal.</p>
    <div class="countdown" id="countdown">${countdownText()}</div>
    ${statsBar()}
  </section>`;
}

let filters = { q: "", category: "all", store: "all", minDiscount: 0, sort: "discount" };

function applyFilters(list) {
  const q = filters.q.trim().toLowerCase();
  let out = list.filter((d) => {
    if (filters.category !== "all" && d.category !== filters.category) return false;
    if (filters.store !== "all" && d.store !== filters.store) return false;
    if (discountPct(d) < filters.minDiscount) return false;
    if (q) {
      const hay = `${d.product} ${d.brand} ${d.store} ${categoryLabel(d.category)}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a),
    savings: (a, b) => savedAmount(b) - savedAmount(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
  };
  return out.sort(by[filters.sort] || by.discount);
}

function cardHtml(d) {
  return `<article class="card">
    <div class="card-top">
      <span class="cat">${ICONS[d.category] || ""}${esc(categoryLabel(d.category))}</span>
      <span class="verdict ${esc(d.verdict)}">${esc(VERDICT_LABEL[d.verdict])}</span>
    </div>
    <h2><a href="#/deal/${esc(d.id)}">${esc(d.product)}</a></h2>
    <div class="store-row"><span class="store-badge ${storeClass(d.store)}">${esc(d.store)}</span><span>Ends ${esc(d.ends)}</span></div>
    <div class="price-row">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">${money(d.usual)}</span>
      <span class="save-chip">Save ${money(savedAmount(d))} (${discountPct(d)}%)</span>
    </div>
    <p class="blurb">${esc(d.blurb)}</p>
    <p class="meta">${esc(d.checked)} · ${d.linkKind === "product" ? "Links to the product page" : "Links to the store search for this product"}</p>
    <div class="actions">
      <a class="btn btn-primary" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <a class="btn btn-ghost" href="#/deal/${esc(d.id)}">Details</a>
    </div>
  </article>`;
}

function listView(title, list, showFilters) {
  const rows = applyFilters(list);
  const pills = [`<button class="pill${filters.category === "all" ? " active" : ""}" data-cat="all">All</button>`]
    .concat(
      CATEGORIES.map(
        (c) =>
          `<button class="pill${filters.category === c.id ? " active" : ""}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`,
      ),
    )
    .join("");
  const toolbar = showFilters
    ? `<div class="toolbar">
      <div class="searchrow">
        <input type="search" id="q" placeholder="Search deals — try “AirPods”, “TV” or “LEGO”…" value="${esc(filters.q)}" aria-label="Search deals">
      </div>
      <div class="filters">
        <label for="store">Store</label>
        <select id="store">
          <option value="all">All stores</option>
          ${["Amazon", "Best Buy", "Walmart"].map((s) => `<option value="${s}"${filters.store === s ? " selected" : ""}>${s}</option>`).join("")}
        </select>
        <label for="minDiscount">Min. discount</label>
        <select id="minDiscount">
          ${[0, 20, 30, 40, 50, 60].map((n) => `<option value="${n}"${filters.minDiscount === n ? " selected" : ""}>${n === 0 ? "Any" : n + "% off or more"}</option>`).join("")}
        </select>
        <label for="sort">Sort by</label>
        <select id="sort">
          <option value="discount"${filters.sort === "discount" ? " selected" : ""}>Biggest % off</option>
          <option value="savings"${filters.sort === "savings" ? " selected" : ""}>Most dollars saved</option>
          <option value="priceAsc"${filters.sort === "priceAsc" ? " selected" : ""}>Lowest price</option>
          <option value="priceDesc"${filters.sort === "priceDesc" ? " selected" : ""}>Highest price</option>
        </select>
      </div>
      <div class="pills" id="pills">${pills}</div>
      <p class="resultline"><b>${rows.length}</b> of ${list.length} deals match.</p>
    </div>`
    : "";
  const grid =
    rows.length === 0
      ? `<div class="empty"><b>No deals match those filters.</b><br>Try a different search word, a lower discount, or another store.</div>`
      : rows.map(cardHtml).join("");
  return `${hero()}${toolbar}<div class="grid">${grid}</div>`;
}

function detailView(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) {
    return `<div class="detail"><a class="back" href="#/">&larr; Back to all deals</a><h1>Deal not found</h1><p>That deal is not in this roundup. It may have sold out and been removed.</p></div>`;
  }
  const idx = DEALS.indexOf(d);
  const prev = DEALS[(idx - 1 + DEALS.length) % DEALS.length];
  const next = DEALS[(idx + 1) % DEALS.length];
  return `<article class="detail">
    <a class="back" href="#/">&larr; Back to all deals</a>
    <h1>${esc(d.product)}</h1>
    <div class="store-row">
      <span class="store-badge ${storeClass(d.store)}">${esc(d.store)}</span>
      <span class="cat">${ICONS[d.category] || ""}${esc(categoryLabel(d.category))}</span>
      <span class="verdict ${esc(d.verdict)}">${esc(VERDICT_LABEL[d.verdict])}</span>
    </div>
    <div class="price-box">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">Usual price ${money(d.usual)}</span>
      <span class="save">You save ${money(savedAmount(d))} (${discountPct(d)}% off)</span>
    </div>
    <h2>What it is</h2>
    <p>${esc(d.blurb)}</p>
    <ul>${d.specs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <h2>Is it really a deal?</h2>
    <div class="verdict-box ${esc(d.verdict)}"><strong>${esc(VERDICT_LABEL[d.verdict])}.</strong> ${esc(d.verdictNote)}</div>
    <h2>How we checked it</h2>
    <div class="evidence"><strong>${esc(d.checked)}.</strong> ${esc(d.evidence)}</div>
    <p>Sale ends ${esc(d.ends)}. Prices can change or sell out — confirm the live price at the store before you buy. ${d.linkKind === "product" ? "The button below goes straight to the product page." : "The button below goes to the store's search page for this product, because the store's product pages block automated reads."}</p>
    <div class="actions">
      <a class="btn btn-primary" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} — ${money(d.sale)}</a>
      <a class="btn btn-ghost" href="#/">Back to all deals</a>
    </div>
    <nav class="pager">
      <a href="#/deal/${esc(prev.id)}">&larr; ${esc(prev.product)}</a>
      <a href="#/deal/${esc(next.id)}">${esc(next.product)} &rarr;</a>
    </nav>
  </article>`;
}

function howView() {
  return `<section class="section">
    <h2>How we check every deal</h2>
    <p>Deal Scout is a hand-checked roundup, not a price feed. On Nov 27, 2026 we read each price at the store itself or in a deals source that names the store, and we wrote down the sale price, the usual price and where we read it. Nothing on this page is a guess, a placeholder or a copied listing.</p>
    <div class="how-grid">
      <div class="how-step"><b>1. Find it live</b><p>We look for the deal on the store's own pages and in roundups from DealNews, Tom's Guide, 9to5Toys, Slickdeals and the stores' own Black Friday releases.</p></div>
      <div class="how-step"><b>2. Read both prices</b><p>We record the sale price and the usual price exactly as the source shows them, plus the date we checked. If a source disagrees, we take the store's own page.</p></div>
      <div class="how-step"><b>3. Give a verdict</b><p>New low means the lowest price ever seen for that item. Strong means a deep cut. Good means a real saving that is not record-breaking — or a cheaper identical deal exists elsewhere.</p></div>
    </div>
    <h2>What the verdicts mean</h2>
    <ul>
      <li><strong>New low</strong> — the lowest price we have seen for this exact item, backed by the store or a price tracker.</li>
      <li><strong>Strong deal</strong> — a deep cut (usually 40% or more) that beats the item's normal street price by a wide margin.</li>
      <li><strong>Good deal</strong> — a genuine saving, but either the discount is modest or the same item is cheaper at another store we list.</li>
    </ul>
    <h2>What we do not do</h2>
    <ul>
      <li>We never list a product, store, price or link that no store or deals source showed when we checked it.</li>
      <li>We never copy another site's brand, text or images. The design, words and icons here are our own.</li>
      <li>We never show a price without saying when it was checked. Prices move fast on Black Friday — a deal checked this morning can be gone by tonight.</li>
    </ul>
    <p><a href="#/">&larr; Back to all deals</a></p>
  </section>`;
}

function render() {
  const { page, arg } = stateFromHash();
  if (page === "deal") {
    view.innerHTML = detailView(arg);
  } else if (page === "best") {
    const best = DEALS.filter((d) => d.verdict === "new-low" || discountPct(d) >= 50);
    view.innerHTML = listView("Best of the sale", best, false);
  } else if (page === "how") {
    view.innerHTML = howView();
  } else {
    view.innerHTML = listView("All deals", DEALS, true);
  }
  window.scrollTo(0, 0);
  bindToolbar();
}

function bindToolbar() {
  const q = document.getElementById("q");
  if (q) {
    q.addEventListener("input", () => {
      filters.q = q.value;
      renderListOnly();
    });
  }
  const store = document.getElementById("store");
  if (store) store.addEventListener("change", () => { filters.store = store.value; render(); });
  const minDiscount = document.getElementById("minDiscount");
  if (minDiscount) minDiscount.addEventListener("change", () => { filters.minDiscount = Number(minDiscount.value); render(); });
  const sort = document.getElementById("sort");
  if (sort) sort.addEventListener("change", () => { filters.sort = sort.value; render(); });
  const pills = document.getElementById("pills");
  if (pills) {
    pills.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => { filters.category = pill.dataset.cat; render(); });
    });
  }
}

function renderListOnly() {
  // Re-render the grid and result count without rebuilding the toolbar,
  // so the search box keeps focus while typing.
  const rows = applyFilters(DEALS);
  const grid = view.querySelector(".grid");
  const line = view.querySelector(".resultline");
  if (grid) {
    grid.innerHTML =
      rows.length === 0
        ? `<div class="empty"><b>No deals match those filters.</b><br>Try a different search word, a lower discount, or another store.</div>`
        : rows.map(cardHtml).join("");
  }
  if (line) line.innerHTML = `<b>${rows.length}</b> of ${DEALS.length} deals match.`;
}

window.addEventListener("hashchange", render);
render();
setInterval(() => {
  const el = document.getElementById("countdown");
  if (el) el.innerHTML = countdownText();
}, 60000);
