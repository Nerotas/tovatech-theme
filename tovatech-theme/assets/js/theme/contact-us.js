import PageManager from "./page-manager";
import nod from "./common/nod";
import forms from "./common/models/forms";
import { announceInputErrorMessage } from "./common/utils/form-utils";

export default class ContactUs extends PageManager {
  onReady() {
    this.prefillQuoteContext();
    this.registerContactFormValidation();
  }

  readQueryParam(params, key) {
    return String(params.get(key) || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  prefillQuoteContext() {
    if (typeof window === "undefined" || typeof URLSearchParams === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const quoteProductSku = this.readQueryParam(params, "quote_product_sku");
    const quoteProductName = this.readQueryParam(params, "quote_product_name");
    if (!quoteProductName && !quoteProductSku) return;

    const textarea = document.querySelector(
      'form[data-contact-form] textarea[name="contact_question"]'
    );
    if (!textarea || textarea.value.trim()) return;

    const productLabel = quoteProductName || quoteProductSku || "this product";
    const skuLine = quoteProductSku ? `\n\nSKU: ${quoteProductSku}` : "";

    textarea.value = `Hi Tovatech team,

I'm interested in a quote for ${productLabel}. Could you please share pricing, lead time, and the recommended setup for my application?
${skuLine}`;
  }

  registerContactFormValidation() {
    const formSelector = "form[data-contact-form]";
    const contactUsValidator = nod({
      submit: `${formSelector} input[type="submit"]`,
      tap: announceInputErrorMessage,
    });
    const $contactForm = $(formSelector);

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
