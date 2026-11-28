// DealHunt's HTML: every card and toolbar row, built from the deal data.
// All values are escaped before they reach the page. Prices are formatted
// here, the discount is computed from sale vs usual, and the check time is
// shown in the shopper's own words ("Nov 28, 2026, 10:35 PM WIB" style is
// avoided — the site shows the UTC check time as read).

import { verdictLabels } from "./data.js";

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function usd(amount) {
  const whole = Number.isInteger(amount);
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

export function checkedLabel(iso) {
  const when = new Date(iso);
  return (
    when.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}

function verdictBadge(deal) {
  const label = verdictLabels[deal.verdict] ?? "CHECKED";
  return `<span class="verdict verdict-${escapeHtml(deal.verdict)}">${escapeHtml(label)}</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <div class="hero"><img src="img/${escapeHtml(deal.id)}.jpg" alt="${escapeHtml(deal.title)}" loading="lazy"><span class="off-hero">−${percentOff(deal)}%</span></div>
  <div class="card-body">
  <h3>${escapeHtml(deal.title)}</h3>
  <p class="meta"><span class="store">${escapeHtml(deal.store)}</span><span class="cat">${escapeHtml(deal.category)}</span></p>
  <p class="price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">−${percentOff(deal)}%</span></p>
  <p class="save">You save ${usd(saved(deal))}</p>
  <p class="verdict-line">${verdictBadge(deal)} <span class="evidence">${escapeHtml(deal.evidence)}</span></p>
  <p class="checked">Checked ${checkedLabel(deal.checked)} · ${escapeHtml(deal.source)}</p>
  <p><a class="go" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a></p>
  </div>
</article>`;
}

export function dealGrid(shown) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. Clear the search or pick another category.</p>`;
  }
  return `<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

export function chipRow(label, name, options, active) {
  const chips = options
    .map(
      (option) =>
        `<button type="button" class="chip${option.value === active ? " on" : ""}" data-${name}="${escapeHtml(option.value)}">${escapeHtml(option.label)}</button>`,
    )
    .join("");
  return `<div class="chips"><span class="chips-label">${escapeHtml(label)}</span>${chips}</div>`;
}
