// Black Friday Deal Finder — render, search, filter, sort and the deal detail view.
// All data comes from ./data.js. Nothing here loads over the network.

import { deals } from "./data.js";

const $ = (s) => document.querySelector(s);
const listEl = $("#list");
const detailEl = $("#detail");
const countEl = $("#count");
const statsEl = $("#stats");
const qEl = $("#q");
const catEl = $("#cat");
const storeEl = $("#store");
const minoffEl = $("#minoff");
const sortEl = $("#sort");
const realOnlyEl = $("#realonly");

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
function discount(d) {
  return (d.was - d.price) / d.was;
}
function verdict(d) {
  const off = discount(d);
  if (off >= 0.5) return { label: "STEAL", cls: "steal", text: "A deep cut — half price or better. The kind of deal Black Friday is for." };
  if (off >= 0.3) return { label: "REAL DEAL", cls: "real", text: "A genuine saving — a third or more off the list price." };
  if (off >= 0.2) return { label: "SOLID", cls: "solid", text: "A fair cut. Good if you already wanted this." };
  if (off >= 0.1) return { label: "SMALL CUT", cls: "small", text: "A real discount, but a small one." };
  return { label: "WEAK", cls: "weak", text: "Barely a deal. Wait for Cyber Monday." };
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function card(d) {
  const v = verdict(d);
  const off = Math.round(discount(d) * 100);
  const save = d.was - d.price;
  return `<a class="card" href="#/deal/${esc(d.id)}" data-id="${esc(d.id)}">
    <span class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.category)}</span></span>
    <h3>${esc(d.title)}</h3>
    <span class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${off}%</span></span>
    <span class="save">You save ${money(save)}</span>
    <p class="verdict-line"><span class="badge ${v.cls}">${v.label}</span> ${esc(v.text)}</p>
    <span class="go">View deal &rarr;</span>
  </a>`;
}

function renderStats() {
  const offs = deals.map(discount);
  const avg = offs.reduce((a, b) => a + b, 0) / offs.length;
  const steals = deals.filter((d) => discount(d) >= 0.5).length;
  const real = deals.filter((d) => discount(d) >= 0.3).length;
  const best = Math.max(...offs);
  const stores = new Set(deals.map((d) => d.store)).size;
  statsEl.innerHTML =
    `<div class="stat"><b>${deals.length}</b><span>deals checked</span></div>` +
    `<div class="stat"><b>${Math.round(avg * 100)}%</b><span>average discount</span></div>` +
    `<div class="stat"><b>${steals}</b><span>steals (50%+ off)</span></div>` +
    `<div class="stat"><b>${real}</b><span>real deals (30%+ off)</span></div>` +
    `<div class="stat"><b>-${Math.round(best * 100)}%</b><span>deepest cut</span></div>` +
    `<div class="stat"><b>${stores}</b><span>stores</span></div>`;
}

function fillSelects() {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  catEl.innerHTML = `<option value="">All categories</option>` + cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  storeEl.innerHTML = `<option value="">All stores</option>` + stores.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
}

function currentDeals() {
  const q = qEl.value.trim().toLowerCase();
  const cat = catEl.value;
  const store = storeEl.value;
  const min = Number(minoffEl.value) / 100;
  const realOnly = realOnlyEl.checked;
  let out = deals.filter((d) => {
    if (q && !(d.title.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (discount(d) < min) return false;
    if (realOnly && discount(d) < 0.3) return false;
    return true;
  });
  const sort = sortEl.value;
  if (sort === "off") out = [...out].sort((a, b) => discount(b) - discount(a));
  else if (sort === "save") out = [...out].sort((a, b) => (b.was - b.price) - (a.was - a.price));
  else if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
  return out;
}

function renderList() {
  const out = currentDeals();
  countEl.innerHTML = out.length === deals.length
    ? `Showing <b>${out.length}</b> deals.`
    : `Showing <b>${out.length}</b> of ${deals.length} deals.`;
  listEl.innerHTML = out.length
    ? out.map(card).join("")
    : `<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>`;
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) { detailEl.hidden = true; return; }
  const v = verdict(d);
  const off = Math.round(discount(d) * 100);
  const save = d.was - d.price;
  const when = new Date(d.checked);
  const whenText = when.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  detailEl.innerHTML = `<article class="detail-card">
    <span class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.category)}</span><span>Checked ${esc(whenText)}</span></span>
    <h2>${esc(d.title)}</h2>
    <span class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${off}%</span></span>
    <p class="save">You save ${money(save)} off the list price.</p>
    <p><span class="badge ${v.cls}">${v.label}</span></p>
    <p class="note">${esc(v.text)} ${esc(d.note)}</p>
    <p class="src">Price read from: ${esc(d.source)}.</p>
    <p class="checked">Checked ${esc(whenText)} (UTC ${esc(d.checked)}). Prices can change — the store link shows the current price.</p>
    <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">See it at ${esc(d.store)} &rarr;</a>
    <br><button class="back" id="back">&larr; Back to all deals</button>
  </article>`;
  detailEl.hidden = false;
  $("#back").addEventListener("click", () => { location.hash = "#/"; });
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    document.body.classList.add("detail-mode");
    listEl.style.display = "none";
    renderDetail(m[1]);
  } else {
    document.body.classList.remove("detail-mode");
    listEl.style.display = "";
    detailEl.hidden = true;
    detailEl.innerHTML = "";
  }
}

// Shareable filtered links: ?q=, ?cat=, ?store=, ?minoff=, ?sort=, ?real=1.
function applyParams() {
  const p = new URLSearchParams(location.search);
  if (p.get("q")) qEl.value = p.get("q");
  if (p.get("cat")) catEl.value = p.get("cat");
  if (p.get("store")) storeEl.value = p.get("store");
  if (p.get("minoff")) minoffEl.value = p.get("minoff");
  if (p.get("sort")) sortEl.value = p.get("sort");
  if (p.get("real") === "1") realOnlyEl.checked = true;
}

[qEl, catEl, storeEl, minoffEl, sortEl, realOnlyEl].forEach((el) => el.addEventListener("input", renderList));
window.addEventListener("hashchange", route);

renderStats();
fillSelects();
applyParams();
renderList();
route();
