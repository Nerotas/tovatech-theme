"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_account_js"],{

/***/ "./assets/js/theme/account.js"
/*!************************************!*\
  !*** ./assets/js/theme/account.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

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


/***/ },

/***/ "./assets/js/theme/common/payment-method.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/common/payment-method.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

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

/***/ },

/***/ "./assets/js/theme/global/compare-products.js"
/*!****************************************************!*\
  !*** ./assets/js/theme/global/compare-products.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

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

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9hY2NvdW50X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlDO0FBRVY7QUFDRztBQUNnQjtBQUNBO0FBT2Y7QUFDNkM7QUFNL0M7QUFDTztBQUNnQjtBQUFBLElBRW5Da0IsT0FBTywwQkFBQUMsWUFBQTtFQUMxQixTQUFBRCxRQUFZRSxPQUFPLEVBQUU7SUFBQSxJQUFBQyxLQUFBO0lBQ25CQSxLQUFBLEdBQUFGLFlBQUEsQ0FBQUcsSUFBQSxPQUFNRixPQUFPLENBQUM7SUFDZEMsS0FBQSxDQUFLRSxvQkFBb0IsR0FBR2IsNkZBQTJCLENBQUNVLE9BQU8sQ0FBQztJQUNoRUMsS0FBQSxDQUFLRyxNQUFNLEdBQUdDLENBQUMsQ0FBQywyQkFBMkIsQ0FBQztJQUM1Q0osS0FBQSxDQUFLSyxLQUFLLEdBQUdELENBQUMsQ0FBQyxNQUFNLENBQUM7SUFBQyxPQUFBSixLQUFBO0VBQ3pCO0VBQUNNLGNBQUEsQ0FBQVQsT0FBQSxFQUFBQyxZQUFBO0VBQUEsSUFBQVMsTUFBQSxHQUFBVixPQUFBLENBQUFXLFNBQUE7RUFBQUQsTUFBQSxDQUVERSxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ1IsSUFBTUMsZ0JBQWdCLEdBQUcxQixzRUFBWSxDQUFDLDhCQUE4QixDQUFDO0lBQ3JFLElBQU0yQixZQUFZLEdBQUczQixzRUFBWSxDQUFDLHlCQUF5QixDQUFDO0lBQzVELElBQU00QixVQUFVLEdBQUc1QixzRUFBWSxDQUFDLHVCQUF1QixDQUFDO0lBQ3hELElBQU02QixrQkFBa0IsR0FBRzdCLHNFQUFZLENBQUMsNEJBQTRCLENBQUM7SUFDckUsSUFBTThCLGtCQUFrQixHQUFHOUIsc0VBQVksQ0FBQyxnQ0FBZ0MsQ0FBQztJQUN6RSxJQUFNK0IsWUFBWSxHQUFHL0Isc0VBQVksQ0FBQyw2QkFBNkIsQ0FBQztJQUNoRSxJQUFNZ0MsY0FBYyxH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MUUsSUFBSTZNLGlCQUFpQixDQUFDek8sTUFBTSxJQUFJLENBQUMsRUFBRTtNQUNqQzhNLHNEQUFjLENBQUNlLGdCQUFnQixDQUFDO01BQ2hDek0sS0FBSyxDQUFDSSxjQUFjLENBQUMsQ0FBQztJQUN4QjtFQUNGLENBQUMsQ0FBQztFQUVGdkMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDa0IsRUFBRSxDQUFDLE9BQU8sRUFBRSxxQkFBcUIsRUFBRSxZQUFNO0lBQ2pELElBQU11TyxvQkFBb0IsR0FBR3pQLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQzJDLElBQUksQ0FBQyxvQ0FBb0MsQ0FBQztJQUVqRixJQUFJOE0sb0JBQW9CLENBQUMxTyxNQUFNLElBQUksQ0FBQyxFQUFFO01BQ3BDOE0sc0RBQWMsQ0FBQ2UsZ0JBQWdCLENBQUM7TUFDaEMsT0FBTyxLQUFLO0lBQ2Q7RUFDRixDQUFDLENBQUM7QUFDSixDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvYWNjb3VudC5qcyIsIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vcGF5bWVudC1tZXRob2QuanMiLCJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvZ2xvYmFsL2NvbXBhcmUtcHJvZHVjdHMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gXCIuL3BhZ2UtbWFuYWdlclwiO1xyXG5pbXBvcnQgXyBmcm9tIFwibG9kYXNoXCI7XHJcbmltcG9ydCBub2QgZnJvbSBcIi4vY29tbW9uL25vZFwiO1xyXG5pbXBvcnQgV2lzaGxpc3QgZnJvbSBcIi4vd2lzaGxpc3RcIjtcclxuaW1wb3J0IHZhbGlkYXRpb24gZnJvbSBcIi4vY29tbW9uL2Zvcm0tdmFsaWRhdGlvblwiO1xyXG5pbXBvcnQgc3RhdGVDb3VudHJ5IGZyb20gXCIuL2NvbW1vbi9zdGF0ZS1jb3VudHJ5XCI7XHJcbmltcG9ydCB7XHJcbiAgY2xhc3NpZnlGb3JtLFxyXG4gIFZhbGlkYXRvcnMsXHJcbiAgYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSxcclxuICBpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkLFxyXG4gIGNyZWF0ZVBhc3N3b3JkVmFsaWRhdGlvbkVycm9yVGV4dE9iamVjdCxcclxufSBmcm9tIFwiLi9jb21tb24vdXRpbHMvZm9ybS11dGlsc1wiO1xyXG5pbXBvcnQgeyBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkgfSBmcm9tIFwiLi9jb21tb24vdXRpbHMvdHJhbnNsYXRpb25zLXV0aWxzXCI7XHJcbmltcG9ydCB7XHJcbiAgY3JlZGl0Q2FyZFR5cGUsXHJcbiAgc3RvcmVJbnN0cnVtZW50LFxyXG4gIFZhbGlkYXRvcnMgYXMgQ0NWYWxpZGF0b3JzLFxyXG4gIEZvcm1hdHRlcnMgYXMgQ0NGb3JtYXR0ZXJzLFxyXG59IGZyb20gXCIuL2NvbW1vbi9wYXltZW50LW1ldGhvZFwiO1xyXG5pbXBvcnQgc3dhbCBmcm9tIFwiLi9nbG9iYWwvc3dlZXQtYWxlcnRcIjtcclxuaW1wb3J0IGNvbXBhcmVQcm9kdWN0cyBmcm9tIFwiLi9nbG9iYWwvY29tcGFyZS1wcm9kdWN0c1wiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWNjb3VudCBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcclxuICBjb25zdHJ1Y3Rvcihjb250ZXh0KSB7XHJcbiAgICBzdXBlcihjb250ZXh0KTtcclxuICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkgPSBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkoY29udGV4dCk7XHJcbiAgICB0aGlzLiRzdGF0ZSA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xyXG4gICAgdGhpcy4kYm9keSA9ICQoXCJib2R5XCIpO1xyXG4gIH1cclxuXHJcbiAgb25SZWFkeSgpIHtcclxuICAgIGNvbnN0ICRlZGl0QWNjb3VudEZvcm0gPSBjbGFzc2lmeUZvcm0oXCJmb3JtW2RhdGEtZWRpdC1hY2NvdW50LWZvcm1dXCIpO1xyXG4gICAgY29uc3QgJGFkZHJlc3NGb3JtID0gY2xhc3NpZnlGb3JtKFwiZm9ybVtkYXRhLWFkZHJlc3MtZm9ybV1cIik7XHJcbiAgICBjb25zdCAkaW5ib3hGb3JtID0gY2xhc3NpZnlGb3JtKFwiZm9ybVtkYXRhLWluYm94LWZvcm1dXCIpO1xyXG4gICAgY29uc3QgJGFjY291bnRSZXR1cm5Gb3JtID0gY2xhc3NpZnlGb3JtKFwiW2RhdGEtYWNjb3VudC1yZXR1cm4tZm9ybV1cIik7XHJcbiAgICBjb25zdCAkcGF5bWVudE1ldGhvZEZvcm0gPSBjbGFzc2lmeUZvcm0oXCJmb3JtW2RhdGEtcGF5bWVudC1tZXRob2QtZm9ybV1cIik7XHJcbiAgICBjb25zdCAkcmVvcmRlckZvcm0gPSBjbGFzc2lmeUZvcm0oXCJbZGF0YS1hY2NvdW50LXJlb3JkZXItZm9ybV1cIik7XHJcbiAgICBjb25zdCAkaW52b2ljZUJ1dHRvbiA9ICQoXCJbZGF0YS1wcmludC1pbnZvaWNlXVwiKTtcclxuXHJcbiAgICBjb21wYXJlUHJvZHVjdHModGhpcy5jb250ZXh0KTtcclxuXHJcbiAgICAvLyBJbmplY3RlZCB2aWEgdGVtcGxhdGVcclxuICAgIHRoaXMucGFzc3dvcmRSZXF1aXJlbWVudHMgPSB0aGlzLmNvbnRleHQucGFzc3dvcmRSZXF1aXJlbWVudHM7XHJcblxyXG4gICAgLy8gSW5zdGFudGlhdGVzIHdpc2ggbGlzdCBKU1xyXG4gICAgV2lzaGxpc3QubG9hZCh0aGlzLmNvbnRleHQpO1xyXG5cclxuICAgIGlmICgkZWRpdEFjY291bnRGb3JtLmxlbmd0aCkge1xyXG4gICAgICB0aGlzLnJlZ2lzdGVyRWRpdEFjY291bnRWYWxpZGF0aW9uKCRlZGl0QWNjb3VudEZvcm0pO1xyXG4gICAgICBpZiAodGhpcy4kc3RhdGUuaXMoXCJpbnB1dFwiKSkge1xyXG4gICAgICAgIGluc2VydFN0YXRlSGlkZGVuRmllbGQodGhpcy4kc3RhdGUpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKCRpbnZvaWNlQnV0dG9uLmxlbmd0aCkge1xyXG4gICAgICAkaW52b2ljZUJ1dHRvbi5vbihcImNsaWNrXCIsICgpID0+IHtcclxuICAgICAgICBjb25zdCBsZWZ0ID0gd2luZG93LnNjcmVlbi5hdmFpbFdpZHRoIC8gMiAtIDQ1MDtcclxuICAgICAgICBjb25zdCB0b3AgPSB3aW5kb3cuc2NyZWVuLmF2YWlsSGVpZ2h0IC8gMiAtIDMyMDtcclxuICAgICAgICBjb25zdCB1cmwgPSAkaW52b2ljZUJ1dHRvbi5kYXRhKFwicHJpbnRJbnZvaWNlXCIpO1xyXG5cclxuICAgICAgICB3aW5kb3cub3BlbihcclxuICAgICAgICAgIHVybCxcclxuICAgICAgICAgIFwib3JkZXJJbnZvaWNlXCIsXHJcbiAgICAgICAgICBgd2lkdGg9OTAwLGhlaWdodD02NTAsbGVmdD0ke2xlZnR9LHRvcD0ke3RvcH0sc2Nyb2xsYmFycz0xYFxyXG4gICAgICAgICk7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICgkYWRkcmVzc0Zvcm0ubGVuZ3RoKSB7XHJcbiAgICAgIHRoaXMuaW5pdEFkZHJlc3NGb3JtVmFsaWRhdGlvbigkYWRkcmVzc0Zvcm0pO1xyXG5cclxuICAgICAgaWYgKHRoaXMuJHN0YXRlLmlzKFwiaW5wdXRcIikpIHtcclxuICAgICAgICBpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkKHRoaXMuJHN0YXRlKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIGlmICgkaW5ib3hGb3JtLmxlbmd0aCkge1xyXG4gICAgICB0aGlzLnJlZ2lzdGVySW5ib3hWYWxpZGF0aW9uKCRpbmJveEZvcm0pO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICgkYWNjb3VudFJldHVybkZvcm0ubGVuZ3RoKSB7XHJcbiAgICAgIHRoaXMuaW5pdEFjY291bnRSZXR1cm5Gb3JtVmFsaWRhdGlvbigkYWNjb3VudFJldHVybkZvcm0pO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICgkcGF5bWVudE1ldGhvZEZvcm0ubGVuZ3RoKSB7XHJcbiAgICAgIHRoaXMuaW5pdFBheW1lbnRNZXRob2RGb3JtVmFsaWRhdGlvbigkcGF5bWVudE1ldGhvZEZvcm0pO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICgkcmVvcmRlckZvcm0ubGVuZ3RoKSB7XHJcbiAgICAgIHRoaXMuaW5pdFJlb3JkZXJGb3JtKCRyZW9yZGVyRm9ybSk7XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5iaW5kRGVsZXRlQWRkcmVzcygpO1xyXG4gICAgdGhpcy5iaW5kRGVsZXRlUGF5bWVudE1ldGhvZCgpO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQmluZHMgYSBzdWJtaXQgaG9vayB0byBlbnN1cmUgdGhlIGN1c3RvbWVyIHJlY2VpdmVzIGEgY29uZmlybWF0aW9uIGRpYWxvZyBiZWZvcmUgZGVsZXRpbmcgYW4gYWRkcmVzc1xyXG4gICAqL1xyXG4gIGJpbmREZWxldGVBZGRyZXNzKCkge1xyXG4gICAgJChcIltkYXRhLWRlbGV0ZS1hZGRyZXNzXVwiKS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcclxuICAgICAgY29uc3QgbWVzc2FnZSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YShcImRlbGV0ZUFkZHJlc3NcIik7XHJcblxyXG4gICAgICBpZiAoIXdpbmRvdy5jb25maXJtKG1lc3NhZ2UpKSB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBiaW5kRGVsZXRlUGF5bWVudE1ldGhvZCgpIHtcclxuICAgICQoXCJbZGF0YS1kZWxldGUtcGF5bWVudC1tZXRob2RdXCIpLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBtZXNzYWdlID0gJChldmVudC5jdXJyZW50VGFyZ2V0KS5kYXRhKFwiZGVsZXRlUGF5bWVudE1ldGhvZFwiKTtcclxuXHJcbiAgICAgIGlmICghd2luZG93LmNvbmZpcm0obWVzc2FnZSkpIHtcclxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGluaXRSZW9yZGVyRm9ybSgkcmVvcmRlckZvcm0pIHtcclxuICAgICRyZW9yZGVyRm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcclxuICAgICAgY29uc3QgJHByb2R1Y3RSZW9yZGVyQ2hlY2tib3hlcyA9ICQoXCIuYWNjb3VudC1saXN0SXRlbSAuZm9ybS1jaGVja2JveDpjaGVja2VkXCIpO1xyXG4gICAgICBsZXQgc3VibWl0Rm9ybSA9IGZhbHNlO1xyXG5cclxuICAgICAgJHJlb3JkZXJGb3JtLmZpbmQoJ1tuYW1lXj1cInJlb3JkZXJpdGVtXCJdJykucmVtb3ZlKCk7XHJcblxyXG4gICAgICAkcHJvZHVjdFJlb3JkZXJDaGVja2JveGVzLmVhY2goKGluZGV4LCBwcm9kdWN0Q2hlY2tib3gpID0+IHtcclxuICAgICAgICBjb25zdCBwcm9kdWN0SWQgPSAkKHByb2R1Y3RDaGVja2JveCkudmFsKCk7XHJcbiAgICAgICAgY29uc3QgJGlucHV0ID0gJChcIjxpbnB1dD5cIiwge1xyXG4gICAgICAgICAgdHlwZTogXCJoaWRkZW5cIixcclxuICAgICAgICAgIG5hbWU6IGByZW9yZGVyaXRlbVske3Byb2R1Y3RJZH1dYCxcclxuICAgICAgICAgIHZhbHVlOiBcIjFcIixcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgc3VibWl0Rm9ybSA9IHRydWU7XHJcblxyXG4gICAgICAgICRyZW9yZGVyRm9ybS5hcHBlbmQoJGlucHV0KTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgICBpZiAoIXN1Ym1pdEZvcm0pIHtcclxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICAgIHN3YWwuZmlyZSh7XHJcbiAgICAgICAgICB0ZXh0OiB0aGlzLmNvbnRleHQuc2VsZWN0SXRlbSxcclxuICAgICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgICB9KTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBpbml0QWRkcmVzc0Zvcm1WYWxpZGF0aW9uKCRhZGRyZXNzRm9ybSkge1xyXG4gICAgY29uc3QgdmFsaWRhdGlvbk1vZGVsID0gdmFsaWRhdGlvbigkYWRkcmVzc0Zvcm0sIHRoaXMuY29udGV4dCk7XHJcbiAgICBjb25zdCBzdGF0ZVNlbGVjdG9yID0gJ2Zvcm1bZGF0YS1hZGRyZXNzLWZvcm1dIFtkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXSc7XHJcbiAgICBjb25zdCAkc3RhdGVFbGVtZW50ID0gJChzdGF0ZVNlbGVjdG9yKTtcclxuICAgIGNvbnN0IGFkZHJlc3NWYWxpZGF0b3IgPSBub2Qoe1xyXG4gICAgICBzdWJtaXQ6ICdmb3JtW2RhdGEtYWRkcmVzcy1mb3JtXSBpbnB1dFt0eXBlPVwic3VibWl0XCJdJyxcclxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxyXG4gICAgfSk7XHJcblxyXG4gICAgYWRkcmVzc1ZhbGlkYXRvci5hZGQodmFsaWRhdGlvbk1vZGVsKTtcclxuXHJcbiAgICBpZiAoJHN0YXRlRWxlbWVudCkge1xyXG4gICAgICBsZXQgJGxhc3Q7XHJcblxyXG4gICAgICAvLyBSZXF1ZXN0cyB0aGUgc3RhdGVzIGZvciBhIGNvdW50cnkgd2l0aCBBSkFYXHJcbiAgICAgIHN0YXRlQ291bnRyeSgkc3RhdGVFbGVtZW50LCB0aGlzLmNvbnRleHQsIChlcnIsIGZpZWxkKSA9PiB7XHJcbiAgICAgICAgaWYgKGVycikge1xyXG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCAkZmllbGQgPSAkKGZpZWxkKTtcclxuXHJcbiAgICAgICAgaWYgKGFkZHJlc3NWYWxpZGF0b3IuZ2V0U3RhdHVzKCRzdGF0ZUVsZW1lbnQpICE9PSBcInVuZGVmaW5lZFwiKSB7XHJcbiAgICAgICAgICBhZGRyZXNzVmFsaWRhdG9yLnJlbW92ZSgkc3RhdGVFbGVtZW50KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICgkbGFzdCkge1xyXG4gICAgICAgICAgYWRkcmVzc1ZhbGlkYXRvci5yZW1vdmUoJGxhc3QpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCRmaWVsZC5pcyhcInNlbGVjdFwiKSkge1xyXG4gICAgICAgICAgJGxhc3QgPSBmaWVsZDtcclxuICAgICAgICAgIFZhbGlkYXRvcnMuc2V0U3RhdGVDb3VudHJ5VmFsaWRhdGlvbihcclxuICAgICAgICAgICAgYWRkcmVzc1ZhbGlkYXRvcixcclxuICAgICAgICAgICAgZmllbGQsXHJcbiAgICAgICAgICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkuZmllbGRfbm90X2JsYW5rXHJcbiAgICAgICAgICApO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBWYWxpZGF0b3JzLmNsZWFuVXBTdGF0ZVZhbGlkYXRpb24oZmllbGQpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgJGFkZHJlc3NGb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBhZGRyZXNzVmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xyXG5cclxuICAgICAgaWYgKGFkZHJlc3NWYWxpZGF0b3IuYXJlQWxsKFwidmFsaWRcIikpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGluaXRBY2NvdW50UmV0dXJuRm9ybVZhbGlkYXRpb24oJGFjY291bnRSZXR1cm5Gb3JtKSB7XHJcbiAgICBjb25zdCBlcnJvck1lc3NhZ2UgPSAkYWNjb3VudFJldHVybkZvcm0uZGF0YShcImFjY291bnRSZXR1cm5Gb3JtRXJyb3JcIik7XHJcblxyXG4gICAgJGFjY291bnRSZXR1cm5Gb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBsZXQgZm9ybVN1Ym1pdCA9IGZhbHNlO1xyXG5cclxuICAgICAgLy8gSXRlcmF0ZSB1bnRpbCB3ZSBmaW5kIGEgbm9uLXplcm8gdmFsdWUgaW4gdGhlIGRyb3Bkb3duIGZvciBxdWFudGl0eVxyXG4gICAgICAkKCdbbmFtZV49XCJyZXR1cm5fcXR5XCJdJywgJGFjY291bnRSZXR1cm5Gb3JtKS5lYWNoKChpLCBlbGUpID0+IHtcclxuICAgICAgICBpZiAocGFyc2VJbnQoJChlbGUpLnZhbCgpLCAxMCkgIT09IDApIHtcclxuICAgICAgICAgIGZvcm1TdWJtaXQgPSB0cnVlO1xyXG5cclxuICAgICAgICAgIC8vIEV4aXQgb3V0IG9mIGxvb3AgaWYgd2UgZm91bmQgYXQgbGVhc3Qgb25lIHJldHVyblxyXG4gICAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIGlmIChmb3JtU3VibWl0KSB7XHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHN3YWwuZmlyZSh7XHJcbiAgICAgICAgdGV4dDogZXJyb3JNZXNzYWdlLFxyXG4gICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgfSk7XHJcblxyXG4gICAgICByZXR1cm4gZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgaW5pdFBheW1lbnRNZXRob2RGb3JtVmFsaWRhdGlvbigkcGF5bWVudE1ldGhvZEZvcm0pIHtcclxuICAgIC8vIEluamVjdCB2YWxpZGF0aW9ucyBpbnRvIGZvcm0gZmllbGRzIGJlZm9yZSB2YWxpZGF0aW9uIHJ1bnNcclxuICAgICRwYXltZW50TWV0aG9kRm9ybVxyXG4gICAgICAuZmluZChcIiNmaXJzdF9uYW1lLmZvcm0tZmllbGRcIilcclxuICAgICAgLmF0dHIoXHJcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcclxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5maXJzdE5hbWVMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiB0cnVlLCBcIm1heGxlbmd0aFwiOiAwIH1gXHJcbiAgICAgICk7XHJcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cclxuICAgICAgLmZpbmQoXCIjbGFzdF9uYW1lLmZvcm0tZmllbGRcIilcclxuICAgICAgLmF0dHIoXHJcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcclxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5sYXN0TmFtZUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcclxuICAgICAgKTtcclxuICAgICRwYXltZW50TWV0aG9kRm9ybVxyXG4gICAgICAuZmluZChcIiNjb21wYW55LmZvcm0tZmllbGRcIilcclxuICAgICAgLmF0dHIoXHJcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcclxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5jb21wYW55TGFiZWx9XCIsIFwicmVxdWlyZWRcIjogZmFsc2UsIFwibWF4bGVuZ3RoXCI6IDAgfWBcclxuICAgICAgKTtcclxuICAgICRwYXltZW50TWV0aG9kRm9ybVxyXG4gICAgICAuZmluZChcIiNwaG9uZS5mb3JtLWZpZWxkXCIpXHJcbiAgICAgIC5hdHRyKFxyXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXHJcbiAgICAgICAgYHsgXCJ0eXBlXCI6IFwic2luZ2xlbGluZVwiLCBcImxhYmVsXCI6IFwiJHt0aGlzLmNvbnRleHQucGhvbmVMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiBmYWxzZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxyXG4gICAgICApO1xyXG4gICAgJHBheW1lbnRNZXRob2RGb3JtXHJcbiAgICAgIC5maW5kKFwiI2FkZHJlc3MxLmZvcm0tZmllbGRcIilcclxuICAgICAgLmF0dHIoXHJcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcclxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5hZGRyZXNzMUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcclxuICAgICAgKTtcclxuICAgICRwYXltZW50TWV0aG9kRm9ybVxyXG4gICAgICAuZmluZChcIiNhZGRyZXNzMi5mb3JtLWZpZWxkXCIpXHJcbiAgICAgIC5hdHRyKFxyXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXHJcbiAgICAgICAgYHsgXCJ0eXBlXCI6IFwic2luZ2xlbGluZVwiLCBcImxhYmVsXCI6IFwiJHt0aGlzLmNvbnRleHQuYWRkcmVzczJMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiBmYWxzZSwgXCJtYXhsZW5ndGhcIjogMCB9YFxyXG4gICAgICApO1xyXG4gICAgJHBheW1lbnRNZXRob2RGb3JtXHJcbiAgICAgIC5maW5kKFwiI2NpdHkuZm9ybS1maWVsZFwiKVxyXG4gICAgICAuYXR0cihcclxuICAgICAgICBcImRhdGEtdmFsaWRhdGlvblwiLFxyXG4gICAgICAgIGB7IFwidHlwZVwiOiBcInNpbmdsZWxpbmVcIiwgXCJsYWJlbFwiOiBcIiR7dGhpcy5jb250ZXh0LmNpdHlMYWJlbH1cIiwgXCJyZXF1aXJlZFwiOiB0cnVlLCBcIm1heGxlbmd0aFwiOiAwIH1gXHJcbiAgICAgICk7XHJcbiAgICAkcGF5bWVudE1ldGhvZEZvcm1cclxuICAgICAgLmZpbmQoXCIjY291bnRyeS5mb3JtLWZpZWxkXCIpXHJcbiAgICAgIC5hdHRyKFxyXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXHJcbiAgICAgICAgYHsgXCJ0eXBlXCI6IFwic2luZ2xlc2VsZWN0XCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5jb3VudHJ5TGFiZWx9XCIsIFwicmVxdWlyZWRcIjogdHJ1ZSwgcHJlZml4OiBcIiR7dGhpcy5jb250ZXh0LmNob29zZUNvdW50cnlMYWJlbH1cIiB9YFxyXG4gICAgICApO1xyXG4gICAgJHBheW1lbnRNZXRob2RGb3JtXHJcbiAgICAgIC5maW5kKFwiI3N0YXRlLmZvcm0tZmllbGRcIilcclxuICAgICAgLmF0dHIoXHJcbiAgICAgICAgXCJkYXRhLXZhbGlkYXRpb25cIixcclxuICAgICAgICBgeyBcInR5cGVcIjogXCJzaW5nbGVsaW5lXCIsIFwibGFiZWxcIjogXCIke3RoaXMuY29udGV4dC5zdGF0ZUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcclxuICAgICAgKTtcclxuICAgICRwYXltZW50TWV0aG9kRm9ybVxyXG4gICAgICAuZmluZChcIiNwb3N0YWxfY29kZS5mb3JtLWZpZWxkXCIpXHJcbiAgICAgIC5hdHRyKFxyXG4gICAgICAgIFwiZGF0YS12YWxpZGF0aW9uXCIsXHJcbiAgICAgICAgYHsgXCJ0eXBlXCI6IFwic2luZ2xlbGluZVwiLCBcImxhYmVsXCI6IFwiJHt0aGlzLmNvbnRleHQucG9zdGFsQ29kZUxhYmVsfVwiLCBcInJlcXVpcmVkXCI6IHRydWUsIFwibWF4bGVuZ3RoXCI6IDAgfWBcclxuICAgICAgKTtcclxuXHJcbiAgICBjb25zdCB2YWxpZGF0aW9uTW9kZWwgPSB2YWxpZGF0aW9uKCRwYXltZW50TWV0aG9kRm9ybSwgdGhpcy5jb250ZXh0KTtcclxuICAgIGNvbnN0IHBheW1lbnRNZXRob2RTZWxlY3RvciA9IFwiZm9ybVtkYXRhLXBheW1lbnQtbWV0aG9kLWZvcm1dXCI7XHJcbiAgICBjb25zdCBwYXltZW50TWV0aG9kVmFsaWRhdG9yID0gbm9kKHtcclxuICAgICAgc3VibWl0OiBgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGlucHV0W3R5cGU9XCJzdWJtaXRcIl1gLFxyXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXHJcbiAgICB9KTtcclxuICAgIGNvbnN0ICRzdGF0ZUVsZW1lbnQgPSAkKGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gW2RhdGEtZmllbGQtdHlwZT1cIlN0YXRlXCJdYCk7XHJcblxyXG4gICAgbGV0ICRsYXN0O1xyXG4gICAgLy8gUmVxdWVzdHMgdGhlIHN0YXRlcyBmb3IgYSBjb3VudHJ5IHdpdGggQUpBWFxyXG4gICAgc3RhdGVDb3VudHJ5KCRzdGF0ZUVsZW1lbnQsIHRoaXMuY29udGV4dCwgKGVyciwgZmllbGQpID0+IHtcclxuICAgICAgaWYgKGVycikge1xyXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCAkZmllbGQgPSAkKGZpZWxkKTtcclxuXHJcbiAgICAgIGlmIChwYXltZW50TWV0aG9kVmFsaWRhdG9yLmdldFN0YXR1cygkc3RhdGVFbGVtZW50KSAhPT0gXCJ1bmRlZmluZWRcIikge1xyXG4gICAgICAgIHBheW1lbnRNZXRob2RWYWxpZGF0b3IucmVtb3ZlKCRzdGF0ZUVsZW1lbnQpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoJGxhc3QpIHtcclxuICAgICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLnJlbW92ZSgkbGFzdCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmICgkZmllbGQuaXMoXCJzZWxlY3RcIikpIHtcclxuICAgICAgICAkbGFzdCA9IGZpZWxkO1xyXG4gICAgICAgIFZhbGlkYXRvcnMuc2V0U3RhdGVDb3VudHJ5VmFsaWRhdGlvbihcclxuICAgICAgICAgIHBheW1lbnRNZXRob2RWYWxpZGF0b3IsXHJcbiAgICAgICAgICBmaWVsZCxcclxuICAgICAgICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkuZmllbGRfbm90X2JsYW5rXHJcbiAgICAgICAgKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBWYWxpZGF0b3JzLmNsZWFuVXBTdGF0ZVZhbGlkYXRpb24oZmllbGQpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBVc2UgY3JlZGl0IGNhcmQgbnVtYmVyIGlucHV0IGxpc3RlbmVyIHRvIGhpZ2hsaWdodCBjcmVkaXQgY2FyZCB0eXBlXHJcbiAgICBsZXQgY2FyZFR5cGU7XHJcbiAgICAkKGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImNyZWRpdF9jYXJkX251bWJlclwiXWApLm9uKFwia2V5dXBcIiwgKHsgdGFyZ2V0IH0pID0+IHtcclxuICAgICAgY2FyZFR5cGUgPSBjcmVkaXRDYXJkVHlwZSh0YXJnZXQudmFsdWUpO1xyXG4gICAgICBpZiAoY2FyZFR5cGUpIHtcclxuICAgICAgICAkKGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW1nW2FsdD1cIiR7Y2FyZFR5cGV9XCJdYCkuc2libGluZ3MoKS5jc3MoXCJvcGFjaXR5XCIsIFwiLjJcIik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgJChgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGltZ2ApLmNzcyhcIm9wYWNpdHlcIiwgXCIxXCIpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBTZXQgb2YgY3JlZGl0IGNhcmQgdmFsaWRhdGlvblxyXG4gICAgQ0NWYWxpZGF0b3JzLnNldENyZWRpdENhcmROdW1iZXJWYWxpZGF0aW9uKFxyXG4gICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLFxyXG4gICAgICBgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGlucHV0W25hbWU9XCJjcmVkaXRfY2FyZF9udW1iZXJcIl1gLFxyXG4gICAgICB0aGlzLmNvbnRleHQuY3JlZGl0Q2FyZE51bWJlclxyXG4gICAgKTtcclxuICAgIENDVmFsaWRhdG9ycy5zZXRFeHBpcmF0aW9uVmFsaWRhdGlvbihcclxuICAgICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvcixcclxuICAgICAgYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbnB1dFtuYW1lPVwiZXhwaXJhdGlvblwiXWAsXHJcbiAgICAgIHRoaXMuY29udGV4dC5leHBpcmF0aW9uXHJcbiAgICApO1xyXG4gICAgQ0NWYWxpZGF0b3JzLnNldE5hbWVPbkNhcmRWYWxpZGF0aW9uKFxyXG4gICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLFxyXG4gICAgICBgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGlucHV0W25hbWU9XCJuYW1lX29uX2NhcmRcIl1gLFxyXG4gICAgICB0aGlzLmNvbnRleHQubmFtZU9uQ2FyZFxyXG4gICAgKTtcclxuICAgIENDVmFsaWRhdG9ycy5zZXRDdnZWYWxpZGF0aW9uKFxyXG4gICAgICBwYXltZW50TWV0aG9kVmFsaWRhdG9yLFxyXG4gICAgICBgJHtwYXltZW50TWV0aG9kU2VsZWN0b3J9IGlucHV0W25hbWU9XCJjdnZcIl1gLFxyXG4gICAgICB0aGlzLmNvbnRleHQuY3Z2LFxyXG4gICAgICAoKSA9PiBjYXJkVHlwZVxyXG4gICAgKTtcclxuXHJcbiAgICAvLyBTZXQgb2YgY3JlZGl0IGNhcmQgZm9ybWF0XHJcbiAgICBDQ0Zvcm1hdHRlcnMuc2V0Q3JlZGl0Q2FyZE51bWJlckZvcm1hdChcclxuICAgICAgYCR7cGF5bWVudE1ldGhvZFNlbGVjdG9yfSBpbnB1dFtuYW1lPVwiY3JlZGl0X2NhcmRfbnVtYmVyXCJdYFxyXG4gICAgKTtcclxuICAgIENDRm9ybWF0dGVycy5zZXRFeHBpcmF0aW9uRm9ybWF0KGAke3BheW1lbnRNZXRob2RTZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImV4cGlyYXRpb25cIl1gKTtcclxuXHJcbiAgICAvLyBCaWxsaW5nIGFkZHJlc3MgdmFsaWRhdGlvblxyXG4gICAgcGF5bWVudE1ldGhvZFZhbGlkYXRvci5hZGQodmFsaWRhdGlvbk1vZGVsKTtcclxuXHJcbiAgICAkcGF5bWVudE1ldGhvZEZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIC8vIFBlcmZvcm0gZmluYWwgZm9ybSB2YWxpZGF0aW9uXHJcbiAgICAgIHBheW1lbnRNZXRob2RWYWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XHJcbiAgICAgIGlmIChwYXltZW50TWV0aG9kVmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpKSB7XHJcbiAgICAgICAgLy8gU2VyaWFsaXplIGZvcm0gZGF0YSBhbmQgcmVkdWNlIGl0IHRvIG9iamVjdFxyXG4gICAgICAgIGNvbnN0IGRhdGEgPSBfLnJlZHVjZShcclxuICAgICAgICAgICRwYXltZW50TWV0aG9kRm9ybS5zZXJpYWxpemVBcnJheSgpLFxyXG4gICAgICAgICAgKG9iaiwgaXRlbSkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCByZWZPYmogPSBvYmo7XHJcbiAgICAgICAgICAgIHJlZk9ialtpdGVtLm5hbWVdID0gaXRlbS52YWx1ZTtcclxuICAgICAgICAgICAgcmV0dXJuIHJlZk9iajtcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICB7fVxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIC8vIEFzc2lnbiBjb3VudHJ5IGFuZCBzdGF0ZSBjb2RlXHJcbiAgICAgICAgY29uc3QgY291bnRyeSA9IF8uZmluZCh0aGlzLmNvbnRleHQuY291bnRyaWVzLCAoeyB2YWx1ZSB9KSA9PiB2YWx1ZSA9PT0gZGF0YS5jb3VudHJ5KTtcclxuICAgICAgICBjb25zdCBzdGF0ZSA9IGNvdW50cnkgJiYgXy5maW5kKGNvdW50cnkuc3RhdGVzLCAoeyB2YWx1ZSB9KSA9PiB2YWx1ZSA9PT0gZGF0YS5zdGF0ZSk7XHJcbiAgICAgICAgZGF0YS5jb3VudHJ5X2NvZGUgPSBjb3VudHJ5ID8gY291bnRyeS5jb2RlIDogZGF0YS5jb3VudHJ5O1xyXG4gICAgICAgIGRhdGEuc3RhdGVfb3JfcHJvdmluY2VfY29kZSA9IHN0YXRlID8gc3RhdGUuY29kZSA6IGRhdGEuc3RhdGU7XHJcblxyXG4gICAgICAgIC8vIERlZmF1bHQgSW5zdHJ1bWVudFxyXG4gICAgICAgIGRhdGEuZGVmYXVsdF9pbnN0cnVtZW50ID0gISFkYXRhLmRlZmF1bHRfaW5zdHJ1bWVudDtcclxuXHJcbiAgICAgICAgLy8gU3RvcmUgY3JlZGl0IGNhcmRcclxuICAgICAgICBzdG9yZUluc3RydW1lbnQoXHJcbiAgICAgICAgICB0aGlzLmNvbnRleHQsXHJcbiAgICAgICAgICBkYXRhLFxyXG4gICAgICAgICAgKCkgPT4ge1xyXG4gICAgICAgICAgICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IHRoaXMuY29udGV4dC5wYXltZW50TWV0aG9kc1VybDtcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICAoKSA9PiB7XHJcbiAgICAgICAgICAgIHN3YWwuZmlyZSh7XHJcbiAgICAgICAgICAgICAgdGV4dDogdGhpcy5jb250ZXh0LmdlbmVyaWNfZXJyb3IsXHJcbiAgICAgICAgICAgICAgaWNvbjogXCJlcnJvclwiLFxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICApO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHJlZ2lzdGVyRWRpdEFjY291bnRWYWxpZGF0aW9uKCRlZGl0QWNjb3VudEZvcm0pIHtcclxuICAgIGNvbnN0IHZhbGlkYXRpb25Nb2RlbCA9IHZhbGlkYXRpb24oJGVkaXRBY2NvdW50Rm9ybSwgdGhpcy5jb250ZXh0KTtcclxuICAgIGNvbnN0IGZvcm1FZGl0U2VsZWN0b3IgPSBcImZvcm1bZGF0YS1lZGl0LWFjY291bnQtZm9ybV1cIjtcclxuICAgIGNvbnN0IGVkaXRWYWxpZGF0b3IgPSBub2Qoe1xyXG4gICAgICBzdWJtaXQ6ICcke2Zvcm1FZGl0U2VsZWN0b3J9IGlucHV0W3R5cGU9XCJzdWJtaXRcIl0nLFxyXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXHJcbiAgICB9KTtcclxuICAgIGNvbnN0IGVtYWlsU2VsZWN0b3IgPSBgJHtmb3JtRWRpdFNlbGVjdG9yfSBbZGF0YS1maWVsZC10eXBlPVwiRW1haWxBZGRyZXNzXCJdYDtcclxuICAgIGNvbnN0ICRlbWFpbEVsZW1lbnQgPSAkKGVtYWlsU2VsZWN0b3IpO1xyXG4gICAgY29uc3QgcGFzc3dvcmRTZWxlY3RvciA9IGAke2Zvcm1FZGl0U2VsZWN0b3J9IFtkYXRhLWZpZWxkLXR5cGU9XCJQYXNzd29yZFwiXWA7XHJcbiAgICBjb25zdCAkcGFzc3dvcmRFbGVtZW50ID0gJChwYXNzd29yZFNlbGVjdG9yKTtcclxuICAgIGNvbnN0IHBhc3N3b3JkMlNlbGVjdG9yID0gYCR7Zm9ybUVkaXRTZWxlY3Rvcn0gW2RhdGEtZmllbGQtdHlwZT1cIkNvbmZpcm1QYXNzd29yZFwiXWA7XHJcbiAgICBjb25zdCAkcGFzc3dvcmQyRWxlbWVudCA9ICQocGFzc3dvcmQyU2VsZWN0b3IpO1xyXG4gICAgY29uc3QgY3VycmVudFBhc3N3b3JkU2VsZWN0b3IgPSBgJHtmb3JtRWRpdFNlbGVjdG9yfSBbZGF0YS1maWVsZC10eXBlPVwiQ3VycmVudFBhc3N3b3JkXCJdYDtcclxuICAgIGNvbnN0ICRjdXJyZW50UGFzc3dvcmQgPSAkKGN1cnJlbnRQYXNzd29yZFNlbGVjdG9yKTtcclxuXHJcbiAgICAvLyBUaGlzIG9ubHkgaGFuZGxlcyB0aGUgY3VzdG9tIGZpZWxkcywgc3RhbmRhcmQgZmllbGRzIGFyZSBhZGRlZCBiZWxvd1xyXG4gICAgZWRpdFZhbGlkYXRvci5hZGQodmFsaWRhdGlvbk1vZGVsKTtcclxuXHJcbiAgICBpZiAoJGVtYWlsRWxlbWVudCkge1xyXG4gICAgICBlZGl0VmFsaWRhdG9yLnJlbW92ZShlbWFpbFNlbGVjdG9yKTtcclxuICAgICAgVmFsaWRhdG9ycy5zZXRFbWFpbFZhbGlkYXRpb24oXHJcbiAgICAgICAgZWRpdFZhbGlkYXRvcixcclxuICAgICAgICBlbWFpbFNlbGVjdG9yLFxyXG4gICAgICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkudmFsaWRfZW1haWxcclxuICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoJHBhc3N3b3JkRWxlbWVudCAmJiAkcGFzc3dvcmQyRWxlbWVudCkge1xyXG4gICAgICBjb25zdCB7XHJcbiAgICAgICAgcGFzc3dvcmQ6IGVudGVyUGFzc3dvcmQsXHJcbiAgICAgICAgcGFzc3dvcmRfbWF0Y2g6IG1hdGNoUGFzc3dvcmQsXHJcbiAgICAgICAgaW52YWxpZF9wYXNzd29yZDogaW52YWxpZFBhc3N3b3JkLFxyXG4gICAgICB9ID0gdGhpcy52YWxpZGF0aW9uRGljdGlvbmFyeTtcclxuICAgICAgZWRpdFZhbGlkYXRvci5yZW1vdmUocGFzc3dvcmRTZWxlY3Rvcik7XHJcbiAgICAgIGVkaXRWYWxpZGF0b3IucmVtb3ZlKHBhc3N3b3JkMlNlbGVjdG9yKTtcclxuICAgICAgVmFsaWRhdG9ycy5zZXRQYXNzd29yZFZhbGlkYXRpb24oXHJcbiAgICAgICAgZWRpdFZhbGlkYXRvcixcclxuICAgICAgICBwYXNzd29yZFNlbGVjdG9yLFxyXG4gICAgICAgIHBhc3N3b3JkMlNlbGVjdG9yLFxyXG4gICAgICAgIHRoaXMucGFzc3dvcmRSZXF1aXJlbWVudHMsXHJcbiAgICAgICAgY3JlYXRlUGFzc3dvcmRWYWxpZGF0aW9uRXJyb3JUZXh0T2JqZWN0KFxyXG4gICAgICAgICAgZW50ZXJQYXNzd29yZCxcclxuICAgICAgICAgIGVudGVyUGFzc3dvcmQsXHJcbiAgICAgICAgICBtYXRjaFBhc3N3b3JkLFxyXG4gICAgICAgICAgaW52YWxpZFBhc3N3b3JkXHJcbiAgICAgICAgKSxcclxuICAgICAgICB0cnVlXHJcbiAgICAgICk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKCRjdXJyZW50UGFzc3dvcmQpIHtcclxuICAgICAgZWRpdFZhbGlkYXRvci5hZGQoe1xyXG4gICAgICAgIHNlbGVjdG9yOiBjdXJyZW50UGFzc3dvcmRTZWxlY3RvcixcclxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcclxuICAgICAgICAgIGxldCByZXN1bHQgPSB0cnVlO1xyXG5cclxuICAgICAgICAgIGlmICh2YWwgPT09IFwiXCIgJiYgJHBhc3N3b3JkRWxlbWVudC52YWwoKSAhPT0gXCJcIikge1xyXG4gICAgICAgICAgICByZXN1bHQgPSBmYWxzZTtcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBjYihyZXN1bHQpO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuY3VycmVudFBhc3N3b3JkLFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICBlZGl0VmFsaWRhdG9yLmFkZChbXHJcbiAgICAgIHtcclxuICAgICAgICBzZWxlY3RvcjogYCR7Zm9ybUVkaXRTZWxlY3Rvcn0gaW5wdXRbbmFtZT0nYWNjb3VudF9maXJzdG5hbWUnXWAsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoO1xyXG5cclxuICAgICAgICAgIGNiKHJlc3VsdCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuY29udGV4dC5maXJzdE5hbWUsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzZWxlY3RvcjogYCR7Zm9ybUVkaXRTZWxlY3Rvcn0gaW5wdXRbbmFtZT0nYWNjb3VudF9sYXN0bmFtZSddYCxcclxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcclxuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHZhbC5sZW5ndGg7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0Lmxhc3ROYW1lLFxyXG4gICAgICB9LFxyXG4gICAgXSk7XHJcblxyXG4gICAgJGVkaXRBY2NvdW50Rm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZWRpdFZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcclxuXHJcbiAgICAgIGlmIChlZGl0VmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpKSB7XHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICByZWdpc3RlckluYm94VmFsaWRhdGlvbigkaW5ib3hGb3JtKSB7XHJcbiAgICBjb25zdCBpbmJveFZhbGlkYXRvciA9IG5vZCh7XHJcbiAgICAgIHN1Ym1pdDogJ2Zvcm1bZGF0YS1pbmJveC1mb3JtXSBpbnB1dFt0eXBlPVwic3VibWl0XCJdJyxcclxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxyXG4gICAgfSk7XHJcblxyXG4gICAgaW5ib3hWYWxpZGF0b3IuYWRkKFtcclxuICAgICAge1xyXG4gICAgICAgIHNlbGVjdG9yOiAnZm9ybVtkYXRhLWluYm94LWZvcm1dIHNlbGVjdFtuYW1lPVwibWVzc2FnZV9vcmRlcl9pZFwiXScsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSBOdW1iZXIodmFsKSAhPT0gMDtcclxuXHJcbiAgICAgICAgICBjYihyZXN1bHQpO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuZW50ZXJPcmRlck51bSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHNlbGVjdG9yOiAnZm9ybVtkYXRhLWluYm94LWZvcm1dIGlucHV0W25hbWU9XCJtZXNzYWdlX3N1YmplY3RcIl0nLFxyXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xyXG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gdmFsLmxlbmd0aDtcclxuXHJcbiAgICAgICAgICBjYihyZXN1bHQpO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuZW50ZXJTdWJqZWN0LFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc2VsZWN0b3I6ICdmb3JtW2RhdGEtaW5ib3gtZm9ybV0gdGV4dGFyZWFbbmFtZT1cIm1lc3NhZ2VfY29udGVudFwiXScsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoO1xyXG5cclxuICAgICAgICAgIGNiKHJlc3VsdCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuY29udGV4dC5lbnRlck1lc3NhZ2UsXHJcbiAgICAgIH0sXHJcbiAgICBdKTtcclxuXHJcbiAgICAkaW5ib3hGb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBpbmJveFZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcclxuXHJcbiAgICAgIGlmIChpbmJveFZhbGlkYXRvci5hcmVBbGwoXCJ2YWxpZFwiKSkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgIH0pO1xyXG4gIH1cclxufVxyXG4iLCJpbXBvcnQgY3JlZGl0Y2FyZHMgZnJvbSBcImNyZWRpdGNhcmRzXCI7XHJcblxyXG4vKipcclxuICogT21pdCBudWxsIG9yIGVtcHR5IHN0cmluZyBwcm9wZXJ0aWVzIG9mIG9iamVjdFxyXG4gKiBAcGFyYW0ge09iamVjdH0gb2JqZWN0XHJcbiAqIEByZXR1cm5zIHtPYmplY3R9XHJcbiAqL1xyXG5jb25zdCBvbWl0TnVsbFN0cmluZyA9IChvYmopID0+IHtcclxuICBjb25zdCByZWZPYmogPSBvYmo7XHJcblxyXG4gICQuZWFjaChyZWZPYmosIChrZXksIHZhbHVlKSA9PiB7XHJcbiAgICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IFwiXCIpIHtcclxuICAgICAgZGVsZXRlIHJlZk9ialtrZXldO1xyXG4gICAgfVxyXG4gIH0pO1xyXG5cclxuICByZXR1cm4gcmVmT2JqO1xyXG59O1xyXG5cclxuLyoqXHJcbiAqIEdldCBjcmVkaXQgY2FyZCB0eXBlIGZyb20gY3JlZGl0IGNhcmQgbnVtYmVyXHJcbiAqIEBwYXJhbSB7c3RyaW5nfSB2YWx1ZVxyXG4gKi9cclxuZXhwb3J0IGNvbnN0IGNyZWRpdENhcmRUeXBlID0gKHZhbHVlKSA9PiBjcmVkaXRjYXJkcy5jYXJkLnR5cGUoY3JlZGl0Y2FyZHMuY2FyZC5wYXJzZSh2YWx1ZSksIHRydWUpO1xyXG5cclxuLyoqXHJcbiAqIFdyYXBwZXIgZm9yIGFqYXggcmVxdWVzdCB0byBzdG9yZSBhIG5ldyBpbnN0cnVtZW50IGluIGJpZ3BheVxyXG4gKiBAcGFyYW0ge29iamVjdH0gUmVwcmVzZW50aW5nIHRoZSBkYXRhIG5lZWRlZCBmb3IgdGhlIGhlYWRlclxyXG4gKiBAcGFyYW0ge29iamVjdH0gUmVwcmVzZW50aW5nIHRoZSBkYXRhIG5lZWRlZCBmb3IgdGhlIGJvZHlcclxuICogQHBhcmFtIHtmdW5jdGlvbn0gZG9uZSBGdW5jdGlvbiB0byBleGVjdXRlIG9uIGEgc3VjY2Vzc2Z1bCByZXNwb25zZVxyXG4gKiBAcGFyYW0ge2Z1bmN0aW9ufSBmYWlsIEZ1bmN0aW9uIHRvIGV4ZWN1dGUgb24gYSB1bnN1Y2Nlc3NmdWwgcmVzcG9uc2VcclxuICovXHJcbmV4cG9ydCBjb25zdCBzdG9yZUluc3RydW1lbnQgPSAoXHJcbiAge1xyXG4gICAgLy8gSG9zdG5hbWUsIElkcyAmIFRva2VuXHJcbiAgICBwYXltZW50c1VybCxcclxuICAgIHNob3BwZXJJZCxcclxuICAgIHN0b3JlSGFzaCxcclxuICAgIHZhdWx0VG9rZW4sXHJcbiAgfSxcclxuICB7XHJcbiAgICAvKiBlc2xpbnQtZGlzYWJsZSAqL1xyXG4gICAgLy8gUHJvdmlkZXIgSW5mb1xyXG4gICAgcHJvdmlkZXJfaWQsXHJcbiAgICBjdXJyZW5jeV9jb2RlLFxyXG5cclxuICAgIC8vIEluc3RydW1lbnQgRGV0YWlsc1xyXG4gICAgY3JlZGl0X2NhcmRfbnVtYmVyLFxyXG4gICAgZXhwaXJhdGlvbixcclxuICAgIG5hbWVfb25fY2FyZCxcclxuICAgIGN2dixcclxuICAgIGRlZmF1bHRfaW5zdHJ1bWVudCxcclxuXHJcbiAgICAvLyBCaWxsaW5nIEFkZHJlc3NcclxuICAgIGFkZHJlc3MxLFxyXG4gICAgYWRkcmVzczIsXHJcbiAgICBjaXR5LFxyXG4gICAgcG9zdGFsX2NvZGUsXHJcbiAgICBzdGF0ZV9vcl9wcm92aW5jZV9jb2RlLFxyXG4gICAgY291bnRyeV9jb2RlLFxyXG4gICAgY29tcGFueSxcclxuICAgIGZpcnN0X25hbWUsXHJcbiAgICBsYXN0X25hbWUsXHJcbiAgICBlbWFpbCxcclxuICAgIHBob25lLFxyXG4gICAgLyogZXNsaW50LWVuYWJsZSAqL1xyXG4gIH0sXHJcbiAgZG9uZSxcclxuICBmYWlsXHJcbikgPT4ge1xyXG4gIGNvbnN0IGV4cGlyeSA9IGV4cGlyYXRpb24uc3BsaXQoXCIvXCIpO1xyXG5cclxuICAkLmFqYXgoe1xyXG4gICAgdXJsOiBgJHtwYXltZW50c1VybH0vc3RvcmVzLyR7c3RvcmVIYXNofS9jdXN0b21lcnMvJHtzaG9wcGVySWR9L3N0b3JlZF9pbnN0cnVtZW50c2AsXHJcbiAgICBkYXRhVHlwZTogXCJqc29uXCIsXHJcbiAgICBtZXRob2Q6IFwiUE9TVFwiLFxyXG4gICAgY2FjaGU6IGZhbHNlLFxyXG4gICAgaGVhZGVyczoge1xyXG4gICAgICBBdXRob3JpemF0aW9uOiB2YXVsdFRva2VuLFxyXG4gICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vdm5kLmJjLnYxK2pzb25cIixcclxuICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi92bmQuYmMudjEranNvblwiLFxyXG4gICAgfSxcclxuICAgIGRhdGE6IEpTT04uc3RyaW5naWZ5KHtcclxuICAgICAgaW5zdHJ1bWVudDoge1xyXG4gICAgICAgIHR5cGU6IFwiY2FyZFwiLFxyXG4gICAgICAgIGNhcmRob2xkZXJfbmFtZTogbmFtZV9vbl9jYXJkLFxyXG4gICAgICAgIG51bWJlcjogY3JlZGl0Y2FyZHMuY2FyZC5wYXJzZShjcmVkaXRfY2FyZF9udW1iZXIpLFxyXG4gICAgICAgIGV4cGlyeV9tb250aDogY3JlZGl0Y2FyZHMuZXhwaXJhdGlvbi5tb250aC5wYXJzZShleHBpcnlbMF0pLFxyXG4gICAgICAgIGV4cGlyeV95ZWFyOiBjcmVkaXRjYXJkcy5leHBpcmF0aW9uLnllYXIucGFyc2UoZXhwaXJ5WzFdLCB0cnVlKSxcclxuICAgICAgICB2ZXJpZmljYXRpb25fdmFsdWU6IGN2dixcclxuICAgICAgfSxcclxuICAgICAgYmlsbGluZ19hZGRyZXNzOiBvbWl0TnVsbFN0cmluZyh7XHJcbiAgICAgICAgYWRkcmVzczEsXHJcbiAgICAgICAgYWRkcmVzczIsXHJcbiAgICAgICAgY2l0eSxcclxuICAgICAgICBwb3N0YWxfY29kZSxcclxuICAgICAgICBzdGF0ZV9vcl9wcm92aW5jZV9jb2RlLFxyXG4gICAgICAgIGNvdW50cnlfY29kZSxcclxuICAgICAgICBjb21wYW55LFxyXG4gICAgICAgIGZpcnN0X25hbWUsXHJcbiAgICAgICAgbGFzdF9uYW1lLFxyXG4gICAgICAgIGVtYWlsLFxyXG4gICAgICAgIHBob25lLFxyXG4gICAgICB9KSxcclxuICAgICAgcHJvdmlkZXJfaWQsXHJcbiAgICAgIGRlZmF1bHRfaW5zdHJ1bWVudCxcclxuICAgICAgY3VycmVuY3lfY29kZSxcclxuICAgIH0pLFxyXG4gIH0pXHJcbiAgICAuZG9uZShkb25lKVxyXG4gICAgLmZhaWwoZmFpbCk7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgRm9ybWF0dGVycyA9IHtcclxuICAvKipcclxuICAgKiBTZXRzIHVwIGEgZm9ybWF0IGZvciBjcmVkaXQgY2FyZCBudW1iZXJcclxuICAgKiBAcGFyYW0gZmllbGRcclxuICAgKi9cclxuICBzZXRDcmVkaXRDYXJkTnVtYmVyRm9ybWF0OiAoZmllbGQpID0+IHtcclxuICAgIGlmIChmaWVsZCkge1xyXG4gICAgICAkKGZpZWxkKS5vbihcImtleXVwXCIsICh7IHRhcmdldCB9KSA9PiB7XHJcbiAgICAgICAgY29uc3QgcmVmVGFyZ2V0ID0gdGFyZ2V0O1xyXG4gICAgICAgIHJlZlRhcmdldC52YWx1ZSA9IGNyZWRpdGNhcmRzLmNhcmQuZm9ybWF0KGNyZWRpdGNhcmRzLmNhcmQucGFyc2UodGFyZ2V0LnZhbHVlKSk7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH0sXHJcblxyXG4gIC8qKlxyXG4gICAqIFNldHMgdXAgYSBmb3JtYXQgZm9yIGV4cGlyYXRpb24gZGF0ZVxyXG4gICAqIEBwYXJhbSBmaWVsZFxyXG4gICAqL1xyXG4gIHNldEV4cGlyYXRpb25Gb3JtYXQ6IChmaWVsZCkgPT4ge1xyXG4gICAgaWYgKGZpZWxkKSB7XHJcbiAgICAgICQoZmllbGQpLm9uKFwia2V5dXBcIiwgKHsgdGFyZ2V0LCB3aGljaCB9KSA9PiB7XHJcbiAgICAgICAgY29uc3QgcmVmVGFyZ2V0ID0gdGFyZ2V0O1xyXG4gICAgICAgIGlmICh3aGljaCA9PT0gOCAmJiAvLiooXFwvKSQvLnRlc3QodGFyZ2V0LnZhbHVlKSkge1xyXG4gICAgICAgICAgcmVmVGFyZ2V0LnZhbHVlID0gdGFyZ2V0LnZhbHVlLnNsaWNlKDAsIC0xKTtcclxuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldC52YWx1ZS5sZW5ndGggPiA0KSB7XHJcbiAgICAgICAgICByZWZUYXJnZXQudmFsdWUgPSB0YXJnZXQudmFsdWUuc2xpY2UoMCwgNSk7XHJcbiAgICAgICAgfSBlbHNlIGlmICh3aGljaCAhPT0gOCkge1xyXG4gICAgICAgICAgcmVmVGFyZ2V0LnZhbHVlID0gdGFyZ2V0LnZhbHVlXHJcbiAgICAgICAgICAgIC5yZXBsYWNlKC9eKFsxLTldXFwvfFsyLTldKSQvZywgXCIwJDEvXCIpXHJcbiAgICAgICAgICAgIC5yZXBsYWNlKC9eKDBbMS05XXwxWzAtMl0pJC9nLCBcIiQxL1wiKVxyXG4gICAgICAgICAgICAucmVwbGFjZSgvXihbMC0xXSkoWzMtOV0pJC9nLCBcIjAkMS8kMlwiKVxyXG4gICAgICAgICAgICAucmVwbGFjZSgvXigwWzEtOV18MVswLTJdKShbMC05XXsyfSkkL2csIFwiJDEvJDJcIilcclxuICAgICAgICAgICAgLnJlcGxhY2UoL14oWzBdKylcXC98WzBdKyQvZywgXCIwXCIpXHJcbiAgICAgICAgICAgIC5yZXBsYWNlKC9bXlxcZFxcL118XltcXC9dKiQvZywgXCJcIilcclxuICAgICAgICAgICAgLnJlcGxhY2UoL1xcL1xcLy9nLCBcIi9cIik7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH1cclxuICB9LFxyXG59O1xyXG5cclxuZXhwb3J0IGNvbnN0IFZhbGlkYXRvcnMgPSB7XHJcbiAgLyoqXHJcbiAgICogU2V0cyB1cCBhIHZhbGlkYXRpb24gZm9yIGNyZWRpdCBjYXJkIG51bWJlclxyXG4gICAqIEBwYXJhbSB2YWxpZGF0b3JcclxuICAgKiBAcGFyYW0gZmllbGRcclxuICAgKiBAcGFyYW0gZXJyb3JNZXNzYWdlXHJcbiAgICovXHJcbiAgc2V0Q3JlZGl0Q2FyZE51bWJlclZhbGlkYXRpb246ICh2YWxpZGF0b3IsIGZpZWxkLCBlcnJvck1lc3NhZ2UpID0+IHtcclxuICAgIGlmIChmaWVsZCkge1xyXG4gICAgICB2YWxpZGF0b3IuYWRkKHtcclxuICAgICAgICBzZWxlY3RvcjogZmllbGQsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSB2YWwubGVuZ3RoICYmIGNyZWRpdGNhcmRzLmNhcmQuaXNWYWxpZChjcmVkaXRjYXJkcy5jYXJkLnBhcnNlKHZhbCkpO1xyXG5cclxuICAgICAgICAgIGNiKHJlc3VsdCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBlcnJvck1lc3NhZ2UsXHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH0sXHJcblxyXG4gIC8qKlxyXG4gICAqIFNldHMgdXAgYSB2YWxpZGF0aW9uIGZvciBleHBpcmF0aW9uIGRhdGVcclxuICAgKiBAcGFyYW0gdmFsaWRhdG9yXHJcbiAgICogQHBhcmFtIGZpZWxkXHJcbiAgICogQHBhcmFtIGVycm9yTWVzc2FnZVxyXG4gICAqL1xyXG4gIHNldEV4cGlyYXRpb25WYWxpZGF0aW9uOiAodmFsaWRhdG9yLCBmaWVsZCwgZXJyb3JNZXNzYWdlKSA9PiB7XHJcbiAgICBpZiAoZmllbGQpIHtcclxuICAgICAgdmFsaWRhdG9yLmFkZCh7XHJcbiAgICAgICAgc2VsZWN0b3I6IGZpZWxkLFxyXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xyXG4gICAgICAgICAgY29uc3QgZXhwaXJ5ID0gdmFsLnNwbGl0KFwiL1wiKTtcclxuICAgICAgICAgIGxldCByZXN1bHQgPSB2YWwubGVuZ3RoICYmIC9eKDBbMS05XXwxWzAtMl0pXFwvKFswLTldezJ9KSQvLnRlc3QodmFsKTtcclxuICAgICAgICAgIHJlc3VsdCA9XHJcbiAgICAgICAgICAgIHJlc3VsdCAmJlxyXG4gICAgICAgICAgICAhY3JlZGl0Y2FyZHMuZXhwaXJhdGlvbi5pc1Bhc3QoXHJcbiAgICAgICAgICAgICAgY3JlZGl0Y2FyZHMuZXhwaXJhdGlvbi5tb250aC5wYXJzZShleHBpcnlbMF0pLFxyXG4gICAgICAgICAgICAgIGNyZWRpdGNhcmRzLmV4cGlyYXRpb24ueWVhci5wYXJzZShleHBpcnlbMV0sIHRydWUpXHJcbiAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfSxcclxuXHJcbiAgLyoqXHJcbiAgICogU2V0cyB1cCBhIHZhbGlkYXRpb24gZm9yIG5hbWUgb24gY2FyZFxyXG4gICAqIEBwYXJhbSB2YWxpZGF0b3JcclxuICAgKiBAcGFyYW0gZmllbGRcclxuICAgKiBAcGFyYW0gZXJyb3JNZXNzYWdlXHJcbiAgICovXHJcbiAgc2V0TmFtZU9uQ2FyZFZhbGlkYXRpb246ICh2YWxpZGF0b3IsIGZpZWxkLCBlcnJvck1lc3NhZ2UpID0+IHtcclxuICAgIGlmIChmaWVsZCkge1xyXG4gICAgICB2YWxpZGF0b3IuYWRkKHtcclxuICAgICAgICBzZWxlY3RvcjogZmllbGQsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSAhIXZhbC5sZW5ndGg7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfSxcclxuXHJcbiAgLyoqXHJcbiAgICogU2V0cyB1cCBhIHZhbGlkYXRpb24gZm9yIGN2dlxyXG4gICAqIEBwYXJhbSB2YWxpZGF0b3JcclxuICAgKiBAcGFyYW0gZmllbGRcclxuICAgKiBAcGFyYW0gZXJyb3JNZXNzYWdlXHJcbiAgICogQHBhcmFtIHthbnl9IGNhcmRUeXBlIFRoZSBjcmVkaXQgY2FyZCBudW1iZXIgdHlwZVxyXG4gICAqL1xyXG4gIHNldEN2dlZhbGlkYXRpb246ICh2YWxpZGF0b3IsIGZpZWxkLCBlcnJvck1lc3NhZ2UsIGNhcmRUeXBlKSA9PiB7XHJcbiAgICBpZiAoZmllbGQpIHtcclxuICAgICAgdmFsaWRhdG9yLmFkZCh7XHJcbiAgICAgICAgc2VsZWN0b3I6IGZpZWxkLFxyXG4gICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xyXG4gICAgICAgICAgY29uc3QgdHlwZSA9IHR5cGVvZiBjYXJkVHlwZSA9PT0gXCJmdW5jdGlvblwiID8gY2FyZFR5cGUoKSA6IGNhcmRUeXBlO1xyXG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gdmFsLmxlbmd0aCAmJiBjcmVkaXRjYXJkcy5jdmMuaXNWYWxpZCh2YWwsIHR5cGUpO1xyXG5cclxuICAgICAgICAgIGNiKHJlc3VsdCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBlcnJvck1lc3NhZ2UsXHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH0sXHJcbn07XHJcbiIsImltcG9ydCB7IHNob3dBbGVydE1vZGFsIH0gZnJvbSBcIi4vbW9kYWxcIjtcclxuXHJcbmZ1bmN0aW9uIGRlY3JlbWVudENvdW50ZXIoY291bnRlciwgaXRlbSkge1xyXG4gIGNvbnN0IGluZGV4ID0gY291bnRlci5pbmRleE9mKGl0ZW0pO1xyXG5cclxuICBpZiAoaW5kZXggPiAtMSkge1xyXG4gICAgY291bnRlci5zcGxpY2UoaW5kZXgsIDEpO1xyXG4gIH1cclxufVxyXG5cclxuZnVuY3Rpb24gaW5jcmVtZW50Q291bnRlcihjb3VudGVyLCBpdGVtKSB7XHJcbiAgY291bnRlci5wdXNoKGl0ZW0pO1xyXG59XHJcblxyXG5mdW5jdGlvbiB1cGRhdGVDb3VudGVyTmF2KGNvdW50ZXIsICRsaW5rLCB1cmxzKSB7XHJcbiAgaWYgKGNvdW50ZXIubGVuZ3RoICE9PSAwKSB7XHJcbiAgICBpZiAoISRsaW5rLmlzKFwidmlzaWJsZVwiKSkge1xyXG4gICAgICAkbGluay5hZGRDbGFzcyhcInNob3dcIik7XHJcbiAgICB9XHJcbiAgICAkbGluay5hdHRyKFwiaHJlZlwiLCBgJHt1cmxzLmNvbXBhcmV9LyR7Y291bnRlci5qb2luKFwiL1wiKX1gKTtcclxuICAgICRsaW5rLmZpbmQoXCJzcGFuLmNvdW50UGlsbFwiKS5odG1sKGNvdW50ZXIubGVuZ3RoKTtcclxuICB9IGVsc2Uge1xyXG4gICAgJGxpbmsucmVtb3ZlQ2xhc3MoXCJzaG93XCIpO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gKHsgbm9Db21wYXJlTWVzc2FnZSwgdXJscyB9KSB7XHJcbiAgbGV0IGNvbXBhcmVDb3VudGVyID0gW107XHJcblxyXG4gIGNvbnN0ICRjb21wYXJlTGluayA9ICQoXCJhW2RhdGEtY29tcGFyZS1uYXZdXCIpO1xyXG5cclxuICAkKFwiYm9keVwiKS5vbihcImNvbXBhcmVSZXNldFwiLCAoKSA9PiB7XHJcbiAgICBjb25zdCAkY2hlY2tlZCA9ICQoXCJib2R5XCIpLmZpbmQoJ2lucHV0W25hbWU9XCJwcm9kdWN0c1xcW1xcXVwiXTpjaGVja2VkJyk7XHJcblxyXG4gICAgY29tcGFyZUNvdW50ZXIgPSAkY2hlY2tlZC5sZW5ndGggPyAkY2hlY2tlZC5tYXAoKGluZGV4LCBlbGVtZW50KSA9PiBlbGVtZW50LnZhbHVlKS5nZXQoKSA6IFtdO1xyXG4gICAgdXBkYXRlQ291bnRlck5hdihjb21wYXJlQ291bnRlciwgJGNvbXBhcmVMaW5rLCB1cmxzKTtcclxuICB9KTtcclxuXHJcbiAgJChcImJvZHlcIikudHJpZ2dlckhhbmRsZXIoXCJjb21wYXJlUmVzZXRcIik7XHJcblxyXG4gICQoXCJib2R5XCIpLm9uKFwiY2xpY2tcIiwgXCJbZGF0YS1jb21wYXJlLWlkXVwiLCAoZXZlbnQpID0+IHtcclxuICAgIGNvbnN0IHByb2R1Y3QgPSBldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlO1xyXG4gICAgY29uc3QgJGNsaWNrZWRDb21wYXJlTGluayA9ICQoXCJhW2RhdGEtY29tcGFyZS1uYXZdXCIpO1xyXG5cclxuICAgIGlmIChldmVudC5jdXJyZW50VGFyZ2V0LmNoZWNrZWQpIHtcclxuICAgICAgaW5jcmVtZW50Q291bnRlcihjb21wYXJlQ291bnRlciwgcHJvZHVjdCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBkZWNyZW1lbnRDb3VudGVyKGNvbXBhcmVDb3VudGVyLCBwcm9kdWN0KTtcclxuICAgIH1cclxuXHJcbiAgICB1cGRhdGVDb3VudGVyTmF2KGNvbXBhcmVDb3VudGVyLCAkY2xpY2tlZENvbXBhcmVMaW5rLCB1cmxzKTtcclxuICB9KTtcclxuXHJcbiAgJChcImJvZHlcIikub24oXCJzdWJtaXRcIiwgXCJbZGF0YS1wcm9kdWN0LWNvbXBhcmVdXCIsIChldmVudCkgPT4ge1xyXG4gICAgY29uc3QgJHRoaXMgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xyXG4gICAgY29uc3QgcHJvZHVjdHNUb0NvbXBhcmUgPSAkdGhpcy5maW5kKCdpbnB1dFtuYW1lPVwicHJvZHVjdHNcXFtcXF1cIl06Y2hlY2tlZCcpO1xyXG5cclxuICAgIGlmIChwcm9kdWN0c1RvQ29tcGFyZS5sZW5ndGggPD0gMSkge1xyXG4gICAgICBzaG93QWxlcnRNb2RhbChub0NvbXBhcmVNZXNzYWdlKTtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgIH1cclxuICB9KTtcclxuXHJcbiAgJChcImJvZHlcIikub24oXCJjbGlja1wiLCBcImFbZGF0YS1jb21wYXJlLW5hdl1cIiwgKCkgPT4ge1xyXG4gICAgY29uc3QgJGNsaWNrZWRDaGVja2VkSW5wdXQgPSAkKFwiYm9keVwiKS5maW5kKCdpbnB1dFtuYW1lPVwicHJvZHVjdHNcXFtcXF1cIl06Y2hlY2tlZCcpO1xyXG5cclxuICAgIGlmICgkY2xpY2tlZENoZWNrZWRJbnB1dC5sZW5ndGggPD0gMSkge1xyXG4gICAgICBzaG93QWxlcnRNb2RhbChub0NvbXBhcmVNZXNzYWdlKTtcclxuICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgfVxyXG4gIH0pO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJQYWdlTWFuYWdlciIsIm5vZCIsIldpc2hsaXN0IiwidmFsaWRhdGlvbiIsInN0YXRlQ291bnRyeSIsImNsYXNzaWZ5Rm9ybSIsIlZhbGlkYXRvcnMiLCJhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIiwiaW5zZXJ0U3RhdGVIaWRkZW5GaWVsZCIsImNyZWF0ZVBhc3N3b3JkVmFsaWRhdGlvbkVycm9yVGV4dE9iamVjdCIsImNyZWF0ZVRyYW5zbGF0aW9uRGljdGlvbmFyeSIsImNyZWRpdENhcmRUeXBlIiwic3RvcmVJbnN0cnVtZW50IiwiQ0NWYWxpZGF0b3JzIiwiRm9ybWF0dGVycyIsIkNDRm9ybWF0dGVycyIsInN3YWwiLCJjb21wYXJlUHJvZHVjdHMiLCJBY2NvdW50IiwiX1BhZ2VNYW5hZ2VyIiwiY29udGV4dCIsIl90aGlzIiwiY2FsbCIsInZhbGlkYXRpb25EaWN0aW9uYXJ5IiwiJHN0YXRlIiwiJCIsIiRib2R5IiwiX2luaGVyaXRzTG9vc2UiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJvblJlYWR5IiwiJGVkaXRBY2NvdW50Rm9ybSIsIiRhZGRyZXNzRm9ybSIsIiRpbmJveEZvcm0iLCIkYWNjb3VudFJldHVybkZvcm0iLCIkcGF5bWVudE1ldGhvZEZvcm0iLCIkcmVvcmRlckZvcm0iLCIkaW52b2ljZUJ1dHRvbiIsInBhc3N3b3JkUmVxdWlyZW1lbnRzIiwibG9hZCIsImxlbmd0aCIsInJlZ2lzdGVyRWRpdEFjY291bnRWYWxpZGF0aW9uIiwiaXMiLCJvbiIsImxlZnQiLCJ3aW5kb3ciLCJzY3JlZW4iLCJhdmFpbFdpZHRoIiwidG9wIiwiYXZhaWxIZWlnaHQiLCJ1cmwiLCJkYXRhIiwib3BlbiIsImluaXRBZGRyZXNzRm9ybVZhbGlkYXRpb24iLCJyZWdpc3RlckluYm94VmFsaWRhdGlvbiIsImluaXRBY2NvdW50UmV0dXJuRm9ybVZhbGlkYXRpb24iLCJpbml0UGF5bWVudE1ldGhvZEZvcm1WYWxpZGF0aW9uIiwiaW5pdFJlb3JkZXJGb3JtIiwiYmluZERlbGV0ZUFkZHJlc3MiLCJiaW5kRGVsZXRlUGF5bWVudE1ldGhvZCIsImV2ZW50IiwibWVzc2FnZSIsImN1cnJlbnRUYXJnZXQiLCJjb25maXJtIiwicHJldmVudERlZmF1bHQiLCJfdGhpczIiLCIkcHJvZHVjdFJlb3JkZXJDaGVja2JveGVzIiwic3VibWl0Rm9ybSIsImZpbmQiLCJyZW1vdmUiLCJlYWNoIiwiaW5kZXgiLCJwcm9kdWN0Q2hlY2tib3giLCJwcm9kdWN0SWQiLCJ2YWwiLCIkaW5wdXQiLCJ0eXBlIiwibmFtZSIsInZhbHVlIiwiYXBwZW5kIiwiZmlyZSIsInRleHQiLCJzZWxlY3RJdGVtIiwiaWNvbiIsIl90aGlzMyIsInZhbGlkYXRpb25Nb2RlbCIsInN0YXRlU2VsZWN0b3IiLCIkc3RhdGVFbGVtZW50IiwiYWRkcmVzc1ZhbGlkYXRvciIsInN1Ym1pdCIsInRhcCIsImFkZCIsIiRsYXN0IiwiZXJyIiwiZmllbGQiLCJFcnJvciIsIiRmaWVsZCIsImdldFN0YXR1cyIsInNldFN0YXRlQ291bnRyeVZhbGlkYXRpb24iLCJmaWVsZF9ub3RfYmxhbmsiLCJjbGVhblVwU3RhdGVWYWxpZGF0aW9uIiwicGVyZm9ybUNoZWNrIiwiYXJlQWxsIiwiZXJyb3JNZXNzYWdlIiwiZm9ybVN1Ym1pdCIsImkiLCJlbGUiLCJwYXJzZUludCIsIl90aGlzNCIsImF0dHIiLCJmaXJzdE5hbWVMYWJlbCIsImxhc3ROYW1lTGFiZWwiLCJjb21wYW55TGFiZWwiLCJwaG9uZUxhYmVsIiwiYWRkcmVzczFMYWJlbCIsImFkZHJlc3MyTGFiZWwiLCJjaXR5TGFiZWwiLCJjb3VudHJ5TGFiZWwiLCJjaG9vc2VDb3VudHJ5TGFiZWwiLCJzdGF0ZUxhYmVsIiwicG9zdGFsQ29kZUxhYmVsIiwicGF5bWVudE1ldGhvZFNlbGVjdG9yIiwicGF5bWVudE1ldGhvZFZhbGlkYXRvciIsImNhcmRUeXBlIiwiX3JlZiIsInRhcmdldCIsInNpYmxpbmdzIiwiY3NzIiwic2V0Q3JlZGl0Q2FyZE51bWJlclZhbGlkYXRpb24iLCJjcmVkaXRDYXJkTnVtYmVyIiwic2V0RXhwaXJhdGlvblZhbGlkYXRpb24iLCJleHBpcmF0aW9uIiwic2V0TmFtZU9uQ2FyZFZhbGlkYXRpb24iLCJuYW1lT25DYXJkIiwic2V0Q3Z2VmFsaWRhdGlvbiIsImN2diIsInNldENyZWRpdENhcmROdW1iZXJGb3JtYXQiLCJzZXRFeHBpcmF0aW9uRm9ybWF0IiwiX3JlZHVjZSIsInNlcmlhbGl6ZUFycmF5Iiwib2JqIiwiaXRlbSIsInJlZk9iaiIsImNvdW50cnkiLCJfZmluZCIsImNvdW50cmllcyIsIl9yZWYyIiwic3RhdGUiLCJzdGF0ZXMiLCJfcmVmMyIsImNvdW50cnlfY29kZSIsImNvZGUiLCJzdGF0ZV9vcl9wcm92aW5jZV9jb2RlIiwiZGVmYXVsdF9pbnN0cnVtZW50IiwibG9jYXRpb24iLCJocmVmIiwicGF5bWVudE1ldGhvZHNVcmwiLCJnZW5lcmljX2Vycm9yIiwiZm9ybUVkaXRTZWxlY3RvciIsImVkaXRWYWxpZGF0b3IiLCJlbWFpbFNlbGVjdG9yIiwiJGVtYWlsRWxlbWVudCIsInBhc3N3b3JkU2VsZWN0b3IiLCIkcGFzc3dvcmRFbGVtZW50IiwicGFzc3dvcmQyU2VsZWN0b3IiLCIkcGFzc3dvcmQyRWxlbWVudCIsImN1cnJlbnRQYXNzd29yZFNlbGVjdG9yIiwiJGN1cnJlbnRQYXNzd29yZCIsInNldEVtYWlsVmFsaWRhdGlvbiIsInZhbGlkX2VtYWlsIiwiX3RoaXMkdmFsaWRhdGlvbkRpY3RpIiwiZW50ZXJQYXNzd29yZCIsInBhc3N3b3JkIiwibWF0Y2hQYXNzd29yZCIsInBhc3N3b3JkX21hdGNoIiwiaW52YWxpZFBhc3N3b3JkIiwiaW52YWxpZF9wYXNzd29yZCIsInNldFBhc3N3b3JkVmFsaWRhdGlvbiIsInNlbGVjdG9yIiwidmFsaWRhdGUiLCJjYiIsInJlc3VsdCIsImN1cnJlbnRQYXNzd29yZCIsImZpcnN0TmFtZSIsImxhc3ROYW1lIiwiaW5ib3hWYWxpZGF0b3IiLCJOdW1iZXIiLCJlbnRlck9yZGVyTnVtIiwiZW50ZXJTdWJqZWN0IiwiZW50ZXJNZXNzYWdlIiwiZGVmYXVsdCIsImNyZWRpdGNhcmRzIiwib21pdE51bGxTdHJpbmciLCJrZXkiLCJjYXJkIiwicGFyc2UiLCJkb25lIiwiZmFpbCIsInBheW1lbnRzVXJsIiwic2hvcHBlcklkIiwic3RvcmVIYXNoIiwidmF1bHRUb2tlbiIsInByb3ZpZGVyX2lkIiwiY3VycmVuY3lfY29kZSIsImNyZWRpdF9jYXJkX251bWJlciIsIm5hbWVfb25fY2FyZCIsImFkZHJlc3MxIiwiYWRkcmVzczIiLCJjaXR5IiwicG9zdGFsX2NvZGUiLCJjb21wYW55IiwiZmlyc3RfbmFtZSIsImxhc3RfbmFtZSIsImVtYWlsIiwicGhvbmUiLCJleHBpcnkiLCJzcGxpdCIsImFqYXgiLCJkYXRhVHlwZSIsIm1ldGhvZCIsImNhY2hlIiwiaGVhZGVycyIsIkF1dGhvcml6YXRpb24iLCJBY2NlcHQiLCJKU09OIiwic3RyaW5naWZ5IiwiaW5zdHJ1bWVudCIsImNhcmRob2xkZXJfbmFtZSIsIm51bWJlciIsImV4cGlyeV9tb250aCIsIm1vbnRoIiwiZXhwaXJ5X3llYXIiLCJ5ZWFyIiwidmVyaWZpY2F0aW9uX3ZhbHVlIiwiYmlsbGluZ19hZGRyZXNzIiwicmVmVGFyZ2V0IiwiZm9ybWF0IiwiX3JlZjQiLCJ3aGljaCIsInRlc3QiLCJzbGljZSIsInJlcGxhY2UiLCJ2YWxpZGF0b3IiLCJpc1ZhbGlkIiwiaXNQYXN0IiwiY3ZjIiwic2hvd0FsZXJ0TW9kYWwiLCJkZWNyZW1lbnRDb3VudGVyIiwiY291bnRlciIsImluZGV4T2YiLCJzcGxpY2UiLCJpbmNyZW1lbnRDb3VudGVyIiwicHVzaCIsInVwZGF0ZUNvdW50ZXJOYXYiLCIkbGluayIsInVybHMiLCJhZGRDbGFzcyIsImNvbXBhcmUiLCJqb2luIiwiaHRtbCIsInJlbW92ZUNsYXNzIiwibm9Db21wYXJlTWVzc2FnZSIsImNvbXBhcmVDb3VudGVyIiwiJGNvbXBhcmVMaW5rIiwiJGNoZWNrZWQiLCJtYXAiLCJlbGVtZW50IiwiZ2V0IiwidHJpZ2dlckhhbmRsZXIiLCJwcm9kdWN0IiwiJGNsaWNrZWRDb21wYXJlTGluayIsImNoZWNrZWQiLCIkdGhpcyIsInByb2R1Y3RzVG9Db21wYXJlIiwiJGNsaWNrZWRDaGVja2VkSW5wdXQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==