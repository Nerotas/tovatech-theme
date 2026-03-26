const QUOTE_CLICK_EVENT = "quote_cta_click";
const QUOTE_PREFILL_SESSION_KEY = "tova_quote_prefill_v1";
const QUOTE_PREFILL_SESSION_KEYS = [
  "quote_source",
  "quote_context",
  "quote_product_id",
  "quote_product_sku",
  "quote_product_name",
  "quote_product_path",
  "product_name",
  "contact_reason",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "prefill_template",
];
const URL_CONTEXT_PARAM_KEYS = ["contact_question", "product_name", "contact_reason"];

function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeMessageText(value) {
  return String(value || "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function sendQuoteEvent(payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: QUOTE_CLICK_EVENT,
    ...payload,
  });
}

function buildPrefillQuestion(quoteProductName, quoteProductSku, quoteProductId) {
  const productLabel =
    normalizeText(quoteProductName) ||
    normalizeText(quoteProductSku) ||
    (quoteProductId ? `product ID ${quoteProductId}` : "this product");
  const skuLine = quoteProductSku ? `\n\nSKU: ${quoteProductSku}` : "";

  return `Hi Tovatech team,\n\nI'm requesting pricing for ${productLabel}. Please share pricing, lead time, and the recommended setup for my application.${skuLine}`;
}

function isContactUsPath(pathname) {
  return /^\/contact-us\/?$/i.test(String(pathname || ""));
}

function isQuoteLikeParamName(key) {
  const normalizedKey = normalizeText(key).toLowerCase();
  if (!normalizedKey) return false;
  if (normalizedKey.indexOf("quote_") === 0) return true;
  if (normalizedKey.indexOf("prefill_") === 0) return true;
  return URL_CONTEXT_PARAM_KEYS.indexOf(normalizedKey) >= 0;
}

function hasQuoteLikeParams(params) {
  for (const key of params.keys()) {
    if (isQuoteLikeParamName(key)) return true;
  }
  return false;
}

function shouldHandleLink(link, linkUrl) {
  if (link.hasAttribute("data-quote-cta")) return true;
  if (!isContactUsPath(linkUrl.pathname)) return false;
  return hasQuoteLikeParams(linkUrl.searchParams);
}

function buildCleanHref(linkUrl) {
  const nextParams = new URLSearchParams();

  linkUrl.searchParams.forEach((value, key) => {
    const normalizedKey = normalizeText(key).toLowerCase();
    if (!normalizedKey) return;
    if (isQuoteLikeParamName(normalizedKey)) return;

    const normalizedValue = normalizeText(value);
    if (!normalizedValue) return;
    nextParams.append(normalizedKey, normalizedValue);
  });

  const search = nextParams.toString();
  if (linkUrl.origin === window.location.origin) {
    return `${linkUrl.pathname}${search ? `?${search}` : ""}${linkUrl.hash}`;
  }

  const out = new URL(linkUrl.toString());
  out.search = search;
  return out.toString();
}

function persistQuotePrefill(payload) {
  if (typeof window === "undefined" || !window.sessionStorage) return;

  try {
    const out = {
      _ts: Date.now(),
    };

    QUOTE_PREFILL_SESSION_KEYS.forEach((key) => {
      const value = normalizeText(payload[key]);
      if (value) out[key] = value;
    });

    const prefillQuestion = normalizeMessageText(payload.prefill_question);
    const contactQuestion = normalizeMessageText(payload.contact_question) || prefillQuestion;

    if (prefillQuestion) out.prefill_question = prefillQuestion;
    if (contactQuestion) out.contact_question = contactQuestion;

    if (Object.keys(out).length > 1) {
      window.sessionStorage.setItem(QUOTE_PREFILL_SESSION_KEY, JSON.stringify(out));
    }
  } catch (error) {}
}

function readValueFromDataOrParams(link, params, dataKey, paramKey) {
  const dataValue = normalizeText(link.dataset[dataKey]);
  if (dataValue) return dataValue;
  return normalizeText(params.get(paramKey));
}

function buildPrefillPayload(link, linkUrl) {
  const params = linkUrl.searchParams;
  const quoteSource = readValueFromDataOrParams(link, params, "quoteSource", "quote_source");
  const quoteContext = readValueFromDataOrParams(link, params, "quoteContext", "quote_context");
  const quoteProductId = readValueFromDataOrParams(link, params, "quoteProductId", "quote_product_id");
  const quoteProductSku = readValueFromDataOrParams(link, params, "quoteProductSku", "quote_product_sku");
  const quoteProductPath = readValueFromDataOrParams(link, params, "quoteProductPath", "quote_product_path");
  const quoteProductName =
    readValueFromDataOrParams(link, params, "quoteProductName", "quote_product_name") ||
    normalizeText(params.get("product_name"));
  const productName = normalizeText(params.get("product_name")) || quoteProductName;
  const contactReason = normalizeText(params.get("contact_reason"));

  const prefillQuestionFromUrl = normalizeMessageText(params.get("prefill_question"));
  const contactQuestionFromUrl = normalizeMessageText(params.get("contact_question"));
  const generatedPrefillQuestion = buildPrefillQuestion(
    quoteProductName,
    quoteProductSku,
    quoteProductId
  );

  return {
    quote_source: quoteSource,
    quote_context: quoteContext,
    quote_product_id: quoteProductId,
    quote_product_sku: quoteProductSku,
    quote_product_name: quoteProductName,
    quote_product_path: quoteProductPath,
    product_name: productName,
    contact_reason: contactReason,
    utm_source: normalizeText(params.get("utm_source")),
    utm_medium: normalizeText(params.get("utm_medium")),
    utm_campaign: normalizeText(params.get("utm_campaign")),
    utm_content: normalizeText(params.get("utm_content")),
    utm_term: normalizeText(params.get("utm_term")),
    utm_id: normalizeText(params.get("utm_id")),
    prefill_template: normalizeText(params.get("prefill_template")),
    prefill_question: prefillQuestionFromUrl || generatedPrefillQuestion,
    contact_question: contactQuestionFromUrl || prefillQuestionFromUrl || generatedPrefillQuestion,
  };
}

function enrichQuoteLink(link, linkUrl) {
  const payload = buildPrefillPayload(link, linkUrl);
  const updatedHref = buildCleanHref(linkUrl);

  persistQuotePrefill(payload);
  link.setAttribute("href", updatedHref);

  return payload;
}

function onQuoteCtaClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const link = target.closest("a[href]");
  if (!link) return;

  const href = normalizeText(link.getAttribute("href"));
  if (!href) return;

  let linkUrl;
  try {
    linkUrl = new URL(href, window.location.origin);
  } catch (error) {
    return;
  }

  if (!shouldHandleLink(link, linkUrl)) return;

  const payload = enrichQuoteLink(link, linkUrl);

  const quoteSource = normalizeText(payload.quote_source);
  const quoteProductId = normalizeText(payload.quote_product_id);
  const quoteProductSku = normalizeText(payload.quote_product_sku);
  const quoteProductName = normalizeText(payload.quote_product_name);
  const quoteProductPath = normalizeText(payload.quote_product_path);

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
