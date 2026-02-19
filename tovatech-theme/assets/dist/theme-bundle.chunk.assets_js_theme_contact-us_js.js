"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_contact-us_js"],{

/***/ "./assets/js/theme/contact-us.js":
/*!***************************************!*\
  !*** ./assets/js/theme/contact-us.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ContactUs)
/* harmony export */ });
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _common_models_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/models/forms */ "./assets/js/theme/common/models/forms.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }




var ContactUs = /*#__PURE__*/function (_PageManager) {
  function ContactUs() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(ContactUs, _PageManager);
  var _proto = ContactUs.prototype;
  _proto.onReady = function onReady() {
    this.prefillQuoteContext();
    this.registerContactFormValidation();
  };
  _proto.readQueryParam = function readQueryParam(params, key) {
    return String(params.get(key) || "").replace(/\s+/g, " ").trim();
  };
  _proto.prefillQuoteContext = function prefillQuoteContext() {
    if (typeof window === "undefined" || typeof URLSearchParams === "undefined") return;
    var params = new URLSearchParams(window.location.search);
    var quoteProductSku = this.readQueryParam(params, "quote_product_sku");
    var quoteProductName = this.readQueryParam(params, "quote_product_name");
    if (!quoteProductName && !quoteProductSku) return;
    var textarea = document.querySelector('form[data-contact-form] textarea[name="contact_question"]');
    if (!textarea || textarea.value.trim()) return;
    var productLabel = quoteProductName || quoteProductSku || "this product";
    var skuLine = quoteProductSku ? "\n\nSKU: " + quoteProductSku : "";
    textarea.value = "Hi Tovatech team,\n\nI'm interested in a quote for " + productLabel + ". Could you please share pricing, lead time, and the recommended setup for my application?\n" + skuLine;
  };
  _proto.registerContactFormValidation = function registerContactFormValidation() {
    var formSelector = "form[data-contact-form]";
    var contactUsValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_1__["default"])({
      submit: formSelector + " input[type=\"submit\"]",
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.announceInputErrorMessage
    });
    var $contactForm = $(formSelector);
    contactUsValidator.add([{
      selector: formSelector + " input[name=\"contact_email\"]",
      validate: function validate(cb, val) {
        var result = _common_models_forms__WEBPACK_IMPORTED_MODULE_2__["default"].email(val);
        cb(result);
      },
      errorMessage: this.context.contactEmail
    }, {
      selector: formSelector + " textarea[name=\"contact_question\"]",
      validate: function validate(cb, val) {
        var result = _common_models_forms__WEBPACK_IMPORTED_MODULE_2__["default"].notEmpty(val);
        cb(result);
      },
      errorMessage: this.context.contactQuestion
    }]);
    $contactForm.on("submit", function (event) {
      contactUsValidator.performCheck();
      if (contactUsValidator.areAll("valid")) {
        return;
      }
      event.preventDefault();
    });
  };
  return ContactUs;
}(_page_manager__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jb250YWN0LXVzX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlDO0FBQ1Y7QUFDVztBQUM0QjtBQUFBLElBRWpESSxTQUFTLDBCQUFBQyxZQUFBO0VBQUEsU0FBQUQsVUFBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQUMsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsY0FBQSxDQUFBSixTQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBSSxNQUFBLEdBQUFMLFNBQUEsQ0FBQU0sU0FBQTtFQUFBRCxNQUFBLENBQzVCRSxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ1IsSUFBSSxDQUFDQyxtQkFBbUIsQ0FBQyxDQUFDO0lBQzFCLElBQUksQ0FBQ0MsNkJBQTZCLENBQUMsQ0FBQztFQUN0QyxDQUFDO0VBQUFKLE1BQUEsQ0FFREssY0FBYyxHQUFkLFNBQUFBLGNBQWNBLENBQUNDLE1BQU0sRUFBRUMsR0FBRyxFQUFFO0lBQzFCLE9BQU9DLE1BQU0sQ0FBQ0YsTUFBTSxDQUFDRyxHQUFHLENBQUNGLEdBQUcsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUNqQ0csT0FBTyxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FDcEJDLElBQUksQ0FBQyxDQUFDO0VBQ1gsQ0FBQztFQUFBWCxNQUFBLENBRURHLG1CQUFtQixHQUFuQixTQUFBQSxtQkFBbUJBLENBQUEsRUFBRztJQUNwQixJQUFJLE9BQU9TLE1BQU0sS0FBSyxXQUFXLElBQUksT0FBT0MsZUFBZSxLQUFLLFdBQVcsRUFBRTtJQUU3RSxJQUFNUCxNQUFNLEdBQUcsSUFBSU8sZUFBZSxDQUFDRCxNQUFNLENBQUNFLFFBQVEsQ0FBQ0MsTUFBTSxDQUFDO0lBQzFELElBQU1DLGVBQWUsR0FBRyxJQUFJLENBQUNYLGNBQWMsQ0FBQ0MsTUFBTSxFQUFFLG1CQUFtQixDQUFDO0lBQ3hFLElBQU1XLGdCQUFnQixHQUFHLElBQUksQ0FBQ1osY0FBYyxDQUFDQyxNQUFNLEVBQUUsb0JBQW9CLENBQUM7SUFDMUUsSUFBSSxDQUFDVyxnQkFBZ0IsSUFBSSxDQUFDRCxlQUFlLEVBQUU7SUFFM0MsSUFBTUUsUUFBUSxHQUFHQyxRQUFRLENBQUNDLGFBQWEsQ0FDckMsMkRBQ0YsQ0FBQztJQUNELElBQUksQ0FBQ0YsUUFBUSxJQUFJQSxRQUFRLENBQUNHLEtBQUssQ0FBQ1YsSUFBSSxDQUFDLENBQUMsRUFBRTtJQUV4QyxJQUFNVyxZQUFZLEdBQUdMLGdCQUFnQixJQUFJRCxlQUFlLElBQUksY0FBYztJQUMxRSxJQUFNTyxPQUFPLEdBQUdQLGVBQWUsaUJBQWVBLGVBQWUsR0FBSyxFQUFFO0lBRXBFRSxRQUFRLENBQUNHLEtBQUssMkRBRWNDLFlBQVksb0dBQzFDQyxPQUFTO0VBQ1QsQ0FBQztFQUFBdkIsTUFBQSxDQUVESSw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFBLEVBQUc7SUFDOUIsSUFBTW9CLFlBQVksR0FBRyx5QkFBeUI7SUFDOUMsSUFBTUMsa0JBQWtCLEdBQUdqQyx1REFBRyxDQUFDO01BQzdCa0MsTUFBTSxFQUFLRixZQUFZLDRCQUF1QjtNQUM5Q0csR0FBRyxFQUFFakMsK0VBQXlCQTtJQUNoQyxDQUFDLENBQUM7SUFDRixJQUFNa0MsWUFBWSxHQUFHQyxDQUFDLENBQUNMLFlBQVksQ0FBQztJQUVwQ0Msa0JBQWtCLENBQUNLLEdBQUcsQ0FBQyxDQUNyQjtNQUNFQyxRQUFRLEVBQUtQLFlBQVksbUNBQThCO01BQ3ZEUSxRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBR0MsRUFBRSxFQUFFQyxHQUFHLEVBQUs7UUFDckIsSUFBTUMsTUFBTSxHQUFHMUMsNERBQUssQ0FBQzJDLEtBQUssQ0FBQ0YsR0FBRyxDQUFDO1FBRS9CRCxFQUFFLENBQUNFLE1BQU0sQ0FBQztNQUNaLENBQUM7TUFDREUsWUFBWSxFQUFFLElBQUksQ0FBQ0MsT0FBTyxDQUFDQztJQUM3QixDQUFDLEVBQ0Q7TUFDRVIsUUFBUSxFQUFLUCxZQUFZLHlDQUFvQztNQUM3RFEsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRUMsR0FBRyxFQUFLO1FBQ3JCLElBQU1DLE1BQU0sR0FBRzFDLDREQUFLLENBQUMrQyxRQUFRLENBQUNOLEdBQUcsQ0FBQztRQUVsQ0QsRUFBRSxDQUFDRSxNQUFNLENBQUM7TUFDWixDQUFDO01BQ0RFLFlBQVksRUFBRSxJQUFJLENBQUNDLE9BQU8sQ0FBQ0c7SUFDN0IsQ0FBQyxDQUNGLENBQUM7SUFFRmIsWUFBWSxDQUFDYyxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUNDLEtBQUssRUFBSztNQUNuQ2xCLGtCQUFrQixDQUFDbUIsWUFBWSxDQUFDLENBQUM7TUFFakMsSUFBSW5CLGtCQUFrQixDQUFDb0IsTUFBTSxDQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQ3RDO01BQ0Y7TUFFQUYsS0FBSyxDQUFDRyxjQUFjLENBQUMsQ0FBQztJQUN4QixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUEsT0FBQW5ELFNBQUE7QUFBQSxFQXhFb0NKLHFEQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvY29udGFjdC11cy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSBcIi4vcGFnZS1tYW5hZ2VyXCI7XG5pbXBvcnQgbm9kIGZyb20gXCIuL2NvbW1vbi9ub2RcIjtcbmltcG9ydCBmb3JtcyBmcm9tIFwiLi9jb21tb24vbW9kZWxzL2Zvcm1zXCI7XG5pbXBvcnQgeyBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIH0gZnJvbSBcIi4vY29tbW9uL3V0aWxzL2Zvcm0tdXRpbHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29udGFjdFVzIGV4dGVuZHMgUGFnZU1hbmFnZXIge1xuICBvblJlYWR5KCkge1xuICAgIHRoaXMucHJlZmlsbFF1b3RlQ29udGV4dCgpO1xuICAgIHRoaXMucmVnaXN0ZXJDb250YWN0Rm9ybVZhbGlkYXRpb24oKTtcbiAgfVxuXG4gIHJlYWRRdWVyeVBhcmFtKHBhcmFtcywga2V5KSB7XG4gICAgcmV0dXJuIFN0cmluZyhwYXJhbXMuZ2V0KGtleSkgfHwgXCJcIilcbiAgICAgIC5yZXBsYWNlKC9cXHMrL2csIFwiIFwiKVxuICAgICAgLnRyaW0oKTtcbiAgfVxuXG4gIHByZWZpbGxRdW90ZUNvbnRleHQoKSB7XG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIgfHwgdHlwZW9mIFVSTFNlYXJjaFBhcmFtcyA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xuXG4gICAgY29uc3QgcGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh3aW5kb3cubG9jYXRpb24uc2VhcmNoKTtcbiAgICBjb25zdCBxdW90ZVByb2R1Y3RTa3UgPSB0aGlzLnJlYWRRdWVyeVBhcmFtKHBhcmFtcywgXCJxdW90ZV9wcm9kdWN0X3NrdVwiKTtcbiAgICBjb25zdCBxdW90ZVByb2R1Y3ROYW1lID0gdGhpcy5yZWFkUXVlcnlQYXJhbShwYXJhbXMsIFwicXVvdGVfcHJvZHVjdF9uYW1lXCIpO1xuICAgIGlmICghcXVvdGVQcm9kdWN0TmFtZSAmJiAhcXVvdGVQcm9kdWN0U2t1KSByZXR1cm47XG5cbiAgICBjb25zdCB0ZXh0YXJlYSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAnZm9ybVtkYXRhLWNvbnRhY3QtZm9ybV0gdGV4dGFyZWFbbmFtZT1cImNvbnRhY3RfcXVlc3Rpb25cIl0nXG4gICAgKTtcbiAgICBpZiAoIXRleHRhcmVhIHx8IHRleHRhcmVhLnZhbHVlLnRyaW0oKSkgcmV0dXJuO1xuXG4gICAgY29uc3QgcHJvZHVjdExhYmVsID0gcXVvdGVQcm9kdWN0TmFtZSB8fCBxdW90ZVByb2R1Y3RTa3UgfHwgXCJ0aGlzIHByb2R1Y3RcIjtcbiAgICBjb25zdCBza3VMaW5lID0gcXVvdGVQcm9kdWN0U2t1ID8gYFxcblxcblNLVTogJHtxdW90ZVByb2R1Y3RTa3V9YCA6IFwiXCI7XG5cbiAgICB0ZXh0YXJlYS52YWx1ZSA9IGBIaSBUb3ZhdGVjaCB0ZWFtLFxuXG5JJ20gaW50ZXJlc3RlZCBpbiBhIHF1b3RlIGZvciAke3Byb2R1Y3RMYWJlbH0uIENvdWxkIHlvdSBwbGVhc2Ugc2hhcmUgcHJpY2luZywgbGVhZCB0aW1lLCBhbmQgdGhlIHJlY29tbWVuZGVkIHNldHVwIGZvciBteSBhcHBsaWNhdGlvbj9cbiR7c2t1TGluZX1gO1xuICB9XG5cbiAgcmVnaXN0ZXJDb250YWN0Rm9ybVZhbGlkYXRpb24oKSB7XG4gICAgY29uc3QgZm9ybVNlbGVjdG9yID0gXCJmb3JtW2RhdGEtY29udGFjdC1mb3JtXVwiO1xuICAgIGNvbnN0IGNvbnRhY3RVc1ZhbGlkYXRvciA9IG5vZCh7XG4gICAgICBzdWJtaXQ6IGAke2Zvcm1TZWxlY3Rvcn0gaW5wdXRbdHlwZT1cInN1Ym1pdFwiXWAsXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXG4gICAgfSk7XG4gICAgY29uc3QgJGNvbnRhY3RGb3JtID0gJChmb3JtU2VsZWN0b3IpO1xuXG4gICAgY29udGFjdFVzVmFsaWRhdG9yLmFkZChbXG4gICAgICB7XG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtU2VsZWN0b3J9IGlucHV0W25hbWU9XCJjb250YWN0X2VtYWlsXCJdYCxcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gZm9ybXMuZW1haWwodmFsKTtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmNvbnRhY3RFbWFpbCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtU2VsZWN0b3J9IHRleHRhcmVhW25hbWU9XCJjb250YWN0X3F1ZXN0aW9uXCJdYCxcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gZm9ybXMubm90RW1wdHkodmFsKTtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmNvbnRhY3RRdWVzdGlvbixcbiAgICAgIH0sXG4gICAgXSk7XG5cbiAgICAkY29udGFjdEZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XG4gICAgICBjb250YWN0VXNWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG5cbiAgICAgIGlmIChjb250YWN0VXNWYWxpZGF0b3IuYXJlQWxsKFwidmFsaWRcIikpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG59XG4iXSwibmFtZXMiOlsiUGFnZU1hbmFnZXIiLCJub2QiLCJmb3JtcyIsImFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UiLCJDb250YWN0VXMiLCJfUGFnZU1hbmFnZXIiLCJhcHBseSIsImFyZ3VtZW50cyIsIl9pbmhlcml0c0xvb3NlIiwiX3Byb3RvIiwicHJvdG90eXBlIiwib25SZWFkeSIsInByZWZpbGxRdW90ZUNvbnRleHQiLCJyZWdpc3RlckNvbnRhY3RGb3JtVmFsaWRhdGlvbiIsInJlYWRRdWVyeVBhcmFtIiwicGFyYW1zIiwia2V5IiwiU3RyaW5nIiwiZ2V0IiwicmVwbGFjZSIsInRyaW0iLCJ3aW5kb3ciLCJVUkxTZWFyY2hQYXJhbXMiLCJsb2NhdGlvbiIsInNlYXJjaCIsInF1b3RlUHJvZHVjdFNrdSIsInF1b3RlUHJvZHVjdE5hbWUiLCJ0ZXh0YXJlYSIsImRvY3VtZW50IiwicXVlcnlTZWxlY3RvciIsInZhbHVlIiwicHJvZHVjdExhYmVsIiwic2t1TGluZSIsImZvcm1TZWxlY3RvciIsImNvbnRhY3RVc1ZhbGlkYXRvciIsInN1Ym1pdCIsInRhcCIsIiRjb250YWN0Rm9ybSIsIiQiLCJhZGQiLCJzZWxlY3RvciIsInZhbGlkYXRlIiwiY2IiLCJ2YWwiLCJyZXN1bHQiLCJlbWFpbCIsImVycm9yTWVzc2FnZSIsImNvbnRleHQiLCJjb250YWN0RW1haWwiLCJub3RFbXB0eSIsImNvbnRhY3RRdWVzdGlvbiIsIm9uIiwiZXZlbnQiLCJwZXJmb3JtQ2hlY2siLCJhcmVBbGwiLCJwcmV2ZW50RGVmYXVsdCIsImRlZmF1bHQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==