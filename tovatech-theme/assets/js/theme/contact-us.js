import PageManager from "./page-manager";
import nod from "./common/nod";
import forms from "./common/models/forms";
import { announceInputErrorMessage } from "./common/utils/form-utils";

export default class ContactUs extends PageManager {
  onReady() {
    if (!document.querySelector("form[data-contact-form]")) {
      return;
    }

    this.prefillQuoteContext();
    this.registerContactFormValidation();
  }

  readQueryParam(params, key) {
    return String(params.get(key) || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  buildDefaultQuotePrefill(productLabel, quoteProductSku) {
    const skuLine = quoteProductSku ? `\n\nSKU: ${quoteProductSku}` : "";
    return `Hi Tovatech team,

I'm interested in a quote for ${productLabel}. Could you please share pricing, lead time, and the recommended setup for my application?
${skuLine}`;
  }

  buildTemplatePrefill(templateKey, productLabel) {
    const specialistTemplateMap = {
      elmasonic_e_plus_specialist: "Elmasonic E Plus",
      elmasonic_p_specialist: "Elmasonic P Line",
      elmasonic_select_specialist: "Elmasonic Select",
      elmasonic_xtra_specialist: "Elmasonic Xtra",
      elmasonic_xtra_st_specialist: "Elmasonic Xtra ST",
      elmasonic_xtra_tt_specialist: "Elmasonic Xtra TT",
      shiraclean_specialist: "Shiraclean",
      sol_xp_specialist: "SOL XP",
      elma_dry_specialist: "Elma Dry",
    };
    const lineName = specialistTemplateMap[templateKey];
    if (!lineName) return "";

    const lineLabel = productLabel && productLabel !== "this product" ? productLabel : lineName;

    return `Hi Tovatech team,

I'm interested in ${lineLabel} and would like help choosing the best setup.

Q: What are you cleaning?
A:

Q: What soils/contaminants are you removing?
A:

Q: Largest part dimensions (L x W x H)?
A:

Q: Batch size or daily throughput target?
A:

Q: Do you need heated cleaning cycles?
A:

Q: Any required accessories (basket, beaker setup, lid, etc.)?
A:

Please recommend the best-fit ${lineName} setup, required accessories/chemistry, and current pricing + lead time.`;
  }

  prefillQuoteContext() {
    if (typeof window === "undefined" || typeof URLSearchParams === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const quoteProductSku = this.readQueryParam(params, "quote_product_sku");
    const quoteProductName =
      this.readQueryParam(params, "quote_product_name") ||
      this.readQueryParam(params, "product_name");

    const textarea = document.querySelector(
      'form[data-contact-form] textarea[name="contact_question"]'
    );
    if (!textarea || textarea.value.trim()) return;

    const prefillTemplate = this.readQueryParam(params, "prefill_template").toLowerCase();
    const explicitQuestion =
      this.readQueryParam(params, "contact_question") ||
      this.readQueryParam(params, "prefill_question");

    const productLabel = quoteProductName || quoteProductSku || "this product";
    const templateQuestion = this.buildTemplatePrefill(prefillTemplate, productLabel);
    const fallbackQuestion = this.buildDefaultQuotePrefill(productLabel, quoteProductSku);
    const questionText = explicitQuestion || templateQuestion || fallbackQuestion;
    if (!questionText) return;

    textarea.value = questionText;
  }

  registerContactFormValidation() {
    const formSelector = "form[data-contact-form]";
    const $contactForm = $(formSelector);
    if (!$contactForm.length) return;

    const contactUsValidator = nod({
      submit: `${formSelector} input[type="submit"]`,
      tap: announceInputErrorMessage,
    });

    contactUsValidator.add([
      {
        selector: `${formSelector} input[name="contact_email"]`,
        validate: (cb, val) => {
          const result = forms.email(val);

          cb(result);
        },
        errorMessage: this.context.contactEmail,
      },
      {
        selector: `${formSelector} textarea[name="contact_question"]`,
        validate: (cb, val) => {
          const result = forms.notEmpty(val);

          cb(result);
        },
        errorMessage: this.context.contactQuestion,
      },
    ]);

    $contactForm.on("submit", (event) => {
      contactUsValidator.performCheck();

      if (contactUsValidator.areAll("valid")) {
        return;
      }

      event.preventDefault();
    });
  }
}
