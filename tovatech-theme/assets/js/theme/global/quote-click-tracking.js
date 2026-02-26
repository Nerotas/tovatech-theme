const QUOTE_CLICK_EVENT = "quote_cta_click";

function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function sendQuoteEvent(payload) {
  if (typeof window.gtag === "function") {
    window.gtag("event", QUOTE_CLICK_EVENT, payload);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: QUOTE_CLICK_EVENT,
      ...payload,
    });
  }
}

function onQuoteCtaClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const link = target.closest("[data-quote-cta]");
  if (!link) return;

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
