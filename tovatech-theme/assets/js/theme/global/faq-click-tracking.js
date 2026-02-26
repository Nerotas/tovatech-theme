const FAQ_CLICK_EVENT = "faq_click";

function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function hasFaqMarker(element) {
  if (!element) return false;

  const id = normalizeText(element.id).toLowerCase();
  if (id.includes("faq")) return true;

  const className = typeof element.className === "string" ? element.className.toLowerCase() : "";
  return className.includes("faq");
}

function isFaqSummary(summaryEl) {
  let current = summaryEl;

  while (current && current !== document.body) {
    if (hasFaqMarker(current)) return true;
    current = current.parentElement;
  }

  return false;
}

function getFaqSection(summaryEl) {
  let current = summaryEl;

  while (current && current !== document.body) {
    if (hasFaqMarker(current)) {
      const heading = current.querySelector("h1, h2, h3");
      return normalizeText(heading && heading.textContent);
    }
    current = current.parentElement;
  }

  return "";
}

function sendFaqEvent(payload) {
  if (typeof window.gtag === "function") {
    window.gtag("event", FAQ_CLICK_EVENT, payload);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: FAQ_CLICK_EVENT,
      ...payload,
    });
  }
}

function onFaqSummaryClick(event) {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const summary = target.closest("summary");
  if (!summary || !isFaqSummary(summary)) return;

  const question = normalizeText(summary.textContent);
  if (!question) return;

  const details = summary.closest("details");
  const action = details && details.hasAttribute("open") ? "close" : "open";

  sendFaqEvent({
    event_category: "FAQ",
    event_label: question,
    faq_question: question,
    faq_section: getFaqSection(summary),
    faq_action: action,
    page_path: window.location.pathname,
  });
}

let isBound = false;

export default function faqClickTracking() {
  if (isBound) return;

  document.body.addEventListener("click", onFaqSummaryClick);
  isBound = true;
}
