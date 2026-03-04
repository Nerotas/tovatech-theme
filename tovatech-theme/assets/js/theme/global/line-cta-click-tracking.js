function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function getEventName(type) {
  if (type === "shop_models") return "line_cta_shop_models_click";
  if (type === "request_quote") return "line_cta_request_quote_click";
  if (type === "talk_specialist") return "line_cta_talk_specialist_click";
  return "";
}

function sendLineCtaEvent(payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function onLineCtaClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const link = target.closest("[data-line-cta]");
  if (!link) return;

  const ctaType = normalizeText(link.dataset.lineCtaType);
  const eventName = getEventName(ctaType);
  if (!eventName) return;

  const lineFamily = normalizeText(link.dataset.lineFamily);
  const ctaPosition = normalizeText(link.dataset.ctaPosition) || "hero_top";
  const ctaLabel = normalizeText(link.dataset.ctaLabel || link.textContent);
  const quoteSource = normalizeText(link.dataset.quoteSource);
  const quoteContext = normalizeText(link.dataset.quoteContext);
  const pageTemplate = normalizeText(document.body.dataset.pageType || document.body.dataset.template || "");

  sendLineCtaEvent({
    event: eventName,
    page_path: window.location.pathname,
    page_template: pageTemplate,
    line_family: lineFamily,
    cta_position: ctaPosition,
    cta_label: ctaLabel,
    quote_source: quoteSource,
    quote_context: quoteContext,
  });
}

let isBound = false;

export default function lineCtaClickTracking() {
  if (isBound) return;

  document.body.addEventListener("click", onLineCtaClick);
  isBound = true;
}
