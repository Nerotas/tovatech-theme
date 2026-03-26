const QUOTE_CLICK_EVENT = "quote_cta_click";

function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function sendQuoteEvent(payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: QUOTE_CLICK_EVENT,
    ...payload,
  });
}

function addMissingQueryParam(params, key, value) {
  const normalizedValue = normalizeText(value);
  if (!normalizedValue || params.has(key)) return;
  params.set(key, normalizedValue);
}

function buildPrefillQuestion(quoteProductName, quoteProductSku, quoteProductId) {
  const productLabel =
    normalizeText(quoteProductName) ||
    normalizeText(quoteProductSku) ||
    (quoteProductId ? `product ID ${quoteProductId}` : "this product");
  const skuLine = quoteProductSku ? `\n\nSKU: ${quoteProductSku}` : "";

  return `Hi Tovatech team,\n\nI'm requesting pricing for ${productLabel}. Please share pricing, lead time, and the recommended setup for my application.${skuLine}`;
}

function enrichQuoteLink(link) {
  const href = normalizeText(link.getAttribute("href"));
  if (!href) return;

  let linkUrl;
  try {
    linkUrl = new URL(href, window.location.origin);
  } catch (error) {
    return;
  }

  const params = linkUrl.searchParams;
  const quoteSource = normalizeText(link.dataset.quoteSource);
  const quoteProductId = normalizeText(link.dataset.quoteProductId);
  const quoteProductSku = normalizeText(link.dataset.quoteProductSku);
  const quoteProductName = normalizeText(link.dataset.quoteProductName);
  const quoteProductPath = normalizeText(link.dataset.quoteProductPath);

  addMissingQueryParam(params, "quote_source", quoteSource);
  addMissingQueryParam(params, "quote_product_id", quoteProductId);
  addMissingQueryParam(params, "quote_product_sku", quoteProductSku);
  addMissingQueryParam(params, "quote_product_name", quoteProductName);
  addMissingQueryParam(params, "quote_product_path", quoteProductPath);

  if (!params.has("prefill_question")) {
    params.set(
      "prefill_question",
      buildPrefillQuestion(quoteProductName, quoteProductSku, quoteProductId)
    );
  }

  const isSameOrigin = linkUrl.origin === window.location.origin;
  const updatedHref = isSameOrigin
    ? `${linkUrl.pathname}${linkUrl.search}${linkUrl.hash}`
    : linkUrl.toString();

  link.setAttribute("href", updatedHref);
}

function onQuoteCtaClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const link = target.closest("[data-quote-cta]");
  if (!link) return;

  enrichQuoteLink(link);

  const quoteSource = normalizeText(link.dataset.quoteSource);
  const quoteProductId = normalizeText(link.dataset.quoteProductId);
  const quoteProductSku = normalizeText(link.dataset.quoteProductSku);
  const quoteProductName = normalizeText(link.dataset.quoteProductName);
  const quoteProductPath = normalizeText(link.dataset.quoteProductPath);

  sendQuoteEvent({
    event_category: "Quote CTA",
    event_label: quoteProductName || quoteProductSku || quoteProductId || quoteSource || "quote",
    quote_source: quoteSource,
    quote_product_id: quoteProductId,
    quote_product_sku: quoteProductSku,
    quote_product_name: quoteProductName,
    quote_product_path: quoteProductPath,
    page_path: window.location.pathname,
  });
}

let isBound = false;

export default function quoteClickTracking() {
  if (isBound) return;

  document.body.addEventListener("click", onQuoteCtaClick);
  isBound = true;
}
