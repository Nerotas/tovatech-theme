"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_account_js"],{

/***/ "./assets/js/theme/account.js":
/*!************************************!*\
  !*** ./assets/js/theme/account.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Account)
/* harmony export */ });
/* harmony import */ var lodash_find__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/find */ "./node_modules/lodash/find.js");
/* harmony import */ var lodash_find__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_find__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_reduce__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/reduce */ "./node_modules/lodash/reduce.js");
/* harmony import */ var lodash_reduce__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_reduce__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _wishlist__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./wishlist */ "./assets/js/theme/wishlist.js");
/* harmony import */ var _common_form_validation__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./common/form-validation */ "./assets/js/theme/common/form-validation.js");
/* harmony import */ var _common_state_country__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./common/state-country */ "./assets/js/theme/common/state-country.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./common/utils/translations-utils */ "./assets/js/theme/common/utils/translations-utils.js");
/* harmony import */ var _common_payment_method__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./common/payment-method */ "./assets/js/theme/common/payment-method.js");
/* harmony import */ var _global_sweet_alert__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* harmony import */ var _global_compare_products__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./global/compare-products */ "./assets/js/theme/global/compare-products.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }










var Account = /*#__PURE__*/function (_PageManager) {
  function Account(context) {
    var _this;
    _this = _PageManager.call(this, context) || this;
    _this.validationDictionary = (0,_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_8__.createTranslationDictionary)(context);
    _this.$state = $('[data-field-type="State"]');
    _this.$body = $("body");
    return _this;
  }
  _inheritsLoose(Account, _PageManager);
  var _proto = Account.prototype;
  _proto.onReady = function onReady() {
    var $editAccountForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("form[data-edit-account-form]");
    var $addressForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("form[data-address-form]");
    var $inboxForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("form[data-inbox-form]");
    var $accountReturnForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("[data-account-return-form]");
    var $paymentMethodForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("form[data-payment-method-form]");
    var $reorderForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)("[data-account-reorder-form]");
    var $invoiceButton = $("[data-print-invoice]");
    (0,_global_compare_products__WEBPACK_IMPORTED_MODULE_11__["default"])(this.context);

    // Injected via template
    this.passwordRequirements = this.context.passwordRequirements;

    // Instantiates wish list JS
    _wishlist__WEBPACK_IMPORTED_MODULE_4__["default"].load(this.context);
    if ($editAccountForm.length) {
      this.registerEditAccountValidation($editAccountForm);
      if (this.$state.is("input")) {
        (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.insertStateHiddenField)(this.$state);
      }
    }
    if ($invoiceButton.length) {
      $invoiceButton.on("click", function () {
        var left = window.screen.availWidth / 2 - 450;
        var top = window.screen.availHeight / 2 - 320;
        var url = $invoiceButton.data("printInvoice");
        window.open(url, "orderInvoice", "width=900,height=650,left=" + left + ",top=" + top + ",scrollbars=1");
      });
    }
    if ($addressForm.length) {
      this.initAddressFormValidation($addressForm);
      if (this.$state.is("input")) {
        (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.insertStateHiddenField)(this.$state);
      }
    }
    if ($inboxForm.length) {
      this.registerInboxValidation($inboxForm);
    }
    if ($accountReturnForm.length) {
      this.initAccountReturnFormValidation($accountReturnForm);
    }
    if ($paymentMethodForm.length) {
      this.initPaymentMethodFormValidation($paymentMethodForm);
    }
    if ($reorderForm.length) {
      this.initReorderForm($reorderForm);
    }
    this.bindDeleteAddress();
    this.bindDeletePaymentMethod();
  }

  /**
   * Binds a submit hook to ensure the customer receives a confirmation dialog before deleting an address
   */;
  _proto.bindDeleteAddress = function bindDeleteAddress() {
    $("[data-delete-address]").on("submit", function (event) {
      var message = $(event.currentTarget).data("deleteAddress");
      if (!window.confirm(message)) {
        event.preventDefault();
      }
    });
  };
  _proto.bindDeletePaymentMethod = function bindDeletePaymentMethod() {
    $("[data-delete-payment-method]").on("submit", function (event) {
      var message = $(event.currentTarget).data("deletePaymentMethod");
      if (!window.confirm(message)) {
        event.preventDefault();
      }
    });
  };
  _proto.initReorderForm = function initReorderForm($reorderForm) {
    var _this2 = this;
    $reorderForm.on("submit", function (event) {
      var $productReorderCheckboxes = $(".account-listItem .form-checkbox:checked");
      var submitForm = false;
      $reorderForm.find('[name^="reorderitem"]').remove();
      $productReorderCheckboxes.each(function (index, productCheckbox) {
        var productId = $(productCheckbox).val();
        var $input = $("<input>", {
          type: "hidden",
          name: "reorderitem[" + productId + "]",
          value: "1"
        });
        submitForm = true;
        $reorderForm.append($input);
      });
      if (!submitForm) {
        event.preventDefault();
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_10__["default"].fire({
          text: _this2.context.selectItem,
          icon: "error"
        });
      }
    });
  };
  _proto.initAddressFormValidation = function initAddressFormValidation($addressForm) {
    var _this3 = this;
    var validationModel = (0,_common_form_validation__WEBPACK_IMPORTED_MODULE_5__["default"])($addressForm, this.context);
    var stateSelector = 'form[data-address-form] [data-field-type="State"]';
    var $stateElement = $(stateSelector);
    var addressValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_3__["default"])({
      submit: 'form[data-address-form] input[type="submit"]',
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.announceInputErrorMessage
    });
    addressValidator.add(validationModel);
    if ($stateElement) {
      var $last;

      // Requests the states for a country with AJAX
      (0,_common_state_country__WEBPACK_IMPORTED_MODULE_6__["default"])($stateElement, this.context, function (err, field) {
        if (err) {
          throw new Error(err);
        }
        var $field = $(field);
        if (addressValidator.getStatus($stateElement) !== "undefined") {
          addressValidator.remove($stateElement);
        }
        if ($last) {
          addressValidator.remove($last);
        }
        if ($field.is("select")) {
          $last = field;
          _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.setStateCountryValidation(addressValidator, field, _this3.validationDictionary.field_not_blank);
        } else {
          _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.cleanUpStateValidation(field);
        }
      });
    }
    $addressForm.on("submit", function (event) {
      addressValidator.performCheck();
      if (addressValidator.areAll("valid")) {
        return;
      }
      event.preventDefault();
    });
  };
  _proto.initAccountReturnFormValidation = function initAccountReturnFormValidation($accountReturnForm) {
    var errorMessage = $accountReturnForm.data("accountReturnFormError");
    $accountReturnForm.on("submit", function (event) {
      var formSubmit = false;

      // Iterate until we find a non-zero value in the dropdown for quantity
      $('[name^="return_qty"]', $accountReturnForm).each(function (i, ele) {
        if (parseInt($(ele).val(), 10) !== 0) {
          formSubmit = true;

          // Exit out of loop if we found at least one return
          return true;
        }
      });
      if (formSubmit) {
        return true;
      }
      _global_sweet_alert__WEBPACK_IMPORTED_MODULE_10__["default"].fire({
        text: errorMessage,
        icon: "error"
      });
      return event.preventDefault();
    });
  };
  _proto.initPaymentMethodFormValidation = function initPaymentMethodFormValidation($paymentMethodForm) {
    var _this4 = this;
    // Inject validations into form fields before validation runs
    $paymentMethodForm.find("#first_name.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.firstNameLabel + "\", \"required\": true, \"maxlength\": 0 }");
    $paymentMethodForm.find("#last_name.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.lastNameLabel + "\", \"required\": true, \"maxlength\": 0 }");
    $paymentMethodForm.find("#company.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.companyLabel + "\", \"required\": false, \"maxlength\": 0 }");
    $paymentMethodForm.find("#phone.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.phoneLabel + "\", \"required\": false, \"maxlength\": 0 }");
    $paymentMethodForm.find("#address1.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.address1Label + "\", \"required\": true, \"maxlength\": 0 }");
    $paymentMethodForm.find("#address2.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.address2Label + "\", \"required\": false, \"maxlength\": 0 }");
    $paymentMethodForm.find("#city.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.cityLabel + "\", \"required\": true, \"maxlength\": 0 }");
    $paymentMethodForm.find("#country.form-field").attr("data-validation", "{ \"type\": \"singleselect\", \"label\": \"" + this.context.countryLabel + "\", \"required\": true, prefix: \"" + this.context.chooseCountryLabel + "\" }");
    $paymentMethodForm.find("#state.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.stateLabel + "\", \"required\": true, \"maxlength\": 0 }");
    $paymentMethodForm.find("#postal_code.form-field").attr("data-validation", "{ \"type\": \"singleline\", \"label\": \"" + this.context.postalCodeLabel + "\", \"required\": true, \"maxlength\": 0 }");
    var validationModel = (0,_common_form_validation__WEBPACK_IMPORTED_MODULE_5__["default"])($paymentMethodForm, this.context);
    var paymentMethodSelector = "form[data-payment-method-form]";
    var paymentMethodValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_3__["default"])({
      submit: paymentMethodSelector + " input[type=\"submit\"]",
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.announceInputErrorMessage
    });
    var $stateElement = $(paymentMethodSelector + " [data-field-type=\"State\"]");
    var $last;
    // Requests the states for a country with AJAX
    (0,_common_state_country__WEBPACK_IMPORTED_MODULE_6__["default"])($stateElement, this.context, function (err, field) {
      if (err) {
        throw new Error(err);
      }
      var $field = $(field);
      if (paymentMethodValidator.getStatus($stateElement) !== "undefined") {
        paymentMethodValidator.remove($stateElement);
      }
      if ($last) {
        paymentMethodValidator.remove($last);
      }
      if ($field.is("select")) {
        $last = field;
        _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.setStateCountryValidation(paymentMethodValidator, field, _this4.validationDictionary.field_not_blank);
      } else {
        _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.cleanUpStateValidation(field);
      }
    });

    // Use credit card number input listener to highlight credit card type
    var cardType;
    $(paymentMethodSelector + " input[name=\"credit_card_number\"]").on("keyup", function (_ref) {
      var target = _ref.target;
      cardType = (0,_common_payment_method__WEBPACK_IMPORTED_MODULE_9__.creditCardType)(target.value);
      if (cardType) {
        $(paymentMethodSelector + " img[alt=\"" + cardType + "\"]").siblings().css("opacity", ".2");
      } else {
        $(paymentMethodSelector + " img").css("opacity", "1");
      }
    });

    // Set of credit card validation
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Validators.setCreditCardNumberValidation(paymentMethodValidator, paymentMethodSelector + " input[name=\"credit_card_number\"]", this.context.creditCardNumber);
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Validators.setExpirationValidation(paymentMethodValidator, paymentMethodSelector + " input[name=\"expiration\"]", this.context.expiration);
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Validators.setNameOnCardValidation(paymentMethodValidator, paymentMethodSelector + " input[name=\"name_on_card\"]", this.context.nameOnCard);
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Validators.setCvvValidation(paymentMethodValidator, paymentMethodSelector + " input[name=\"cvv\"]", this.context.cvv, function () {
      return cardType;
    });

    // Set of credit card format
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Formatters.setCreditCardNumberFormat(paymentMethodSelector + " input[name=\"credit_card_number\"]");
    _common_payment_method__WEBPACK_IMPORTED_MODULE_9__.Formatters.setExpirationFormat(paymentMethodSelector + " input[name=\"expiration\"]");

    // Billing address validation
    paymentMethodValidator.add(validationModel);
    $paymentMethodForm.on("submit", function (event) {
      event.preventDefault();
      // Perform final form validation
      paymentMethodValidator.performCheck();
      if (paymentMethodValidator.areAll("valid")) {
        // Serialize form data and reduce it to object
        var data = lodash_reduce__WEBPACK_IMPORTED_MODULE_1___default()($paymentMethodForm.serializeArray(), function (obj, item) {
          var refObj = obj;
          refObj[item.name] = item.value;
          return refObj;
        }, {});

        // Assign country and state code
        var country = lodash_find__WEBPACK_IMPORTED_MODULE_0___default()(_this4.context.countries, function (_ref2) {
          var value = _ref2.value;
          return value === data.country;
        });
        var state = country && lodash_find__WEBPACK_IMPORTED_MODULE_0___default()(country.states, function (_ref3) {
          var value = _ref3.value;
          return value === data.state;
        });
        data.country_code = country ? country.code : data.country;
        data.state_or_province_code = state ? state.code : data.state;

        // Default Instrument
        data.default_instrument = !!data.default_instrument;

        // Store credit card
        (0,_common_payment_method__WEBPACK_IMPORTED_MODULE_9__.storeInstrument)(_this4.context, data, function () {
          window.location.href = _this4.context.paymentMethodsUrl;
        }, function () {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_10__["default"].fire({
            text: _this4.context.generic_error,
            icon: "error"
          });
        });
      }
    });
  };
  _proto.registerEditAccountValidation = function registerEditAccountValidation($editAccountForm) {
    var validationModel = (0,_common_form_validation__WEBPACK_IMPORTED_MODULE_5__["default"])($editAccountForm, this.context);
    var formEditSelector = "form[data-edit-account-form]";
    var editValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_3__["default"])({
      submit: '${formEditSelector} input[type="submit"]',
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.announceInputErrorMessage
    });
    var emailSelector = formEditSelector + " [data-field-type=\"EmailAddress\"]";
    var $emailElement = $(emailSelector);
    var passwordSelector = formEditSelector + " [data-field-type=\"Password\"]";
    var $passwordElement = $(passwordSelector);
    var password2Selector = formEditSelector + " [data-field-type=\"ConfirmPassword\"]";
    var $password2Element = $(password2Selector);
    var currentPasswordSelector = formEditSelector + " [data-field-type=\"CurrentPassword\"]";
    var $currentPassword = $(currentPasswordSelector);

    // This only handles the custom fields, standard fields are added below
    editValidator.add(validationModel);
    if ($emailElement) {
      editValidator.remove(emailSelector);
      _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.setEmailValidation(editValidator, emailSelector, this.validationDictionary.valid_email);
    }
    if ($passwordElement && $password2Element) {
      var _this$validationDicti = this.validationDictionary,
        enterPassword = _this$validationDicti.password,
        matchPassword = _this$validationDicti.password_match,
        invalidPassword = _this$validationDicti.invalid_password;
      editValidator.remove(passwordSelector);
      editValidator.remove(password2Selector);
      _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.Validators.setPasswordValidation(editValidator, passwordSelector, password2Selector, this.passwordRequirements, (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.createPasswordValidationErrorTextObject)(enterPassword, enterPassword, matchPassword, invalidPassword), true);
    }
    if ($currentPassword) {
      editValidator.add({
        selector: currentPasswordSelector,
        validate: function validate(cb, val) {
          var result = true;
          if (val === "" && $passwordElement.val() !== "") {
            result = false;
          }
          cb(result);
        },
        errorMessage: this.context.currentPassword
      });
    }
    editValidator.add([{
      selector: formEditSelector + " input[name='account_firstname']",
      validate: function validate(cb, val) {
        var result = val.length;
        cb(result);
      },
      errorMessage: this.context.firstName
    }, {
      selector: formEditSelector + " input[name='account_lastname']",
      validate: function validate(cb, val) {
        var result = val.length;
        cb(result);
      },
      errorMessage: this.context.lastName
    }]);
    $editAccountForm.on("submit", function (event) {
      editValidator.performCheck();
      if (editValidator.areAll("valid")) {
        return;
      }
      event.preventDefault();
    });
  };
  _proto.registerInboxValidation = function registerInboxValidation($inboxForm) {
    var inboxValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_3__["default"])({
      submit: 'form[data-inbox-form] input[type="submit"]',
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.announceInputErrorMessage
    });
    inboxValidator.add([{
      selector: 'form[data-inbox-form] select[name="message_order_id"]',
      validate: function validate(cb, val) {
        var result = Number(val) !== 0;
        cb(result);
      },
      errorMessage: this.context.enterOrderNum
    }, {
      selector: 'form[data-inbox-form] input[name="message_subject"]',
      validate: function validate(cb, val) {
        var result = val.length;
        cb(result);
      },
      errorMessage: this.context.enterSubject
    }, {
      selector: 'form[data-inbox-form] textarea[name="message_content"]',
      validate: function validate(cb, val) {
        var result = val.length;
        cb(result);
      },
      errorMessage: this.context.enterMessage
    }]);
    $inboxForm.on("submit", function (event) {
      inboxValidator.performCheck();
      if (inboxValidator.areAll("valid")) {
        return;
      }
      event.preventDefault();
    });
  };
  return Account;
}(_page_manager__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ }),

/***/ "./assets/js/theme/common/payment-method.js":
/*!**************************************************!*\
  !*** ./assets/js/theme/common/payment-method.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Formatters: () => (/* binding */ Formatters),
/* harmony export */   Validators: () => (/* binding */ Validators),
/* harmony export */   creditCardType: () => (/* binding */ creditCardType),
/* harmony export */   storeInstrument: () => (/* binding */ storeInstrument)
/* harmony export */ });
/* harmony import */ var creditcards__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! creditcards */ "./node_modules/creditcards/index.js");
/* harmony import */ var creditcards__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(creditcards__WEBPACK_IMPORTED_MODULE_0__);
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


/**
 * Omit null or empty string properties of object
 * @param {Object} object
 * @returns {Object}
 */
var omitNullString = function omitNullString(obj) {
  var refObj = obj;
  $.each(refObj, function (key, value) {
    if (value === null || value === "") {
      delete refObj[key];
    }
  });
  return refObj;
};

/**
 * Get credit card type from credit card number
 * @param {string} value
 */
var creditCardType = function creditCardType(value) {
  return creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.type(creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.parse(value), true);
};

/**
 * Wrapper for ajax request to store a new instrument in bigpay
 * @param {object} Representing the data needed for the header
 * @param {object} Representing the data needed for the body
 * @param {function} done Function to execute on a successful response
 * @param {function} fail Function to execute on a unsuccessful response
 */
var storeInstrument = function storeInstrument(_ref, _ref2, done, fail) {
  var paymentsUrl = _ref.paymentsUrl,
    shopperId = _ref.shopperId,
    storeHash = _ref.storeHash,
    vaultToken = _ref.vaultToken;
  var provider_id = _ref2.provider_id,
    currency_code = _ref2.currency_code,
    credit_card_number = _ref2.credit_card_number,
    expiration = _ref2.expiration,
    name_on_card = _ref2.name_on_card,
    cvv = _ref2.cvv,
    default_instrument = _ref2.default_instrument,
    address1 = _ref2.address1,
    address2 = _ref2.address2,
    city = _ref2.city,
    postal_code = _ref2.postal_code,
    state_or_province_code = _ref2.state_or_province_code,
    country_code = _ref2.country_code,
    company = _ref2.company,
    first_name = _ref2.first_name,
    last_name = _ref2.last_name,
    email = _ref2.email,
    phone = _ref2.phone;
  var expiry = expiration.split("/");
  $.ajax({
    url: paymentsUrl + "/stores/" + storeHash + "/customers/" + shopperId + "/stored_instruments",
    dataType: "json",
    method: "POST",
    cache: false,
    headers: {
      Authorization: vaultToken,
      Accept: "application/vnd.bc.v1+json",
      "Content-Type": "application/vnd.bc.v1+json"
    },
    data: JSON.stringify({
      instrument: {
        type: "card",
        cardholder_name: name_on_card,
        number: creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.parse(credit_card_number),
        expiry_month: creditcards__WEBPACK_IMPORTED_MODULE_0___default().expiration.month.parse(expiry[0]),
        expiry_year: creditcards__WEBPACK_IMPORTED_MODULE_0___default().expiration.year.parse(expiry[1], true),
        verification_value: cvv
      },
      billing_address: omitNullString({
        address1: address1,
        address2: address2,
        city: city,
        postal_code: postal_code,
        state_or_province_code: state_or_province_code,
        country_code: country_code,
        company: company,
        first_name: first_name,
        last_name: last_name,
        email: email,
        phone: phone
      }),
      provider_id: provider_id,
      default_instrument: default_instrument,
      currency_code: currency_code
    })
  }).done(done).fail(fail);
};
var Formatters = {
  /**
   * Sets up a format for credit card number
   * @param field
   */
  setCreditCardNumberFormat: function setCreditCardNumberFormat(field) {
    if (field) {
      $(field).on("keyup", function (_ref3) {
        var target = _ref3.target;
        var refTarget = target;
        refTarget.value = creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.format(creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.parse(target.value));
      });
    }
  },
  /**
   * Sets up a format for expiration date
   * @param field
   */
  setExpirationFormat: function setExpirationFormat(field) {
    if (field) {
      $(field).on("keyup", function (_ref4) {
        var target = _ref4.target,
          which = _ref4.which;
        var refTarget = target;
        if (which === 8 && /.*(\/)$/.test(target.value)) {
          refTarget.value = target.value.slice(0, -1);
        } else if (target.value.length > 4) {
          refTarget.value = target.value.slice(0, 5);
        } else if (which !== 8) {
          refTarget.value = target.value.replace(/^([1-9]\/|[2-9])$/g, "0$1/").replace(/^(0[1-9]|1[0-2])$/g, "$1/").replace(/^([0-1])([3-9])$/g, "0$1/$2").replace(/^(0[1-9]|1[0-2])([0-9]{2})$/g, "$1/$2").replace(/^([0]+)\/|[0]+$/g, "0").replace(/[^\d\/]|^[\/]*$/g, "").replace(/\/\//g, "/");
        }
      });
    }
  }
};
var Validators = {
  /**
   * Sets up a validation for credit card number
   * @param validator
   * @param field
   * @param errorMessage
   */
  setCreditCardNumberValidation: function setCreditCardNumberValidation(validator, field, errorMessage) {
    if (field) {
      validator.add({
        selector: field,
        validate: function validate(cb, val) {
          var result = val.length && creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.isValid(creditcards__WEBPACK_IMPORTED_MODULE_0___default().card.parse(val));
          cb(result);
        },
        errorMessage: errorMessage
      });
    }
  },
  /**
   * Sets up a validation for expiration date
   * @param validator
   * @param field
   * @param errorMessage
   */
  setExpirationValidation: function setExpirationValidation(validator, field, errorMessage) {
    if (field) {
      validator.add({
        selector: field,
        validate: function validate(cb, val) {
          var expiry = val.split("/");
          var result = val.length && /^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(val);
          result = result && !creditcards__WEBPACK_IMPORTED_MODULE_0___default().expiration.isPast(creditcards__WEBPACK_IMPORTED_MODULE_0___default().expiration.month.parse(expiry[0]), creditcards__WEBPACK_IMPORTED_MODULE_0___default().expiration.year.parse(expiry[1], true));
          cb(result);
        },
        errorMessage: errorMessage
      });
    }
  },
  /**
   * Sets up a validation for name on card
   * @param validator
   * @param field
   * @param errorMessage
   */
  setNameOnCardValidation: function setNameOnCardValidation(validator, field, errorMessage) {
    if (field) {
      validator.add({
        selector: field,
        validate: function validate(cb, val) {
          var result = !!val.length;
          cb(result);
        },
        errorMessage: errorMessage
      });
    }
  },
  /**
   * Sets up a validation for cvv
   * @param validator
   * @param field
   * @param errorMessage
   * @param {any} cardType The credit card number type
   */
  setCvvValidation: function setCvvValidation(validator, field, errorMessage, cardType) {
    if (field) {
      validator.add({
        selector: field,
        validate: function validate(cb, val) {
          var type = typeof cardType === "function" ? cardType() : cardType;
          var result = val.length && creditcards__WEBPACK_IMPORTED_MODULE_0___default().cvc.isValid(val, type);
          cb(result);
        },
        errorMessage: errorMessage
      });
    }
  }
};

/***/ }),

/***/ "./assets/js/theme/global/compare-products.js":
/*!****************************************************!*\
  !*** ./assets/js/theme/global/compare-products.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _modal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modal */ "./assets/js/theme/global/modal.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

function decrementCounter(counter, item) {
  var index = counter.indexOf(item);
  if (index > -1) {
    counter.splice(index, 1);
  }
}
function incrementCounter(counter, item) {
  counter.push(item);
}
function updateCounterNav(counter, $link, urls) {
  if (counter.length !== 0) {
    if (!$link.is("visible")) {
      $link.addClass("show");
    }
    $link.attr("href", urls.compare + "/" + counter.join("/"));
    $link.find("span.countPill").html(counter.length);
  } else {
    $link.removeClass("show");
  }
}
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(_ref) {
  var noCompareMessage = _ref.noCompareMessage,
    urls = _ref.urls;
  var compareCounter = [];
  var $compareLink = $("a[data-compare-nav]");
  $("body").on("compareReset", function () {
    var $checked = $("body").find('input[name="products\[\]"]:checked');
    compareCounter = $checked.length ? $checked.map(function (index, element) {
      return element.value;
    }).get() : [];
    updateCounterNav(compareCounter, $compareLink, urls);
  });
  $("body").triggerHandler("compareReset");
  $("body").on("click", "[data-compare-id]", function (event) {
    var product = event.currentTarget.value;
    var $clickedCompareLink = $("a[data-compare-nav]");
    if (event.currentTarget.checked) {
      incrementCounter(compareCounter, product);
    } else {
      decrementCounter(compareCounter, product);
    }
    updateCounterNav(compareCounter, $clickedCompareLink, urls);
  });
  $("body").on("submit", "[data-product-compare]", function (event) {
    var $this = $(event.currentTarget);
    var productsToCompare = $this.find('input[name="products\[\]"]:checked');
    if (productsToCompare.length <= 1) {
      (0,_modal__WEBPACK_IMPORTED_MODULE_0__.showAlertModal)(noCompareMessage);
      event.preventDefault();
    }
  });
  $("body").on("click", "a[data-compare-nav]", function () {
    var $clickedCheckedInput = $("body").find('input[name="products\[\]"]:checked');
    if ($clickedCheckedInput.length <= 1) {
      (0,_modal__WEBPACK_IMPORTED_MODULE_0__.showAlertModal)(noCompareMessage);
      return false;
    }
  });
}

/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9hY2NvdW50X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlDO0FBRVY7QUFDRztBQUNnQjtBQUNBO0FBT2Y7QUFDNkM7QUFNL0M7QUFDTztBQUNnQjtBQUFBLElBRW5Da0IsT0FBTywwQkFBQUMsWUFBQTtFQUMxQixTQUFBRCxRQUFZRSxPQUFPLEVBQUU7SUFBQSxJQUFBQyxLQUFBO0lBQ25CQSxLQUFBLEdBQUFGLFlBQUEsQ0FBQUcsSUFBQSxPQUFNRixPQUFPLENBQUM7SUFDZEMsS0FBQSxDQUFLRSxvQkFBb0IsR0FBR2IsNkZBQTJCLENBQUNVLE9BQU8sQ0FBQztJQUNoRUMsS0FBQSxDQUFLRyxNQUFNLEdBQUdDLENBQUMsQ0FBQywyQkFBMkIsQ0FBQztJQUM1Q0osS0FBQSxDQUFLSyxLQUFLLEdBQUdELENBQUMsQ0FBQyxNQUFNLENBQUM7SUFBQyxPQUFBSixLQUFBO0VBQ3pCO0VBQUNNLGNBQUEsQ0FBQVQsT0FBQSxFQUFBQyxZQUFBO0VBQUEsSUFBQVMsTUFBQSxHQUFBVixPQUFBLENBQUFXLFNBQUE7RUFBQUQsTUFBQSxDQUVERSxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ1IsSUFBTUMsZ0JBQWdCLEdBQUcxQixzRUFBWSxDQUFDLDhCQUE4QixDQUFDO0lBQ3JFLElBQU0yQixZQUFZLEdBQUczQixzRUFBWSxDQUFDLHlCQUF5QixDQUFDO0lBQzVELElBQU00QixVQUFVLEdBQUc1QixzRUFBWSxDQUFDLHVCQUF1QixDQUFDO0lBQ3hELElBQU02QixrQkFBa0IsR0FBRzdCLHNFQUFZLENBQUMsNEJBQTRCLENBQUM7SUFDckUsSUFBTThCLGtCQUFrQixHQUFHOUIsc0VBQVksQ0FBQyxnQ0FBZ0MsQ0FBQztJQUN6RSxJQUFNK0IsWUFBWSxHQUFHL0Isc0VBQVksQ0FBQyw2QkFBNkIsQ0FBQztJQUNoRSxJQUFNZ0MsY0FBYyxHQUFHWixDQUFDLENBQUMsc0JBQXNCLENBQUM7SUFFaERSLHFFQUFlLENBQUMsSUFBSSxDQUFDRyxPQUFPLENBQUM7O0lBRTdCO0lBQ0EsSUFBSSxDQUFDa0Isb0JBQW9CLEdBQUcsSUFBSSxDQUFDbEIsT0FBTyxDQUFDa0Isb0JBQW9COztJQUU3RDtJQUNBcEMsaURBQVEsQ0FBQ3FDLElBQUksQ0FBQyxJQUFJLENBQUNuQixPQUFPLENBQUM7SUFFM0IsSUFBSVcsZ0JBQWdCLENBQUNTLE1BQU0sRUFBRTtNQUMzQixJQUFJLENBQUNDLDZCQUE2QixDQUFDVixnQkFBZ0IsQ0FBQztNQUNwRCxJQUFJLElBQUksQ0FBQ1AsTUFBTSxDQUFDa0IsRUFBRSxDQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQzNCbEMsZ0ZBQXNCLENBQUMsSUFBSSxDQUFDZ0IsTUFBTSxDQUFDO01BQ3JDO0lBQ0Y7SUFFQSxJQUFJYSxjQUFjLENBQUNHLE1BQU0sRUFBRTtNQUN6QkgsY0FBYyxDQUFDTSxFQUFFLENBQUMsT0FBTyxFQUFFLFlBQU07UUFDL0IsSUFBTUMsSUFBSSxHQUFHQyxNQUFNLENBQUNDLE1BQU0sQ0FBQ0MsVUFBVSxHQUFHLENBQUMsR0FBRyxHQUFHO1FBQy9DLElBQU1DLEdBQUcsR0FBR0gsTUFBTSxDQUFDQyxNQUFNLENBQUNHLFdBQVcsR0FBRyxDQUFDLEdBQUcsR0FBRztRQUMvQyxJQUFNQyxHQUFHLEdBQUdiLGNBQWMsQ0FBQ2MsSUFBSSxDQUFDLGNBQWMsQ0FBQztRQUUvQ04sTUFBTSxDQUFDTyxJQUFJLENBQ1RGLEdBQUcsRUFDSCxjQUFjLGlDQUNlTixJQUFJLGFBQVFJLEdBQUcsa0JBQzlDLENBQUM7TUFDSCxDQUFDLENBQUM7SUFDSjtJQUVBLElBQUloQixZQUFZLENBQUNRLE1BQU0sRUFBRTtNQUN2QixJQUFJLENBQUNhLHlCQUF5QixDQUFDckIsWUFBWSxDQUFDO01BRTVDLElBQUksSUFBSSxDQUFDUixNQUFNLENBQUNrQixFQUFFLENBQUMsT0FBTyxDQUFDLEVBQUU7UUFDM0JsQyxnRkFBc0IsQ0FBQyxJQUFJLENBQUNnQixNQUFNLENBQUM7TUFDckM7SUFDRjtJQUVBLElBQUlTLFVBQVUsQ0FBQ08sTUFBTSxFQUFFO01BQ3JCLElBQUksQ0FBQ2MsdUJBQXVCLENBQUNyQixVQUFVLENBQUM7SUFDMUM7SUFFQSxJQUFJQyxrQkFBa0IsQ0FBQ00sTUFBTSxFQUFFO01BQzdCLElBQUksQ0FBQ2UsK0JBQStCLENBQUNyQixrQkFBa0IsQ0FBQztJQUMxRDtJQUVBLElBQUlDLGtCQUFrQixDQUFDSyxNQUFNLEVBQUU7TUFDN0IsSUFBSSxDQUFDZ0IsK0JBQStCLENBQUNyQixrQkFBa0IsQ0FBQztJQUMxRDtJQUVBLElBQUlDLFlBQVksQ0FBQ0ksTUFBTSxFQUFFO01BQ3ZCLElBQUksQ0FBQ2lCLGVBQWUsQ0FBQ3JCLFlBQVksQ0FBQztJQUNwQztJQUVBLElBQUksQ0FBQ3NCLGlCQUFpQixDQUFDLENBQUM7SUFDeEIsSUFBSSxDQUFDQyx1QkFBdUIsQ0FBQyxDQUFDO0VBQ2hDOztFQUVBO0FBQ0Y7QUFDQSxLQUZFO0VBQUEvQixNQUFBLENBR0E4QixpQkFBaUIsR0FBakIsU0FBQUEsaUJBQWlCQSxDQUFBLEVBQUc7SUFDbEJqQyxDQUFDLENBQUMsdUJBQXVCLENBQUMsQ0FBQ2tCLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQ2lCLEtBQUssRUFBSztNQUNqRCxJQUFNQyxPQUFPLEdBQUdwQyxDQUFDLENBQUNtQyxLQUFLLENBQUNFLGFBQWEsQ0FBQyxDQUFDWCxJQUFJLENBQUMsZUFBZSxDQUFDO01BRTVELElBQUksQ0FBQ04sTUFBTSxDQUFDa0IsT0FBTyxDQUFDRixPQUFPLENBQUMsRUFBRTtRQUM1QkQsS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztNQUN4QjtJQUNGLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXBDLE1BQUEsQ0FFRCtCLHVCQUF1QixHQUF2QixTQUFBQSx1QkFBdUJBLENBQUEsRUFBRztJQUN4QmxDLENBQUMsQ0FBQyw4QkFBOEIsQ0FBQyxDQUFDa0IsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFDaUIsS0FBSyxFQUFLO01BQ3hELElBQU1DLE9BQU8sR0FBR3BDLENBQUMsQ0FBQ21DLEtBQUssQ0FBQ0UsYUFBYSxDQUFDLENBQUNYLElBQUksQ0FBQyxxQkFBcUIsQ0FBQztNQUVsRSxJQUFJLENBQUNOLE1BQU0sQ0FBQ2tCLE9BQU8sQ0FBQ0YsT0FBTyxDQUFDLEVBQUU7UUFDNUJELEtBQUssQ0FBQ0ksY0FBYyxDQUFDLENBQUM7TUFDeEI7SUFDRixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUFwQyxNQUFBLENBRUQ2QixlQUFlLEdBQWYsU0FBQUEsZUFBZUEsQ0FBQ3JCLFlBQVksRUFBRTtJQUFBLElBQUE2QixNQUFBO0lBQzVCN0IsWUFBWSxDQUFDTyxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUNpQixLQUFLLEVBQUs7TUFDbkMsSUFBTU0seUJBQXlCLEdBQUd6QyxDQUFDLENBQUMsMENBQTBDLENBQUM7TUFDL0UsSUFBSTBDLFVBQVUsR0FBRyxLQUFLO01BRXRCL0IsWUFBWSxDQUFDZ0MsSUFBSSxDQUFDLHVCQUF1QixDQUFDLENBQUNDLE1BQU0sQ0FBQyxDQUFDO01BRW5ESCx5QkFBeUIsQ0FBQ0ksSUFBSSxDQUFDLFVBQUNDLEtBQUssRUFBRUMsZUFBZSxFQUFLO1FBQ3pELElBQU1DLFNBQVMsR0FBR2hELENBQUMsQ0FBQytDLGVBQWUsQ0FBQyxDQUFDRSxHQUFHLENBQUMsQ0FBQztRQUMxQyxJQUFNQyxNQUFNLEdBQUdsRCxDQUFDLENBQUMsU0FBUyxFQUFFO1VBQzFCbUQsSUFBSSxFQUFFLFFBQVE7VUFDZEMsSUFBSSxtQkFBaUJKLFNBQVMsTUFBRztVQUNqQ0ssS0FBSyxFQUFFO1FBQ1QsQ0FBQyxDQUFDO1FBRUZYLFVBQVUsR0FBRyxJQUFJO1FBRWpCL0IsWUFBWSxDQUFDMkMsTUFBTSxDQUFDSixNQUFNLENBQUM7TUFDN0IsQ0FBQyxDQUFDO01BRUYsSUFBSSxDQUFDUixVQUFVLEVBQUU7UUFDZlAsS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztRQUN0QmhELDREQUFJLENBQUNnRSxJQUFJLENBQUM7VUFDUkMsSUFBSSxFQUFFaEIsTUFBSSxDQUFDN0MsT0FBTyxDQUFDOEQsVUFBVTtVQUM3QkMsSUFBSSxFQUFFO1FBQ1IsQ0FBQyxDQUFDO01BQ0o7SUFDRixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUF2RCxNQUFBLENBRUR5Qix5QkFBeUIsR0FBekIsU0FBQUEseUJBQXlCQSxDQUFDckIsWUFBWSxFQUFFO0lBQUEsSUFBQW9ELE1BQUE7SUFDdEMsSUFBTUMsZUFBZSxHQUFHbEYsbUVBQVUsQ0FBQzZCLFlBQVksRUFBRSxJQUFJLENBQUNaLE9BQU8sQ0FBQztJQUM5RCxJQUFNa0UsYUFBYSxHQUFHLG1EQUFtRDtJQUN6RSxJQUFNQyxhQUFhLEdBQUc5RCxDQUFDLENBQUM2RCxhQUFhLENBQUM7SUFDdEMsSUFBTUUsZ0JBQWdCLEdBQUd2Rix1REFBRyxDQUFDO01BQzNCd0YsTUFBTSxFQUFFLDhDQUE4QztNQUN0REMsR0FBRyxFQUFFbkYsK0VBQXlCQTtJQUNoQyxDQUFDLENBQUM7SUFFRmlGLGdCQUFnQixDQUFDRyxHQUFHLENBQUNOLGVBQWUsQ0FBQztJQUVyQyxJQUFJRSxhQUFhLEVBQUU7TUFDakIsSUFBSUssS0FBSzs7TUFFVDtNQUNBeEYsaUVBQVksQ0FBQ21GLGFBQWEsRUFBRSxJQUFJLENBQUNuRSxPQUFPLEVBQUUsVUFBQ3lFLEdBQUcsRUFBRUMsS0FBSyxFQUFLO1FBQ3hELElBQUlELEdBQUcsRUFBRTtVQUNQLE1BQU0sSUFBSUUsS0FBSyxDQUFDRixHQUFHLENBQUM7UUFDdEI7UUFFQSxJQUFNRyxNQUFNLEdBQUd2RSxDQUFDLENBQUNxRSxLQUFLLENBQUM7UUFFdkIsSUFBSU4sZ0JBQWdCLENBQUNTLFNBQVMsQ0FBQ1YsYUFBYSxDQUFDLEtBQUssV0FBVyxFQUFFO1VBQzdEQyxnQkFBZ0IsQ0FBQ25CLE1BQU0sQ0FBQ2tCLGFBQWEsQ0FBQztRQUN4QztRQUVBLElBQUlLLEtBQUssRUFBRTtVQUNUSixnQkFBZ0IsQ0FBQ25CLE1BQU0sQ0FBQ3VCLEtBQUssQ0FBQztRQUNoQztRQUVBLElBQUlJLE1BQU0sQ0FBQ3RELEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRTtVQUN2QmtELEtBQUssR0FBR0UsS0FBSztVQUNieEYsZ0VBQVUsQ0FBQzRGLHlCQUF5QixDQUNsQ1YsZ0JBQWdCLEVBQ2hCTSxLQUFLLEVBQ0xWLE1BQUksQ0FBQzdELG9CQUFvQixDQUFDNEUsZUFDNUIsQ0FBQztRQUNILENBQUMsTUFBTTtVQUNMN0YsZ0VBQVUsQ0FBQzhGLHNCQUFzQixDQUFDTixLQUFLLENBQUM7UUFDMUM7TUFDRixDQUFDLENBQUM7SUFDSjtJQUVBOUQsWUFBWSxDQUFDVyxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUNpQixLQUFLLEVBQUs7TUFDbkM0QixnQkFBZ0IsQ0FBQ2EsWUFBWSxDQUFDLENBQUM7TUFFL0IsSUFBSWIsZ0JBQWdCLENBQUNjLE1BQU0sQ0FBQyxPQUFPLENBQUMsRUFBRTtRQUNwQztNQUNGO01BRUExQyxLQUFLLENBQUNJLGNBQWMsQ0FBQyxDQUFDO0lBQ3hCLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXBDLE1BQUEsQ0FFRDJCLCtCQUErQixHQUEvQixTQUFBQSwrQkFBK0JBLENBQUNyQixrQkFBa0IsRUFBRTtJQUNsRCxJQUFNcUUsWUFBWSxHQUFHckUsa0JBQWtCLENBQUNpQixJQUFJLENBQUMsd0JBQXdCLENBQUM7SUFFdEVqQixrQkFBa0IsQ0FBQ1MsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFDaUIsS0FBSyxFQUFLO01BQ3pDLElBQUk0QyxVQUFVLEdBQUcsS0FBSzs7TUFFdEI7TUFDQS9FLENBQUMsQ0FBQyxzQkFBc0IsRUFBRVMsa0JBQWtCLENBQUMsQ0FBQ29DLElBQUksQ0FBQyxVQUFDbUMsQ0FBQyxFQUFFQyxHQUFHLEVBQUs7UUFDN0QsSUFBSUMsUUFBUSxDQUFDbEYsQ0FBQyxDQUFDaUYsR0FBRyxDQUFDLENBQUNoQyxHQUFHLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxLQUFLLENBQUMsRUFBRTtVQUNwQzhCLFVBQVUsR0FBRyxJQUFJOztVQUVqQjtVQUNBLE9BQU8sSUFBSTtRQUNiO01BQ0YsQ0FBQyxDQUFDO01BRUYsSUFBSUEsVUFBVSxFQUFFO1FBQ2QsT0FBTyxJQUFJO01BQ2I7TUFFQXhGLDREQUFJLENBQUNnRSxJQUFJLENBQUM7UUFDUkMsSUFBSSxFQUFFc0IsWUFBWTtRQUNsQnBCLElBQUksRUFBRTtNQUNSLENBQUMsQ0FBQztNQUVGLE9BQU92QixLQUFLLENBQUNJLGNBQWMsQ0FBQyxDQUFDO0lBQy9CLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXBDLE1BQUEsQ0FFRDRCLCtCQUErQixHQUEvQixTQUFBQSwrQkFBK0JBLENBQUNyQixrQkFBa0IsRUFBRTtJQUFBLElBQUF5RSxNQUFBO0lBQ2xEO0lBQ0F6RSxrQkFBa0IsQ0FDZmlDLElBQUksQ0FBQyx3QkFBd0IsQ0FBQyxDQUM5QnlDLElBQUksQ0FDSCxpQkFBaUIsZ0RBQ29CLElBQUksQ0FBQ3pGLE9BQU8sQ0FBQzBGLGNBQWMsK0NBQ2xFLENBQUM7SUFDSDNFLGtCQUFrQixDQUNmaUMsSUFBSSxDQUFDLHVCQUF1QixDQUFDLENBQzdCeUMsSUFBSSxDQUNILGlCQUFpQixnREFDb0IsSUFBSSxDQUFDekYsT0FBTyxDQUFDMkYsYUFBYSwrQ0FDakUsQ0FBQztJQUNINUUsa0JBQWtCLENBQ2ZpQyxJQUFJLENBQUMscUJBQXFCLENBQUMsQ0FDM0J5QyxJQUFJLENBQ0gsaUJBQWlCLGdEQUNvQixJQUFJLENBQUN6RixPQUFPLENBQUM0RixZQUFZLGdEQUNoRSxDQUFDO0lBQ0g3RSxrQkFBa0IsQ0FDZmlDLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxDQUN6QnlDLElBQUksQ0FDSCxpQkFBaUIsZ0RBQ29CLElBQUksQ0FBQ3pGLE9BQU8sQ0FBQzZGLFVBQVUsZ0RBQzlELENBQUM7SUFDSDlFLGtCQUFrQixDQUNmaUMsSUFBSSxDQUFDLHNCQUFzQixDQUFDLENBQzVCeUMsSUFBSSxDQUNILGlCQUFpQixnREFDb0IsSUFBSSxDQUFDekYsT0FBTyxDQUFDOEYsYUFBYSwrQ0FDakUsQ0FBQztJQUNIL0Usa0JBQWtCLENBQ2ZpQyxJQUFJLENBQUMsc0JBQXNCLENBQUMsQ0FDNUJ5QyxJQUFJLENBQ0gsaUJBQWlCLGdEQUNvQixJQUFJLENBQUN6RixPQUFPLENBQUMrRixhQUFhLGdEQUNqRSxDQUFDO0lBQ0hoRixrQkFBa0IsQ0FDZmlDLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxDQUN4QnlDLElBQUksQ0FDSCxpQkFBaUIsZ0RBQ29CLElBQUksQ0FBQ3pGLE9BQU8sQ0FBQ2dHLFNBQVMsK0NBQzdELENBQUM7SUFDSGpGLGtCQUFrQixDQUNmaUMsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQzNCeUMsSUFBSSxDQUNILGlCQUFpQixrREFDc0IsSUFBSSxDQUFDekYsT0FBTyxDQUFDaUcsWUFBWSwwQ0FBaUMsSUFBSSxDQUFDakcsT0FBTyxDQUFDa0csa0JBQWtCLFNBQ2xJLENBQUM7SUFDSG5GLGtCQUFrQixDQUNmaUMsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQ3pCeUMsSUFBSSxDQUNILGlCQUFpQixnREFDb0IsSUFBSSxDQUFDekYsT0FBTyxDQUFDbUcsVUFBVSwrQ0FDOUQsQ0FBQztJQUNIcEYsa0JBQWtCLENBQ2ZpQyxJQUFJLENBQUMseUJBQXlCLENBQUMsQ0FDL0J5QyxJQUFJLENBQ0gsaUJBQWlCLGdEQUNvQixJQUFJLENBQUN6RixPQUFPLENBQUNvRyxlQUFlLCtDQUNuRSxDQUFDO0lBRUgsSUFBTW5DLGVBQWUsR0FBR2xGLG1FQUFVLENBQUNnQyxrQkFBa0IsRUFBRSxJQUFJLENBQUNmLE9BQU8sQ0FBQztJQUNwRSxJQUFNcUcscUJBQXFCLEdBQUcsZ0NBQWdDO0lBQzlELElBQU1DLHNCQUFzQixHQUFHekgsdURBQUcsQ0FBQztNQUNqQ3dGLE1BQU0sRUFBS2dDLHFCQUFxQiw0QkFBdUI7TUFDdkQvQixHQUFHLEVBQUVuRiwrRUFBeUJBO0lBQ2hDLENBQUMsQ0FBQztJQUNGLElBQU1nRixhQUFhLEdBQUc5RCxDQUFDLENBQUlnRyxxQkFBcUIsaUNBQTRCLENBQUM7SUFFN0UsSUFBSTdCLEtBQUs7SUFDVDtJQUNBeEYsaUVBQVksQ0FBQ21GLGFBQWEsRUFBRSxJQUFJLENBQUNuRSxPQUFPLEVBQUUsVUFBQ3lFLEdBQUcsRUFBRUMsS0FBSyxFQUFLO01BQ3hELElBQUlELEdBQUcsRUFBRTtRQUNQLE1BQU0sSUFBSUUsS0FBSyxDQUFDRixHQUFHLENBQUM7TUFDdEI7TUFFQSxJQUFNRyxNQUFNLEdBQUd2RSxDQUFDLENBQUNxRSxLQUFLLENBQUM7TUFFdkIsSUFBSTRCLHNCQUFzQixDQUFDekIsU0FBUyxDQUFDVixhQUFhLENBQUMsS0FBSyxXQUFXLEVBQUU7UUFDbkVtQyxzQkFBc0IsQ0FBQ3JELE1BQU0sQ0FBQ2tCLGFBQWEsQ0FBQztNQUM5QztNQUVBLElBQUlLLEtBQUssRUFBRTtRQUNUOEIsc0JBQXNCLENBQUNyRCxNQUFNLENBQUN1QixLQUFLLENBQUM7TUFDdEM7TUFFQSxJQUFJSSxNQUFNLENBQUN0RCxFQUFFLENBQUMsUUFBUSxDQUFDLEVBQUU7UUFDdkJrRCxLQUFLLEdBQUdFLEtBQUs7UUFDYnhGLGdFQUFVLENBQUM0Rix5QkFBeUIsQ0FDbEN3QixzQkFBc0IsRUFDdEI1QixLQUFLLEVBQ0xjLE1BQUksQ0FBQ3JGLG9CQUFvQixDQUFDNEUsZUFDNUIsQ0FBQztNQUNILENBQUMsTUFBTTtRQUNMN0YsZ0VBQVUsQ0FBQzhGLHNCQUFzQixDQUFDTixLQUFLLENBQUM7TUFDMUM7SUFDRixDQUFDLENBQUM7O0lBRUY7SUFDQSxJQUFJNkIsUUFBUTtJQUNabEcsQ0FBQyxDQUFJZ0cscUJBQXFCLHdDQUFtQyxDQUFDLENBQUM5RSxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUFpRixJQUFBLEVBQWdCO01BQUEsSUFBYkMsTUFBTSxHQUFBRCxJQUFBLENBQU5DLE1BQU07TUFDbEZGLFFBQVEsR0FBR2hILHNFQUFjLENBQUNrSCxNQUFNLENBQUMvQyxLQUFLLENBQUM7TUFDdkMsSUFBSTZDLFFBQVEsRUFBRTtRQUNabEcsQ0FBQyxDQUFJZ0cscUJBQXFCLG1CQUFhRSxRQUFRLFFBQUksQ0FBQyxDQUFDRyxRQUFRLENBQUMsQ0FBQyxDQUFDQyxHQUFHLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQztNQUN0RixDQUFDLE1BQU07UUFDTHRHLENBQUMsQ0FBSWdHLHFCQUFxQixTQUFNLENBQUMsQ0FBQ00sR0FBRyxDQUFDLFNBQVMsRUFBRSxHQUFHLENBQUM7TUFDdkQ7SUFDRixDQUFDLENBQUM7O0lBRUY7SUFDQWxILDhEQUFZLENBQUNtSCw2QkFBNkIsQ0FDeENOLHNCQUFzQixFQUNuQkQscUJBQXFCLDBDQUN4QixJQUFJLENBQUNyRyxPQUFPLENBQUM2RyxnQkFDZixDQUFDO0lBQ0RwSCw4REFBWSxDQUFDcUgsdUJBQXVCLENBQ2xDUixzQkFBc0IsRUFDbkJELHFCQUFxQixrQ0FDeEIsSUFBSSxDQUFDckcsT0FBTyxDQUFDK0csVUFDZixDQUFDO0lBQ0R0SCw4REFBWSxDQUFDdUgsdUJBQXVCLENBQ2xDVixzQkFBc0IsRUFDbkJELHFCQUFxQixvQ0FDeEIsSUFBSSxDQUFDckcsT0FBTyxDQUFDaUgsVUFDZixDQUFDO0lBQ0R4SCw4REFBWSxDQUFDeUgsZ0JBQWdCLENBQzNCWixzQkFBc0IsRUFDbkJELHFCQUFxQiwyQkFDeEIsSUFBSSxDQUFDckcsT0FBTyxDQUFDbUgsR0FBRyxFQUNoQjtNQUFBLE9BQU1aLFFBQVE7SUFBQSxDQUNoQixDQUFDOztJQUVEO0lBQ0E1Ryw4REFBWSxDQUFDeUgseUJBQXlCLENBQ2pDZixxQkFBcUIsd0NBQzFCLENBQUM7SUFDRDFHLDhEQUFZLENBQUMwSCxtQkFBbUIsQ0FBSWhCLHFCQUFxQixnQ0FBMkIsQ0FBQzs7SUFFckY7SUFDQUMsc0JBQXNCLENBQUMvQixHQUFHLENBQUNOLGVBQWUsQ0FBQztJQUUzQ2xELGtCQUFrQixDQUFDUSxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUNpQixLQUFLLEVBQUs7TUFDekNBLEtBQUssQ0FBQ0ksY0FBYyxDQUFDLENBQUM7TUFDdEI7TUFDQTBELHNCQUFzQixDQUFDckIsWUFBWSxDQUFDLENBQUM7TUFDckMsSUFBSXFCLHNCQUFzQixDQUFDcEIsTUFBTSxDQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQzFDO1FBQ0EsSUFBTW5ELElBQUksR0FBR3VGLG9EQUFBLENBQ1h2RyxrQkFBa0IsQ0FBQ3dHLGNBQWMsQ0FBQyxDQUFDLEVBQ25DLFVBQUNDLEdBQUcsRUFBRUMsSUFBSSxFQUFLO1VBQ2IsSUFBTUMsTUFBTSxHQUFHRixHQUFHO1VBQ2xCRSxNQUFNLENBQUNELElBQUksQ0FBQ2hFLElBQUksQ0FBQyxHQUFHZ0UsSUFBSSxDQUFDL0QsS0FBSztVQUM5QixPQUFPZ0UsTUFBTTtRQUNmLENBQUMsRUFDRCxDQUFDLENBQ0gsQ0FBQzs7UUFFRDtRQUNBLElBQU1DLE9BQU8sR0FBR0Msa0RBQUEsQ0FBT3BDLE1BQUksQ0FBQ3hGLE9BQU8sQ0FBQzZILFNBQVMsRUFBRSxVQUFBQyxLQUFBO1VBQUEsSUFBR3BFLEtBQUssR0FBQW9FLEtBQUEsQ0FBTHBFLEtBQUs7VUFBQSxPQUFPQSxLQUFLLEtBQUszQixJQUFJLENBQUM0RixPQUFPO1FBQUEsRUFBQztRQUNyRixJQUFNSSxLQUFLLEdBQUdKLE9BQU8sSUFBSUMsa0RBQUEsQ0FBT0QsT0FBTyxDQUFDSyxNQUFNLEVBQUUsVUFBQUMsS0FBQTtVQUFBLElBQUd2RSxLQUFLLEdBQUF1RSxLQUFBLENBQUx2RSxLQUFLO1VBQUEsT0FBT0EsS0FBSyxLQUFLM0IsSUFBSSxDQUFDZ0csS0FBSztRQUFBLEVBQUM7UUFDcEZoRyxJQUFJLENBQUNtRyxZQUFZLEdBQUdQLE9BQU8sR0FBR0EsT0FBTyxDQUFDUSxJQUFJLEdBQUdwRyxJQUFJLENBQUM0RixPQUFPO1FBQ3pENUYsSUFBSSxDQUFDcUcsc0JBQXNCLEdBQUdMLEtBQUssR0FBR0EsS0FBSyxDQUFDSSxJQUFJLEdBQUdwRyxJQUFJLENBQUNnRyxLQUFLOztRQUU3RDtRQUNBaEcsSUFBSSxDQUFDc0csa0JBQWtCLEdBQUcsQ0FBQyxDQUFDdEcsSUFBSSxDQUFDc0csa0JBQWtCOztRQUVuRDtRQUNBN0ksdUVBQWUsQ0FDYmdHLE1BQUksQ0FBQ3hGLE9BQU8sRUFDWitCLElBQUksRUFDSixZQUFNO1VBQ0pOLE1BQU0sQ0FBQzZHLFFBQVEsQ0FBQ0MsSUFBSSxHQUFHL0MsTUFBSSxDQUFDeEYsT0FBTyxDQUFDd0ksaUJBQWlCO1FBQ3ZELENBQUMsRUFDRCxZQUFNO1VBQ0o1SSw0REFBSSxDQUFDZ0UsSUFBSSxDQUFDO1lBQ1JDLElBQUksRUFBRTJCLE1BQUksQ0FBQ3hGLE9BQU8sQ0FBQ3lJLGFBQWE7WUFDaEMxRSxJQUFJLEVBQUU7VUFDUixDQUFDLENBQUM7UUFDSixDQUNGLENBQUM7TUFDSDtJQUNGLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXZELE1BQUEsQ0FFRGEsNkJBQTZCLEdBQTdCLFNBQUFBLDZCQUE2QkEsQ0FBQ1YsZ0JBQWdCLEVBQUU7SUFDOUMsSUFBTXNELGVBQWUsR0FBR2xGLG1FQUFVLENBQUM0QixnQkFBZ0IsRUFBRSxJQUFJLENBQUNYLE9BQU8sQ0FBQztJQUNsRSxJQUFNMEksZ0JBQWdCLEdBQUcsOEJBQThCO0lBQ3ZELElBQU1DLGFBQWEsR0FBRzlKLHVEQUFHLENBQUM7TUFDeEJ3RixNQUFNLEVBQUUsMENBQTBDO01BQ2xEQyxHQUFHLEVBQUVuRiwrRUFBeUJBO0lBQ2hDLENBQUMsQ0FBQztJQUNGLElBQU15SixhQUFhLEdBQU1GLGdCQUFnQix3Q0FBbUM7SUFDNUUsSUFBTUcsYUFBYSxHQUFHeEksQ0FBQyxDQUFDdUksYUFBYSxDQUFDO0lBQ3RDLElBQU1FLGdCQUFnQixHQUFNSixnQkFBZ0Isb0NBQStCO0lBQzNFLElBQU1LLGdCQUFnQixHQUFHMUksQ0FBQyxDQUFDeUksZ0JBQWdCLENBQUM7SUFDNUMsSUFBTUUsaUJBQWlCLEdBQU1OLGdCQUFnQiwyQ0FBc0M7SUFDbkYsSUFBTU8saUJBQWlCLEdBQUc1SSxDQUFDLENBQUMySSxpQkFBaUIsQ0FBQztJQUM5QyxJQUFNRSx1QkFBdUIsR0FBTVIsZ0JBQWdCLDJDQUFzQztJQUN6RixJQUFNUyxnQkFBZ0IsR0FBRzlJLENBQUMsQ0FBQzZJLHVCQUF1QixDQUFDOztJQUVuRDtJQUNBUCxhQUFhLENBQUNwRSxHQUFHLENBQUNOLGVBQWUsQ0FBQztJQUVsQyxJQUFJNEUsYUFBYSxFQUFFO01BQ2pCRixhQUFhLENBQUMxRixNQUFNLENBQUMyRixhQUFhLENBQUM7TUFDbkMxSixnRUFBVSxDQUFDa0ssa0JBQWtCLENBQzNCVCxhQUFhLEVBQ2JDLGFBQWEsRUFDYixJQUFJLENBQUN6SSxvQkFBb0IsQ0FBQ2tKLFdBQzVCLENBQUM7SUFDSDtJQUVBLElBQUlOLGdCQUFnQixJQUFJRSxpQkFBaUIsRUFBRTtNQUN6QyxJQUFBSyxxQkFBQSxHQUlJLElBQUksQ0FBQ25KLG9CQUFvQjtRQUhqQm9KLGFBQWEsR0FBQUQscUJBQUEsQ0FBdkJFLFFBQVE7UUFDUUMsYUFBYSxHQUFBSCxxQkFBQSxDQUE3QkksY0FBYztRQUNJQyxlQUFlLEdBQUFMLHFCQUFBLENBQWpDTSxnQkFBZ0I7TUFFbEJqQixhQUFhLENBQUMxRixNQUFNLENBQUM2RixnQkFBZ0IsQ0FBQztNQUN0Q0gsYUFBYSxDQUFDMUYsTUFBTSxDQUFDK0YsaUJBQWlCLENBQUM7TUFDdkM5SixnRUFBVSxDQUFDMksscUJBQXFCLENBQzlCbEIsYUFBYSxFQUNiRyxnQkFBZ0IsRUFDaEJFLGlCQUFpQixFQUNqQixJQUFJLENBQUM5SCxvQkFBb0IsRUFDekI3QixpR0FBdUMsQ0FDckNrSyxhQUFhLEVBQ2JBLGFBQWEsRUFDYkUsYUFBYSxFQUNiRSxlQUNGLENBQUMsRUFDRCxJQUNGLENBQUM7SUFDSDtJQUVBLElBQUlSLGdCQUFnQixFQUFFO01BQ3BCUixhQUFhLENBQUNwRSxHQUFHLENBQUM7UUFDaEJ1RixRQUFRLEVBQUVaLHVCQUF1QjtRQUNqQ2EsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTFHLEdBQUcsRUFBSztVQUNyQixJQUFJMkcsTUFBTSxHQUFHLElBQUk7VUFFakIsSUFBSTNHLEdBQUcsS0FBSyxFQUFFLElBQUl5RixnQkFBZ0IsQ0FBQ3pGLEdBQUcsQ0FBQyxDQUFDLEtBQUssRUFBRSxFQUFFO1lBQy9DMkcsTUFBTSxHQUFHLEtBQUs7VUFDaEI7VUFFQUQsRUFBRSxDQUFDQyxNQUFNLENBQUM7UUFDWixDQUFDO1FBQ0Q5RSxZQUFZLEVBQUUsSUFBSSxDQUFDbkYsT0FBTyxDQUFDa0s7TUFDN0IsQ0FBQyxDQUFDO0lBQ0o7SUFFQXZCLGFBQWEsQ0FBQ3BFLEdBQUcsQ0FBQyxDQUNoQjtNQUNFdUYsUUFBUSxFQUFLcEIsZ0JBQWdCLHFDQUFrQztNQUMvRHFCLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFHQyxFQUFFLEVBQUUxRyxHQUFHLEVBQUs7UUFDckIsSUFBTTJHLE1BQU0sR0FBRzNHLEdBQUcsQ0FBQ2xDLE1BQU07UUFFekI0SSxFQUFFLENBQUNDLE1BQU0sQ0FBQztNQUNaLENBQUM7TUFDRDlFLFlBQVksRUFBRSxJQUFJLENBQUNuRixPQUFPLENBQUNtSztJQUM3QixDQUFDLEVBQ0Q7TUFDRUwsUUFBUSxFQUFLcEIsZ0JBQWdCLG9DQUFpQztNQUM5RHFCLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFHQyxFQUFFLEVBQUUxRyxHQUFHLEVBQUs7UUFDckIsSUFBTTJHLE1BQU0sR0FBRzNHLEdBQUcsQ0FBQ2xDLE1BQU07UUFFekI0SSxFQUFFLENBQUNDLE1BQU0sQ0FBQztNQUNaLENBQUM7TUFDRDlFLFlBQVksRUFBRSxJQUFJLENBQUNuRixPQUFPLENBQUNvSztJQUM3QixDQUFDLENBQ0YsQ0FBQztJQUVGekosZ0JBQWdCLENBQUNZLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQ2lCLEtBQUssRUFBSztNQUN2Q21HLGFBQWEsQ0FBQzFELFlBQVksQ0FBQyxDQUFDO01BRTVCLElBQUkwRCxhQUFhLENBQUN6RCxNQUFNLENBQUMsT0FBTyxDQUFDLEVBQUU7UUFDakM7TUFDRjtNQUVBMUMsS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztJQUN4QixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUFwQyxNQUFBLENBRUQwQix1QkFBdUIsR0FBdkIsU0FBQUEsdUJBQXVCQSxDQUFDckIsVUFBVSxFQUFFO0lBQ2xDLElBQU13SixjQUFjLEdBQUd4TCx1REFBRyxDQUFDO01BQ3pCd0YsTUFBTSxFQUFFLDRDQUE0QztNQUNwREMsR0FBRyxFQUFFbkYsK0VBQXlCQTtJQUNoQyxDQUFDLENBQUM7SUFFRmtMLGNBQWMsQ0FBQzlGLEdBQUcsQ0FBQyxDQUNqQjtNQUNFdUYsUUFBUSxFQUFFLHVEQUF1RDtNQUNqRUMsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTFHLEdBQUcsRUFBSztRQUNyQixJQUFNMkcsTUFBTSxHQUFHSyxNQUFNLENBQUNoSCxHQUFHLENBQUMsS0FBSyxDQUFDO1FBRWhDMEcsRUFBRSxDQUFDQyxNQUFNLENBQUM7TUFDWixDQUFDO01BQ0Q5RSxZQUFZLEVBQUUsSUFBSSxDQUFDbkYsT0FBTyxDQUFDdUs7SUFDN0IsQ0FBQyxFQUNEO01BQ0VULFFBQVEsRUFBRSxxREFBcUQ7TUFDL0RDLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFHQyxFQUFFLEVBQUUxRyxHQUFHLEVBQUs7UUFDckIsSUFBTTJHLE1BQU0sR0FBRzNHLEdBQUcsQ0FBQ2xDLE1BQU07UUFFekI0SSxFQUFFLENBQUNDLE1BQU0sQ0FBQztNQUNaLENBQUM7TUFDRDlFLFlBQVksRUFBRSxJQUFJLENBQUNuRixPQUFPLENBQUN3SztJQUM3QixDQUFDLEVBQ0Q7TUFDRVYsUUFBUSxFQUFFLHdEQUF3RDtNQUNsRUMsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTFHLEdBQUcsRUFBSztRQUNyQixJQUFNMkcsTUFBTSxHQUFHM0csR0FBRyxDQUFDbEMsTUFBTTtRQUV6QjRJLEVBQUUsQ0FBQ0MsTUFBTSxDQUFDO01BQ1osQ0FBQztNQUNEOUUsWUFBWSxFQUFFLElBQUksQ0FBQ25GLE9BQU8sQ0FBQ3lLO0lBQzdCLENBQUMsQ0FDRixDQUFDO0lBRUY1SixVQUFVLENBQUNVLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQ2lCLEtBQUssRUFBSztNQUNqQzZILGNBQWMsQ0FBQ3BGLFlBQVksQ0FBQyxDQUFDO01BRTdCLElBQUlvRixjQUFjLENBQUNuRixNQUFNLENBQUMsT0FBTyxDQUFDLEVBQUU7UUFDbEM7TUFDRjtNQUVBMUMsS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztJQUN4QixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUEsT0FBQTlDLE9BQUE7QUFBQSxFQTVoQmtDbEIscURBQVc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3ZCVjs7QUFFdEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQU1nTSxjQUFjLEdBQUcsU0FBakJBLGNBQWNBLENBQUlwRCxHQUFHLEVBQUs7RUFDOUIsSUFBTUUsTUFBTSxHQUFHRixHQUFHO0VBRWxCbkgsQ0FBQyxDQUFDNkMsSUFBSSxDQUFDd0UsTUFBTSxFQUFFLFVBQUNtRCxHQUFHLEVBQUVuSCxLQUFLLEVBQUs7SUFDN0IsSUFBSUEsS0FBSyxLQUFLLElBQUksSUFBSUEsS0FBSyxLQUFLLEVBQUUsRUFBRTtNQUNsQyxPQUFPZ0UsTUFBTSxDQUFDbUQsR0FBRyxDQUFDO0lBQ3BCO0VBQ0YsQ0FBQyxDQUFDO0VBRUYsT0FBT25ELE1BQU07QUFDZixDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ08sSUFBTW5JLGNBQWMsR0FBRyxTQUFqQkEsY0FBY0EsQ0FBSW1FLEtBQUs7RUFBQSxPQUFLaUgsdURBQWdCLENBQUNuSCxJQUFJLENBQUNtSCx1REFBZ0IsQ0FBQ0ksS0FBSyxDQUFDckgsS0FBSyxDQUFDLEVBQUUsSUFBSSxDQUFDO0FBQUE7O0FBRW5HO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ08sSUFBTWxFLGVBQWUsR0FBRyxTQUFsQkEsZUFBZUEsQ0FBQWdILElBQUEsRUFBQXNCLEtBQUEsRUFtQzFCa0QsSUFBSSxFQUNKQyxJQUFJLEVBQ0Q7RUFBQSxJQWxDREMsV0FBVyxHQUFBMUUsSUFBQSxDQUFYMEUsV0FBVztJQUNYQyxTQUFTLEdBQUEzRSxJQUFBLENBQVQyRSxTQUFTO0lBQ1RDLFNBQVMsR0FBQTVFLElBQUEsQ0FBVDRFLFNBQVM7SUFDVEMsVUFBVSxHQUFBN0UsSUFBQSxDQUFWNkUsVUFBVTtFQUFBLElBS1ZDLFdBQVcsR0FBQXhELEtBQUEsQ0FBWHdELFdBQVc7SUFDWEMsYUFBYSxHQUFBekQsS0FBQSxDQUFieUQsYUFBYTtJQUdiQyxrQkFBa0IsR0FBQTFELEtBQUEsQ0FBbEIwRCxrQkFBa0I7SUFDbEJ6RSxVQUFVLEdBQUFlLEtBQUEsQ0FBVmYsVUFBVTtJQUNWMEUsWUFBWSxHQUFBM0QsS0FBQSxDQUFaMkQsWUFBWTtJQUNadEUsR0FBRyxHQUFBVyxLQUFBLENBQUhYLEdBQUc7SUFDSGtCLGtCQUFrQixHQUFBUCxLQUFBLENBQWxCTyxrQkFBa0I7SUFHbEJxRCxRQUFRLEdBQUE1RCxLQUFBLENBQVI0RCxRQUFRO0lBQ1JDLFFBQVEsR0FBQTdELEtBQUEsQ0FBUjZELFFBQVE7SUFDUkMsSUFBSSxHQUFBOUQsS0FBQSxDQUFKOEQsSUFBSTtJQUNKQyxXQUFXLEdBQUEvRCxLQUFBLENBQVgrRCxXQUFXO0lBQ1h6RCxzQkFBc0IsR0FBQU4sS0FBQSxDQUF0Qk0sc0JBQXNCO0lBQ3RCRixZQUFZLEdBQUFKLEtBQUEsQ0FBWkksWUFBWTtJQUNaNEQsT0FBTyxHQUFBaEUsS0FBQSxDQUFQZ0UsT0FBTztJQUNQQyxVQUFVLEdBQUFqRSxLQUFBLENBQVZpRSxVQUFVO0lBQ1ZDLFNBQVMsR0FBQWxFLEtBQUEsQ0FBVGtFLFNBQVM7SUFDVEMsS0FBSyxHQUFBbkUsS0FBQSxDQUFMbUUsS0FBSztJQUNMQyxLQUFLLEdBQUFwRSxLQUFBLENBQUxvRSxLQUFLO0VBTVAsSUFBTUMsTUFBTSxHQUFHcEYsVUFBVSxDQUFDcUYsS0FBSyxDQUFDLEdBQUcsQ0FBQztFQUVwQy9MLENBQUMsQ0FBQ2dNLElBQUksQ0FBQztJQUNMdkssR0FBRyxFQUFLb0osV0FBVyxnQkFBV0UsU0FBUyxtQkFBY0QsU0FBUyx3QkFBcUI7SUFDbkZtQixRQUFRLEVBQUUsTUFBTTtJQUNoQkMsTUFBTSxFQUFFLE1BQU07SUFDZEMsS0FBSyxFQUFFLEtBQUs7SUFDWkMsT0FBTyxFQUFFO01BQ1BDLGFBQWEsRUFBRXJCLFVBQVU7TUFDekJzQixNQUFNLEVBQUUsNEJBQTRCO01BQ3BDLGNBQWMsRUFBRTtJQUNsQixDQUFDO0lBQ0Q1SyxJQUFJLEVBQUU2SyxJQUFJLENBQUNDLFNBQVMsQ0FBQztNQUNuQkMsVUFBVSxFQUFFO1FBQ1Z0SixJQUFJLEVBQUUsTUFBTTtRQUNadUosZUFBZSxFQUFFdEIsWUFBWTtRQUM3QnVCLE1BQU0sRUFBRXJDLHVEQUFnQixDQUFDSSxLQUFLLENBQUNTLGtCQUFrQixDQUFDO1FBQ2xEeUIsWUFBWSxFQUFFdEMsNkRBQXNCLENBQUN1QyxLQUFLLENBQUNuQyxLQUFLLENBQUNvQixNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDM0RnQixXQUFXLEVBQUV4Qyw2REFBc0IsQ0FBQ3lDLElBQUksQ0FBQ3JDLEtBQUssQ0FBQ29CLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUM7UUFDL0RrQixrQkFBa0IsRUFBRWxHO01BQ3RCLENBQUM7TUFDRG1HLGVBQWUsRUFBRTFDLGNBQWMsQ0FBQztRQUM5QmMsUUFBUSxFQUFSQSxRQUFRO1FBQ1JDLFFBQVEsRUFBUkEsUUFBUTtRQUNSQyxJQUFJLEVBQUpBLElBQUk7UUFDSkMsV0FBVyxFQUFYQSxXQUFXO1FBQ1h6RCxzQkFBc0IsRUFBdEJBLHNCQUFzQjtRQUN0QkYsWUFBWSxFQUFaQSxZQUFZO1FBQ1o0RCxPQUFPLEVBQVBBLE9BQU87UUFDUEMsVUFBVSxFQUFWQSxVQUFVO1FBQ1ZDLFNBQVMsRUFBVEEsU0FBUztRQUNUQyxLQUFLLEVBQUxBLEtBQUs7UUFDTEMsS0FBSyxFQUFMQTtNQUNGLENBQUMsQ0FBQztNQUNGWixXQUFXLEVBQVhBLFdBQVc7TUFDWGpELGtCQUFrQixFQUFsQkEsa0JBQWtCO01BQ2xCa0QsYUFBYSxFQUFiQTtJQUNGLENBQUM7RUFDSCxDQUFDLENBQUMsQ0FDQ1AsSUFBSSxDQUFDQSxJQUFJLENBQUMsQ0FDVkMsSUFBSSxDQUFDQSxJQUFJLENBQUM7QUFDZixDQUFDO0FBRU0sSUFBTXZMLFVBQVUsR0FBRztFQUN4QjtBQUNGO0FBQ0E7QUFDQTtFQUNFMEgseUJBQXlCLEVBQUUsU0FBM0JBLHlCQUF5QkEsQ0FBRzFDLEtBQUssRUFBSztJQUNwQyxJQUFJQSxLQUFLLEVBQUU7TUFDVHJFLENBQUMsQ0FBQ3FFLEtBQUssQ0FBQyxDQUFDbkQsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFBMEcsS0FBQSxFQUFnQjtRQUFBLElBQWJ4QixNQUFNLEdBQUF3QixLQUFBLENBQU54QixNQUFNO1FBQzVCLElBQU04RyxTQUFTLEdBQUc5RyxNQUFNO1FBQ3hCOEcsU0FBUyxDQUFDN0osS0FBSyxHQUFHaUgsdURBQWdCLENBQUM2QyxNQUFNLENBQUM3Qyx1REFBZ0IsQ0FBQ0ksS0FBSyxDQUFDdEUsTUFBTSxDQUFDL0MsS0FBSyxDQUFDLENBQUM7TUFDakYsQ0FBQyxDQUFDO0lBQ0o7RUFDRixDQUFDO0VBRUQ7QUFDRjtBQUNBO0FBQ0E7RUFDRTJELG1CQUFtQixFQUFFLFNBQXJCQSxtQkFBbUJBLENBQUczQyxLQUFLLEVBQUs7SUFDOUIsSUFBSUEsS0FBSyxFQUFFO01BQ1RyRSxDQUFDLENBQUNxRSxLQUFLLENBQUMsQ0FBQ25ELEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQWtNLEtBQUEsRUFBdUI7UUFBQSxJQUFwQmhILE1BQU0sR0FBQWdILEtBQUEsQ0FBTmhILE1BQU07VUFBRWlILEtBQUssR0FBQUQsS0FBQSxDQUFMQyxLQUFLO1FBQ25DLElBQU1ILFNBQVMsR0FBRzlHLE1BQU07UUFDeEIsSUFBSWlILEtBQUssS0FBSyxDQUFDLElBQUksU0FBUyxDQUFDQyxJQUFJLENBQUNsSCxNQUFNLENBQUMvQyxLQUFLLENBQUMsRUFBRTtVQUMvQzZKLFNBQVMsQ0FBQzdKLEtBQUssR0FBRytDLE1BQU0sQ0FBQy9DLEtBQUssQ0FBQ2tLLEtBQUssQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDN0MsQ0FBQyxNQUFNLElBQUluSCxNQUFNLENBQUMvQyxLQUFLLENBQUN0QyxNQUFNLEdBQUcsQ0FBQyxFQUFFO1VBQ2xDbU0sU0FBUyxDQUFDN0osS0FBSyxHQUFHK0MsTUFBTSxDQUFDL0MsS0FBSyxDQUFDa0ssS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDNUMsQ0FBQyxNQUFNLElBQUlGLEtBQUssS0FBSyxDQUFDLEVBQUU7VUFDdEJILFNBQVMsQ0FBQzdKLEtBQUssR0FBRytDLE1BQU0sQ0FBQy9DLEtBQUssQ0FDM0JtSyxPQUFPLENBQUMsb0JBQW9CLEVBQUUsTUFBTSxDQUFDLENBQ3JDQSxPQUFPLENBQUMsb0JBQW9CLEVBQUUsS0FBSyxDQUFDLENBQ3BDQSxPQUFPLENBQUMsbUJBQW1CLEVBQUUsUUFBUSxDQUFDLENBQ3RDQSxPQUFPLENBQUMsOEJBQThCLEVBQUUsT0FBTyxDQUFDLENBQ2hEQSxPQUFPLENBQUMsa0JBQWtCLEVBQUUsR0FBRyxDQUFDLENBQ2hDQSxPQUFPLENBQUMsa0JBQWtCLEVBQUUsRUFBRSxDQUFDLENBQy9CQSxPQUFPLENBQUMsT0FBTyxFQUFFLEdBQUcsQ0FBQztRQUMxQjtNQUNGLENBQUMsQ0FBQztJQUNKO0VBQ0Y7QUFDRixDQUFDO0FBRU0sSUFBTTNPLFVBQVUsR0FBRztFQUN4QjtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDRTBILDZCQUE2QixFQUFFLFNBQS9CQSw2QkFBNkJBLENBQUdrSCxTQUFTLEVBQUVwSixLQUFLLEVBQUVTLFlBQVksRUFBSztJQUNqRSxJQUFJVCxLQUFLLEVBQUU7TUFDVG9KLFNBQVMsQ0FBQ3ZKLEdBQUcsQ0FBQztRQUNadUYsUUFBUSxFQUFFcEYsS0FBSztRQUNmcUYsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTFHLEdBQUcsRUFBSztVQUNyQixJQUFNMkcsTUFBTSxHQUFHM0csR0FBRyxDQUFDbEMsTUFBTSxJQUFJdUosdURBQWdCLENBQUNvRCxPQUFPLENBQUNwRCx1REFBZ0IsQ0FBQ0ksS0FBSyxDQUFDekgsR0FBRyxDQUFDLENBQUM7VUFFbEYwRyxFQUFFLENBQUNDLE1BQU0sQ0FBQztRQUNaLENBQUM7UUFDRDlFLFlBQVksRUFBWkE7TUFDRixDQUFDLENBQUM7SUFDSjtFQUNGLENBQUM7RUFFRDtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDRTJCLHVCQUF1QixFQUFFLFNBQXpCQSx1QkFBdUJBLENBQUdnSCxTQUFTLEVBQUVwSixLQUFLLEVBQUVTLFlBQVksRUFBSztJQUMzRCxJQUFJVCxLQUFLLEVBQUU7TUFDVG9KLFNBQVMsQ0FBQ3ZKLEdBQUcsQ0FBQztRQUNadUYsUUFBUSxFQUFFcEYsS0FBSztRQUNmcUYsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTFHLEdBQUcsRUFBSztVQUNyQixJQUFNNkksTUFBTSxHQUFHN0ksR0FBRyxDQUFDOEksS0FBSyxDQUFDLEdBQUcsQ0FBQztVQUM3QixJQUFJbkMsTUFBTSxHQUFHM0csR0FBRyxDQUFDbEMsTUFBTSxJQUFJLCtCQUErQixDQUFDdU0sSUFBSSxDQUFDckssR0FBRyxDQUFDO1VBQ3BFMkcsTUFBTSxHQUNKQSxNQUFNLElBQ04sQ0FBQ1UsNkRBQXNCLENBQUNxRCxNQUFNLENBQzVCckQsNkRBQXNCLENBQUN1QyxLQUFLLENBQUNuQyxLQUFLLENBQUNvQixNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFDN0N4Qiw2REFBc0IsQ0FBQ3lDLElBQUksQ0FBQ3JDLEtBQUssQ0FBQ29CLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQ25ELENBQUM7VUFFSG5DLEVBQUUsQ0FBQ0MsTUFBTSxDQUFDO1FBQ1osQ0FBQztRQUNEOUUsWUFBWSxFQUFaQTtNQUNGLENBQUMsQ0FBQztJQUNKO0VBQ0YsQ0FBQztFQUVEO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtFQUNFNkIsdUJBQXVCLEVBQUUsU0FBekJBLHVCQUF1QkEsQ0FBRzhHLFNBQVMsRUFBRXBKLEtBQUssRUFBRVMsWUFBWSxFQUFLO0lBQzNELElBQUlULEtBQUssRUFBRTtNQUNUb0osU0FBUyxDQUFDdkosR0FBRyxDQUFDO1FBQ1p1RixRQUFRLEVBQUVwRixLQUFLO1FBQ2ZxRixRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBR0MsRUFBRSxFQUFFMUcsR0FBRyxFQUFLO1VBQ3JCLElBQU0yRyxNQUFNLEdBQUcsQ0FBQyxDQUFDM0csR0FBRyxDQUFDbEMsTUFBTTtVQUUzQjRJLEVBQUUsQ0FBQ0MsTUFBTSxDQUFDO1FBQ1osQ0FBQztRQUNEOUUsWUFBWSxFQUFaQTtNQUNGLENBQUMsQ0FBQztJQUNKO0VBQ0YsQ0FBQztFQUVEO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0VBQ0UrQixnQkFBZ0IsRUFBRSxTQUFsQkEsZ0JBQWdCQSxDQUFHNEcsU0FBUyxFQUFFcEosS0FBSyxFQUFFUyxZQUFZLEVBQUVvQixRQUFRLEVBQUs7SUFDOUQsSUFBSTdCLEtBQUssRUFBRTtNQUNUb0osU0FBUyxDQUFDdkosR0FBRyxDQUFDO1FBQ1p1RixRQUFRLEVBQUVwRixLQUFLO1FBQ2ZxRixRQUFRLEVBQUUsU0FBVkEsUUFBUUEsQ0FBR0MsRUFBRSxFQUFFMUcsR0FBRyxFQUFLO1VBQ3JCLElBQU1FLElBQUksR0FBRyxPQUFPK0MsUUFBUSxLQUFLLFVBQVUsR0FBR0EsUUFBUSxDQUFDLENBQUMsR0FBR0EsUUFBUTtVQUNuRSxJQUFNMEQsTUFBTSxHQUFHM0csR0FBRyxDQUFDbEMsTUFBTSxJQUFJdUosc0RBQWUsQ0FBQ29ELE9BQU8sQ0FBQ3pLLEdBQUcsRUFBRUUsSUFBSSxDQUFDO1VBRS9Ed0csRUFBRSxDQUFDQyxNQUFNLENBQUM7UUFDWixDQUFDO1FBQ0Q5RSxZQUFZLEVBQVpBO01BQ0YsQ0FBQyxDQUFDO0lBQ0o7RUFDRjtBQUNGLENBQUMsQzs7Ozs7Ozs7Ozs7Ozs7OztBQ25Qd0M7QUFFekMsU0FBU2dKLGdCQUFnQkEsQ0FBQ0MsT0FBTyxFQUFFM0csSUFBSSxFQUFFO0VBQ3ZDLElBQU10RSxLQUFLLEdBQUdpTCxPQUFPLENBQUNDLE9BQU8sQ0FBQzVHLElBQUksQ0FBQztFQUVuQyxJQUFJdEUsS0FBSyxHQUFHLENBQUMsQ0FBQyxFQUFFO0lBQ2RpTCxPQUFPLENBQUNFLE1BQU0sQ0FBQ25MLEtBQUssRUFBRSxDQUFDLENBQUM7RUFDMUI7QUFDRjtBQUVBLFNBQVNvTCxnQkFBZ0JBLENBQUNILE9BQU8sRUFBRTNHLElBQUksRUFBRTtFQUN2QzJHLE9BQU8sQ0FBQ0ksSUFBSSxDQUFDL0csSUFBSSxDQUFDO0FBQ3BCO0FBRUEsU0FBU2dILGdCQUFnQkEsQ0FBQ0wsT0FBTyxFQUFFTSxLQUFLLEVBQUVDLElBQUksRUFBRTtFQUM5QyxJQUFJUCxPQUFPLENBQUNoTixNQUFNLEtBQUssQ0FBQyxFQUFFO0lBQ3hCLElBQUksQ0FBQ3NOLEtBQUssQ0FBQ3BOLEVBQUUsQ0FBQyxTQUFTLENBQUMsRUFBRTtNQUN4Qm9OLEtBQUssQ0FBQ0UsUUFBUSxDQUFDLE1BQU0sQ0FBQztJQUN4QjtJQUNBRixLQUFLLENBQUNqSixJQUFJLENBQUMsTUFBTSxFQUFLa0osSUFBSSxDQUFDRSxPQUFPLFNBQUlULE9BQU8sQ0FBQ1UsSUFBSSxDQUFDLEdBQUcsQ0FBRyxDQUFDO0lBQzFESixLQUFLLENBQUMxTCxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQytMLElBQUksQ0FBQ1gsT0FBTyxDQUFDaE4sTUFBTSxDQUFDO0VBQ25ELENBQUMsTUFBTTtJQUNMc04sS0FBSyxDQUFDTSxXQUFXLENBQUMsTUFBTSxDQUFDO0VBQzNCO0FBQ0Y7QUFFQSw2QkFBZSxvQ0FBQXhJLElBQUEsRUFBc0M7RUFBQSxJQUExQnlJLGdCQUFnQixHQUFBekksSUFBQSxDQUFoQnlJLGdCQUFnQjtJQUFFTixJQUFJLEdBQUFuSSxJQUFBLENBQUptSSxJQUFJO0VBQy9DLElBQUlPLGNBQWMsR0FBRyxFQUFFO0VBRXZCLElBQU1DLFlBQVksR0FBRzlPLENBQUMsQ0FBQyxxQkFBcUIsQ0FBQztFQUU3Q0EsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDa0IsRUFBRSxDQUFDLGNBQWMsRUFBRSxZQUFNO0lBQ2pDLElBQU02TixRQUFRLEdBQUcvTyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMyQyxJQUFJLENBQUMsb0NBQW9DLENBQUM7SUFFckVrTSxjQUFjLEdBQUdFLFFBQVEsQ0FBQ2hPLE1BQU0sR0FBR2dPLFFBQVEsQ0FBQ0MsR0FBRyxDQUFDLFVBQUNsTSxLQUFLLEVBQUVtTSxPQUFPO01BQUEsT0FBS0EsT0FBTyxDQUFDNUwsS0FBSztJQUFBLEVBQUMsQ0FBQzZMLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRTtJQUM3RmQsZ0JBQWdCLENBQUNTLGNBQWMsRUFBRUMsWUFBWSxFQUFFUixJQUFJLENBQUM7RUFDdEQsQ0FBQyxDQUFDO0VBRUZ0TyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUNtUCxjQUFjLENBQUMsY0FBYyxDQUFDO0VBRXhDblAsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDa0IsRUFBRSxDQUFDLE9BQU8sRUFBRSxtQkFBbUIsRUFBRSxVQUFDaUIsS0FBSyxFQUFLO0lBQ3BELElBQU1pTixPQUFPLEdBQUdqTixLQUFLLENBQUNFLGFBQWEsQ0FBQ2dCLEtBQUs7SUFDekMsSUFBTWdNLG1CQUFtQixHQUFHclAsQ0FBQyxDQUFDLHFCQUFxQixDQUFDO0lBRXBELElBQUltQyxLQUFLLENBQUNFLGFBQWEsQ0FBQ2lOLE9BQU8sRUFBRTtNQUMvQnBCLGdCQUFnQixDQUFDVyxjQUFjLEVBQUVPLE9BQU8sQ0FBQztJQUMzQyxDQUFDLE1BQU07TUFDTHRCLGdCQUFnQixDQUFDZSxjQUFjLEVBQUVPLE9BQU8sQ0FBQztJQUMzQztJQUVBaEIsZ0JBQWdCLENBQUNTLGNBQWMsRUFBRVEsbUJBQW1CLEVBQUVmLElBQUksQ0FBQztFQUM3RCxDQUFDLENBQUM7RUFFRnRPLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQ2tCLEVBQUUsQ0FBQyxRQUFRLEVBQUUsd0JBQXdCLEVBQUUsVUFBQ2lCLEtBQUssRUFBSztJQUMxRCxJQUFNb04sS0FBSyxHQUFHdlAsQ0FBQyxDQUFDbUMsS0FBSyxDQUFDRSxhQUFhLENBQUM7SUFDcEMsSUFBTW1OLGlCQUFpQixHQUFHRCxLQUFLLENBQUM1TSxJQUFJLENBQUMsb0NBQW9DLENBQUM7SUFFMUUsSUFBSTZNLGlCQUFpQixDQUFDek8sTUFBTSxJQUFJLENBQUMsRUFBRTtNQUNqQzhNLHNEQUFjLENBQUNlLGdCQUFnQixDQUFDO01BQ2hDek0sS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztJQUN4QjtFQUNGLENBQUMsQ0FBQztFQUVGdkMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDa0IsRUFBRSxDQUFDLE9BQU8sRUFBRSxxQkFBcUIsRUFBRSxZQUFNO0lBQ2pELElBQU11TyxvQkFBb0IsR0FBR3pQLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQzJDLElBQUksQ0FBQyxvQ0FBb0MsQ0FBQztJQUVqRixJQUFJOE0sb0JBQW9CLENBQUMxTyxNQUFNLElBQUksQ0FBQyxFQUFFO01BQ3BDOE0sc0RBQWMsQ0FBQ2UsZ0JBQWdCLENBQUM7TUFDaEMsT0FBTyxLQUFLO0lBQ2Q7RUFDRixDQUFDLENBQUM7QUFDSixDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvYWNjb3VudC5qcyIsIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vcGF5bWVudC1tZXRob2QuanMiLCJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvZ2xvYmFsL2NvbXBhcmUtcHJvZHVjdHMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gXCIuL3BhZ2UtbWFuYWdlclwiO1xuaW1wb3J0IF8gZnJvbSBcImxvZGFzaFwiO1xuaW1wb3J0IG5vZCBmcm9tIFwiLi9jb21tb24vbm9kXCI7XG5pbXBvcnQgV2lzaGxpc3QgZnJvbSBcIi4vd2lzaGxpc3RcIjtcbmltcG9ydCB2YWxpZGF0aW9uIGZyb20gXCIuL2NvbW1vbi9mb3JtLXZhbGlkYXRpb25cIjtcbmltcG9ydCBzdGF0ZUNvdW50cnkgZnJvbSBcIi4vY29tbW9uL3N0YXRlLWNvdW50cnlcIjtcbmltcG9ydCB7XG4gIGNsYXNzaWZ5Rm9ybSxcbiAgVmFsaWRhdG9ycyxcbiAgYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSxcbiAgaW5zZXJ0U3RhdGVIaWRkZW5GaWVsZCxcbiAgY3JlYXRlUGFzc3dvcmRWYWxpZGF0aW9uRXJyb3JUZXh0T2JqZWN0LFxufSBmcm9tIFwiLi9jb21tb24vdXRpbHMvZm9ybS11dGlsc1wiO1xuaW1wb3J0IHsgY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5IH0gZnJvbSBcIi4vY29tbW9uL3V0aWxzL3RyYW5zbGF0aW9ucy11dGlsc1wiO1xuaW1wb3J0IHtcbiAgY3JlZGl0Q2FyZFR5cGUsXG4gIHN0b3JlSW5zdHJ1bWVudCxcbiAgVmFsaWRhdG9ycyBhcyBDQ1ZhbGlkYXRvcnMsXG4gIEZvcm1hdHRlcnMgYXMgQ0NGb3JtYXR0ZXJzLFxufSBmcm9tIFwiLi9jb21tb24vcGF5bWVudC1tZXRob2RcIjtcbmltcG9ydCBzd2FsIGZyb20gXCIuL2dsb2JhbC9zd2VldC1hbGVydFwiO1xuaW1wb3J0IGNvbXBhcmVQcm9kdWN0cyBmcm9tIFwiLi9nbG9iYWwvY29tcGFyZS1wcm9kdWN0c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBY2NvdW50IGV4dGVuZHMgUGFnZU1hbmFnZXIge1xuICBjb25zdHJ1Y3Rvcihjb250ZXh0KSB7XG4gICAgc3VwZXIoY29udGV4dCk7XG4gICAgdGhpcy52YWxpZGF0aW9uRGljdGlvbmFyeSA9IGNyZWF0ZVRyYW5zbGF0aW9uRGljdGlvbmFyeShjb250ZXh0KTtcbiAgICB0aGlzLiRzdGF0ZSA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xuICAgIHRoaXMuJGJvZHkgPSAkKFwiYm9keVwiKTtcbiAgfVxuXG4gIG9uUmVhZHkoKSB7XG4gICAgY29uc3QgJGVkaXRBY2NvdW50Rm9ybSA9IGNsYXNzaWZ5Rm9ybShcImZvcm1bZGF0YS1lZGl0LWFjY291bnQtZm9ybV1cIik7XG4gICAgY29uc3QgJGFkZHJlc3NGb3JtID0gY2xhc3NpZnlGb3JtKFwiZm9ybVtkYXRhLWFkZHJlc3MtZm9ybV1cIik7XG4gICAgY29uc3QgJGluYm94Rm9ybSA9IGNsYXNzaWZ5Rm9ybShcImZvcm1bZGF0YS1pbmJveC1mb3JtXVwiKTtcbiAgICBjb25zdCAkYWNjb3VudFJldHVybkZvcm0gPSBjbGFzc2lmeUZvcm0oXCJbZGF0YS1hY2NvdW50LXJldHVybi1mb3JtXVwiKTtcbiAgICBjb25zdCAkcGF5bWVudE1ldGhvZEZvcm0gPSBjbGFzc2lmeUZvcm0oXCJmb3JtW2RhdGEtcGF5bWVudC1tZXRob2QtZm9ybV1cIik7XG4gICAgY29uc3QgJHJlb3JkZXJGb3JtID0gY2xhc3NpZnlGb3JtKFwiW2RhdGEtYWNjb3VudC1yZW9yZGVyLWZvcm1dXCIpO1xuICAgIGNvbnN0ICRpbnZvaWNlQnV0dG9uID0gJChcIltkYXRhLXByaW50LWludm9pY2VdXCIpO1xuXG4gICAgY29tcGFyZVByb2R1Y3RzKHRoaXMuY29udGV4dCk7XG5cbiAgICAvLyBJbmplY3RlZCB2aWEgdGVtcGxhdGVcbiAgICB0aGlzLnBhc3N3b3JkUmVxdWlyZW1lbnRzID0gdGhpcy5jb250ZXh0LnBhc3N3b3JkUmVxdWlyZW1lbnRzO1xuXG4gICAgLy8gSW5zdGFudGlhdGVzIHdpc2ggbGlzdCBKU1xuICAgIFdpc2hsaXN0LmxvYWQodGhpcy5jb250ZXh0KTtcblxuICAgIGlmICgkZWRpdEFjY291bnRGb3JtLmxlbmd0aCkge1xuICAgICAgdGhpcy5yZWdpc3RlckVkaXRBY2NvdW50VmFsaWRhdGlvbigkZWRpdEFjY291bnRGb3JtKTtcbiAgICAgIGlmICh0aGlzLiRzdGF0ZS5pcyhcImlucHV0XCIpKSB7XG4gICAgICAgIGluc2VydFN0YXRlSGlkZGVuRmllbGQodGhpcy4kc3RhdGUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICgkaW52b2ljZUJ1dHRvbi5sZW5ndGgpIHtcbiAgICAgICRpbnZvaWNlQnV0dG9uLm9uKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgICBjb25zdCBsZWZ0ID0gd2luZG93LnNjcmVlbi5hdmFpbFdpZHRoIC8gMiAtIDQ1MDtcbiAgICAgICAgY29uc3QgdG9wID0gd2luZG93LnNjcmVlbi5hdmFpbEhlaWdodCAvIDIgLSAzMjA7XG4gICAgICAgIGNvbnN0IHVybCA9ICRpbnZvaWNlQnV0dG9uLmRhdGEoXCJwcmludEludm9pY2VcIik7XG5cbiAgICAgICAgd2luZG93Lm9wZW4oXG4gICAgICAgICAgdXJsLFxuICAgICAgICAgIFwib3JkZXJJbnZvaWNlXCIsXG4gICAgICAgICAgYHdpZHRoPTkwMCxoZWlnaHQ9NjUwLGxlZnQ9JHtsZWZ0fSx0b3A9JHt0b3B9LHNjcm9sbGJhcnM9MWBcbiAgICAgICAgKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmICgkYWRkcmVzc0Zvcm0ubGVuZ3RoKSB7XG4gICAgICB0aGlzLmluaXRBZGRyZXNzRm9ybVZhbGlkYXRpb24oJGFkZHJlc3NGb3JtKTtcblxuICAgICAgaWYgKHRoaXMuJHN0YXRlLmlzKFwiaW5wdXRcIikpIHtcbiAgICAgICAgaW5zZXJ0U3RhdGVIaWRkZW5GaWVsZCh0aGlzLiRzdGF0ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCRpbmJveEZvcm0ubGVuZ3RoKSB7XG4gICAgICB0aGlzLnJlZ2lzdGVySW5ib3hWYWxpZGF0aW9uKCRpbmJveEZvcm0pO1xuICAgIH1cblxuICAgIGlmICgkYWNjb3VudFJldHVybkZvcm0ubGVuZ3RoKSB7XG4gICAgICB0aGlzLmluaXRBY2NvdW50UmV0dXJuRm9ybVZhbGlkYXRpb24oJGFjY291bnRSZXR1cm5Gb3JtKTtcbiAgICB9XG5cbiAgICBpZiAoJHBheW1lbnRNZXRob2RGb3JtLmxlbmd0aCkge1xuICAgICAgdGhpcy5pbml0UGF5bWVudE1ldGhvZEZvcm1WYWxpZGF0aW9uKCRwYXltZW50TWV0aG9kRm9ybSk7XG4gICAgfVxuXG4gICAgaWYgKCRyZW9yZGVyRm9ybS5sZW5ndGgpIHtcbiAgICAgIHRoaXMuaW5pdFJlb3JkZXJGb3JtKCRyZW9yZGVyRm9ybSk7XG4gICAgfVxuXG4gICAgdGhpcy5iaW5kRGVsZXRlQWRkcmVzcygpO1xuICAgIHRoaXMuYmluZERlbGV0ZVBheW1lbnRNZXRob2QoKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBCaW5kcyBhIHN1Ym1pdCBob29rIHRvIGVuc3VyZSB0aGUgY3VzdG9tZXIgcmVjZWl2ZXMgYSBjb25maXJtYXRpb24gZGlhbG9nIGJlZm9yZSBkZWxldGluZyBhbiBhZGRyZXNzXG4gICAqL1xuICBiaW5kRGVsZXRlQWRkcmVzcygpIHtcbiAgICAkKFwiW2RhdGEtZGVsZXRlLWFkZHJlc3NdXCIpLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xuICAgICAgY29uc3QgbWVzc2FnZSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YShcImRlbGV0ZUFkZHJlc3NcIik7XG5cbiAgICAgIGlmICghd2luZG93LmNvbmZpcm0obWVzc2FnZSkpIHtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGJpbmREZWxldGVQYXltZW50TWV0aG9kKCkge1xuICAgICQoXCJbZGF0YS1kZWxldGUtcGF5bWVudC1tZXRob2RdXCIpLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xuICAgICAgY29uc3QgbWVzc2FnZSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YShcImRlbGV0ZVBheW1lbnRNZXRob2RcIik7XG5cbiAgICAgIGlmICghd2luZG93LmNvbmZpcm0obWVzc2FnZSkpIHtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGluaXRSZW9yZGVyRm9ybSgkcmVvcmRlckZvcm0pIHtcbiAgICAkcmVvcmRlckZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XG4gICAgICBjb25zdCAkcHJvZHVjdFJlb3JkZXJDaGVja2JveGVzID0gJChcIi5hY2NvdW50LWxpc3RJdGVtIC5mb3JtLWNoZWNrYm94OmNoZWNrZWRcIik7XG4gICAgICBsZXQgc3VibWl0Rm9ybSA9IGZhbHNlO1xuXG4gICAgICAkcmVvcmRlckZvcm0uZmluZCgnW25hbWVePVwicmVvcmRlcml0ZW1cIl0nKS5yZW1vdmUoKTtcblxuICAgICAgJHByb2R1Y3RSZW9yZGVyQ2hlY2tib3hlcy5lYWNoKChpbmRleCwgcHJvZHVjdENoZWNrYm94KSA9PiB7XG4gICAgICAgIGNvbnN0IHByb2R1Y3RJZCA9ICQocHJvZHVjdENoZWNrYm94KS52YWwoKTtcbiAgICAgICAgY29uc3QgJGlucHV0ID0gJChcIjxpbnB1dD5cIiwge1xuICAgICAgICAgIHR5cGU6IFwiaGlkZGVuXCIsXG4gICAgICAgICAgbmFtZTogYHJlb3JkZXJpdGVtWyR7cHJvZHVjdElkfV1gLFxuICAgICAgICAgIHZhbHVlOiBcIjFcIixcbiAgICAgICAgfSk7XG5cbiAgICAgICAgc3VibWl0Rm9ybSA9IHRydWU7XG5cbiAgICAgICAgJHJlb3JkZXJGb3JtLmFwcGVuZCgkaW5wdXQpO1xuICAgICAgfSk7XG5cbiAgICAgIGlmICghc3VibWl0Rm9ybSkge1xuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzd2FsLmZpcmUoe1xuICAgICAgICAgIHRleHQ6IHRoaXMuY29udGV4dC5zZWxlY3RJdGVtLFxuICAgICAgICAgIGljb246IFwiZXJyb3JcIixcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBpbml0QWRkcmVzc0Zvcm1WYWxpZGF0aW9uKCRhZGRyZXNzRm9ybSkge1xuICAgIGNvbnN0IHZhbGlkYXRpb25Nb2RlbCA9IHZhbGlkYXRpb24oJGFkZHJlc3NGb3JtLCB0aGlzLmNvbnRleHQpO1xuICAgIGNvbnN0IHN0YXRlU2VsZWN0b3IgPSAnZm9ybVtkYXRhLWFkZHJlc3MtZm9ybV0gW2RhdGEtZmllbGQtdHlwZT1cIlN0YXRlXCJdJztcbiAgICBjb25zdCAkc3RhdGVFbGVtZW50ID0gJChzdGF0ZVNlbGVjdG9yKTtcbiAgICBjb25zdCBhZGRyZXNzVmFsaWRhdG9yID0gbm9kKHtcbiAgICAgIHN1Ym1pdDogJ2Zvcm1bZGF0YS1hZGRyZXNzLWZvcm1dIGlucHV0W3R5cGU9XCJzdWJtaXRcIl0nLFxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxuICAgIH0pO1xuXG4gICAgYWRkcmVzc1ZhbGlkYXRvci5hZGQodmFsaWRhdGlvbk1vZGVsKTtcblxuICAgIGlmICgkc3RhdGVFbGVtZW50KSB7XG4gICAgICBsZXQgJGxhc3Q7XG5cbiAgICAgIC8vIFJlcXVlc3RzIHRoZSBzdGF0ZXMgZm9yIGEgY291bnRyeSB3aXRoIEFKQVhcbiAgICAgIHN0YXRlQ291bnRyeSgkc3RhdGVFbGVtZW50LCB0aGlzLmNvbnRleHQsIChlcnIsIGZpZWxkKSA9PiB7XG4gICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0ICRmaWVsZCA9ICQoZmllbGQpO1xuXG4gICAgICAgIGlmIChhZGRyZXNzVmFsaWRhdG9yLmdldFN0YXR1cygkc3RhdGVFbGVtZW50KSAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgIGFkZHJlc3NWYWxpZGF0b3IucmVtb3ZlKCRzdGF0ZUVsZW1lbnQpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCRsYXN0KSB7XG4gICAgICAgICAgYWRkcmVzc1ZhbGlkYXRvci5yZW1vdmUoJGxhc3QpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCRmaWVsZC5pcyhcInNlbGVjdFwiKSkge1xuICAgICAgICAgICRsYXN0ID0gZmllbGQ7XG4gICAgICAgICAgVmFsaWRhdG9ycy5zZXRTdGF0ZUNvdW50cnlWYWxpZGF0aW9uKFxuICAgICAgICAgICAgYWRkcmVzc1ZhbGlkYXRvcixcbiAgICAgICAgICAgIGZpZWxkLFxuICAgICAgICAgICAgdGhpcy52YWxpZGF0aW9uRGljdGlvbmFyeS5maWVsZF9ub3RfYmxhbmtcbiAgICAgICAgICApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIFZhbGlkYXRvcnMuY2xlYW5VcFN0YXRlVmFsaWRhdGlvbihmaWVsZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgICRhZGRyZXNzRm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcbiAgICAgIGFkZHJlc3NWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG5cbiAgICAgIGlmIChhZGRyZXNzVmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIGluaXRBY2NvdW50UmV0dXJuRm9ybVZhbGlkYXRpb24oJGFjY291bnRSZXR1cm5Gb3JtKSB7XG4gICAgY29uc3QgZXJyb3JNZXNzYWdlID0gJGFjY291bnRSZXR1cm5Gb3JtLmRhdGEoXCJhY2NvdW50UmV0dXJuRm9ybUVycm9yXCIpO1xuXG4gICAgJGFjY291bnRSZXR1cm5Gb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xuICAgICAgbGV0IGZvcm1TdWJtaXQgPSBmYWxzZTtcblxuICAgICAgLy8gSXRlcmF0ZSB1bnRpbCB3ZSBmaW5kIGEgbm9uLXplcm8gdmFsdWUgaW4gdGhlIGRyb3Bkb3duIGZvciBxdWFudGl0eVxuICAgICAgJCgnW25hbWVePVwicmV0dXJuX3F0eVwiXScsICRhY2NvdW50UmV0dXJuRm9ybSkuZWFjaCgoaSwgZWxlKSA9PiB7XG4gICAgICAgIGlmIChwYXJzZUludCgkKGVsZSkudmFsKCksIDEwKSAhPT0gMCkge1xuICAgICAgICAgIGZvcm1TdWJtaXQgPSB0cnVlO1xuXG4gICAgICAgICAgLy8gRXhpdCBvdXQgb2YgbG9vcCBpZiB3ZSBmb3VuZCBhdCBsZWFzdCBvbmUgcmV0dXJuXG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBpZiAoZm9ybVN1Ym1pdCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cblxuICAgICAgc3dhbC5maXJlKHtcbiAgICAgICAgdGV4dDogZXJyb3JNZXNzYWdlLFxuICAgICAgICBpY29uOiBcImVycm9yXCIsXG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG4gIH1cblxuICBpbml0UGF5bWVudE1ldGhvZEZvcm1WYWxpZGF0aW9uKCRwYXltZW50TWV0aG9kRm9ybSkge1xuICAgIC8vIEluamVjdCB2YWxpZGF0aW9ucyBpbnRvIGZvcm0gZmllbGRzIGJlZm9yZSB2YWxpZGF0aW9uIHJ1bnNcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cbiAgICAgIC5maW5kKFwiI2ZpcnN0X25hbWUuZm9ybS1maWVsZFwiKVxuICAgICAgLmF0dHIoXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LmZpcnN0TmFtZUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcbiAgICAgICk7XG4gICAgJHBheW1lbnRNZXRob2RGb3JtXG4gICAgICAuZmluZChcIiNsYXN0X25hbWUuZm9ybS1maWVsZFwiKVxuICAgICAgLmF0dHIoXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0Lmxhc3ROYW1lTGFiZWx9XCIsIFwicmVxdWlyZWRcIjogdHJ1ZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxuICAgICAgKTtcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cbiAgICAgIC5maW5kKFwiI2NvbXBhbnkuZm9ybS1maWVsZFwiKVxuICAgICAgLmF0dHIoXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LmNvbXBhbnlMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiBmYWxzZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxuICAgICAgKTtcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cbiAgICAgIC5maW5kKFwiI3Bob25lLmZvcm0tZmllbGRcIilcbiAgICAgIC5hdHRyKFxuICAgICAgICBcImRhdGEtdmFsaWRhdGlvblwiLFxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5waG9uZUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IGZhbHNlLCBcIm1heGxlbmd0aFwiOiAwIH1gXG4gICAgICApO1xuICAgICRwYXltZW50TWV0aG9kRm9ybVxuICAgICAgLmZpbmQoXCIjYWRkcmVzczEuZm9ybS1maWVsZFwiKVxuICAgICAgLmF0dHIoXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LmFkZHJlc3MxTGFiZWx9XCIsIFwicmVxdWlyZWRcIjogdHJ1ZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxuICAgICAgKTtcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cbiAgICAgIC5maW5kKFwiI2FkZHJlc3MyLmZvcm0tZmllbGRcIilcbiAgICAgIC5hdHRyKFxuICAgICAgICBcImRhdGEtdmFsaWRhdGlvblwiLFxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5hZGRyZXNzMkxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IGZhbHNlLCBcIm1heGxlbmd0aFwiOiAwIH1gXG4gICAgICApO1xuICAgICRwYXltZW50TWV0aG9kRm9ybVxuICAgICAgLmZpbmQoXCIjY2l0eS5mb3JtLWZpZWxkXCIpXG4gICAgICAuYXR0cihcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcbiAgICAgICAgYHsgXCJ0eXBlXCI6IFwic2luZ2xlbGluZVwiLCBcImxhYmVsXCI6IFwiJHt0aGlzLmNvbnRleHQuY2l0eUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcbiAgICAgICk7XG4gICAgJHBheW1lbnRNZXRob2RGb3JtXG4gICAgICAuZmluZChcIiNjb3VudHJ5LmZvcm0tZmllbGRcIilcbiAgICAgIC5hdHRyKFxuICAgICAgICBcImRhdGEtdmFsaWRhdGlvblwiLFxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVzZWxlY3RcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LmNvdW50cnlMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiB0cnVlLCBwcmVmaXg6IFwiJHt0aGlzLmNvbnRleHQuY2hvb3NlQ291bnRyeUxhYmVsfVwiIH1gXG4gICAgICApO1xuICAgICRwYXltZW50TWV0aG9kRm9ybVxuICAgICAgLmZpbmQoXCIjc3RhdGUuZm9ybS1maWVsZFwiKVxuICAgICAgLmF0dHIoXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LnN0YXRlTGFiZWx9XCIsIFwicmVxdWlyZWRcIjogdHJ1ZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxuICAgICAgKTtcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cbiAgICAgIC5maW5kKFwiI3Bvc3RhbF9jb2RlLmZvcm0tZmllbGRcIilcbiAgICAgIC5hdHRyKFxuICAgICAgICBcImRhdGEtdmFsaWRhdGlvblwiLFxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5wb3N0YWxDb2RlTGFiZWx9XCIsIFwicmVxdWlyZWRcIjogdHJ1ZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxuICAgICAgKTtcblxuICAgIGNvbnN0IHZhbGlkYXRpb25Nb2RlbCA9IHZhbGlkYXRpb24oJHBheW1lbnRNZXRob2RGb3JtLCB0aGlzLmNvbnRleHQpO1xuICAgIGNvbnN0IHBheW1lbnRNZXRob2RTZWxlY3RvciA9IFwiZm9ybVtkYXRhLXBheW1lbnQtbWV0aG9kLWZvcm1dXCI7XG4gICAgY29uc3QgcGF5bWVudE1ldGhvZFZhbGlkYXRvciA9IG5vZCh7XG4gICAgICBzdWJtaXQ6IGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbdHlwZT1cInN1Ym1pdFwiXWAsXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXG4gICAgfSk7XG4gICAgY29uc3QgJHN0YXRlRWxlbWVudCA9ICQoYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBbZGF0YS1maWVsZC10eXBlPVwiU3RhdGVcIl1gKTtcblxuICAgIGxldCAkbGFzdDtcbiAgICAvLyBSZXF1ZXN0cyB0aGUgc3RhdGVzIGZvciBhIGNvdW50cnkgd2l0aCBBSkFYXG4gICAgc3RhdGVDb3VudHJ5KCRzdGF0ZUVsZW1lbnQsIHRoaXMuY29udGV4dCwgKGVyciwgZmllbGQpID0+IHtcbiAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0ICRmaWVsZCA9ICQoZmllbGQpO1xuXG4gICAgICBpZiAocGF5bWVudE1ldGhvZFZhbGlkYXRvci5nZXRTdGF0dXMoJHN0YXRlRWxlbWVudCkgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvci5yZW1vdmUoJHN0YXRlRWxlbWVudCk7XG4gICAgICB9XG5cbiAgICAgIGlmICgkbGFzdCkge1xuICAgICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLnJlbW92ZSgkbGFzdCk7XG4gICAgICB9XG5cbiAgICAgIGlmICgkZmllbGQuaXMoXCJzZWxlY3RcIikpIHtcbiAgICAgICAgJGxhc3QgPSBmaWVsZDtcbiAgICAgICAgVmFsaWRhdG9ycy5zZXRTdGF0ZUNvdW50cnlWYWxpZGF0aW9uKFxuICAgICAgICAgIHBheW1lbnRNZXRob2RWYWxpZGF0b3IsXG4gICAgICAgICAgZmllbGQsXG4gICAgICAgICAgdGhpcy52YWxpZGF0aW9uRGljdGlvbmFyeS5maWVsZF9ub3RfYmxhbmtcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIFZhbGlkYXRvcnMuY2xlYW5VcFN0YXRlVmFsaWRhdGlvbihmaWVsZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBVc2UgY3JlZGl0IGNhcmQgbnVtYmVyIGlucHV0IGxpc3RlbmVyIHRvIGhpZ2hsaWdodCBjcmVkaXQgY2FyZCB0eXBlXG4gICAgbGV0IGNhcmRUeXBlO1xuICAgICQoYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbnB1dFtuYW1lPVwiY3JlZGl0X2NhcmRfbnVtYmVyXCJdYCkub24oXCJrZXl1cFwiLCAoeyB0YXJnZXQgfSkgPT4ge1xuICAgICAgY2FyZFR5cGUgPSBjcmVkaXRDYXJkVHlwZSh0YXJnZXQudmFsdWUpO1xuICAgICAgaWYgKGNhcmRUeXBlKSB7XG4gICAgICAgICQoYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbWdbYWx0PVwiJHtjYXJkVHlwZX1cIl1gKS5zaWJsaW5ncygpLmNzcyhcIm9wYWNpdHlcIiwgXCIuMlwiKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgICQoYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbWdgKS5jc3MoXCJvcGFjaXR5XCIsIFwiMVwiKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFNldCBvZiBjcmVkaXQgY2FyZCB2YWxpZGF0aW9uXG4gICAgQ0NWYWxpZGF0b3JzLnNldENyZWRpdENhcmROdW1iZXJWYWxpZGF0aW9uKFxuICAgICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvcixcbiAgICAgIGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImNyZWRpdF9jYXJkX251bWJlclwiXWAsXG4gICAgICB0aGlzLmNvbnRleHQuY3JlZGl0Q2FyZE51bWJlclxuICAgICk7XG4gICAgQ0NWYWxpZGF0b3JzLnNldEV4cGlyYXRpb25WYWxpZGF0aW9uKFxuICAgICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvcixcbiAgICAgIGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImV4cGlyYXRpb25cIl1gLFxuICAgICAgdGhpcy5jb250ZXh0LmV4cGlyYXRpb25cbiAgICApO1xuICAgIENDVmFsaWRhdG9ycy5zZXROYW1lT25DYXJkVmFsaWRhdGlvbihcbiAgICAgIHBheW1lbnRNZXRob2RWYWxpZGF0b3IsXG4gICAgICBgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGlucHV0W25hbWU9XCJuYW1lX29uX2NhcmRcIl1gLFxuICAgICAgdGhpcy5jb250ZXh0Lm5hbWVPbkNhcmRcbiAgICApO1xuICAgIENDVmFsaWRhdG9ycy5zZXRDdnZWYWxpZGF0aW9uKFxuICAgICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvcixcbiAgICAgIGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImN2dlwiXWAsXG4gICAgICB0aGlzLmNvbnRleHQuY3Z2LFxuICAgICAgKCkgPT4gY2FyZFR5cGVcbiAgICApO1xuXG4gICAgLy8gU2V0IG9mIGNyZWRpdCBjYXJkIGZvcm1hdFxuICAgIENDRm9ybWF0dGVycy5zZXRDcmVkaXRDYXJkTnVtYmVyRm9ybWF0KFxuICAgICAgYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbnB1dFtuYW1lPVwiY3JlZGl0X2NhcmRfbnVtYmVyXCJdYFxuICAgICk7XG4gICAgQ0NGb3JtYXR0ZXJzLnNldEV4cGlyYXRpb25Gb3JtYXQoYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbnB1dFtuYW1lPVwiZXhwaXJhdGlvblwiXWApO1xuXG4gICAgLy8gQmlsbGluZyBhZGRyZXNzIHZhbGlkYXRpb25cbiAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLmFkZCh2YWxpZGF0aW9uTW9kZWwpO1xuXG4gICAgJHBheW1lbnRNZXRob2RGb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgIC8vIFBlcmZvcm0gZmluYWwgZm9ybSB2YWxpZGF0aW9uXG4gICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xuICAgICAgaWYgKHBheW1lbnRNZXRob2RWYWxpZGF0b3IuYXJlQWxsKFwidmFsaWRcIikpIHtcbiAgICAgICAgLy8gU2VyaWFsaXplIGZvcm0gZGF0YSBhbmQgcmVkdWNlIGl0IHRvIG9iamVjdFxuICAgICAgICBjb25zdCBkYXRhID0gXy5yZWR1Y2UoXG4gICAgICAgICAgJHBheW1lbnRNZXRob2RGb3JtLnNlcmlhbGl6ZUFycmF5KCksXG4gICAgICAgICAgKG9iaiwgaXRlbSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcmVmT2JqID0gb2JqO1xuICAgICAgICAgICAgcmVmT2JqW2l0ZW0ubmFtZV0gPSBpdGVtLnZhbHVlO1xuICAgICAgICAgICAgcmV0dXJuIHJlZk9iajtcbiAgICAgICAgICB9LFxuICAgICAgICAgIHt9XG4gICAgICAgICk7XG5cbiAgICAgICAgLy8gQXNzaWduIGNvdW50cnkgYW5kIHN0YXRlIGNvZGVcbiAgICAgICAgY29uc3QgY291bnRyeSA9IF8uZmluZCh0aGlzLmNvbnRleHQuY291bnRyaWVzLCAoeyB2YWx1ZSB9KSA9PiB2YWx1ZSA9PT0gZGF0YS5jb3VudHJ5KTtcbiAgICAgICAgY29uc3Qgc3RhdGUgPSBjb3VudHJ5ICYmIF8uZmluZChjb3VudHJ5LnN0YXRlcywgKHsgdmFsdWUgfSkgPT4gdmFsdWUgPT09IGRhdGEuc3RhdGUpO1xuICAgICAgICBkYXRhLmNvdW50cnlfY29kZSA9IGNvdW50cnkgPyBjb3VudHJ5LmNvZGUgOiBkYXRhLmNvdW50cnk7XG4gICAgICAgIGRhdGEuc3RhdGVfb3JfcHJvdmluY2VfY29kZSA9IHN0YXRlID8gc3RhdGUuY29kZSA6IGRhdGEuc3RhdGU7XG5cbiAgICAgICAgLy8gRGVmYXVsdCBJbnN0cnVtZW50XG4gICAgICAgIGRhdGEuZGVmYXVsdF9pbnN0cnVtZW50ID0gISFkYXRhLmRlZmF1bHRfaW5zdHJ1bWVudDtcblxuICAgICAgICAvLyBTdG9yZSBjcmVkaXQgY2FyZFxuICAgICAgICBzdG9yZUluc3RydW1lbnQoXG4gICAgICAgICAgdGhpcy5jb250ZXh0LFxuICAgICAgICAgIGRhdGEsXG4gICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSB0aGlzLmNvbnRleHQucGF5bWVudE1ldGhvZHNVcmw7XG4gICAgICAgICAgfSxcbiAgICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgICBzd2FsLmZpcmUoe1xuICAgICAgICAgICAgICB0ZXh0OiB0aGlzLmNvbnRleHQuZ2VuZXJpY19lcnJvcixcbiAgICAgICAgICAgICAgaWNvbjogXCJlcnJvclwiLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcmVnaXN0ZXJFZGl0QWNjb3VudFZhbGlkYXRpb24oJGVkaXRBY2NvdW50Rm9ybSkge1xuICAgIGNvbnN0IHZhbGlkYXRpb25Nb2RlbCA9IHZhbGlkYXRpb24oJGVkaXRBY2NvdW50Rm9ybSwgdGhpcy5jb250ZXh0KTtcbiAgICBjb25zdCBmb3JtRWRpdFNlbGVjdG9yID0gXCJmb3JtW2RhdGEtZWRpdC1hY2NvdW50LWZvcm1dXCI7XG4gICAgY29uc3QgZWRpdFZhbGlkYXRvciA9IG5vZCh7XG4gICAgICBzdWJtaXQ6ICcke2Zvcm1FZGl0U2VsZWN0b3J9IGlucHV0W3R5cGU9XCJzdWJtaXRcIl0nLFxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxuICAgIH0pO1xuICAgIGNvbnN0IGVtYWlsU2VsZWN0b3IgPSBgJHtmb3JtRWRpdFNlbGVjdG9yfSBbZGF0YS1maWVsZC10eXBlPVwiRW1haWxBZGRyZXNzXCJdYDtcbiAgICBjb25zdCAkZW1haWxFbGVtZW50ID0gJChlbWFpbFNlbGVjdG9yKTtcbiAgICBjb25zdCBwYXNzd29yZFNlbGVjdG9yID0gYCR7Zm9ybUVkaXRTZWxlY3Rvcn0gW2RhdGEtZmllbGQtdHlwZT1cIlBhc3N3b3JkXCJdYDtcbiAgICBjb25zdCAkcGFzc3dvcmRFbGVtZW50ID0gJChwYXNzd29yZFNlbGVjdG9yKTtcbiAgICBjb25zdCBwYXNzd29yZDJTZWxlY3RvciA9IGAke2Zvcm1FZGl0U2VsZWN0b3J9IFtkYXRhLWZpZWxkLXR5cGU9XCJDb25maXJtUGFzc3dvcmRcIl1gO1xuICAgIGNvbnN0ICRwYXNzd29yZDJFbGVtZW50ID0gJChwYXNzd29yZDJTZWxlY3Rvcik7XG4gICAgY29uc3QgY3VycmVudFBhc3N3b3JkU2VsZWN0b3IgPSBgJHtmb3JtRWRpdFNlbGVjdG9yfSBbZGF0YS1maWVsZC10eXBlPVwiQ3VycmVudFBhc3N3b3JkXCJdYDtcbiAgICBjb25zdCAkY3VycmVudFBhc3N3b3JkID0gJChjdXJyZW50UGFzc3dvcmRTZWxlY3Rvcik7XG5cbiAgICAvLyBUaGlzIG9ubHkgaGFuZGxlcyB0aGUgY3VzdG9tIGZpZWxkcywgc3RhbmRhcmQgZmllbGRzIGFyZSBhZGRlZCBiZWxvd1xuICAgIGVkaXRWYWxpZGF0b3IuYWRkKHZhbGlkYXRpb25Nb2RlbCk7XG5cbiAgICBpZiAoJGVtYWlsRWxlbWVudCkge1xuICAgICAgZWRpdFZhbGlkYXRvci5yZW1vdmUoZW1haWxTZWxlY3Rvcik7XG4gICAgICBWYWxpZGF0b3JzLnNldEVtYWlsVmFsaWRhdGlvbihcbiAgICAgICAgZWRpdFZhbGlkYXRvcixcbiAgICAgICAgZW1haWxTZWxlY3RvcixcbiAgICAgICAgdGhpcy52YWxpZGF0aW9uRGljdGlvbmFyeS52YWxpZF9lbWFpbFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAoJHBhc3N3b3JkRWxlbWVudCAmJiAkcGFzc3dvcmQyRWxlbWVudCkge1xuICAgICAgY29uc3Qge1xuICAgICAgICBwYXNzd29yZDogZW50ZXJQYXNzd29yZCxcbiAgICAgICAgcGFzc3dvcmRfbWF0Y2g6IG1hdGNoUGFzc3dvcmQsXG4gICAgICAgIGludmFsaWRfcGFzc3dvcmQ6IGludmFsaWRQYXNzd29yZCxcbiAgICAgIH0gPSB0aGlzLnZhbGlkYXRpb25EaWN0aW9uYXJ5O1xuICAgICAgZWRpdFZhbGlkYXRvci5yZW1vdmUocGFzc3dvcmRTZWxlY3Rvcik7XG4gICAgICBlZGl0VmFsaWRhdG9yLnJlbW92ZShwYXNzd29yZDJTZWxlY3Rvcik7XG4gICAgICBWYWxpZGF0b3JzLnNldFBhc3N3b3JkVmFsaWRhdGlvbihcbiAgICAgICAgZWRpdFZhbGlkYXRvcixcbiAgICAgICAgcGFzc3dvcmRTZWxlY3RvcixcbiAgICAgICAgcGFzc3dvcmQyU2VsZWN0b3IsXG4gICAgICAgIHRoaXMucGFzc3dvcmRSZXF1aXJlbWVudHMsXG4gICAgICAgIGNyZWF0ZVBhc3N3b3JkVmFsaWRhdGlvbkVycm9yVGV4dE9iamVjdChcbiAgICAgICAgICBlbnRlclBhc3N3b3JkLFxuICAgICAgICAgIGVudGVyUGFzc3dvcmQsXG4gICAgICAgICAgbWF0Y2hQYXNzd29yZCxcbiAgICAgICAgICBpbnZhbGlkUGFzc3dvcmRcbiAgICAgICAgKSxcbiAgICAgICAgdHJ1ZVxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAoJGN1cnJlbnRQYXNzd29yZCkge1xuICAgICAgZWRpdFZhbGlkYXRvci5hZGQoe1xuICAgICAgICBzZWxlY3RvcjogY3VycmVudFBhc3N3b3JkU2VsZWN0b3IsXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgIGxldCByZXN1bHQgPSB0cnVlO1xuXG4gICAgICAgICAgaWYgKHZhbCA9PT0gXCJcIiAmJiAkcGFzc3dvcmRFbGVtZW50LnZhbCgpICE9PSBcIlwiKSB7XG4gICAgICAgICAgICByZXN1bHQgPSBmYWxzZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjYihyZXN1bHQpO1xuICAgICAgICB9LFxuICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuY29udGV4dC5jdXJyZW50UGFzc3dvcmQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBlZGl0VmFsaWRhdG9yLmFkZChbXG4gICAgICB7XG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtRWRpdFNlbGVjdG9yfSBpbnB1dFtuYW1lPSdhY2NvdW50X2ZpcnN0bmFtZSddYCxcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gdmFsLmxlbmd0aDtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmZpcnN0TmFtZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtRWRpdFNlbGVjdG9yfSBpbnB1dFtuYW1lPSdhY2NvdW50X2xhc3RuYW1lJ11gLFxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoO1xuXG4gICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQubGFzdE5hbWUsXG4gICAgICB9LFxuICAgIF0pO1xuXG4gICAgJGVkaXRBY2NvdW50Rm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcbiAgICAgIGVkaXRWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG5cbiAgICAgIGlmIChlZGl0VmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHJlZ2lzdGVySW5ib3hWYWxpZGF0aW9uKCRpbmJveEZvcm0pIHtcbiAgICBjb25zdCBpbmJveFZhbGlkYXRvciA9IG5vZCh7XG4gICAgICBzdWJtaXQ6ICdmb3JtW2RhdGEtaW5ib3gtZm9ybV0gaW5wdXRbdHlwZT1cInN1Ym1pdFwiXScsXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXG4gICAgfSk7XG5cbiAgICBpbmJveFZhbGlkYXRvci5hZGQoW1xuICAgICAge1xuICAgICAgICBzZWxlY3RvcjogJ2Zvcm1bZGF0YS1pbmJveC1mb3JtXSBzZWxlY3RbbmFtZT1cIm1lc3NhZ2Vfb3JkZXJfaWRcIl0nLFxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSBOdW1iZXIodmFsKSAhPT0gMDtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmVudGVyT3JkZXJOdW0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBzZWxlY3RvcjogJ2Zvcm1bZGF0YS1pbmJveC1mb3JtXSBpbnB1dFtuYW1lPVwibWVzc2FnZV9zdWJqZWN0XCJdJyxcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gdmFsLmxlbmd0aDtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmVudGVyU3ViamVjdCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHNlbGVjdG9yOiAnZm9ybVtkYXRhLWluYm94LWZvcm1dIHRleHRhcmVhW25hbWU9XCJtZXNzYWdlX2NvbnRlbnRcIl0nLFxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoO1xuXG4gICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuZW50ZXJNZXNzYWdlLFxuICAgICAgfSxcbiAgICBdKTtcblxuICAgICRpbmJveEZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XG4gICAgICBpbmJveFZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcblxuICAgICAgaWYgKGluYm94VmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IGNyZWRpdGNhcmRzIGZyb20gXCJjcmVkaXRjYXJkc1wiO1xuXG4vKipcbiAqIE9taXQgbnVsbCBvciBlbXB0eSBzdHJpbmcgcHJvcGVydGllcyBvZiBvYmplY3RcbiAqIEBwYXJhbSB7T2JqZWN0fSBvYmplY3RcbiAqIEByZXR1cm5zIHtPYmplY3R9XG4gKi9cbmNvbnN0IG9taXROdWxsU3RyaW5nID0gKG9iaikgPT4ge1xuICBjb25zdCByZWZPYmogPSBvYmo7XG5cbiAgJC5lYWNoKHJlZk9iaiwgKGtleSwgdmFsdWUpID0+IHtcbiAgICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IFwiXCIpIHtcbiAgICAgIGRlbGV0ZSByZWZPYmpba2V5XTtcbiAgICB9XG4gIH0pO1xuXG4gIHJldHVybiByZWZPYmo7XG59O1xuXG4vKipcbiAqIEdldCBjcmVkaXQgY2FyZCB0eXBlIGZyb20gY3JlZGl0IGNhcmQgbnVtYmVyXG4gKiBAcGFyYW0ge3N0cmluZ30gdmFsdWVcbiAqL1xuZXhwb3J0IGNvbnN0IGNyZWRpdENhcmRUeXBlID0gKHZhbHVlKSA9PiBjcmVkaXRjYXJkcy5jYXJkLnR5cGUoY3JlZGl0Y2FyZHMuY2FyZC5wYXJzZSh2YWx1ZSksIHRydWUpO1xuXG4vKipcbiAqIFdyYXBwZXIgZm9yIGFqYXggcmVxdWVzdCB0byBzdG9yZSBhIG5ldyBpbnN0cnVtZW50IGluIGJpZ3BheVxuICogQHBhcmFtIHtvYmplY3R9IFJlcHJlc2VudGluZyB0aGUgZGF0YSBuZWVkZWQgZm9yIHRoZSBoZWFkZXJcbiAqIEBwYXJhbSB7b2JqZWN0fSBSZXByZXNlbnRpbmcgdGhlIGRhdGEgbmVlZGVkIGZvciB0aGUgYm9keVxuICogQHBhcmFtIHtmdW5jdGlvbn0gZG9uZSBGdW5jdGlvbiB0byBleGVjdXRlIG9uIGEgc3VjY2Vzc2Z1bCByZXNwb25zZVxuICogQHBhcmFtIHtmdW5jdGlvbn0gZmFpbCBGdW5jdGlvbiB0byBleGVjdXRlIG9uIGEgdW5zdWNjZXNzZnVsIHJlc3BvbnNlXG4gKi9cbmV4cG9ydCBjb25zdCBzdG9yZUluc3RydW1lbnQgPSAoXG4gIHtcbiAgICAvLyBIb3N0bmFtZSwgSWRzICYgVG9rZW5cbiAgICBwYXltZW50c1VybCxcbiAgICBzaG9wcGVySWQsXG4gICAgc3RvcmVIYXNoLFxuICAgIHZhdWx0VG9rZW4sXG4gIH0sXG4gIHtcbiAgICAvKiBlc2xpbnQtZGlzYWJsZSAqL1xuICAgIC8vIFByb3ZpZGVyIEluZm9cbiAgICBwcm92aWRlcl9pZCxcbiAgICBjdXJyZW5jeV9jb2RlLFxuXG4gICAgLy8gSW5zdHJ1bWVudCBEZXRhaWxzXG4gICAgY3JlZGl0X2NhcmRfbnVtYmVyLFxuICAgIGV4cGlyYXRpb24sXG4gICAgbmFtZV9vbl9jYXJkLFxuICAgIGN2dixcbiAgICBkZWZhdWx0X2luc3RydW1lbnQsXG5cbiAgICAvLyBCaWxsaW5nIEFkZHJlc3NcbiAgICBhZGRyZXNzMSxcbiAgICBhZGRyZXNzMixcbiAgICBjaXR5LFxuICAgIHBvc3RhbF9jb2RlLFxuICAgIHN0YXRlX29yX3Byb3ZpbmNlX2NvZGUsXG4gICAgY291bnRyeV9jb2RlLFxuICAgIGNvbXBhbnksXG4gICAgZmlyc3RfbmFtZSxcbiAgICBsYXN0X25hbWUsXG4gICAgZW1haWwsXG4gICAgcGhvbmUsXG4gICAgLyogZXNsaW50LWVuYWJsZSAqL1xuICB9LFxuICBkb25lLFxuICBmYWlsXG4pID0+IHtcbiAgY29uc3QgZXhwaXJ5ID0gZXhwaXJhdGlvbi5zcGxpdChcIi9cIik7XG5cbiAgJC5hamF4KHtcbiAgICB1cmw6IGAke3BheW1lbnRzVXJsfS9zdG9yZXMvJHtzdG9yZUhhc2h9L2N1c3RvbWVycy8ke3Nob3BwZXJJZH0vc3RvcmVkX2luc3RydW1lbnRzYCxcbiAgICBkYXRhVHlwZTogXCJqc29uXCIsXG4gICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICBjYWNoZTogZmFsc2UsXG4gICAgaGVhZGVyczoge1xuICAgICAgQXV0aG9yaXphdGlvbjogdmF1bHRUb2tlbixcbiAgICAgIEFjY2VwdDogXCJhcHBsaWNhdGlvbi92bmQuYmMudjEranNvblwiLFxuICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi92bmQuYmMudjEranNvblwiLFxuICAgIH0sXG4gICAgZGF0YTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgaW5zdHJ1bWVudDoge1xuICAgICAgICB0eXBlOiBcImNhcmRcIixcbiAgICAgICAgY2FyZGhvbGRlcl9uYW1lOiBuYW1lX29uX2NhcmQsXG4gICAgICAgIG51bWJlcjogY3JlZGl0Y2FyZHMuY2FyZC5wYXJzZShjcmVkaXRfY2FyZF9udW1iZXIpLFxuICAgICAgICBleHBpcnlfbW9udGg6IGNyZWRpdGNhcmRzLmV4cGlyYXRpb24ubW9udGgucGFyc2UoZXhwaXJ5WzBdKSxcbiAgICAgICAgZXhwaXJ5X3llYXI6IGNyZWRpdGNhcmRzLmV4cGlyYXRpb24ueWVhci5wYXJzZShleHBpcnlbMV0sIHRydWUpLFxuICAgICAgICB2ZXJpZmljYXRpb25fdmFsdWU6IGN2dixcbiAgICAgIH0sXG4gICAgICBiaWxsaW5nX2FkZHJlc3M6IG9taXROdWxsU3RyaW5nKHtcbiAgICAgICAgYWRkcmVzczEsXG4gICAgICAgIGFkZHJlc3MyLFxuICAgICAgICBjaXR5LFxuICAgICAgICBwb3N0YWxfY29kZSxcbiAgICAgICAgc3RhdGVfb3JfcHJvdmluY2VfY29kZSxcbiAgICAgICAgY291bnRyeV9jb2RlLFxuICAgICAgICBjb21wYW55LFxuICAgICAgICBmaXJzdF9uYW1lLFxuICAgICAgICBsYXN0X25hbWUsXG4gICAgICAgIGVtYWlsLFxuICAgICAgICBwaG9uZSxcbiAgICAgIH0pLFxuICAgICAgcHJvdmlkZXJfaWQsXG4gICAgICBkZWZhdWx0X2luc3RydW1lbnQsXG4gICAgICBjdXJyZW5jeV9jb2RlLFxuICAgIH0pLFxuICB9KVxuICAgIC5kb25lKGRvbmUpXG4gICAgLmZhaWwoZmFpbCk7XG59O1xuXG5leHBvcnQgY29uc3QgRm9ybWF0dGVycyA9IHtcbiAgLyoqXG4gICAqIFNldHMgdXAgYSBmb3JtYXQgZm9yIGNyZWRpdCBjYXJkIG51bWJlclxuICAgKiBAcGFyYW0gZmllbGRcbiAgICovXG4gIHNldENyZWRpdENhcmROdW1iZXJGb3JtYXQ6IChmaWVsZCkgPT4ge1xuICAgIGlmIChmaWVsZCkge1xuICAgICAgJChmaWVsZCkub24oXCJrZXl1cFwiLCAoeyB0YXJnZXQgfSkgPT4ge1xuICAgICAgICBjb25zdCByZWZUYXJnZXQgPSB0YXJnZXQ7XG4gICAgICAgIHJlZlRhcmdldC52YWx1ZSA9IGNyZWRpdGNhcmRzLmNhcmQuZm9ybWF0KGNyZWRpdGNhcmRzLmNhcmQucGFyc2UodGFyZ2V0LnZhbHVlKSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFNldHMgdXAgYSBmb3JtYXQgZm9yIGV4cGlyYXRpb24gZGF0ZVxuICAgKiBAcGFyYW0gZmllbGRcbiAgICovXG4gIHNldEV4cGlyYXRpb25Gb3JtYXQ6IChmaWVsZCkgPT4ge1xuICAgIGlmIChmaWVsZCkge1xuICAgICAgJChmaWVsZCkub24oXCJrZXl1cFwiLCAoeyB0YXJnZXQsIHdoaWNoIH0pID0+IHtcbiAgICAgICAgY29uc3QgcmVmVGFyZ2V0ID0gdGFyZ2V0O1xuICAgICAgICBpZiAod2hpY2ggPT09IDggJiYgLy4qKFxcLykkLy50ZXN0KHRhcmdldC52YWx1ZSkpIHtcbiAgICAgICAgICByZWZUYXJnZXQudmFsdWUgPSB0YXJnZXQudmFsdWUuc2xpY2UoMCwgLTEpO1xuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldC52YWx1ZS5sZW5ndGggPiA0KSB7XG4gICAgICAgICAgcmVmVGFyZ2V0LnZhbHVlID0gdGFyZ2V0LnZhbHVlLnNsaWNlKDAsIDUpO1xuICAgICAgICB9IGVsc2UgaWYgKHdoaWNoICE9PSA4KSB7XG4gICAgICAgICAgcmVmVGFyZ2V0LnZhbHVlID0gdGFyZ2V0LnZhbHVlXG4gICAgICAgICAgICAucmVwbGFjZSgvXihbMS05XVxcL3xbMi05XSkkL2csIFwiMCQxL1wiKVxuICAgICAgICAgICAgLnJlcGxhY2UoL14oMFsxLTldfDFbMC0yXSkkL2csIFwiJDEvXCIpXG4gICAgICAgICAgICAucmVwbGFjZSgvXihbMC0xXSkoWzMtOV0pJC9nLCBcIjAkMS8kMlwiKVxuICAgICAgICAgICAgLnJlcGxhY2UoL14oMFsxLTldfDFbMC0yXSkoWzAtOV17Mn0pJC9nLCBcIiQxLyQyXCIpXG4gICAgICAgICAgICAucmVwbGFjZSgvXihbMF0rKVxcL3xbMF0rJC9nLCBcIjBcIilcbiAgICAgICAgICAgIC5yZXBsYWNlKC9bXlxcZFxcL118XltcXC9dKiQvZywgXCJcIilcbiAgICAgICAgICAgIC5yZXBsYWNlKC9cXC9cXC8vZywgXCIvXCIpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVmFsaWRhdG9ycyA9IHtcbiAgLyoqXG4gICAqIFNldHMgdXAgYSB2YWxpZGF0aW9uIGZvciBjcmVkaXQgY2FyZCBudW1iZXJcbiAgICogQHBhcmFtIHZhbGlkYXRvclxuICAgKiBAcGFyYW0gZmllbGRcbiAgICogQHBhcmFtIGVycm9yTWVzc2FnZVxuICAgKi9cbiAgc2V0Q3JlZGl0Q2FyZE51bWJlclZhbGlkYXRpb246ICh2YWxpZGF0b3IsIGZpZWxkLCBlcnJvck1lc3NhZ2UpID0+IHtcbiAgICBpZiAoZmllbGQpIHtcbiAgICAgIHZhbGlkYXRvci5hZGQoe1xuICAgICAgICBzZWxlY3RvcjogZmllbGQsXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHZhbC5sZW5ndGggJiYgY3JlZGl0Y2FyZHMuY2FyZC5pc1ZhbGlkKGNyZWRpdGNhcmRzLmNhcmQucGFyc2UodmFsKSk7XG5cbiAgICAgICAgICBjYihyZXN1bHQpO1xuICAgICAgICB9LFxuICAgICAgICBlcnJvck1lc3NhZ2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH0sXG5cbiAgLyoqXG4gICAqIFNldHMgdXAgYSB2YWxpZGF0aW9uIGZvciBleHBpcmF0aW9uIGRhdGVcbiAgICogQHBhcmFtIHZhbGlkYXRvclxuICAgKiBAcGFyYW0gZmllbGRcbiAgICogQHBhcmFtIGVycm9yTWVzc2FnZVxuICAgKi9cbiAgc2V0RXhwaXJhdGlvblZhbGlkYXRpb246ICh2YWxpZGF0b3IsIGZpZWxkLCBlcnJvck1lc3NhZ2UpID0+IHtcbiAgICBpZiAoZmllbGQpIHtcbiAgICAgIHZhbGlkYXRvci5hZGQoe1xuICAgICAgICBzZWxlY3RvcjogZmllbGQsXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGV4cGlyeSA9IHZhbC5zcGxpdChcIi9cIik7XG4gICAgICAgICAgbGV0IHJlc3VsdCA9IHZhbC5sZW5ndGggJiYgL14oMFsxLTldfDFbMC0yXSlcXC8oWzAtOV17Mn0pJC8udGVzdCh2YWwpO1xuICAgICAgICAgIHJlc3VsdCA9XG4gICAgICAgICAgICByZXN1bHQgJiZcbiAgICAgICAgICAgICFjcmVkaXRjYXJkcy5leHBpcmF0aW9uLmlzUGFzdChcbiAgICAgICAgICAgICAgY3JlZGl0Y2FyZHMuZXhwaXJhdGlvbi5tb250aC5wYXJzZShleHBpcnlbMF0pLFxuICAgICAgICAgICAgICBjcmVkaXRjYXJkcy5leHBpcmF0aW9uLnllYXIucGFyc2UoZXhwaXJ5WzFdLCB0cnVlKVxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgIGNiKHJlc3VsdCk7XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yTWVzc2FnZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfSxcblxuICAvKipcbiAgICogU2V0cyB1cCBhIHZhbGlkYXRpb24gZm9yIG5hbWUgb24gY2FyZFxuICAgKiBAcGFyYW0gdmFsaWRhdG9yXG4gICAqIEBwYXJhbSBmaWVsZFxuICAgKiBAcGFyYW0gZXJyb3JNZXNzYWdlXG4gICAqL1xuICBzZXROYW1lT25DYXJkVmFsaWRhdGlvbjogKHZhbGlkYXRvciwgZmllbGQsIGVycm9yTWVzc2FnZSkgPT4ge1xuICAgIGlmIChmaWVsZCkge1xuICAgICAgdmFsaWRhdG9yLmFkZCh7XG4gICAgICAgIHNlbGVjdG9yOiBmaWVsZCxcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gISF2YWwubGVuZ3RoO1xuXG4gICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3JNZXNzYWdlLFxuICAgICAgfSk7XG4gICAgfVxuICB9LFxuXG4gIC8qKlxuICAgKiBTZXRzIHVwIGEgdmFsaWRhdGlvbiBmb3IgY3Z2XG4gICAqIEBwYXJhbSB2YWxpZGF0b3JcbiAgICogQHBhcmFtIGZpZWxkXG4gICAqIEBwYXJhbSBlcnJvck1lc3NhZ2VcbiAgICogQHBhcmFtIHthbnl9IGNhcmRUeXBlIFRoZSBjcmVkaXQgY2FyZCBudW1iZXIgdHlwZVxuICAgKi9cbiAgc2V0Q3Z2VmFsaWRhdGlvbjogKHZhbGlkYXRvciwgZmllbGQsIGVycm9yTWVzc2FnZSwgY2FyZFR5cGUpID0+IHtcbiAgICBpZiAoZmllbGQpIHtcbiAgICAgIHZhbGlkYXRvci5hZGQoe1xuICAgICAgICBzZWxlY3RvcjogZmllbGQsXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHR5cGUgPSB0eXBlb2YgY2FyZFR5cGUgPT09IFwiZnVuY3Rpb25cIiA/IGNhcmRUeXBlKCkgOiBjYXJkVHlwZTtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoICYmIGNyZWRpdGNhcmRzLmN2Yy5pc1ZhbGlkKHZhbCwgdHlwZSk7XG5cbiAgICAgICAgICBjYihyZXN1bHQpO1xuICAgICAgICB9LFxuICAgICAgICBlcnJvck1lc3NhZ2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH0sXG59O1xuIiwiaW1wb3J0IHsgc2hvd0FsZXJ0TW9kYWwgfSBmcm9tIFwiLi9tb2RhbFwiO1xuXG5mdW5jdGlvbiBkZWNyZW1lbnRDb3VudGVyKGNvdW50ZXIsIGl0ZW0pIHtcbiAgY29uc3QgaW5kZXggPSBjb3VudGVyLmluZGV4T2YoaXRlbSk7XG5cbiAgaWYgKGluZGV4ID4gLTEpIHtcbiAgICBjb3VudGVyLnNwbGljZShpbmRleCwgMSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gaW5jcmVtZW50Q291bnRlcihjb3VudGVyLCBpdGVtKSB7XG4gIGNvdW50ZXIucHVzaChpdGVtKTtcbn1cblxuZnVuY3Rpb24gdXBkYXRlQ291bnRlck5hdihjb3VudGVyLCAkbGluaywgdXJscykge1xuICBpZiAoY291bnRlci5sZW5ndGggIT09IDApIHtcbiAgICBpZiAoISRsaW5rLmlzKFwidmlzaWJsZVwiKSkge1xuICAgICAgJGxpbmsuYWRkQ2xhc3MoXCJzaG93XCIpO1xuICAgIH1cbiAgICAkbGluay5hdHRyKFwiaHJlZlwiLCBgJHt1cmxzLmNvbXBhcmV9LyR7Y291bnRlci5qb2luKFwiL1wiKX1gKTtcbiAgICAkbGluay5maW5kKFwic3Bhbi5jb3VudFBpbGxcIikuaHRtbChjb3VudGVyLmxlbmd0aCk7XG4gIH0gZWxzZSB7XG4gICAgJGxpbmsucmVtb3ZlQ2xhc3MoXCJzaG93XCIpO1xuICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uICh7IG5vQ29tcGFyZU1lc3NhZ2UsIHVybHMgfSkge1xuICBsZXQgY29tcGFyZUNvdW50ZXIgPSBbXTtcblxuICBjb25zdCAkY29tcGFyZUxpbmsgPSAkKFwiYVtkYXRhLWNvbXBhcmUtbmF2XVwiKTtcblxuICAkKFwiYm9keVwiKS5vbihcImNvbXBhcmVSZXNldFwiLCAoKSA9PiB7XG4gICAgY29uc3QgJGNoZWNrZWQgPSAkKFwiYm9keVwiKS5maW5kKCdpbnB1dFtuYW1lPVwicHJvZHVjdHNcXFtcXF1cIl06Y2hlY2tlZCcpO1xuXG4gICAgY29tcGFyZUNvdW50ZXIgPSAkY2hlY2tlZC5sZW5ndGggPyAkY2hlY2tlZC5tYXAoKGluZGV4LCBlbGVtZW50KSA9PiBlbGVtZW50LnZhbHVlKS5nZXQoKSA6IFtdO1xuICAgIHVwZGF0ZUNvdW50ZXJOYXYoY29tcGFyZUNvdW50ZXIsICRjb21wYXJlTGluaywgdXJscyk7XG4gIH0pO1xuXG4gICQoXCJib2R5XCIpLnRyaWdnZXJIYW5kbGVyKFwiY29tcGFyZVJlc2V0XCIpO1xuXG4gICQoXCJib2R5XCIpLm9uKFwiY2xpY2tcIiwgXCJbZGF0YS1jb21wYXJlLWlkXVwiLCAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBwcm9kdWN0ID0gZXZlbnQuY3VycmVudFRhcmdldC52YWx1ZTtcbiAgICBjb25zdCAkY2xpY2tlZENvbXBhcmVMaW5rID0gJChcImFbZGF0YS1jb21wYXJlLW5hdl1cIik7XG5cbiAgICBpZiAoZXZlbnQuY3VycmVudFRhcmdldC5jaGVja2VkKSB7XG4gICAgICBpbmNyZW1lbnRDb3VudGVyKGNvbXBhcmVDb3VudGVyLCBwcm9kdWN0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgZGVjcmVtZW50Q291bnRlcihjb21wYXJlQ291bnRlciwgcHJvZHVjdCk7XG4gICAgfVxuXG4gICAgdXBkYXRlQ291bnRlck5hdihjb21wYXJlQ291bnRlciwgJGNsaWNrZWRDb21wYXJlTGluaywgdXJscyk7XG4gIH0pO1xuXG4gICQoXCJib2R5XCIpLm9uKFwic3VibWl0XCIsIFwiW2RhdGEtcHJvZHVjdC1jb21wYXJlXVwiLCAoZXZlbnQpID0+IHtcbiAgICBjb25zdCAkdGhpcyA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgY29uc3QgcHJvZHVjdHNUb0NvbXBhcmUgPSAkdGhpcy5maW5kKCdpbnB1dFtuYW1lPVwicHJvZHVjdHNcXFtcXF1cIl06Y2hlY2tlZCcpO1xuXG4gICAgaWYgKHByb2R1Y3RzVG9Db21wYXJlLmxlbmd0aCA8PSAxKSB7XG4gICAgICBzaG93QWxlcnRNb2RhbChub0NvbXBhcmVNZXNzYWdlKTtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfVxuICB9KTtcblxuICAkKFwiYm9keVwiKS5vbihcImNsaWNrXCIsIFwiYVtkYXRhLWNvbXBhcmUtbmF2XVwiLCAoKSA9PiB7XG4gICAgY29uc3QgJGNsaWNrZWRDaGVja2VkSW5wdXQgPSAkKFwiYm9keVwiKS5maW5kKCdpbnB1dFtuYW1lPVwicHJvZHVjdHNcXFtcXF1cIl06Y2hlY2tlZCcpO1xuXG4gICAgaWYgKCRjbGlja2VkQ2hlY2tlZElucHV0Lmxlbmd0aCA8PSAxKSB7XG4gICAgICBzaG93QWxlcnRNb2RhbChub0NvbXBhcmVNZXNzYWdlKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH0pO1xufVxuIl0sIm5hbWVzIjpbIlBhZ2VNYW5hZ2VyIiwibm9kIiwiV2lzaGxpc3QiLCJ2YWxpZGF0aW9uIiwic3RhdGVDb3VudHJ5IiwiY2xhc3NpZnlGb3JtIiwiVmFsaWRhdG9ycyIsImFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UiLCJpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkIiwiY3JlYXRlUGFzc3dvcmRWYWxpZGF0aW9uRXJyb3JUZXh0T2JqZWN0IiwiY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5IiwiY3JlZGl0Q2FyZFR5cGUiLCJzdG9yZUluc3RydW1lbnQiLCJDQ1ZhbGlkYXRvcnMiLCJGb3JtYXR0ZXJzIiwiQ0NGb3JtYXR0ZXJzIiwic3dhbCIsImNvbXBhcmVQcm9kdWN0cyIsIkFjY291bnQiLCJfUGFnZU1hbmFnZXIiLCJjb250ZXh0IiwiX3RoaXMiLCJjYWxsIiwidmFsaWRhdGlvbkRpY3Rpb25hcnkiLCIkc3RhdGUiLCIkIiwiJGJvZHkiLCJfaW5oZXJpdHNMb29zZSIsIl9wcm90byIsInByb3RvdHlwZSIsIm9uUmVhZHkiLCIkZWRpdEFjY291bnRGb3JtIiwiJGFkZHJlc3NGb3JtIiwiJGluYm94Rm9ybSIsIiRhY2NvdW50UmV0dXJuRm9ybSIsIiRwYXltZW50TWV0aG9kRm9ybSIsIiRyZW9yZGVyRm9ybSIsIiRpbnZvaWNlQnV0dG9uIiwicGFzc3dvcmRSZXF1aXJlbWVudHMiLCJsb2FkIiwibGVuZ3RoIiwicmVnaXN0ZXJFZGl0QWNjb3VudFZhbGlkYXRpb24iLCJpcyIsIm9uIiwibGVmdCIsIndpbmRvdyIsInNjcmVlbiIsImF2YWlsV2lkdGgiLCJ0b3AiLCJhdmFpbEhlaWdodCIsInVybCIsImRhdGEiLCJvcGVuIiwiaW5pdEFkZHJlc3NGb3JtVmFsaWRhdGlvbiIsInJlZ2lzdGVySW5ib3hWYWxpZGF0aW9uIiwiaW5pdEFjY291bnRSZXR1cm5Gb3JtVmFsaWRhdGlvbiIsImluaXRQYXltZW50TWV0aG9kRm9ybVZhbGlkYXRpb24iLCJpbml0UmVvcmRlckZvcm0iLCJiaW5kRGVsZXRlQWRkcmVzcyIsImJpbmREZWxldGVQYXltZW50TWV0aG9kIiwiZXZlbnQiLCJtZXNzYWdlIiwiY3VycmVudFRhcmdldCIsImNvbmZpcm0iLCJwcmV2ZW50RGVmYXVsdCIsIl90aGlzMiIsIiRwcm9kdWN0UmVvcmRlckNoZWNrYm94ZXMiLCJzdWJtaXRGb3JtIiwiZmluZCIsInJlbW92ZSIsImVhY2giLCJpbmRleCIsInByb2R1Y3RDaGVja2JveCIsInByb2R1Y3RJZCIsInZhbCIsIiRpbnB1dCIsInR5cGUiLCJuYW1lIiwidmFsdWUiLCJhcHBlbmQiLCJmaXJlIiwidGV4dCIsInNlbGVjdEl0ZW0iLCJpY29uIiwiX3RoaXMzIiwidmFsaWRhdGlvbk1vZGVsIiwic3RhdGVTZWxlY3RvciIsIiRzdGF0ZUVsZW1lbnQiLCJhZGRyZXNzVmFsaWRhdG9yIiwic3VibWl0IiwidGFwIiwiYWRkIiwiJGxhc3QiLCJlcnIiLCJmaWVsZCIsIkVycm9yIiwiJGZpZWxkIiwiZ2V0U3RhdHVzIiwic2V0U3RhdGVDb3VudHJ5VmFsaWRhdGlvbiIsImZpZWxkX25vdF9ibGFuayIsImNsZWFuVXBTdGF0ZVZhbGlkYXRpb24iLCJwZXJmb3JtQ2hlY2siLCJhcmVBbGwiLCJlcnJvck1lc3NhZ2UiLCJmb3JtU3VibWl0IiwiaSIsImVsZSIsInBhcnNlSW50IiwiX3RoaXM0IiwiYXR0ciIsImZpcnN0TmFtZUxhYmVsIiwibGFzdE5hbWVMYWJlbCIsImNvbXBhbnlMYWJlbCIsInBob25lTGFiZWwiLCJhZGRyZXNzMUxhYmVsIiwiYWRkcmVzczJMYWJlbCIsImNpdHlMYWJlbCIsImNvdW50cnlMYWJlbCIsImNob29zZUNvdW50cnlMYWJlbCIsInN0YXRlTGFiZWwiLCJwb3N0YWxDb2RlTGFiZWwiLCJwYXltZW50TWV0aG9kU2VsZWN0b3IiLCJwYXltZW50TWV0aG9kVmFsaWRhdG9yIiwiY2FyZFR5cGUiLCJfcmVmIiwidGFyZ2V0Iiwic2libGluZ3MiLCJjc3MiLCJzZXRDcmVkaXRDYXJkTnVtYmVyVmFsaWRhdGlvbiIsImNyZWRpdENhcmROdW1iZXIiLCJzZXRFeHBpcmF0aW9uVmFsaWRhdGlvbiIsImV4cGlyYXRpb24iLCJzZXROYW1lT25DYXJkVmFsaWRhdGlvbiIsIm5hbWVPbkNhcmQiLCJzZXRDdnZWYWxpZGF0aW9uIiwiY3Z2Iiwic2V0Q3JlZGl0Q2FyZE51bWJlckZvcm1hdCIsInNldEV4cGlyYXRpb25Gb3JtYXQiLCJfcmVkdWNlIiwic2VyaWFsaXplQXJyYXkiLCJvYmoiLCJpdGVtIiwicmVmT2JqIiwiY291bnRyeSIsIl9maW5kIiwiY291bnRyaWVzIiwiX3JlZjIiLCJzdGF0ZSIsInN0YXRlcyIsIl9yZWYzIiwiY291bnRyeV9jb2RlIiwiY29kZSIsInN0YXRlX29yX3Byb3ZpbmNlX2NvZGUiLCJkZWZhdWx0X2luc3RydW1lbnQiLCJsb2NhdGlvbiIsImhyZWYiLCJwYXltZW50TWV0aG9kc1VybCIsImdlbmVyaWNfZXJyb3IiLCJmb3JtRWRpdFNlbGVjdG9yIiwiZWRpdFZhbGlkYXRvciIsImVtYWlsU2VsZWN0b3IiLCIkZW1haWxFbGVtZW50IiwicGFzc3dvcmRTZWxlY3RvciIsIiRwYXNzd29yZEVsZW1lbnQiLCJwYXNzd29yZDJTZWxlY3RvciIsIiRwYXNzd29yZDJFbGVtZW50IiwiY3VycmVudFBhc3N3b3JkU2VsZWN0b3IiLCIkY3VycmVudFBhc3N3b3JkIiwic2V0RW1haWxWYWxpZGF0aW9uIiwidmFsaWRfZW1haWwiLCJfdGhpcyR2YWxpZGF0aW9uRGljdGkiLCJlbnRlclBhc3N3b3JkIiwicGFzc3dvcmQiLCJtYXRjaFBhc3N3b3JkIiwicGFzc3dvcmRfbWF0Y2giLCJpbnZhbGlkUGFzc3dvcmQiLCJpbnZhbGlkX3Bhc3N3b3JkIiwic2V0UGFzc3dvcmRWYWxpZGF0aW9uIiwic2VsZWN0b3IiLCJ2YWxpZGF0ZSIsImNiIiwicmVzdWx0IiwiY3VycmVudFBhc3N3b3JkIiwiZmlyc3ROYW1lIiwibGFzdE5hbWUiLCJpbmJveFZhbGlkYXRvciIsIk51bWJlciIsImVudGVyT3JkZXJOdW0iLCJlbnRlclN1YmplY3QiLCJlbnRlck1lc3NhZ2UiLCJkZWZhdWx0IiwiY3JlZGl0Y2FyZHMiLCJvbWl0TnVsbFN0cmluZyIsImtleSIsImNhcmQiLCJwYXJzZSIsImRvbmUiLCJmYWlsIiwicGF5bWVudHNVcmwiLCJzaG9wcGVySWQiLCJzdG9yZUhhc2giLCJ2YXVsdFRva2VuIiwicHJvdmlkZXJfaWQiLCJjdXJyZW5jeV9jb2RlIiwiY3JlZGl0X2NhcmRfbnVtYmVyIiwibmFtZV9vbl9jYXJkIiwiYWRkcmVzczEiLCJhZGRyZXNzMiIsImNpdHkiLCJwb3N0YWxfY29kZSIsImNvbXBhbnkiLCJmaXJzdF9uYW1lIiwibGFzdF9uYW1lIiwiZW1haWwiLCJwaG9uZSIsImV4cGlyeSIsInNwbGl0IiwiYWpheCIsImRhdGFUeXBlIiwibWV0aG9kIiwiY2FjaGUiLCJoZWFkZXJzIiwiQXV0aG9yaXphdGlvbiIsIkFjY2VwdCIsIkpTT04iLCJzdHJpbmdpZnkiLCJpbnN0cnVtZW50IiwiY2FyZGhvbGRlcl9uYW1lIiwibnVtYmVyIiwiZXhwaXJ5X21vbnRoIiwibW9udGgiLCJleHBpcnlfeWVhciIsInllYXIiLCJ2ZXJpZmljYXRpb25fdmFsdWUiLCJiaWxsaW5nX2FkZHJlc3MiLCJyZWZUYXJnZXQiLCJmb3JtYXQiLCJfcmVmNCIsIndoaWNoIiwidGVzdCIsInNsaWNlIiwicmVwbGFjZSIsInZhbGlkYXRvciIsImlzVmFsaWQiLCJpc1Bhc3QiLCJjdmMiLCJzaG93QWxlcnRNb2RhbCIsImRlY3JlbWVudENvdW50ZXIiLCJjb3VudGVyIiwiaW5kZXhPZiIsInNwbGljZSIsImluY3JlbWVudENvdW50ZXIiLCJwdXNoIiwidXBkYXRlQ291bnRlck5hdiIsIiRsaW5rIiwidXJscyIsImFkZENsYXNzIiwiY29tcGFyZSIsImpvaW4iLCJodG1sIiwicmVtb3ZlQ2xhc3MiLCJub0NvbXBhcmVNZXNzYWdlIiwiY29tcGFyZUNvdW50ZXIiLCIkY29tcGFyZUxpbmsiLCIkY2hlY2tlZCIsIm1hcCIsImVsZW1lbnQiLCJnZXQiLCJ0cmlnZ2VySGFuZGxlciIsInByb2R1Y3QiLCIkY2xpY2tlZENvbXBhcmVMaW5rIiwiY2hlY2tlZCIsIiR0aGlzIiwicHJvZHVjdHNUb0NvbXBhcmUiLCIkY2xpY2tlZENoZWNrZWRJbnB1dCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9