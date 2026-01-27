"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_cart_js"],{

/***/ "./assets/js/theme/cart.js"
/*!*********************************!*\
  !*** ./assets/js/theme/cart.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Cart)
/* harmony export */ });
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/debounce */ "./node_modules/lodash/debounce.js");
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_debounce__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_bind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/bind */ "./node_modules/lodash/bind.js");
/* harmony import */ var lodash_bind__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bind__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _common_gift_certificate_validator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/gift-certificate-validator */ "./assets/js/theme/common/gift-certificate-validator.js");
/* harmony import */ var _common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./common/utils/translations-utils */ "./assets/js/theme/common/utils/translations-utils.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _cart_shipping_estimator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cart/shipping-estimator */ "./assets/js/theme/cart/shipping-estimator.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* harmony import */ var _common_cart_item_details__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./common/cart-item-details */ "./assets/js/theme/common/cart-item-details.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }








var Cart = /*#__PURE__*/function (_PageManager) {
  function Cart() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(Cart, _PageManager);
  var _proto = Cart.prototype;
  _proto.onReady = function onReady() {
    this.$modal = null;
    this.$cartPageContent = $("[data-cart]");
    this.$cartContent = $("[data-cart-content]");
    this.$cartMessages = $("[data-cart-status]");
    this.$cartTotals = $("[data-cart-totals]");
    this.$cartAdditionalCheckoutBtns = $("[data-cart-additional-checkout-buttons]");
    this.$overlay = $("[data-cart] .loadingOverlay").hide(); // TODO: temporary until roper pulls in his cart components
    this.$activeCartItemId = null;
    this.$activeCartItemBtnAction = null;
    this.setApplePaySupport();
    this.bindEvents();
  };
  _proto.setApplePaySupport = function setApplePaySupport() {
    if (window.ApplePaySession) {
      this.$cartPageContent.addClass("apple-pay-supported");
    }
  };
  _proto.cartUpdate = function cartUpdate($target) {
    var _this = this;
    var itemId = $target.data("cartItemid");
    this.$activeCartItemId = itemId;
    this.$activeCartItemBtnAction = $target.data("action");
    var $el = $("#qty-" + itemId);
    var oldQty = parseInt($el.val(), 10);
    var maxQty = parseInt($el.data("quantityMax"), 10);
    var minQty = parseInt($el.data("quantityMin"), 10);
    var minError = $el.data("quantityMinError");
    var maxError = $el.data("quantityMaxError");
    var newQty = $target.data("action") === "inc" ? oldQty + 1 : oldQty - 1;
    // Does not quality for min/max quantity
    if (newQty < minQty) {
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: minError,
        icon: "error"
      });
    } else if (maxQty > 0 && newQty > maxQty) {
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: maxError,
        icon: "error"
      });
    }
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemUpdate(itemId, newQty, function (err, response) {
      _this.$overlay.hide();
      if (response.data.status === "succeed") {
        // if the quantity is changed "1" from "0", we have to remove the row.
        var remove = newQty === 0;
        _this.refreshContent(remove);
      } else {
        $el.val(oldQty);
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join("\n"),
          icon: "error"
        });
      }
    });
  };
  _proto.cartUpdateQtyTextChange = function cartUpdateQtyTextChange($target, preVal) {
    var _this2 = this;
    if (preVal === void 0) {
      preVal = null;
    }
    var itemId = $target.data("cartItemid");
    var $el = $("#qty-" + itemId);
    var maxQty = parseInt($el.data("quantityMax"), 10);
    var minQty = parseInt($el.data("quantityMin"), 10);
    var oldQty = preVal !== null ? preVal : minQty;
    var minError = $el.data("quantityMinError");
    var maxError = $el.data("quantityMaxError");
    var newQty = parseInt(Number($el.val()), 10);
    var invalidEntry;

    // Does not quality for min/max quantity
    if (!newQty) {
      invalidEntry = $el.val();
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: this.context.invalidEntryMessage.replace("[ENTRY]", invalidEntry),
        icon: "error"
      });
    } else if (newQty < minQty) {
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: minError,
        icon: "error"
      });
    } else if (maxQty > 0 && newQty > maxQty) {
      $el.val(oldQty);
      return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: maxError,
        icon: "error"
      });
    }
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemUpdate(itemId, newQty, function (err, response) {
      _this2.$overlay.hide();
      if (response.data.status === "succeed") {
        // if the quantity is changed "1" from "0", we have to remove the row.
        var remove = newQty === 0;
        _this2.refreshContent(remove);
      } else {
        $el.val(oldQty);
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join("\n"),
          icon: "error"
        });
      }
    });
  };
  _proto.cartRemoveItem = function cartRemoveItem(itemId) {
    var _this3 = this;
    this.$overlay.show();
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.itemRemove(itemId, function (err, response) {
      if (response.data.status === "succeed") {
        _this3.refreshContent(true);
      } else {
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: response.data.errors.join("\n"),
          icon: "error"
        });
      }
    });
  };
  _proto.cartEditOptions = function cartEditOptions(itemId, productId) {
    var _this4 = this;
    var context = Object.assign({
      productForChangeId: productId
    }, this.context);
    var modal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.defaultModal)();
    if (this.$modal === null) {
      this.$modal = $("#modal");
    }
    var options = {
      template: "cart/modals/configure-product"
    };
    modal.open();
    this.$modal.find(".modal-content").addClass("hide-content");
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.productAttributes.configureInCart(itemId, options, function (err, response) {
      modal.updateContent(response.content);
      var optionChangeHandler = function optionChangeHandler() {
        var $productOptionsContainer = $("[data-product-attributes-wrapper]", _this4.$modal);
        var modalBodyReservedHeight = $productOptionsContainer.outerHeight();
        if ($productOptionsContainer.length && modalBodyReservedHeight) {
          $productOptionsContainer.css("height", modalBodyReservedHeight);
        }
      };
      if (_this4.$modal.hasClass("open")) {
        optionChangeHandler();
      } else {
        _this4.$modal.one(_global_modal__WEBPACK_IMPORTED_MODULE_7__.ModalEvents.opened, optionChangeHandler);
      }
      function onSubmit(_x) {
        return _onSubmit.apply(this, arguments);
      }
      function _onSubmit() {
        _onSubmit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(event) {
          var formData, _response, _t;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.p = _context.n) {
              case 0:
                event.preventDefault();
                formData = new FormData(event.target);
                _context.p = 1;
                _context.n = 2;
                return fetch("/api/storefront/carts", {
                  method: "POST",
                  body: formData,
                  headers: {
                    "X-Requested-With": "XMLHttpRequest"
                  }
                });
              case 2:
                _response = _context.v;
                if (_response.ok) {
                  _context.n = 3;
                  break;
                }
                throw new Error("Failed to add item");
              case 3:
                modal.close(); // Close the modal
                location.reload(); // Refresh cart content
                _context.n = 5;
                break;
              case 4:
                _context.p = 4;
                _t = _context.v;
                console.error("Error adding item:", _t);
              case 5:
                return _context.a(2);
            }
          }, _callee, null, [[1, 4]]);
        }));
        return _onSubmit.apply(this, arguments);
      }
      modalForm.addEventListener("submit", onSubmit);
      _this4.productDetails = new _common_cart_item_details__WEBPACK_IMPORTED_MODULE_9__["default"](_this4.$modal, context);
      _this4.bindGiftWrappingForm();
    });
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].hooks.on("product-option-change", function (event, currentTarget) {
      var $form = $(currentTarget).find("form");
      var $submit = $("input.button", $form);
      var $messageBox = $(".alertMessageBox");
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.productAttributes.optionChange(productId, $form.serialize(), function (err, result) {
        var data = result.data || {};
        if (err) {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            text: err,
            icon: "error"
          });
          return false;
        }
        if (data.purchasing_message) {
          $("p.alertBox-message", $messageBox).text(data.purchasing_message);
          $submit.prop("disabled", true);
          $messageBox.show();
        } else {
          $submit.prop("disabled", false);
          $messageBox.hide();
        }
        if (!data.purchasable || !data.instock) {
          $submit.prop("disabled", true);
        } else {
          $submit.prop("disabled", false);
        }
      });
    });
  };
  _proto.refreshContent = function refreshContent(remove) {
    var _this5 = this;
    var $cartItemsRows = $("[data-item-row]", this.$cartContent);
    var $cartPageTitle = $("[data-cart-page-title]");
    var options = {
      template: {
        content: "cart/content",
        totals: "cart/totals",
        pageTitle: "cart/page-title",
        statusMessages: "cart/status-messages",
        additionalCheckoutButtons: "cart/additional-checkout-buttons"
      }
    };
    this.$overlay.show();

    // Remove last item from cart? Reload
    if (remove && $cartItemsRows.length === 1) {
      return window.location.reload();
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.getContent(options, function (err, response) {
      _this5.$cartContent.html(response.content);
      _this5.$cartTotals.html(response.totals);
      _this5.$cartMessages.html(response.statusMessages);
      _this5.$cartAdditionalCheckoutBtns.html(response.additionalCheckoutButtons);
      $cartPageTitle.replaceWith(response.pageTitle);
      _this5.bindEvents();
      _this5.$overlay.hide();
      var quantity = $("[data-cart-quantity]", _this5.$cartContent).data("cartQuantity") || 0;
      $("body").trigger("cart-quantity-update", quantity);
      $("[data-cart-itemid='" + _this5.$activeCartItemId + "']", _this5.$cartContent).filter("[data-action='" + _this5.$activeCartItemBtnAction + "']").trigger("focus");
    });
  };
  _proto.bindCartEvents = function bindCartEvents() {
    var _this6 = this;
    var debounceTimeout = 400;
    var cartUpdate = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartUpdate, debounceTimeout), this);
    var cartUpdateQtyTextChange = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartUpdateQtyTextChange, debounceTimeout), this);
    var cartRemoveItem = lodash_bind__WEBPACK_IMPORTED_MODULE_1___default()(lodash_debounce__WEBPACK_IMPORTED_MODULE_0___default()(this.cartRemoveItem, debounceTimeout), this);
    var preVal;

    // cart update
    $("[data-cart-update]", this.$cartContent).on("click", function (event) {
      var $target = $(event.currentTarget);
      event.preventDefault();

      // update cart quantity
      cartUpdate($target);
    });

    // cart qty manually updates
    $(".cart-item-qty-input", this.$cartContent).on("focus", function onQtyFocus() {
      preVal = this.value;
    }).change(function (event) {
      var $target = $(event.currentTarget);
      event.preventDefault();

      // update cart quantity
      cartUpdateQtyTextChange($target, preVal);
    });
    $(".cart-remove", this.$cartContent).on("click", function (event) {
      var itemId = $(event.currentTarget).data("cartItemid");
      var string = $(event.currentTarget).data("confirmDelete");
      _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
        text: string,
        icon: "warning",
        showCancelButton: true,
        cancelButtonText: _this6.context.cancelButtonText
      }).then(function (result) {
        if (result.value) {
          // remove item from cart
          cartRemoveItem(itemId);
        }
      });
      event.preventDefault();
    });
    $("[data-item-edit]", this.$cartContent).on("click", function (event) {
      var itemId = $(event.currentTarget).data("itemEdit");
      var productId = $(event.currentTarget).data("productId");
      event.preventDefault();
      // edit item in cart
      _this6.cartEditOptions(itemId, productId);
    });
  };
  _proto.bindPromoCodeEvents = function bindPromoCodeEvents() {
    var _this7 = this;
    var $couponContainer = $(".coupon-code");
    var $couponForm = $(".coupon-form");
    var $codeInput = $('[name="couponcode"]', $couponForm);
    $(".coupon-code-add").on("click", function (event) {
      event.preventDefault();
      $(event.currentTarget).hide();
      $couponContainer.show();
      $(".coupon-code-cancel").show();
      $codeInput.trigger("focus");
    });
    $(".coupon-code-cancel").on("click", function (event) {
      event.preventDefault();
      $couponContainer.hide();
      $(".coupon-code-cancel").hide();
      $(".coupon-code-add").show();
    });
    $couponForm.on("submit", function (event) {
      var code = $codeInput.val();
      event.preventDefault();

      // Empty code
      if (!code) {
        return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: $codeInput.data("error"),
          icon: "error"
        });
      }
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.applyCode(code, function (err, response) {
        if (response.data.status === "success") {
          _this7.refreshContent();
        } else {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            html: response.data.errors.join("\n"),
            icon: "error"
          });
        }
      });
    });
  };
  _proto.bindGiftCertificateEvents = function bindGiftCertificateEvents() {
    var _this8 = this;
    var $certContainer = $(".gift-certificate-code");
    var $certForm = $(".cart-gift-certificate-form");
    var $certInput = $('[name="certcode"]', $certForm);
    $(".gift-certificate-add").on("click", function (event) {
      event.preventDefault();
      $(event.currentTarget).toggle();
      $certContainer.toggle();
      $(".gift-certificate-cancel").toggle();
    });
    $(".gift-certificate-cancel").on("click", function (event) {
      event.preventDefault();
      $certContainer.toggle();
      $(".gift-certificate-add").toggle();
      $(".gift-certificate-cancel").toggle();
    });
    $certForm.on("submit", function (event) {
      var code = $certInput.val();
      event.preventDefault();
      if (!(0,_common_gift_certificate_validator__WEBPACK_IMPORTED_MODULE_3__["default"])(code)) {
        var validationDictionary = (0,_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__.createTranslationDictionary)(_this8.context);
        return _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
          text: validationDictionary.invalid_gift_certificate,
          icon: "error"
        });
      }
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.applyGiftCertificate(code, function (err, resp) {
        if (resp.data.status === "success") {
          _this8.refreshContent();
        } else {
          _global_sweet_alert__WEBPACK_IMPORTED_MODULE_8__["default"].fire({
            html: resp.data.errors.join("\n"),
            icon: "error"
          });
        }
      });
    });
  };
  _proto.bindGiftWrappingEvents = function bindGiftWrappingEvents() {
    var _this9 = this;
    var modal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.defaultModal)();
    $("[data-item-giftwrap]").on("click", function (event) {
      var itemId = $(event.currentTarget).data("itemGiftwrap");
      var options = {
        template: "cart/modals/gift-wrapping-form"
      };
      event.preventDefault();
      modal.open();
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_5__["default"].api.cart.getItemGiftWrappingOptions(itemId, options, function (err, response) {
        modal.updateContent(response.content);
        _this9.bindGiftWrappingForm();
      });
    });
    $(".cart-item-option-remove").on("click", function () {
      window.confirm(_this9.context.giftWrappingRemoveMessage);
    });
  };
  _proto.bindGiftWrappingForm = function bindGiftWrappingForm() {
    $(".giftWrapping-select").on("change", function (event) {
      var $select = $(event.currentTarget);
      var id = $select.val();
      var index = $select.data("index");
      if (!id) {
        return;
      }
      var allowMessage = $select.find("option[value=" + id + "]").data("allowMessage");
      $(".giftWrapping-image-" + index).hide();
      $("#giftWrapping-image-" + index + "-" + id).show();
      if (allowMessage) {
        $("#giftWrapping-message-" + index).show();
      } else {
        $("#giftWrapping-message-" + index).hide();
      }
    });
    $(".giftWrapping-select").trigger("change");
    function toggleViews() {
      var value = $('input:radio[name ="giftwraptype"]:checked').val();
      var $singleForm = $(".giftWrapping-single");
      var $multiForm = $(".giftWrapping-multiple");
      if (value === "same") {
        $singleForm.show();
        $multiForm.hide();
      } else {
        $singleForm.hide();
        $multiForm.show();
      }
    }
    $('[name="giftwraptype"]').on("click", toggleViews);
    toggleViews();
  };
  _proto.bindEvents = function bindEvents() {
    this.bindCartEvents();
    this.bindPromoCodeEvents();
    this.bindGiftWrappingEvents();
    this.bindGiftCertificateEvents();

    // initiate shipping estimator module
    var shippingErrorMessages = {
      country: this.context.shippingCountryErrorMessage,
      province: this.context.shippingProvinceErrorMessage
    };
    this.shippingEstimator = new _cart_shipping_estimator__WEBPACK_IMPORTED_MODULE_6__["default"]($("[data-shipping-estimator]"), shippingErrorMessages);
  };
  return Cart;
}(_page_manager__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/theme/cart/shipping-estimator.js"
/*!****************************************************!*\
  !*** ./assets/js/theme/cart/shipping-estimator.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ShippingEstimator)
/* harmony export */ });
/* harmony import */ var _common_state_country__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common/state-country */ "./assets/js/theme/common/state-country.js");
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _common_collapsible__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _global_sweet_alert__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../global/sweet-alert */ "./assets/js/theme/global/sweet-alert.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");






var ShippingEstimator = /*#__PURE__*/function () {
  function ShippingEstimator($element, shippingErrorMessages) {
    this.$element = $element;
    this.$state = $('[data-field-type="State"]', this.$element);
    this.isEstimatorFormOpened = false;
    this.shippingErrorMessages = shippingErrorMessages;
    this.initFormValidation();
    this.bindStateCountryChange();
    this.bindEstimatorEvents();
  }
  var _proto = ShippingEstimator.prototype;
  _proto.initFormValidation = function initFormValidation() {
    var _this = this;
    var shippingEstimatorAlert = $(".shipping-quotes");
    this.shippingEstimator = "form[data-shipping-estimator]";
    this.shippingValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_1__["default"])({
      submit: this.shippingEstimator + " .shipping-estimate-submit",
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.announceInputErrorMessage
    });
    $(".shipping-estimate-submit", this.$element).on("click", function (event) {
      // estimator error messages are being injected in html as a result
      // of user submit; clearing and adding role on submit provides
      // regular announcement of these error messages
      if (shippingEstimatorAlert.attr("role")) {
        shippingEstimatorAlert.removeAttr("role");
      }
      shippingEstimatorAlert.attr("role", "alert");
      // When switching between countries, the state/region is dynamic
      // Only perform a check for all fields when country has a value
      // Otherwise areAll('valid') will check country for validity
      if ($(_this.shippingEstimator + " select[name=\"shipping-country\"]").val()) {
        _this.shippingValidator.performCheck();
      }
      if (_this.shippingValidator.areAll("valid")) {
        return;
      }
      event.preventDefault();
    });
    this.bindValidation();
    this.bindStateValidation();
    this.bindUPSRates();
  };
  _proto.bindValidation = function bindValidation() {
    this.shippingValidator.add([{
      selector: this.shippingEstimator + " select[name=\"shipping-country\"]",
      validate: function validate(cb, val) {
        var countryId = Number(val);
        var result = countryId !== 0 && !Number.isNaN(countryId);
        cb(result);
      },
      errorMessage: this.shippingErrorMessages.country
    }]);
  };
  _proto.bindStateValidation = function bindStateValidation() {
    var _this2 = this;
    this.shippingValidator.add([{
      selector: $(this.shippingEstimator + " select[name=\"shipping-state\"]"),
      validate: function validate(cb) {
        var result;
        var $ele = $(_this2.shippingEstimator + " select[name=\"shipping-state\"]");
        if ($ele.length) {
          var eleVal = $ele.val();
          result = eleVal && eleVal.length && eleVal !== "State/province";
        }
        cb(result);
      },
      errorMessage: this.shippingErrorMessages.province
    }]);
  }

  /**
   * Toggle between default shipping and ups shipping rates
   */;
  _proto.bindUPSRates = function bindUPSRates() {
    var UPSRateToggle = ".estimator-form-toggleUPSRate";
    $("body").on("click", UPSRateToggle, function (event) {
      var $estimatorFormUps = $(".estimator-form--ups");
      var $estimatorFormDefault = $(".estimator-form--default");
      event.preventDefault();
      $estimatorFormUps.toggleClass("u-hiddenVisually");
      $estimatorFormDefault.toggleClass("u-hiddenVisually");
    });
  };
  _proto.bindStateCountryChange = function bindStateCountryChange() {
    var _this3 = this;
    var $last;

    // Requests the states for a country with AJAX
    (0,_common_state_country__WEBPACK_IMPORTED_MODULE_0__["default"])(this.$state, this.context, {
      useIdForStates: true
    }, function (err, field) {
      if (err) {
        _global_sweet_alert__WEBPACK_IMPORTED_MODULE_5__["default"].fire({
          text: err,
          icon: "error"
        });
        throw new Error(err);
      }
      var $field = $(field);
      if (_this3.shippingValidator.getStatus(_this3.$state) !== "undefined") {
        _this3.shippingValidator.remove(_this3.$state);
      }
      if ($last) {
        _this3.shippingValidator.remove($last);
      }
      if ($field.is("select")) {
        $last = field;
        _this3.bindStateValidation();
      } else {
        $field.attr("placeholder", "State/province");
        _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.Validators.cleanUpStateValidation(field);
      }

      // When you change a country, you swap the state/province between an input and a select dropdown
      // Not all countries require the province to be filled
      // We have to remove this class when we swap since nod validation doesn't cleanup for us
      $(_this3.shippingEstimator).find(".form-field--success").removeClass("form-field--success");
    });
  };
  _proto.toggleEstimatorFormState = function toggleEstimatorFormState(toggleButton, buttonSelector, $toggleContainer) {
    var changeAttributesOnToggle = function changeAttributesOnToggle(selectorToActivate) {
      $(toggleButton).attr("aria-labelledby", selectorToActivate);
      $(buttonSelector).text($("#" + selectorToActivate).text());
    };
    if (!this.isEstimatorFormOpened) {
      changeAttributesOnToggle("estimator-close");
      $toggleContainer.removeClass("u-hidden");
    } else {
      changeAttributesOnToggle("estimator-add");
      $toggleContainer.addClass("u-hidden");
    }
    this.isEstimatorFormOpened = !this.isEstimatorFormOpened;
  };
  _proto.bindEstimatorEvents = function bindEstimatorEvents() {
    var _this4 = this;
    var $estimatorContainer = $(".shipping-estimator");
    var $estimatorForm = $(".estimator-form");
    (0,_common_collapsible__WEBPACK_IMPORTED_MODULE_4__["default"])();
    $estimatorForm.on("submit", function (event) {
      var params = {
        country_id: $('[name="shipping-country"]', $estimatorForm).val(),
        state_id: $('[name="shipping-state"]', $estimatorForm).val(),
        city: $('[name="shipping-city"]', $estimatorForm).val(),
        zip_code: $('[name="shipping-zip"]', $estimatorForm).val()
      };
      event.preventDefault();
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.getShippingQuotes(params, "cart/shipping-quotes", function (err, response) {
        $(".shipping-quotes").html(response.content);

        // bind the select button
        $(".select-shipping-quote").on("click", function (clickEvent) {
          var quoteId = $(".shipping-quote:checked").val();
          clickEvent.preventDefault();
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.submitShippingQuote(quoteId, function () {
            window.location.reload();
          });
        });
      });
    });
    $(".shipping-estimate-show").on("click", function (event) {
      event.preventDefault();
      _this4.toggleEstimatorFormState(event.currentTarget, ".shipping-estimate-show__btn-name", $estimatorContainer);
    });
  };
  return ShippingEstimator;
}();


/***/ },

/***/ "./assets/js/theme/common/cart-item-details.js"
/*!*****************************************************!*\
  !*** ./assets/js/theme/common/cart-item-details.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CartItemDetails)
/* harmony export */ });
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _product_details_base__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./product-details-base */ "./assets/js/theme/common/product-details-base.js");
/* harmony import */ var _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/ie-helpers */ "./assets/js/theme/common/utils/ie-helpers.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }



var CartItemDetails = /*#__PURE__*/function (_ProductDetailsBase) {
  function CartItemDetails($scope, context, productAttributesData) {
    var _$productOptionsEleme;
    var _this;
    if (productAttributesData === void 0) {
      productAttributesData = {};
    }
    _this = _ProductDetailsBase.call(this, $scope, context) || this;
    var $form = $("#CartEditProductFieldsForm", _this.$scope);
    var $productOptionsElement = $("[data-product-attributes-wrapper]", $form);
    var hasOptions = (_$productOptionsEleme = $productOptionsElement.html()) == null ? void 0 : _$productOptionsEleme.trim().length;
    var hasDefaultOptions = $productOptionsElement.find("[data-default]").length;
    $productOptionsElement.on("change", function () {
      _this.setProductVariant();
    });
    var optionChangeCallback = _product_details_base__WEBPACK_IMPORTED_MODULE_2__.optionChangeDecorator.call(_this, hasDefaultOptions);

    // Update product attributes. Also update the initial view in case items are oos
    // or have default variant properties that change the view
    if ((lodash_isEmpty__WEBPACK_IMPORTED_MODULE_0___default()(productAttributesData) || hasDefaultOptions) && hasOptions) {
      var productId = _this.context.productForChangeId;
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.productAttributes.optionChange(productId, $form.serialize(), "products/bulk-discount-rates", optionChangeCallback);
    } else {
      _this.updateProductAttributes(productAttributesData);
    }
    return _this;
  }
  _inheritsLoose(CartItemDetails, _ProductDetailsBase);
  var _proto = CartItemDetails.prototype;
  _proto.setProductVariant = function setProductVariant() {
    var unsatisfiedRequiredFields = [];
    var options = [];
    $.each($("[data-product-attribute]"), function (index, value) {
      var optionLabel = value.children[0].innerText;
      var optionTitle = optionLabel.split(":")[0].trim();
      var required = optionLabel.toLowerCase().includes("required");
      var type = value.getAttribute("data-product-attribute");
      if ((type === "input-file" || type === "input-text" || type === "input-number") && value.querySelector("input").value === "" && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === "textarea" && value.querySelector("textarea").value === "" && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === "date") {
        var isSatisfied = Array.from(value.querySelectorAll("select")).every(function (select) {
          return select.selectedIndex !== 0;
        });
        if (isSatisfied) {
          var dateString = Array.from(value.querySelectorAll("select")).map(function (x) {
            return x.value;
          }).join("-");
          options.push(optionTitle + ":" + dateString);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === "set-select") {
        var select = value.querySelector("select");
        var selectedIndex = select.selectedIndex;
        if (selectedIndex !== 0) {
          options.push(optionTitle + ":" + select.options[selectedIndex].innerText);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === "set-rectangle" || type === "set-radio" || type === "swatch" || type === "input-checkbox" || type === "product-list") {
        var checked = value.querySelector(":checked");
        if (checked) {
          var getSelectedOptionLabel = function getSelectedOptionLabel() {
            var productVariantslist = (0,_utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.convertIntoArray)(value.children);
            var matchLabelForCheckedInput = function matchLabelForCheckedInput(inpt) {
              return inpt.dataset.productAttributeValue === checked.value;
            };
            return productVariantslist.filter(matchLabelForCheckedInput)[0];
          };
          if (type === "set-rectangle" || type === "set-radio" || type === "product-list") {
            var label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.isBrowserIE ? getSelectedOptionLabel().innerText.trim() : checked.labels[0].innerText;
            if (label) {
              options.push(optionTitle + ":" + label);
            }
          }
          if (type === "swatch") {
            var _label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_3__.isBrowserIE ? getSelectedOptionLabel().children[0] : checked.labels[0].children[0];
            if (_label) {
              options.push(optionTitle + ":" + _label.title);
            }
          }
          if (type === "input-checkbox") {
            options.push(optionTitle + ":Yes");
          }
          return;
        }
        if (type === "input-checkbox") {
          options.push(optionTitle + ":No");
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
    });
    var productVariant = unsatisfiedRequiredFields.length === 0 ? options.sort().join(", ") : "unsatisfied";
    var view = $(".modal-header-title");
    if (productVariant) {
      productVariant = productVariant === "unsatisfied" ? "" : productVariant;
      if (view.attr("data-event-type")) {
        view.attr("data-product-variant", productVariant);
      } else {
        var productName = view.html().match(/'(.*?)'/)[1];
        var card = $("[data-name=\"" + productName + "\"]");
        card.attr("data-product-variant", productVariant);
      }
    }
  }

  /**
   * Hide or mark as unavailable out of stock attributes if enabled
   * @param  {Object} data Product attribute data
   */;
  _proto.updateProductAttributes = function updateProductAttributes(data) {
    _ProductDetailsBase.prototype.updateProductAttributes.call(this, data);
    this.$scope.find(".modal-content").removeClass("hide-content");
  };
  return CartItemDetails;
}(_product_details_base__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/theme/common/gift-certificate-validator.js"
/*!**************************************************************!*\
  !*** ./assets/js/theme/common/gift-certificate-validator.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(cert) {
  if (typeof cert !== "string" || cert.length === 0) {
    return false;
  }

  // Add any custom gift certificate validation logic here
  return true;
}

/***/ },

/***/ "./assets/js/theme/common/state-country.js"
/*!*************************************************!*\
  !*** ./assets/js/theme/common/state-country.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_each__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/each */ "./node_modules/lodash/each.js");
/* harmony import */ var lodash_each__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_each__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_transform__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash/transform */ "./node_modules/lodash/transform.js");
/* harmony import */ var lodash_transform__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_transform__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _utils_form_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../global/modal */ "./assets/js/theme/global/modal.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");







/**
 * If there are no options from bcapp, a text field will be sent. This will create a select element to hold options after the remote request.
 * @returns {jQuery|HTMLElement}
 */
function makeStateRequired(stateElement, context) {
  var attrs = lodash_transform__WEBPACK_IMPORTED_MODULE_2___default()(stateElement.prop("attributes"), function (result, item) {
    var ret = result;
    ret[item.name] = item.value;
    return ret;
  });
  var replacementAttributes = {
    id: attrs.id,
    "data-label": attrs["data-label"],
    "class": "form-select",
    name: attrs.name,
    "data-field-type": attrs["data-field-type"]
  };
  stateElement.replaceWith($("<select></select>", replacementAttributes));
  var $newElement = $('[data-field-type="State"]');
  var $hiddenInput = $('[name*="FormFieldIsText"]');
  if ($hiddenInput.length !== 0) {
    $hiddenInput.remove();
  }
  if ($newElement.prev().find("small").length === 0) {
    // String is injected from localizer
    $newElement.prev().append("<small>" + context.required + "</small>");
  } else {
    $newElement.prev().find("small").show();
  }
  return $newElement;
}

/**
 * If a country with states is the default, a select will be sent,
 * In this case we need to be able to switch to an input field and hide the required field
 */
function makeStateOptional(stateElement) {
  var attrs = lodash_transform__WEBPACK_IMPORTED_MODULE_2___default()(stateElement.prop("attributes"), function (result, item) {
    var ret = result;
    ret[item.name] = item.value;
    return ret;
  });
  var replacementAttributes = {
    type: "text",
    id: attrs.id,
    "data-label": attrs["data-label"],
    "class": "form-input",
    name: attrs.name,
    "data-field-type": attrs["data-field-type"]
  };
  stateElement.replaceWith($("<input />", replacementAttributes));
  var $newElement = $('[data-field-type="State"]');
  if ($newElement.length !== 0) {
    (0,_utils_form_utils__WEBPACK_IMPORTED_MODULE_4__.insertStateHiddenField)($newElement);
    $newElement.prev().find("small").hide();
  }
  return $newElement;
}

/**
 * Adds the array of options from the remote request to the newly created select box.
 * @param {Object} statesArray
 * @param {jQuery} $selectElement
 * @param {Object} options
 */
function addOptions(statesArray, $selectElement, options) {
  var container = [];
  container.push("<option value=\"\">" + statesArray.prefix + "</option>");
  if (!lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()($selectElement)) {
    lodash_each__WEBPACK_IMPORTED_MODULE_0___default()(statesArray.states, function (stateObj) {
      if (options.useIdForStates) {
        container.push("<option value=\"" + stateObj.id + "\">" + stateObj.name + "</option>");
      } else {
        container.push("<option value=\"" + stateObj.name + "\">" + (stateObj.label ? stateObj.label : stateObj.name) + "</option>");
      }
    });
    $selectElement.html(container.join(" "));
  }
}

/**
 *
 * @param {jQuery} stateElement
 * @param {Object} context
 * @param {Object} options
 * @param {Function} callback
 */
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(stateElement, context, options, callback) {
  if (context === void 0) {
    context = {};
  }
  /**
   * Backwards compatible for three parameters instead of four
   *
   * Available options:
   *
   * useIdForStates {Bool} - Generates states dropdown using id for values instead of strings
   */
  if (typeof options === "function") {
    /* eslint-disable no-param-reassign */
    callback = options;
    options = {};
    /* eslint-enable no-param-reassign */
  }
  $('select[data-field-type="Country"]').on("change", function (event) {
    var countryName = $(event.currentTarget).val();
    if (countryName === "") {
      return;
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__["default"].api.country.getByName(countryName, function (err, response) {
      if (err) {
        (0,_global_modal__WEBPACK_IMPORTED_MODULE_5__.showAlertModal)(context.state_error);
        return callback(err);
      }
      var $currentInput = $('[data-field-type="State"]');
      if (!lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()(response.data.states)) {
        // The element may have been replaced with a select, reselect it
        var $selectElement = makeStateRequired($currentInput, context);
        addOptions(response.data, $selectElement, options);
        callback(null, $selectElement);
      } else {
        var newElement = makeStateOptional($currentInput, context);
        callback(null, newElement);
      }
    });
  });
}

/***/ },

/***/ "./assets/js/theme/common/utils/translations-utils.js"
/*!************************************************************!*\
  !*** ./assets/js/theme/common/utils/translations-utils.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createTranslationDictionary: () => (/* binding */ createTranslationDictionary)
/* harmony export */ });
var TRANSLATIONS = "translations";
var isTranslationDictionaryNotEmpty = function isTranslationDictionaryNotEmpty(dictionary) {
  return !!Object.keys(dictionary[TRANSLATIONS]).length;
};
var chooseActiveDictionary = function chooseActiveDictionary() {
  for (var i = 0; i < arguments.length; i++) {
    var dictionary = JSON.parse(i < 0 || arguments.length <= i ? undefined : arguments[i]);
    if (isTranslationDictionaryNotEmpty(dictionary)) {
      return dictionary;
    }
  }
};

/**
 * defines Translation Dictionary to use
 * @param context provides access to 3 validation JSONs from en.json:
 * validation_messages, validation_fallback_messages and default_messages
 * @returns {Object}
 */
var createTranslationDictionary = function createTranslationDictionary(context) {
  var validationDictionaryJSON = context.validationDictionaryJSON,
    validationFallbackDictionaryJSON = context.validationFallbackDictionaryJSON,
    validationDefaultDictionaryJSON = context.validationDefaultDictionaryJSON;
  var activeDictionary = chooseActiveDictionary(validationDictionaryJSON, validationFallbackDictionaryJSON, validationDefaultDictionaryJSON);
  var localizations = Object.values(activeDictionary[TRANSLATIONS]);
  var translationKeys = Object.keys(activeDictionary[TRANSLATIONS]).map(function (key) {
    return key.split(".").pop();
  });
  return translationKeys.reduce(function (acc, key, i) {
    acc[key] = localizations[i];
    return acc;
  }, {});
};

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jYXJ0X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEsR0FBQVIsQ0FBQSxFQUFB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QztFQUNuRSxJQUFNYyxlQUFlLEdBQUd6WSxNQUFNLENBQUM4WCxJQUFJLENBQUNRLGdCQUFnQixDQUFDWCxZQUFZLENBQUMsQ0FBQyxDQUFDaEQsR0FBRyxDQUFDLFVBQUMrRCxHQUFHO0lBQUEsT0FDMUVBLEdBQUcsQ0FBQy9FLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQ2dGLEdBQUcsQ0FBQyxDQUFDO0VBQUEsQ0FDdEIsQ0FBQztFQUVELE9BQU9GLGVBQWUsQ0FBQ0csTUFBTSxDQUFDLFVBQUNDLEdBQUcsRUFBRUgsR0FBRyxFQUFFL1ksQ0FBQyxFQUFLO0lBQzdDa1osR0FBRyxDQUFDSCxHQUFHLENBQUMsR0FBR0gsYUFBYSxDQUFDNVksQ0FBQyxDQUFDO0lBQzNCLE9BQU9rWixHQUFHO0VBQ1osQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0FBQ1IsQ0FBQyxDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvY2FydC5qcyIsIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jYXJ0L3NoaXBwaW5nLWVzdGltYXRvci5qcyIsIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vY2FydC1pdGVtLWRldGFpbHMuanMiLCJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL2dpZnQtY2VydGlmaWNhdGUtdmFsaWRhdG9yLmpzIiwid2VicGFjazovL2xvbmVzdGFyLXZhdWx0Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi9zdGF0ZS1jb3VudHJ5LmpzIiwid2VicGFjazovL2xvbmVzdGFyLXZhdWx0Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy90cmFuc2xhdGlvbnMtdXRpbHMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gXCIuL3BhZ2UtbWFuYWdlclwiO1xyXG5pbXBvcnQgeyBiaW5kLCBkZWJvdW5jZSB9IGZyb20gXCJsb2Rhc2hcIjtcclxuaW1wb3J0IGNoZWNrSXNHaWZ0Q2VydFZhbGlkIGZyb20gXCIuL2NvbW1vbi9naWZ0LWNlcnRpZmljYXRlLXZhbGlkYXRvclwiO1xyXG5pbXBvcnQgeyBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkgfSBmcm9tIFwiLi9jb21tb24vdXRpbHMvdHJhbnNsYXRpb25zLXV0aWxzXCI7XHJcbmltcG9ydCB1dGlscyBmcm9tIFwiQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHNcIjtcclxuaW1wb3J0IFNoaXBwaW5nRXN0aW1hdG9yIGZyb20gXCIuL2NhcnQvc2hpcHBpbmctZXN0aW1hdG9yXCI7XHJcbmltcG9ydCB7IGRlZmF1bHRNb2RhbCwgTW9kYWxFdmVudHMgfSBmcm9tIFwiLi9nbG9iYWwvbW9kYWxcIjtcclxuaW1wb3J0IHN3YWwgZnJvbSBcIi4vZ2xvYmFsL3N3ZWV0LWFsZXJ0XCI7XHJcbmltcG9ydCBDYXJ0SXRlbURldGFpbHMgZnJvbSBcIi4vY29tbW9uL2NhcnQtaXRlbS1kZXRhaWxzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDYXJ0IGV4dGVuZHMgUGFnZU1hbmFnZXIge1xyXG4gIG9uUmVhZHkoKSB7XHJcbiAgICB0aGlzLiRtb2RhbCA9IG51bGw7XHJcbiAgICB0aGlzLiRjYXJ0UGFnZUNvbnRlbnQgPSAkKFwiW2RhdGEtY2FydF1cIik7XHJcbiAgICB0aGlzLiRjYXJ0Q29udGVudCA9ICQoXCJbZGF0YS1jYXJ0LWNvbnRlbnRdXCIpO1xyXG4gICAgdGhpcy4kY2FydE1lc3NhZ2VzID0gJChcIltkYXRhLWNhcnQtc3RhdHVzXVwiKTtcclxuICAgIHRoaXMuJGNhcnRUb3RhbHMgPSAkKFwiW2RhdGEtY2FydC10b3RhbHNdXCIpO1xyXG4gICAgdGhpcy4kY2FydEFkZGl0aW9uYWxDaGVja291dEJ0bnMgPSAkKFwiW2RhdGEtY2FydC1hZGRpdGlvbmFsLWNoZWNrb3V0LWJ1dHRvbnNdXCIpO1xyXG4gICAgdGhpcy4kb3ZlcmxheSA9ICQoXCJbZGF0YS1jYXJ0XSAubG9hZGluZ092ZXJsYXlcIikuaGlkZSgpOyAvLyBUT0RPOiB0ZW1wb3JhcnkgdW50aWwgcm9wZXIgcHVsbHMgaW4gaGlzIGNhcnQgY29tcG9uZW50c1xyXG4gICAgdGhpcy4kYWN0aXZlQ2FydEl0ZW1JZCA9IG51bGw7XHJcbiAgICB0aGlzLiRhY3RpdmVDYXJ0SXRlbUJ0bkFjdGlvbiA9IG51bGw7XHJcblxyXG4gICAgdGhpcy5zZXRBcHBsZVBheVN1cHBvcnQoKTtcclxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xyXG4gIH1cclxuXHJcbiAgc2V0QXBwbGVQYXlTdXBwb3J0KCkge1xyXG4gICAgaWYgKHdpbmRvdy5BcHBsZVBheVNlc3Npb24pIHtcclxuICAgICAgdGhpcy4kY2FydFBhZ2VDb250ZW50LmFkZENsYXNzKFwiYXBwbGUtcGF5LXN1cHBvcnRlZFwiKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGNhcnRVcGRhdGUoJHRhcmdldCkge1xyXG4gICAgY29uc3QgaXRlbUlkID0gJHRhcmdldC5kYXRhKFwiY2FydEl0ZW1pZFwiKTtcclxuICAgIHRoaXMuJGFjdGl2ZUNhcnRJdGVtSWQgPSBpdGVtSWQ7XHJcbiAgICB0aGlzLiRhY3RpdmVDYXJ0SXRlbUJ0bkFjdGlvbiA9ICR0YXJnZXQuZGF0YShcImFjdGlvblwiKTtcclxuXHJcbiAgICBjb25zdCAkZWwgPSAkKGAjcXR5LSR7aXRlbUlkfWApO1xyXG4gICAgY29uc3Qgb2xkUXR5ID0gcGFyc2VJbnQoJGVsLnZhbCgpLCAxMCk7XHJcbiAgICBjb25zdCBtYXhRdHkgPSBwYXJzZUludCgkZWwuZGF0YShcInF1YW50aXR5TWF4XCIpLCAxMCk7XHJcbiAgICBjb25zdCBtaW5RdHkgPSBwYXJzZUludCgkZWwuZGF0YShcInF1YW50aXR5TWluXCIpLCAxMCk7XHJcbiAgICBjb25zdCBtaW5FcnJvciA9ICRlbC5kYXRhKFwicXVhbnRpdHlNaW5FcnJvclwiKTtcclxuICAgIGNvbnN0IG1heEVycm9yID0gJGVsLmRhdGEoXCJxdWFudGl0eU1heEVycm9yXCIpO1xyXG4gICAgY29uc3QgbmV3UXR5ID0gJHRhcmdldC5kYXRhKFwiYWN0aW9uXCIpID09PSBcImluY1wiID8gb2xkUXR5ICsgMSA6IG9sZFF0eSAtIDE7XHJcbiAgICAvLyBEb2VzIG5vdCBxdWFsaXR5IGZvciBtaW4vbWF4IHF1YW50aXR5XHJcbiAgICBpZiAobmV3UXR5IDwgbWluUXR5KSB7XHJcbiAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xyXG4gICAgICAgIHRleHQ6IG1pbkVycm9yLFxyXG4gICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgfSk7XHJcbiAgICB9IGVsc2UgaWYgKG1heFF0eSA+IDAgJiYgbmV3UXR5ID4gbWF4UXR5KSB7XHJcbiAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xyXG4gICAgICAgIHRleHQ6IG1heEVycm9yLFxyXG4gICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy4kb3ZlcmxheS5zaG93KCk7XHJcblxyXG4gICAgdXRpbHMuYXBpLmNhcnQuaXRlbVVwZGF0ZShpdGVtSWQsIG5ld1F0eSwgKGVyciwgcmVzcG9uc2UpID0+IHtcclxuICAgICAgdGhpcy4kb3ZlcmxheS5oaWRlKCk7XHJcblxyXG4gICAgICBpZiAocmVzcG9uc2UuZGF0YS5zdGF0dXMgPT09IFwic3VjY2VlZFwiKSB7XHJcbiAgICAgICAgLy8gaWYgdGhlIHF1YW50aXR5IGlzIGNoYW5nZWQgXCIxXCIgZnJvbSBcIjBcIiwgd2UgaGF2ZSB0byByZW1vdmUgdGhlIHJvdy5cclxuICAgICAgICBjb25zdCByZW1vdmUgPSBuZXdRdHkgPT09IDA7XHJcblxyXG4gICAgICAgIHRoaXMucmVmcmVzaENvbnRlbnQocmVtb3ZlKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAkZWwudmFsKG9sZFF0eSk7XHJcbiAgICAgICAgc3dhbC5maXJlKHtcclxuICAgICAgICAgIHRleHQ6IHJlc3BvbnNlLmRhdGEuZXJyb3JzLmpvaW4oXCJcXG5cIiksXHJcbiAgICAgICAgICBpY29uOiBcImVycm9yXCIsXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgY2FydFVwZGF0ZVF0eVRleHRDaGFuZ2UoJHRhcmdldCwgcHJlVmFsID0gbnVsbCkge1xyXG4gICAgY29uc3QgaXRlbUlkID0gJHRhcmdldC5kYXRhKFwiY2FydEl0ZW1pZFwiKTtcclxuICAgIGNvbnN0ICRlbCA9ICQoYCNxdHktJHtpdGVtSWR9YCk7XHJcbiAgICBjb25zdCBtYXhRdHkgPSBwYXJzZUludCgkZWwuZGF0YShcInF1YW50aXR5TWF4XCIpLCAxMCk7XHJcbiAgICBjb25zdCBtaW5RdHkgPSBwYXJzZUludCgkZWwuZGF0YShcInF1YW50aXR5TWluXCIpLCAxMCk7XHJcbiAgICBjb25zdCBvbGRRdHkgPSBwcmVWYWwgIT09IG51bGwgPyBwcmVWYWwgOiBtaW5RdHk7XHJcbiAgICBjb25zdCBtaW5FcnJvciA9ICRlbC5kYXRhKFwicXVhbnRpdHlNaW5FcnJvclwiKTtcclxuICAgIGNvbnN0IG1heEVycm9yID0gJGVsLmRhdGEoXCJxdWFudGl0eU1heEVycm9yXCIpO1xyXG4gICAgY29uc3QgbmV3UXR5ID0gcGFyc2VJbnQoTnVtYmVyKCRlbC52YWwoKSksIDEwKTtcclxuICAgIGxldCBpbnZhbGlkRW50cnk7XHJcblxyXG4gICAgLy8gRG9lcyBub3QgcXVhbGl0eSBmb3IgbWluL21heCBxdWFudGl0eVxyXG4gICAgaWYgKCFuZXdRdHkpIHtcclxuICAgICAgaW52YWxpZEVudHJ5ID0gJGVsLnZhbCgpO1xyXG4gICAgICAkZWwudmFsKG9sZFF0eSk7XHJcbiAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xyXG4gICAgICAgIHRleHQ6IHRoaXMuY29udGV4dC5pbnZhbGlkRW50cnlNZXNzYWdlLnJlcGxhY2UoXCJbRU5UUlldXCIsIGludmFsaWRFbnRyeSksXHJcbiAgICAgICAgaWNvbjogXCJlcnJvclwiLFxyXG4gICAgICB9KTtcclxuICAgIH0gZWxzZSBpZiAobmV3UXR5IDwgbWluUXR5KSB7XHJcbiAgICAgICRlbC52YWwob2xkUXR5KTtcclxuICAgICAgcmV0dXJuIHN3YWwuZmlyZSh7XHJcbiAgICAgICAgdGV4dDogbWluRXJyb3IsXHJcbiAgICAgICAgaWNvbjogXCJlcnJvclwiLFxyXG4gICAgICB9KTtcclxuICAgIH0gZWxzZSBpZiAobWF4UXR5ID4gMCAmJiBuZXdRdHkgPiBtYXhRdHkpIHtcclxuICAgICAgJGVsLnZhbChvbGRRdHkpO1xyXG4gICAgICByZXR1cm4gc3dhbC5maXJlKHtcclxuICAgICAgICB0ZXh0OiBtYXhFcnJvcixcclxuICAgICAgICBpY29uOiBcImVycm9yXCIsXHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xyXG4gICAgdXRpbHMuYXBpLmNhcnQuaXRlbVVwZGF0ZShpdGVtSWQsIG5ld1F0eSwgKGVyciwgcmVzcG9uc2UpID0+IHtcclxuICAgICAgdGhpcy4kb3ZlcmxheS5oaWRlKCk7XHJcblxyXG4gICAgICBpZiAocmVzcG9uc2UuZGF0YS5zdGF0dXMgPT09IFwic3VjY2VlZFwiKSB7XHJcbiAgICAgICAgLy8gaWYgdGhlIHF1YW50aXR5IGlzIGNoYW5nZWQgXCIxXCIgZnJvbSBcIjBcIiwgd2UgaGF2ZSB0byByZW1vdmUgdGhlIHJvdy5cclxuICAgICAgICBjb25zdCByZW1vdmUgPSBuZXdRdHkgPT09IDA7XHJcblxyXG4gICAgICAgIHRoaXMucmVmcmVzaENvbnRlbnQocmVtb3ZlKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAkZWwudmFsKG9sZFF0eSk7XHJcbiAgICAgICAgc3dhbC5maXJlKHtcclxuICAgICAgICAgIHRleHQ6IHJlc3BvbnNlLmRhdGEuZXJyb3JzLmpvaW4oXCJcXG5cIiksXHJcbiAgICAgICAgICBpY29uOiBcImVycm9yXCIsXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgY2FydFJlbW92ZUl0ZW0oaXRlbUlkKSB7XHJcbiAgICB0aGlzLiRvdmVybGF5LnNob3coKTtcclxuICAgIHV0aWxzLmFwaS5jYXJ0Lml0ZW1SZW1vdmUoaXRlbUlkLCAoZXJyLCByZXNwb25zZSkgPT4ge1xyXG4gICAgICBpZiAocmVzcG9uc2UuZGF0YS5zdGF0dXMgPT09IFwic3VjY2VlZFwiKSB7XHJcbiAgICAgICAgdGhpcy5yZWZyZXNoQ29udGVudCh0cnVlKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBzd2FsLmZpcmUoe1xyXG4gICAgICAgICAgdGV4dDogcmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbihcIlxcblwiKSxcclxuICAgICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgICB9KTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBjYXJ0RWRpdE9wdGlvbnMoaXRlbUlkLCBwcm9kdWN0SWQpIHtcclxuICAgIGNvbnN0IGNvbnRleHQgPSB7IHByb2R1Y3RGb3JDaGFuZ2VJZDogcHJvZHVjdElkLCAuLi50aGlzLmNvbnRleHQgfTtcclxuICAgIGNvbnN0IG1vZGFsID0gZGVmYXVsdE1vZGFsKCk7XHJcblxyXG4gICAgaWYgKHRoaXMuJG1vZGFsID09PSBudWxsKSB7XHJcbiAgICAgIHRoaXMuJG1vZGFsID0gJChcIiNtb2RhbFwiKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBvcHRpb25zID0ge1xyXG4gICAgICB0ZW1wbGF0ZTogXCJjYXJ0L21vZGFscy9jb25maWd1cmUtcHJvZHVjdFwiLFxyXG4gICAgfTtcclxuXHJcbiAgICBtb2RhbC5vcGVuKCk7XHJcbiAgICB0aGlzLiRtb2RhbC5maW5kKFwiLm1vZGFsLWNvbnRlbnRcIikuYWRkQ2xhc3MoXCJoaWRlLWNvbnRlbnRcIik7XHJcblxyXG4gICAgdXRpbHMuYXBpLnByb2R1Y3RBdHRyaWJ1dGVzLmNvbmZpZ3VyZUluQ2FydChpdGVtSWQsIG9wdGlvbnMsIChlcnIsIHJlc3BvbnNlKSA9PiB7XHJcbiAgICAgIG1vZGFsLnVwZGF0ZUNvbnRlbnQocmVzcG9uc2UuY29udGVudCk7XHJcbiAgICAgIGNvbnN0IG9wdGlvbkNoYW5nZUhhbmRsZXIgPSAoKSA9PiB7XHJcbiAgICAgICAgY29uc3QgJHByb2R1Y3RPcHRpb25zQ29udGFpbmVyID0gJChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlcy13cmFwcGVyXVwiLCB0aGlzLiRtb2RhbCk7XHJcbiAgICAgICAgY29uc3QgbW9kYWxCb2R5UmVzZXJ2ZWRIZWlnaHQgPSAkcHJvZHVjdE9wdGlvbnNDb250YWluZXIub3V0ZXJIZWlnaHQoKTtcclxuXHJcbiAgICAgICAgaWYgKCRwcm9kdWN0T3B0aW9uc0NvbnRhaW5lci5sZW5ndGggJiYgbW9kYWxCb2R5UmVzZXJ2ZWRIZWlnaHQpIHtcclxuICAgICAgICAgICRwcm9kdWN0T3B0aW9uc0NvbnRhaW5lci5jc3MoXCJoZWlnaHRcIiwgbW9kYWxCb2R5UmVzZXJ2ZWRIZWlnaHQpO1xyXG4gICAgICAgIH1cclxuICAgICAgfTtcclxuXHJcbiAgICAgIGlmICh0aGlzLiRtb2RhbC5oYXNDbGFzcyhcIm9wZW5cIikpIHtcclxuICAgICAgICBvcHRpb25DaGFuZ2VIYW5kbGVyKCk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdGhpcy4kbW9kYWwub25lKE1vZGFsRXZlbnRzLm9wZW5lZCwgb3B0aW9uQ2hhbmdlSGFuZGxlcik7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGFzeW5jIGZ1bmN0aW9uIG9uU3VibWl0KGV2ZW50KSB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEoZXZlbnQudGFyZ2V0KTtcclxuXHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXCIvYXBpL3N0b3JlZnJvbnQvY2FydHNcIiwge1xyXG4gICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxyXG4gICAgICAgICAgICBib2R5OiBmb3JtRGF0YSxcclxuICAgICAgICAgICAgaGVhZGVyczogeyBcIlgtUmVxdWVzdGVkLVdpdGhcIjogXCJYTUxIdHRwUmVxdWVzdFwiIH0sXHJcbiAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICBpZiAoIXJlc3BvbnNlLm9rKSB0aHJvdyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gYWRkIGl0ZW1cIik7XHJcblxyXG4gICAgICAgICAgbW9kYWwuY2xvc2UoKTsgLy8gQ2xvc2UgdGhlIG1vZGFsXHJcbiAgICAgICAgICBsb2NhdGlvbi5yZWxvYWQoKTsgLy8gUmVmcmVzaCBjYXJ0IGNvbnRlbnRcclxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgY29uc29sZS5lcnJvcihcIkVycm9yIGFkZGluZyBpdGVtOlwiLCBlcnJvcik7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBtb2RhbEZvcm0uYWRkRXZlbnRMaXN0ZW5lcihcInN1Ym1pdFwiLCBvblN1Ym1pdCk7XHJcblxyXG4gICAgICB0aGlzLnByb2R1Y3REZXRhaWxzID0gbmV3IENhcnRJdGVtRGV0YWlscyh0aGlzLiRtb2RhbCwgY29udGV4dCk7XHJcblxyXG4gICAgICB0aGlzLmJpbmRHaWZ0V3JhcHBpbmdGb3JtKCk7XHJcbiAgICB9KTtcclxuXHJcbiAgICB1dGlscy5ob29rcy5vbihcInByb2R1Y3Qtb3B0aW9uLWNoYW5nZVwiLCAoZXZlbnQsIGN1cnJlbnRUYXJnZXQpID0+IHtcclxuICAgICAgY29uc3QgJGZvcm0gPSAkKGN1cnJlbnRUYXJnZXQpLmZpbmQoXCJmb3JtXCIpO1xyXG4gICAgICBjb25zdCAkc3VibWl0ID0gJChcImlucHV0LmJ1dHRvblwiLCAkZm9ybSk7XHJcbiAgICAgIGNvbnN0ICRtZXNzYWdlQm94ID0gJChcIi5hbGVydE1lc3NhZ2VCb3hcIik7XHJcblxyXG4gICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksIChlcnIsIHJlc3VsdCkgPT4ge1xyXG4gICAgICAgIGNvbnN0IGRhdGEgPSByZXN1bHQuZGF0YSB8fCB7fTtcclxuXHJcbiAgICAgICAgaWYgKGVycikge1xyXG4gICAgICAgICAgc3dhbC5maXJlKHtcclxuICAgICAgICAgICAgdGV4dDogZXJyLFxyXG4gICAgICAgICAgICBpY29uOiBcImVycm9yXCIsXHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChkYXRhLnB1cmNoYXNpbmdfbWVzc2FnZSkge1xyXG4gICAgICAgICAgJChcInAuYWxlcnRCb3gtbWVzc2FnZVwiLCAkbWVzc2FnZUJveCkudGV4dChkYXRhLnB1cmNoYXNpbmdfbWVzc2FnZSk7XHJcbiAgICAgICAgICAkc3VibWl0LnByb3AoXCJkaXNhYmxlZFwiLCB0cnVlKTtcclxuICAgICAgICAgICRtZXNzYWdlQm94LnNob3coKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgJHN1Ym1pdC5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG4gICAgICAgICAgJG1lc3NhZ2VCb3guaGlkZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCFkYXRhLnB1cmNoYXNhYmxlIHx8ICFkYXRhLmluc3RvY2spIHtcclxuICAgICAgICAgICRzdWJtaXQucHJvcChcImRpc2FibGVkXCIsIHRydWUpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkc3VibWl0LnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgcmVmcmVzaENvbnRlbnQocmVtb3ZlKSB7XHJcbiAgICBjb25zdCAkY2FydEl0ZW1zUm93cyA9ICQoXCJbZGF0YS1pdGVtLXJvd11cIiwgdGhpcy4kY2FydENvbnRlbnQpO1xyXG4gICAgY29uc3QgJGNhcnRQYWdlVGl0bGUgPSAkKFwiW2RhdGEtY2FydC1wYWdlLXRpdGxlXVwiKTtcclxuICAgIGNvbnN0IG9wdGlvbnMgPSB7XHJcbiAgICAgIHRlbXBsYXRlOiB7XHJcbiAgICAgICAgY29udGVudDogXCJjYXJ0L2NvbnRlbnRcIixcclxuICAgICAgICB0b3RhbHM6IFwiY2FydC90b3RhbHNcIixcclxuICAgICAgICBwYWdlVGl0bGU6IFwiY2FydC9wYWdlLXRpdGxlXCIsXHJcbiAgICAgICAgc3RhdHVzTWVzc2FnZXM6IFwiY2FydC9zdGF0dXMtbWVzc2FnZXNcIixcclxuICAgICAgICBhZGRpdGlvbmFsQ2hlY2tvdXRCdXR0b25zOiBcImNhcnQvYWRkaXRpb25hbC1jaGVja291dC1idXR0b25zXCIsXHJcbiAgICAgIH0sXHJcbiAgICB9O1xyXG5cclxuICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xyXG5cclxuICAgIC8vIFJlbW92ZSBsYXN0IGl0ZW0gZnJvbSBjYXJ0PyBSZWxvYWRcclxuICAgIGlmIChyZW1vdmUgJiYgJGNhcnRJdGVtc1Jvd3MubGVuZ3RoID09PSAxKSB7XHJcbiAgICAgIHJldHVybiB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XHJcbiAgICB9XHJcblxyXG4gICAgdXRpbHMuYXBpLmNhcnQuZ2V0Q29udGVudChvcHRpb25zLCAoZXJyLCByZXNwb25zZSkgPT4ge1xyXG4gICAgICB0aGlzLiRjYXJ0Q29udGVudC5odG1sKHJlc3BvbnNlLmNvbnRlbnQpO1xyXG4gICAgICB0aGlzLiRjYXJ0VG90YWxzLmh0bWwocmVzcG9uc2UudG90YWxzKTtcclxuICAgICAgdGhpcy4kY2FydE1lc3NhZ2VzLmh0bWwocmVzcG9uc2Uuc3RhdHVzTWVzc2FnZXMpO1xyXG4gICAgICB0aGlzLiRjYXJ0QWRkaXRpb25hbENoZWNrb3V0QnRucy5odG1sKHJlc3BvbnNlLmFkZGl0aW9uYWxDaGVja291dEJ1dHRvbnMpO1xyXG5cclxuICAgICAgJGNhcnRQYWdlVGl0bGUucmVwbGFjZVdpdGgocmVzcG9uc2UucGFnZVRpdGxlKTtcclxuICAgICAgdGhpcy5iaW5kRXZlbnRzKCk7XHJcbiAgICAgIHRoaXMuJG92ZXJsYXkuaGlkZSgpO1xyXG5cclxuICAgICAgY29uc3QgcXVhbnRpdHkgPSAkKFwiW2RhdGEtY2FydC1xdWFudGl0eV1cIiwgdGhpcy4kY2FydENvbnRlbnQpLmRhdGEoXCJjYXJ0UXVhbnRpdHlcIikgfHwgMDtcclxuXHJcbiAgICAgICQoXCJib2R5XCIpLnRyaWdnZXIoXCJjYXJ0LXF1YW50aXR5LXVwZGF0ZVwiLCBxdWFudGl0eSk7XHJcblxyXG4gICAgICAkKGBbZGF0YS1jYXJ0LWl0ZW1pZD0nJHt0aGlzLiRhY3RpdmVDYXJ0SXRlbUlkfSddYCwgdGhpcy4kY2FydENvbnRlbnQpXHJcbiAgICAgICAgLmZpbHRlcihgW2RhdGEtYWN0aW9uPScke3RoaXMuJGFjdGl2ZUNhcnRJdGVtQnRuQWN0aW9ufSddYClcclxuICAgICAgICAudHJpZ2dlcihcImZvY3VzXCIpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBiaW5kQ2FydEV2ZW50cygpIHtcclxuICAgIGNvbnN0IGRlYm91bmNlVGltZW91dCA9IDQwMDtcclxuICAgIGNvbnN0IGNhcnRVcGRhdGUgPSBiaW5kKGRlYm91bmNlKHRoaXMuY2FydFVwZGF0ZSwgZGVib3VuY2VUaW1lb3V0KSwgdGhpcyk7XHJcbiAgICBjb25zdCBjYXJ0VXBkYXRlUXR5VGV4dENoYW5nZSA9IGJpbmQoXHJcbiAgICAgIGRlYm91bmNlKHRoaXMuY2FydFVwZGF0ZVF0eVRleHRDaGFuZ2UsIGRlYm91bmNlVGltZW91dCksXHJcbiAgICAgIHRoaXNcclxuICAgICk7XHJcbiAgICBjb25zdCBjYXJ0UmVtb3ZlSXRlbSA9IGJpbmQoZGVib3VuY2UodGhpcy5jYXJ0UmVtb3ZlSXRlbSwgZGVib3VuY2VUaW1lb3V0KSwgdGhpcyk7XHJcbiAgICBsZXQgcHJlVmFsO1xyXG5cclxuICAgIC8vIGNhcnQgdXBkYXRlXHJcbiAgICAkKFwiW2RhdGEtY2FydC11cGRhdGVdXCIsIHRoaXMuJGNhcnRDb250ZW50KS5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCAkdGFyZ2V0ID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcclxuXHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICAvLyB1cGRhdGUgY2FydCBxdWFudGl0eVxyXG4gICAgICBjYXJ0VXBkYXRlKCR0YXJnZXQpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gY2FydCBxdHkgbWFudWFsbHkgdXBkYXRlc1xyXG4gICAgJChcIi5jYXJ0LWl0ZW0tcXR5LWlucHV0XCIsIHRoaXMuJGNhcnRDb250ZW50KVxyXG4gICAgICAub24oXCJmb2N1c1wiLCBmdW5jdGlvbiBvblF0eUZvY3VzKCkge1xyXG4gICAgICAgIHByZVZhbCA9IHRoaXMudmFsdWU7XHJcbiAgICAgIH0pXHJcbiAgICAgIC5jaGFuZ2UoKGV2ZW50KSA9PiB7XHJcbiAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgICAgLy8gdXBkYXRlIGNhcnQgcXVhbnRpdHlcclxuICAgICAgICBjYXJ0VXBkYXRlUXR5VGV4dENoYW5nZSgkdGFyZ2V0LCBwcmVWYWwpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICAkKFwiLmNhcnQtcmVtb3ZlXCIsIHRoaXMuJGNhcnRDb250ZW50KS5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBpdGVtSWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoXCJjYXJ0SXRlbWlkXCIpO1xyXG4gICAgICBjb25zdCBzdHJpbmcgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoXCJjb25maXJtRGVsZXRlXCIpO1xyXG4gICAgICBzd2FsXHJcbiAgICAgICAgLmZpcmUoe1xyXG4gICAgICAgICAgdGV4dDogc3RyaW5nLFxyXG4gICAgICAgICAgaWNvbjogXCJ3YXJuaW5nXCIsXHJcbiAgICAgICAgICBzaG93Q2FuY2VsQnV0dG9uOiB0cnVlLFxyXG4gICAgICAgICAgY2FuY2VsQnV0dG9uVGV4dDogdGhpcy5jb250ZXh0LmNhbmNlbEJ1dHRvblRleHQsXHJcbiAgICAgICAgfSlcclxuICAgICAgICAudGhlbigocmVzdWx0KSA9PiB7XHJcbiAgICAgICAgICBpZiAocmVzdWx0LnZhbHVlKSB7XHJcbiAgICAgICAgICAgIC8vIHJlbW92ZSBpdGVtIGZyb20gY2FydFxyXG4gICAgICAgICAgICBjYXJ0UmVtb3ZlSXRlbShpdGVtSWQpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJChcIltkYXRhLWl0ZW0tZWRpdF1cIiwgdGhpcy4kY2FydENvbnRlbnQpLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0IGl0ZW1JZCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCkuZGF0YShcIml0ZW1FZGl0XCIpO1xyXG4gICAgICBjb25zdCBwcm9kdWN0SWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoXCJwcm9kdWN0SWRcIik7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIC8vIGVkaXQgaXRlbSBpbiBjYXJ0XHJcbiAgICAgIHRoaXMuY2FydEVkaXRPcHRpb25zKGl0ZW1JZCwgcHJvZHVjdElkKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgYmluZFByb21vQ29kZUV2ZW50cygpIHtcclxuICAgIGNvbnN0ICRjb3Vwb25Db250YWluZXIgPSAkKFwiLmNvdXBvbi1jb2RlXCIpO1xyXG4gICAgY29uc3QgJGNvdXBvbkZvcm0gPSAkKFwiLmNvdXBvbi1mb3JtXCIpO1xyXG4gICAgY29uc3QgJGNvZGVJbnB1dCA9ICQoJ1tuYW1lPVwiY291cG9uY29kZVwiXScsICRjb3Vwb25Gb3JtKTtcclxuXHJcbiAgICAkKFwiLmNvdXBvbi1jb2RlLWFkZFwiKS5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICAgICAgJChldmVudC5jdXJyZW50VGFyZ2V0KS5oaWRlKCk7XHJcbiAgICAgICRjb3Vwb25Db250YWluZXIuc2hvdygpO1xyXG4gICAgICAkKFwiLmNvdXBvbi1jb2RlLWNhbmNlbFwiKS5zaG93KCk7XHJcbiAgICAgICRjb2RlSW5wdXQudHJpZ2dlcihcImZvY3VzXCIpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJChcIi5jb3Vwb24tY29kZS1jYW5jZWxcIikub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgICRjb3Vwb25Db250YWluZXIuaGlkZSgpO1xyXG4gICAgICAkKFwiLmNvdXBvbi1jb2RlLWNhbmNlbFwiKS5oaWRlKCk7XHJcbiAgICAgICQoXCIuY291cG9uLWNvZGUtYWRkXCIpLnNob3coKTtcclxuICAgIH0pO1xyXG5cclxuICAgICRjb3Vwb25Gb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBjb2RlID0gJGNvZGVJbnB1dC52YWwoKTtcclxuXHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICAvLyBFbXB0eSBjb2RlXHJcbiAgICAgIGlmICghY29kZSkge1xyXG4gICAgICAgIHJldHVybiBzd2FsLmZpcmUoe1xyXG4gICAgICAgICAgdGV4dDogJGNvZGVJbnB1dC5kYXRhKFwiZXJyb3JcIiksXHJcbiAgICAgICAgICBpY29uOiBcImVycm9yXCIsXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHV0aWxzLmFwaS5jYXJ0LmFwcGx5Q29kZShjb2RlLCAoZXJyLCByZXNwb25zZSkgPT4ge1xyXG4gICAgICAgIGlmIChyZXNwb25zZS5kYXRhLnN0YXR1cyA9PT0gXCJzdWNjZXNzXCIpIHtcclxuICAgICAgICAgIHRoaXMucmVmcmVzaENvbnRlbnQoKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgc3dhbC5maXJlKHtcclxuICAgICAgICAgICAgaHRtbDogcmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbihcIlxcblwiKSxcclxuICAgICAgICAgICAgaWNvbjogXCJlcnJvclwiLFxyXG4gICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgYmluZEdpZnRDZXJ0aWZpY2F0ZUV2ZW50cygpIHtcclxuICAgIGNvbnN0ICRjZXJ0Q29udGFpbmVyID0gJChcIi5naWZ0LWNlcnRpZmljYXRlLWNvZGVcIik7XHJcbiAgICBjb25zdCAkY2VydEZvcm0gPSAkKFwiLmNhcnQtZ2lmdC1jZXJ0aWZpY2F0ZS1mb3JtXCIpO1xyXG4gICAgY29uc3QgJGNlcnRJbnB1dCA9ICQoJ1tuYW1lPVwiY2VydGNvZGVcIl0nLCAkY2VydEZvcm0pO1xyXG5cclxuICAgICQoXCIuZ2lmdC1jZXJ0aWZpY2F0ZS1hZGRcIikub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgJChldmVudC5jdXJyZW50VGFyZ2V0KS50b2dnbGUoKTtcclxuICAgICAgJGNlcnRDb250YWluZXIudG9nZ2xlKCk7XHJcbiAgICAgICQoXCIuZ2lmdC1jZXJ0aWZpY2F0ZS1jYW5jZWxcIikudG9nZ2xlKCk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAkKFwiLmdpZnQtY2VydGlmaWNhdGUtY2FuY2VsXCIpLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICRjZXJ0Q29udGFpbmVyLnRvZ2dsZSgpO1xyXG4gICAgICAkKFwiLmdpZnQtY2VydGlmaWNhdGUtYWRkXCIpLnRvZ2dsZSgpO1xyXG4gICAgICAkKFwiLmdpZnQtY2VydGlmaWNhdGUtY2FuY2VsXCIpLnRvZ2dsZSgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJGNlcnRGb3JtLm9uKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBjb2RlID0gJGNlcnRJbnB1dC52YWwoKTtcclxuXHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICBpZiAoIWNoZWNrSXNHaWZ0Q2VydFZhbGlkKGNvZGUpKSB7XHJcbiAgICAgICAgY29uc3QgdmFsaWRhdGlvbkRpY3Rpb25hcnkgPSBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkodGhpcy5jb250ZXh0KTtcclxuICAgICAgICByZXR1cm4gc3dhbC5maXJlKHtcclxuICAgICAgICAgIHRleHQ6IHZhbGlkYXRpb25EaWN0aW9uYXJ5LmludmFsaWRfZ2lmdF9jZXJ0aWZpY2F0ZSxcclxuICAgICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgICB9KTtcclxuICAgICAgfVxyXG5cclxuICAgICAgdXRpbHMuYXBpLmNhcnQuYXBwbHlHaWZ0Q2VydGlmaWNhdGUoY29kZSwgKGVyciwgcmVzcCkgPT4ge1xyXG4gICAgICAgIGlmIChyZXNwLmRhdGEuc3RhdHVzID09PSBcInN1Y2Nlc3NcIikge1xyXG4gICAgICAgICAgdGhpcy5yZWZyZXNoQ29udGVudCgpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBzd2FsLmZpcmUoe1xyXG4gICAgICAgICAgICBodG1sOiByZXNwLmRhdGEuZXJyb3JzLmpvaW4oXCJcXG5cIiksXHJcbiAgICAgICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGJpbmRHaWZ0V3JhcHBpbmdFdmVudHMoKSB7XHJcbiAgICBjb25zdCBtb2RhbCA9IGRlZmF1bHRNb2RhbCgpO1xyXG5cclxuICAgICQoXCJbZGF0YS1pdGVtLWdpZnR3cmFwXVwiKS5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBpdGVtSWQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLmRhdGEoXCJpdGVtR2lmdHdyYXBcIik7XHJcbiAgICAgIGNvbnN0IG9wdGlvbnMgPSB7XHJcbiAgICAgICAgdGVtcGxhdGU6IFwiY2FydC9tb2RhbHMvZ2lmdC13cmFwcGluZy1mb3JtXCIsXHJcbiAgICAgIH07XHJcblxyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICAgICAgbW9kYWwub3BlbigpO1xyXG5cclxuICAgICAgdXRpbHMuYXBpLmNhcnQuZ2V0SXRlbUdpZnRXcmFwcGluZ09wdGlvbnMoaXRlbUlkLCBvcHRpb25zLCAoZXJyLCByZXNwb25zZSkgPT4ge1xyXG4gICAgICAgIG1vZGFsLnVwZGF0ZUNvbnRlbnQocmVzcG9uc2UuY29udGVudCk7XHJcblxyXG4gICAgICAgIHRoaXMuYmluZEdpZnRXcmFwcGluZ0Zvcm0oKTtcclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuICAgICQoXCIuY2FydC1pdGVtLW9wdGlvbi1yZW1vdmVcIikub24oXCJjbGlja1wiLCAoKSA9PiB7XHJcbiAgICAgIHdpbmRvdy5jb25maXJtKHRoaXMuY29udGV4dC5naWZ0V3JhcHBpbmdSZW1vdmVNZXNzYWdlKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgYmluZEdpZnRXcmFwcGluZ0Zvcm0oKSB7XHJcbiAgICAkKFwiLmdpZnRXcmFwcGluZy1zZWxlY3RcIikub24oXCJjaGFuZ2VcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0ICRzZWxlY3QgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xyXG4gICAgICBjb25zdCBpZCA9ICRzZWxlY3QudmFsKCk7XHJcbiAgICAgIGNvbnN0IGluZGV4ID0gJHNlbGVjdC5kYXRhKFwiaW5kZXhcIik7XHJcblxyXG4gICAgICBpZiAoIWlkKSB7XHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCBhbGxvd01lc3NhZ2UgPSAkc2VsZWN0LmZpbmQoYG9wdGlvblt2YWx1ZT0ke2lkfV1gKS5kYXRhKFwiYWxsb3dNZXNzYWdlXCIpO1xyXG5cclxuICAgICAgJChgLmdpZnRXcmFwcGluZy1pbWFnZS0ke2luZGV4fWApLmhpZGUoKTtcclxuICAgICAgJChgI2dpZnRXcmFwcGluZy1pbWFnZS0ke2luZGV4fS0ke2lkfWApLnNob3coKTtcclxuXHJcbiAgICAgIGlmIChhbGxvd01lc3NhZ2UpIHtcclxuICAgICAgICAkKGAjZ2lmdFdyYXBwaW5nLW1lc3NhZ2UtJHtpbmRleH1gKS5zaG93KCk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgJChgI2dpZnRXcmFwcGluZy1tZXNzYWdlLSR7aW5kZXh9YCkuaGlkZSgpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAkKFwiLmdpZnRXcmFwcGluZy1zZWxlY3RcIikudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuXHJcbiAgICBmdW5jdGlvbiB0b2dnbGVWaWV3cygpIHtcclxuICAgICAgY29uc3QgdmFsdWUgPSAkKCdpbnB1dDpyYWRpb1tuYW1lID1cImdpZnR3cmFwdHlwZVwiXTpjaGVja2VkJykudmFsKCk7XHJcbiAgICAgIGNvbnN0ICRzaW5nbGVGb3JtID0gJChcIi5naWZ0V3JhcHBpbmctc2luZ2xlXCIpO1xyXG4gICAgICBjb25zdCAkbXVsdGlGb3JtID0gJChcIi5naWZ0V3JhcHBpbmctbXVsdGlwbGVcIik7XHJcblxyXG4gICAgICBpZiAodmFsdWUgPT09IFwic2FtZVwiKSB7XHJcbiAgICAgICAgJHNpbmdsZUZvcm0uc2hvdygpO1xyXG4gICAgICAgICRtdWx0aUZvcm0uaGlkZSgpO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgICRzaW5nbGVGb3JtLmhpZGUoKTtcclxuICAgICAgICAkbXVsdGlGb3JtLnNob3coKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgICQoJ1tuYW1lPVwiZ2lmdHdyYXB0eXBlXCJdJykub24oXCJjbGlja1wiLCB0b2dnbGVWaWV3cyk7XHJcblxyXG4gICAgdG9nZ2xlVmlld3MoKTtcclxuICB9XHJcblxyXG4gIGJpbmRFdmVudHMoKSB7XHJcbiAgICB0aGlzLmJpbmRDYXJ0RXZlbnRzKCk7XHJcbiAgICB0aGlzLmJpbmRQcm9tb0NvZGVFdmVudHMoKTtcclxuICAgIHRoaXMuYmluZEdpZnRXcmFwcGluZ0V2ZW50cygpO1xyXG4gICAgdGhpcy5iaW5kR2lmdENlcnRpZmljYXRlRXZlbnRzKCk7XHJcblxyXG4gICAgLy8gaW5pdGlhdGUgc2hpcHBpbmcgZXN0aW1hdG9yIG1vZHVsZVxyXG4gICAgY29uc3Qgc2hpcHBpbmdFcnJvck1lc3NhZ2VzID0ge1xyXG4gICAgICBjb3VudHJ5OiB0aGlzLmNvbnRleHQuc2hpcHBpbmdDb3VudHJ5RXJyb3JNZXNzYWdlLFxyXG4gICAgICBwcm92aW5jZTogdGhpcy5jb250ZXh0LnNoaXBwaW5nUHJvdmluY2VFcnJvck1lc3NhZ2UsXHJcbiAgICB9O1xyXG4gICAgdGhpcy5zaGlwcGluZ0VzdGltYXRvciA9IG5ldyBTaGlwcGluZ0VzdGltYXRvcihcclxuICAgICAgJChcIltkYXRhLXNoaXBwaW5nLWVzdGltYXRvcl1cIiksXHJcbiAgICAgIHNoaXBwaW5nRXJyb3JNZXNzYWdlc1xyXG4gICAgKTtcclxuICB9XHJcbn1cclxuIiwiaW1wb3J0IHN0YXRlQ291bnRyeSBmcm9tIFwiLi4vY29tbW9uL3N0YXRlLWNvdW50cnlcIjtcclxuaW1wb3J0IG5vZCBmcm9tIFwiLi4vY29tbW9uL25vZFwiO1xyXG5pbXBvcnQgdXRpbHMgZnJvbSBcIkBiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzXCI7XHJcbmltcG9ydCB7IFZhbGlkYXRvcnMsIGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UgfSBmcm9tIFwiLi4vY29tbW9uL3V0aWxzL2Zvcm0tdXRpbHNcIjtcclxuaW1wb3J0IGNvbGxhcHNpYmxlRmFjdG9yeSBmcm9tIFwiLi4vY29tbW9uL2NvbGxhcHNpYmxlXCI7XHJcbmltcG9ydCBzd2FsIGZyb20gXCIuLi9nbG9iYWwvc3dlZXQtYWxlcnRcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNoaXBwaW5nRXN0aW1hdG9yIHtcclxuICBjb25zdHJ1Y3RvcigkZWxlbWVudCwgc2hpcHBpbmdFcnJvck1lc3NhZ2VzKSB7XHJcbiAgICB0aGlzLiRlbGVtZW50ID0gJGVsZW1lbnQ7XHJcblxyXG4gICAgdGhpcy4kc3RhdGUgPSAkKCdbZGF0YS1maWVsZC10eXBlPVwiU3RhdGVcIl0nLCB0aGlzLiRlbGVtZW50KTtcclxuICAgIHRoaXMuaXNFc3RpbWF0b3JGb3JtT3BlbmVkID0gZmFsc2U7XHJcbiAgICB0aGlzLnNoaXBwaW5nRXJyb3JNZXNzYWdlcyA9IHNoaXBwaW5nRXJyb3JNZXNzYWdlcztcclxuICAgIHRoaXMuaW5pdEZvcm1WYWxpZGF0aW9uKCk7XHJcbiAgICB0aGlzLmJpbmRTdGF0ZUNvdW50cnlDaGFuZ2UoKTtcclxuICAgIHRoaXMuYmluZEVzdGltYXRvckV2ZW50cygpO1xyXG4gIH1cclxuXHJcbiAgaW5pdEZvcm1WYWxpZGF0aW9uKCkge1xyXG4gICAgY29uc3Qgc2hpcHBpbmdFc3RpbWF0b3JBbGVydCA9ICQoXCIuc2hpcHBpbmctcXVvdGVzXCIpO1xyXG5cclxuICAgIHRoaXMuc2hpcHBpbmdFc3RpbWF0b3IgPSBcImZvcm1bZGF0YS1zaGlwcGluZy1lc3RpbWF0b3JdXCI7XHJcbiAgICB0aGlzLnNoaXBwaW5nVmFsaWRhdG9yID0gbm9kKHtcclxuICAgICAgc3VibWl0OiBgJHt0aGlzLnNoaXBwaW5nRXN0aW1hdG9yfSAuc2hpcHBpbmctZXN0aW1hdGUtc3VibWl0YCxcclxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxyXG4gICAgfSk7XHJcblxyXG4gICAgJChcIi5zaGlwcGluZy1lc3RpbWF0ZS1zdWJtaXRcIiwgdGhpcy4kZWxlbWVudCkub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgLy8gZXN0aW1hdG9yIGVycm9yIG1lc3NhZ2VzIGFyZSBiZWluZyBpbmplY3RlZCBpbiBodG1sIGFzIGEgcmVzdWx0XHJcbiAgICAgIC8vIG9mIHVzZXIgc3VibWl0OyBjbGVhcmluZyBhbmQgYWRkaW5nIHJvbGUgb24gc3VibWl0IHByb3ZpZGVzXHJcbiAgICAgIC8vIHJlZ3VsYXIgYW5ub3VuY2VtZW50IG9mIHRoZXNlIGVycm9yIG1lc3NhZ2VzXHJcbiAgICAgIGlmIChzaGlwcGluZ0VzdGltYXRvckFsZXJ0LmF0dHIoXCJyb2xlXCIpKSB7XHJcbiAgICAgICAgc2hpcHBpbmdFc3RpbWF0b3JBbGVydC5yZW1vdmVBdHRyKFwicm9sZVwiKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgc2hpcHBpbmdFc3RpbWF0b3JBbGVydC5hdHRyKFwicm9sZVwiLCBcImFsZXJ0XCIpO1xyXG4gICAgICAvLyBXaGVuIHN3aXRjaGluZyBiZXR3ZWVuIGNvdW50cmllcywgdGhlIHN0YXRlL3JlZ2lvbiBpcyBkeW5hbWljXHJcbiAgICAgIC8vIE9ubHkgcGVyZm9ybSBhIGNoZWNrIGZvciBhbGwgZmllbGRzIHdoZW4gY291bnRyeSBoYXMgYSB2YWx1ZVxyXG4gICAgICAvLyBPdGhlcndpc2UgYXJlQWxsKCd2YWxpZCcpIHdpbGwgY2hlY2sgY291bnRyeSBmb3IgdmFsaWRpdHlcclxuICAgICAgaWYgKCQoYCR7dGhpcy5zaGlwcGluZ0VzdGltYXRvcn0gc2VsZWN0W25hbWU9XCJzaGlwcGluZy1jb3VudHJ5XCJdYCkudmFsKCkpIHtcclxuICAgICAgICB0aGlzLnNoaXBwaW5nVmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAodGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5hcmVBbGwoXCJ2YWxpZFwiKSkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgIH0pO1xyXG5cclxuICAgIHRoaXMuYmluZFZhbGlkYXRpb24oKTtcclxuICAgIHRoaXMuYmluZFN0YXRlVmFsaWRhdGlvbigpO1xyXG4gICAgdGhpcy5iaW5kVVBTUmF0ZXMoKTtcclxuICB9XHJcblxyXG4gIGJpbmRWYWxpZGF0aW9uKCkge1xyXG4gICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5hZGQoW1xyXG4gICAgICB7XHJcbiAgICAgICAgc2VsZWN0b3I6IGAke3RoaXMuc2hpcHBpbmdFc3RpbWF0b3J9IHNlbGVjdFtuYW1lPVwic2hpcHBpbmctY291bnRyeVwiXWAsXHJcbiAgICAgICAgdmFsaWRhdGU6IChjYiwgdmFsKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCBjb3VudHJ5SWQgPSBOdW1iZXIodmFsKTtcclxuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGNvdW50cnlJZCAhPT0gMCAmJiAhTnVtYmVyLmlzTmFOKGNvdW50cnlJZCk7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5zaGlwcGluZ0Vycm9yTWVzc2FnZXMuY291bnRyeSxcclxuICAgICAgfSxcclxuICAgIF0pO1xyXG4gIH1cclxuXHJcbiAgYmluZFN0YXRlVmFsaWRhdGlvbigpIHtcclxuICAgIHRoaXMuc2hpcHBpbmdWYWxpZGF0b3IuYWRkKFtcclxuICAgICAge1xyXG4gICAgICAgIHNlbGVjdG9yOiAkKGAke3RoaXMuc2hpcHBpbmdFc3RpbWF0b3J9IHNlbGVjdFtuYW1lPVwic2hpcHBpbmctc3RhdGVcIl1gKSxcclxuICAgICAgICB2YWxpZGF0ZTogKGNiKSA9PiB7XHJcbiAgICAgICAgICBsZXQgcmVzdWx0O1xyXG5cclxuICAgICAgICAgIGNvbnN0ICRlbGUgPSAkKGAke3RoaXMuc2hpcHBpbmdFc3RpbWF0b3J9IHNlbGVjdFtuYW1lPVwic2hpcHBpbmctc3RhdGVcIl1gKTtcclxuXHJcbiAgICAgICAgICBpZiAoJGVsZS5sZW5ndGgpIHtcclxuICAgICAgICAgICAgY29uc3QgZWxlVmFsID0gJGVsZS52YWwoKTtcclxuXHJcbiAgICAgICAgICAgIHJlc3VsdCA9IGVsZVZhbCAmJiBlbGVWYWwubGVuZ3RoICYmIGVsZVZhbCAhPT0gXCJTdGF0ZS9wcm92aW5jZVwiO1xyXG4gICAgICAgICAgfVxyXG5cclxuICAgICAgICAgIGNiKHJlc3VsdCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuc2hpcHBpbmdFcnJvck1lc3NhZ2VzLnByb3ZpbmNlLFxyXG4gICAgICB9LFxyXG4gICAgXSk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBUb2dnbGUgYmV0d2VlbiBkZWZhdWx0IHNoaXBwaW5nIGFuZCB1cHMgc2hpcHBpbmcgcmF0ZXNcclxuICAgKi9cclxuICBiaW5kVVBTUmF0ZXMoKSB7XHJcbiAgICBjb25zdCBVUFNSYXRlVG9nZ2xlID0gXCIuZXN0aW1hdG9yLWZvcm0tdG9nZ2xlVVBTUmF0ZVwiO1xyXG5cclxuICAgICQoXCJib2R5XCIpLm9uKFwiY2xpY2tcIiwgVVBTUmF0ZVRvZ2dsZSwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0ICRlc3RpbWF0b3JGb3JtVXBzID0gJChcIi5lc3RpbWF0b3ItZm9ybS0tdXBzXCIpO1xyXG4gICAgICBjb25zdCAkZXN0aW1hdG9yRm9ybURlZmF1bHQgPSAkKFwiLmVzdGltYXRvci1mb3JtLS1kZWZhdWx0XCIpO1xyXG5cclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgICRlc3RpbWF0b3JGb3JtVXBzLnRvZ2dsZUNsYXNzKFwidS1oaWRkZW5WaXN1YWxseVwiKTtcclxuICAgICAgJGVzdGltYXRvckZvcm1EZWZhdWx0LnRvZ2dsZUNsYXNzKFwidS1oaWRkZW5WaXN1YWxseVwiKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgYmluZFN0YXRlQ291bnRyeUNoYW5nZSgpIHtcclxuICAgIGxldCAkbGFzdDtcclxuXHJcbiAgICAvLyBSZXF1ZXN0cyB0aGUgc3RhdGVzIGZvciBhIGNvdW50cnkgd2l0aCBBSkFYXHJcbiAgICBzdGF0ZUNvdW50cnkodGhpcy4kc3RhdGUsIHRoaXMuY29udGV4dCwgeyB1c2VJZEZvclN0YXRlczogdHJ1ZSB9LCAoZXJyLCBmaWVsZCkgPT4ge1xyXG4gICAgICBpZiAoZXJyKSB7XHJcbiAgICAgICAgc3dhbC5maXJlKHtcclxuICAgICAgICAgIHRleHQ6IGVycixcclxuICAgICAgICAgIGljb246IFwiZXJyb3JcIixcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0ICRmaWVsZCA9ICQoZmllbGQpO1xyXG5cclxuICAgICAgaWYgKHRoaXMuc2hpcHBpbmdWYWxpZGF0b3IuZ2V0U3RhdHVzKHRoaXMuJHN0YXRlKSAhPT0gXCJ1bmRlZmluZWRcIikge1xyXG4gICAgICAgIHRoaXMuc2hpcHBpbmdWYWxpZGF0b3IucmVtb3ZlKHRoaXMuJHN0YXRlKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKCRsYXN0KSB7XHJcbiAgICAgICAgdGhpcy5zaGlwcGluZ1ZhbGlkYXRvci5yZW1vdmUoJGxhc3QpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoJGZpZWxkLmlzKFwic2VsZWN0XCIpKSB7XHJcbiAgICAgICAgJGxhc3QgPSBmaWVsZDtcclxuICAgICAgICB0aGlzLmJpbmRTdGF0ZVZhbGlkYXRpb24oKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAkZmllbGQuYXR0cihcInBsYWNlaG9sZGVyXCIsIFwiU3RhdGUvcHJvdmluY2VcIik7XHJcbiAgICAgICAgVmFsaWRhdG9ycy5jbGVhblVwU3RhdGVWYWxpZGF0aW9uKGZpZWxkKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgLy8gV2hlbiB5b3UgY2hhbmdlIGEgY291bnRyeSwgeW91IHN3YXAgdGhlIHN0YXRlL3Byb3ZpbmNlIGJldHdlZW4gYW4gaW5wdXQgYW5kIGEgc2VsZWN0IGRyb3Bkb3duXHJcbiAgICAgIC8vIE5vdCBhbGwgY291bnRyaWVzIHJlcXVpcmUgdGhlIHByb3ZpbmNlIHRvIGJlIGZpbGxlZFxyXG4gICAgICAvLyBXZSBoYXZlIHRvIHJlbW92ZSB0aGlzIGNsYXNzIHdoZW4gd2Ugc3dhcCBzaW5jZSBub2QgdmFsaWRhdGlvbiBkb2Vzbid0IGNsZWFudXAgZm9yIHVzXHJcbiAgICAgICQodGhpcy5zaGlwcGluZ0VzdGltYXRvcikuZmluZChcIi5mb3JtLWZpZWxkLS1zdWNjZXNzXCIpLnJlbW92ZUNsYXNzKFwiZm9ybS1maWVsZC0tc3VjY2Vzc1wiKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgdG9nZ2xlRXN0aW1hdG9yRm9ybVN0YXRlKHRvZ2dsZUJ1dHRvbiwgYnV0dG9uU2VsZWN0b3IsICR0b2dnbGVDb250YWluZXIpIHtcclxuICAgIGNvbnN0IGNoYW5nZUF0dHJpYnV0ZXNPblRvZ2dsZSA9IChzZWxlY3RvclRvQWN0aXZhdGUpID0+IHtcclxuICAgICAgJCh0b2dnbGVCdXR0b24pLmF0dHIoXCJhcmlhLWxhYmVsbGVkYnlcIiwgc2VsZWN0b3JUb0FjdGl2YXRlKTtcclxuICAgICAgJChidXR0b25TZWxlY3RvcikudGV4dCgkKGAjJHtzZWxlY3RvclRvQWN0aXZhdGV9YCkudGV4dCgpKTtcclxuICAgIH07XHJcblxyXG4gICAgaWYgKCF0aGlzLmlzRXN0aW1hdG9yRm9ybU9wZW5lZCkge1xyXG4gICAgICBjaGFuZ2VBdHRyaWJ1dGVzT25Ub2dnbGUoXCJlc3RpbWF0b3ItY2xvc2VcIik7XHJcbiAgICAgICR0b2dnbGVDb250YWluZXIucmVtb3ZlQ2xhc3MoXCJ1LWhpZGRlblwiKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGNoYW5nZUF0dHJpYnV0ZXNPblRvZ2dsZShcImVzdGltYXRvci1hZGRcIik7XHJcbiAgICAgICR0b2dnbGVDb250YWluZXIuYWRkQ2xhc3MoXCJ1LWhpZGRlblwiKTtcclxuICAgIH1cclxuICAgIHRoaXMuaXNFc3RpbWF0b3JGb3JtT3BlbmVkID0gIXRoaXMuaXNFc3RpbWF0b3JGb3JtT3BlbmVkO1xyXG4gIH1cclxuXHJcbiAgYmluZEVzdGltYXRvckV2ZW50cygpIHtcclxuICAgIGNvbnN0ICRlc3RpbWF0b3JDb250YWluZXIgPSAkKFwiLnNoaXBwaW5nLWVzdGltYXRvclwiKTtcclxuICAgIGNvbnN0ICRlc3RpbWF0b3JGb3JtID0gJChcIi5lc3RpbWF0b3ItZm9ybVwiKTtcclxuICAgIGNvbGxhcHNpYmxlRmFjdG9yeSgpO1xyXG4gICAgJGVzdGltYXRvckZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0IHBhcmFtcyA9IHtcclxuICAgICAgICBjb3VudHJ5X2lkOiAkKCdbbmFtZT1cInNoaXBwaW5nLWNvdW50cnlcIl0nLCAkZXN0aW1hdG9yRm9ybSkudmFsKCksXHJcbiAgICAgICAgc3RhdGVfaWQ6ICQoJ1tuYW1lPVwic2hpcHBpbmctc3RhdGVcIl0nLCAkZXN0aW1hdG9yRm9ybSkudmFsKCksXHJcbiAgICAgICAgY2l0eTogJCgnW25hbWU9XCJzaGlwcGluZy1jaXR5XCJdJywgJGVzdGltYXRvckZvcm0pLnZhbCgpLFxyXG4gICAgICAgIHppcF9jb2RlOiAkKCdbbmFtZT1cInNoaXBwaW5nLXppcFwiXScsICRlc3RpbWF0b3JGb3JtKS52YWwoKSxcclxuICAgICAgfTtcclxuXHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICB1dGlscy5hcGkuY2FydC5nZXRTaGlwcGluZ1F1b3RlcyhwYXJhbXMsIFwiY2FydC9zaGlwcGluZy1xdW90ZXNcIiwgKGVyciwgcmVzcG9uc2UpID0+IHtcclxuICAgICAgICAkKFwiLnNoaXBwaW5nLXF1b3Rlc1wiKS5odG1sKHJlc3BvbnNlLmNvbnRlbnQpO1xyXG5cclxuICAgICAgICAvLyBiaW5kIHRoZSBzZWxlY3QgYnV0dG9uXHJcbiAgICAgICAgJChcIi5zZWxlY3Qtc2hpcHBpbmctcXVvdGVcIikub24oXCJjbGlja1wiLCAoY2xpY2tFdmVudCkgPT4ge1xyXG4gICAgICAgICAgY29uc3QgcXVvdGVJZCA9ICQoXCIuc2hpcHBpbmctcXVvdGU6Y2hlY2tlZFwiKS52YWwoKTtcclxuXHJcbiAgICAgICAgICBjbGlja0V2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICAgICAgdXRpbHMuYXBpLmNhcnQuc3VibWl0U2hpcHBpbmdRdW90ZShxdW90ZUlkLCAoKSA9PiB7XHJcbiAgICAgICAgICAgIHdpbmRvdy5sb2NhdGlvbi5yZWxvYWQoKTtcclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0pO1xyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG5cclxuICAgICQoXCIuc2hpcHBpbmctZXN0aW1hdGUtc2hvd1wiKS5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICB0aGlzLnRvZ2dsZUVzdGltYXRvckZvcm1TdGF0ZShcclxuICAgICAgICBldmVudC5jdXJyZW50VGFyZ2V0LFxyXG4gICAgICAgIFwiLnNoaXBwaW5nLWVzdGltYXRlLXNob3dfX2J0bi1uYW1lXCIsXHJcbiAgICAgICAgJGVzdGltYXRvckNvbnRhaW5lclxyXG4gICAgICApO1xyXG4gICAgfSk7XHJcbiAgfVxyXG59XHJcbiIsImltcG9ydCB1dGlscyBmcm9tIFwiQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHNcIjtcclxuaW1wb3J0IFByb2R1Y3REZXRhaWxzQmFzZSwgeyBvcHRpb25DaGFuZ2VEZWNvcmF0b3IgfSBmcm9tIFwiLi9wcm9kdWN0LWRldGFpbHMtYmFzZVwiO1xyXG5pbXBvcnQgeyBpc0VtcHR5IH0gZnJvbSBcImxvZGFzaFwiO1xyXG5pbXBvcnQgeyBpc0Jyb3dzZXJJRSwgY29udmVydEludG9BcnJheSB9IGZyb20gXCIuL3V0aWxzL2llLWhlbHBlcnNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENhcnRJdGVtRGV0YWlscyBleHRlbmRzIFByb2R1Y3REZXRhaWxzQmFzZSB7XHJcbiAgY29uc3RydWN0b3IoJHNjb3BlLCBjb250ZXh0LCBwcm9kdWN0QXR0cmlidXRlc0RhdGEgPSB7fSkge1xyXG4gICAgc3VwZXIoJHNjb3BlLCBjb250ZXh0KTtcclxuXHJcbiAgICBjb25zdCAkZm9ybSA9ICQoXCIjQ2FydEVkaXRQcm9kdWN0RmllbGRzRm9ybVwiLCB0aGlzLiRzY29wZSk7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbGVtZW50ID0gJChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlcy13cmFwcGVyXVwiLCAkZm9ybSk7XHJcbiAgICBjb25zdCBoYXNPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWxlbWVudC5odG1sKCk/LnRyaW0oKS5sZW5ndGg7XHJcbiAgICBjb25zdCBoYXNEZWZhdWx0T3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuZmluZChcIltkYXRhLWRlZmF1bHRdXCIpLmxlbmd0aDtcclxuXHJcbiAgICAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lm9uKFwiY2hhbmdlXCIsICgpID0+IHtcclxuICAgICAgdGhpcy5zZXRQcm9kdWN0VmFyaWFudCgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29uc3Qgb3B0aW9uQ2hhbmdlQ2FsbGJhY2sgPSBvcHRpb25DaGFuZ2VEZWNvcmF0b3IuY2FsbCh0aGlzLCBoYXNEZWZhdWx0T3B0aW9ucyk7XHJcblxyXG4gICAgLy8gVXBkYXRlIHByb2R1Y3QgYXR0cmlidXRlcy4gQWxzbyB1cGRhdGUgdGhlIGluaXRpYWwgdmlldyBpbiBjYXNlIGl0ZW1zIGFyZSBvb3NcclxuICAgIC8vIG9yIGhhdmUgZGVmYXVsdCB2YXJpYW50IHByb3BlcnRpZXMgdGhhdCBjaGFuZ2UgdGhlIHZpZXdcclxuICAgIGlmICgoaXNFbXB0eShwcm9kdWN0QXR0cmlidXRlc0RhdGEpIHx8IGhhc0RlZmF1bHRPcHRpb25zKSAmJiBoYXNPcHRpb25zKSB7XHJcbiAgICAgIGNvbnN0IHByb2R1Y3RJZCA9IHRoaXMuY29udGV4dC5wcm9kdWN0Rm9yQ2hhbmdlSWQ7XHJcblxyXG4gICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKFxyXG4gICAgICAgIHByb2R1Y3RJZCxcclxuICAgICAgICAkZm9ybS5zZXJpYWxpemUoKSxcclxuICAgICAgICBcInByb2R1Y3RzL2J1bGstZGlzY291bnQtcmF0ZXNcIixcclxuICAgICAgICBvcHRpb25DaGFuZ2VDYWxsYmFja1xyXG4gICAgICApO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgc2V0UHJvZHVjdFZhcmlhbnQoKSB7XHJcbiAgICBjb25zdCB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzID0gW107XHJcbiAgICBjb25zdCBvcHRpb25zID0gW107XHJcblxyXG4gICAgJC5lYWNoKCQoXCJbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZV1cIiksIChpbmRleCwgdmFsdWUpID0+IHtcclxuICAgICAgY29uc3Qgb3B0aW9uTGFiZWwgPSB2YWx1ZS5jaGlsZHJlblswXS5pbm5lclRleHQ7XHJcbiAgICAgIGNvbnN0IG9wdGlvblRpdGxlID0gb3B0aW9uTGFiZWwuc3BsaXQoXCI6XCIpWzBdLnRyaW0oKTtcclxuICAgICAgY29uc3QgcmVxdWlyZWQgPSBvcHRpb25MYWJlbC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwicmVxdWlyZWRcIik7XHJcbiAgICAgIGNvbnN0IHR5cGUgPSB2YWx1ZS5nZXRBdHRyaWJ1dGUoXCJkYXRhLXByb2R1Y3QtYXR0cmlidXRlXCIpO1xyXG5cclxuICAgICAgaWYgKFxyXG4gICAgICAgICh0eXBlID09PSBcImlucHV0LWZpbGVcIiB8fCB0eXBlID09PSBcImlucHV0LXRleHRcIiB8fCB0eXBlID09PSBcImlucHV0LW51bWJlclwiKSAmJlxyXG4gICAgICAgIHZhbHVlLnF1ZXJ5U2VsZWN0b3IoXCJpbnB1dFwiKS52YWx1ZSA9PT0gXCJcIiAmJlxyXG4gICAgICAgIHJlcXVpcmVkXHJcbiAgICAgICkge1xyXG4gICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmICh0eXBlID09PSBcInRleHRhcmVhXCIgJiYgdmFsdWUucXVlcnlTZWxlY3RvcihcInRleHRhcmVhXCIpLnZhbHVlID09PSBcIlwiICYmIHJlcXVpcmVkKSB7XHJcbiAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKHR5cGUgPT09IFwiZGF0ZVwiKSB7XHJcbiAgICAgICAgY29uc3QgaXNTYXRpc2ZpZWQgPSBBcnJheS5mcm9tKHZhbHVlLnF1ZXJ5U2VsZWN0b3JBbGwoXCJzZWxlY3RcIikpLmV2ZXJ5KFxyXG4gICAgICAgICAgKHNlbGVjdCkgPT4gc2VsZWN0LnNlbGVjdGVkSW5kZXggIT09IDBcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICBpZiAoaXNTYXRpc2ZpZWQpIHtcclxuICAgICAgICAgIGNvbnN0IGRhdGVTdHJpbmcgPSBBcnJheS5mcm9tKHZhbHVlLnF1ZXJ5U2VsZWN0b3JBbGwoXCJzZWxlY3RcIikpXHJcbiAgICAgICAgICAgIC5tYXAoKHgpID0+IHgudmFsdWUpXHJcbiAgICAgICAgICAgIC5qb2luKFwiLVwiKTtcclxuICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtkYXRlU3RyaW5nfWApO1xyXG5cclxuICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChyZXF1aXJlZCkge1xyXG4gICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmICh0eXBlID09PSBcInNldC1zZWxlY3RcIikge1xyXG4gICAgICAgIGNvbnN0IHNlbGVjdCA9IHZhbHVlLnF1ZXJ5U2VsZWN0b3IoXCJzZWxlY3RcIik7XHJcbiAgICAgICAgY29uc3Qgc2VsZWN0ZWRJbmRleCA9IHNlbGVjdC5zZWxlY3RlZEluZGV4O1xyXG5cclxuICAgICAgICBpZiAoc2VsZWN0ZWRJbmRleCAhPT0gMCkge1xyXG4gICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke3NlbGVjdC5vcHRpb25zW3NlbGVjdGVkSW5kZXhdLmlubmVyVGV4dH1gKTtcclxuXHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAocmVxdWlyZWQpIHtcclxuICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoXHJcbiAgICAgICAgdHlwZSA9PT0gXCJzZXQtcmVjdGFuZ2xlXCIgfHxcclxuICAgICAgICB0eXBlID09PSBcInNldC1yYWRpb1wiIHx8XHJcbiAgICAgICAgdHlwZSA9PT0gXCJzd2F0Y2hcIiB8fFxyXG4gICAgICAgIHR5cGUgPT09IFwiaW5wdXQtY2hlY2tib3hcIiB8fFxyXG4gICAgICAgIHR5cGUgPT09IFwicHJvZHVjdC1saXN0XCJcclxuICAgICAgKSB7XHJcbiAgICAgICAgY29uc3QgY2hlY2tlZCA9IHZhbHVlLnF1ZXJ5U2VsZWN0b3IoXCI6Y2hlY2tlZFwiKTtcclxuICAgICAgICBpZiAoY2hlY2tlZCkge1xyXG4gICAgICAgICAgY29uc3QgZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCA9ICgpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgcHJvZHVjdFZhcmlhbnRzbGlzdCA9IGNvbnZlcnRJbnRvQXJyYXkodmFsdWUuY2hpbGRyZW4pO1xyXG4gICAgICAgICAgICBjb25zdCBtYXRjaExhYmVsRm9yQ2hlY2tlZElucHV0ID0gKGlucHQpID0+XHJcbiAgICAgICAgICAgICAgaW5wdC5kYXRhc2V0LnByb2R1Y3RBdHRyaWJ1dGVWYWx1ZSA9PT0gY2hlY2tlZC52YWx1ZTtcclxuICAgICAgICAgICAgcmV0dXJuIHByb2R1Y3RWYXJpYW50c2xpc3QuZmlsdGVyKG1hdGNoTGFiZWxGb3JDaGVja2VkSW5wdXQpWzBdO1xyXG4gICAgICAgICAgfTtcclxuICAgICAgICAgIGlmICh0eXBlID09PSBcInNldC1yZWN0YW5nbGVcIiB8fCB0eXBlID09PSBcInNldC1yYWRpb1wiIHx8IHR5cGUgPT09IFwicHJvZHVjdC1saXN0XCIpIHtcclxuICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBpc0Jyb3dzZXJJRVxyXG4gICAgICAgICAgICAgID8gZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCgpLmlubmVyVGV4dC50cmltKClcclxuICAgICAgICAgICAgICA6IGNoZWNrZWQubGFiZWxzWzBdLmlubmVyVGV4dDtcclxuICAgICAgICAgICAgaWYgKGxhYmVsKSB7XHJcbiAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke2xhYmVsfWApO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgaWYgKHR5cGUgPT09IFwic3dhdGNoXCIpIHtcclxuICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBpc0Jyb3dzZXJJRVxyXG4gICAgICAgICAgICAgID8gZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCgpLmNoaWxkcmVuWzBdXHJcbiAgICAgICAgICAgICAgOiBjaGVja2VkLmxhYmVsc1swXS5jaGlsZHJlblswXTtcclxuICAgICAgICAgICAgaWYgKGxhYmVsKSB7XHJcbiAgICAgICAgICAgICAgb3B0aW9ucy5wdXNoKGAke29wdGlvblRpdGxlfToke2xhYmVsLnRpdGxlfWApO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgaWYgKHR5cGUgPT09IFwiaW5wdXQtY2hlY2tib3hcIikge1xyXG4gICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9Olllc2ApO1xyXG4gICAgICAgICAgfVxyXG5cclxuICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0eXBlID09PSBcImlucHV0LWNoZWNrYm94XCIpIHtcclxuICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06Tm9gKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChyZXF1aXJlZCkge1xyXG4gICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuICAgIGxldCBwcm9kdWN0VmFyaWFudCA9XHJcbiAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMubGVuZ3RoID09PSAwID8gb3B0aW9ucy5zb3J0KCkuam9pbihcIiwgXCIpIDogXCJ1bnNhdGlzZmllZFwiO1xyXG4gICAgY29uc3QgdmlldyA9ICQoXCIubW9kYWwtaGVhZGVyLXRpdGxlXCIpO1xyXG5cclxuICAgIGlmIChwcm9kdWN0VmFyaWFudCkge1xyXG4gICAgICBwcm9kdWN0VmFyaWFudCA9IHByb2R1Y3RWYXJpYW50ID09PSBcInVuc2F0aXNmaWVkXCIgPyBcIlwiIDogcHJvZHVjdFZhcmlhbnQ7XHJcbiAgICAgIGlmICh2aWV3LmF0dHIoXCJkYXRhLWV2ZW50LXR5cGVcIikpIHtcclxuICAgICAgICB2aWV3LmF0dHIoXCJkYXRhLXByb2R1Y3QtdmFyaWFudFwiLCBwcm9kdWN0VmFyaWFudCk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgY29uc3QgcHJvZHVjdE5hbWUgPSB2aWV3Lmh0bWwoKS5tYXRjaCgvJyguKj8pJy8pWzFdO1xyXG4gICAgICAgIGNvbnN0IGNhcmQgPSAkKGBbZGF0YS1uYW1lPVwiJHtwcm9kdWN0TmFtZX1cIl1gKTtcclxuICAgICAgICBjYXJkLmF0dHIoXCJkYXRhLXByb2R1Y3QtdmFyaWFudFwiLCBwcm9kdWN0VmFyaWFudCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXHJcbiAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcclxuICAgKi9cclxuICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XHJcbiAgICBzdXBlci51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKTtcclxuXHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiLm1vZGFsLWNvbnRlbnRcIikucmVtb3ZlQ2xhc3MoXCJoaWRlLWNvbnRlbnRcIik7XHJcbiAgfVxyXG59XHJcbiIsImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIChjZXJ0KSB7XHJcbiAgaWYgKHR5cGVvZiBjZXJ0ICE9PSBcInN0cmluZ1wiIHx8IGNlcnQubGVuZ3RoID09PSAwKSB7XHJcbiAgICByZXR1cm4gZmFsc2U7XHJcbiAgfVxyXG5cclxuICAvLyBBZGQgYW55IGN1c3RvbSBnaWZ0IGNlcnRpZmljYXRlIHZhbGlkYXRpb24gbG9naWMgaGVyZVxyXG4gIHJldHVybiB0cnVlO1xyXG59XHJcbiIsImltcG9ydCB1dGlscyBmcm9tIFwiQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHNcIjtcclxuaW1wb3J0IF8gZnJvbSBcImxvZGFzaFwiO1xyXG5pbXBvcnQgeyBpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkIH0gZnJvbSBcIi4vdXRpbHMvZm9ybS11dGlsc1wiO1xyXG5pbXBvcnQgeyBzaG93QWxlcnRNb2RhbCB9IGZyb20gXCIuLi9nbG9iYWwvbW9kYWxcIjtcclxuXHJcbi8qKlxyXG4gKiBJZiB0aGVyZSBhcmUgbm8gb3B0aW9ucyBmcm9tIGJjYXBwLCBhIHRleHQgZmllbGQgd2lsbCBiZSBzZW50LiBUaGlzIHdpbGwgY3JlYXRlIGEgc2VsZWN0IGVsZW1lbnQgdG8gaG9sZCBvcHRpb25zIGFmdGVyIHRoZSByZW1vdGUgcmVxdWVzdC5cclxuICogQHJldHVybnMge2pRdWVyeXxIVE1MRWxlbWVudH1cclxuICovXHJcbmZ1bmN0aW9uIG1ha2VTdGF0ZVJlcXVpcmVkKHN0YXRlRWxlbWVudCwgY29udGV4dCkge1xyXG4gIGNvbnN0IGF0dHJzID0gXy50cmFuc2Zvcm0oc3RhdGVFbGVtZW50LnByb3AoXCJhdHRyaWJ1dGVzXCIpLCAocmVzdWx0LCBpdGVtKSA9PiB7XHJcbiAgICBjb25zdCByZXQgPSByZXN1bHQ7XHJcbiAgICByZXRbaXRlbS5uYW1lXSA9IGl0ZW0udmFsdWU7XHJcbiAgICByZXR1cm4gcmV0O1xyXG4gIH0pO1xyXG5cclxuICBjb25zdCByZXBsYWNlbWVudEF0dHJpYnV0ZXMgPSB7XHJcbiAgICBpZDogYXR0cnMuaWQsXHJcbiAgICBcImRhdGEtbGFiZWxcIjogYXR0cnNbXCJkYXRhLWxhYmVsXCJdLFxyXG4gICAgY2xhc3M6IFwiZm9ybS1zZWxlY3RcIixcclxuICAgIG5hbWU6IGF0dHJzLm5hbWUsXHJcbiAgICBcImRhdGEtZmllbGQtdHlwZVwiOiBhdHRyc1tcImRhdGEtZmllbGQtdHlwZVwiXSxcclxuICB9O1xyXG5cclxuICBzdGF0ZUVsZW1lbnQucmVwbGFjZVdpdGgoJChcIjxzZWxlY3Q+PC9zZWxlY3Q+XCIsIHJlcGxhY2VtZW50QXR0cmlidXRlcykpO1xyXG5cclxuICBjb25zdCAkbmV3RWxlbWVudCA9ICQoJ1tkYXRhLWZpZWxkLXR5cGU9XCJTdGF0ZVwiXScpO1xyXG4gIGNvbnN0ICRoaWRkZW5JbnB1dCA9ICQoJ1tuYW1lKj1cIkZvcm1GaWVsZElzVGV4dFwiXScpO1xyXG5cclxuICBpZiAoJGhpZGRlbklucHV0Lmxlbmd0aCAhPT0gMCkge1xyXG4gICAgJGhpZGRlbklucHV0LnJlbW92ZSgpO1xyXG4gIH1cclxuXHJcbiAgaWYgKCRuZXdFbGVtZW50LnByZXYoKS5maW5kKFwic21hbGxcIikubGVuZ3RoID09PSAwKSB7XHJcbiAgICAvLyBTdHJpbmcgaXMgaW5qZWN0ZWQgZnJvbSBsb2NhbGl6ZXJcclxuICAgICRuZXdFbGVtZW50LnByZXYoKS5hcHBlbmQoYDxzbWFsbD4ke2NvbnRleHQucmVxdWlyZWR9PC9zbWFsbD5gKTtcclxuICB9IGVsc2Uge1xyXG4gICAgJG5ld0VsZW1lbnQucHJldigpLmZpbmQoXCJzbWFsbFwiKS5zaG93KCk7XHJcbiAgfVxyXG5cclxuICByZXR1cm4gJG5ld0VsZW1lbnQ7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBJZiBhIGNvdW50cnkgd2l0aCBzdGF0ZXMgaXMgdGhlIGRlZmF1bHQsIGEgc2VsZWN0IHdpbGwgYmUgc2VudCxcclxuICogSW4gdGhpcyBjYXNlIHdlIG5lZWQgdG8gYmUgYWJsZSB0byBzd2l0Y2ggdG8gYW4gaW5wdXQgZmllbGQgYW5kIGhpZGUgdGhlIHJlcXVpcmVkIGZpZWxkXHJcbiAqL1xyXG5mdW5jdGlvbiBtYWtlU3RhdGVPcHRpb25hbChzdGF0ZUVsZW1lbnQpIHtcclxuICBjb25zdCBhdHRycyA9IF8udHJhbnNmb3JtKHN0YXRlRWxlbWVudC5wcm9wKFwiYXR0cmlidXRlc1wiKSwgKHJlc3VsdCwgaXRlbSkgPT4ge1xyXG4gICAgY29uc3QgcmV0ID0gcmVzdWx0O1xyXG4gICAgcmV0W2l0ZW0ubmFtZV0gPSBpdGVtLnZhbHVlO1xyXG5cclxuICAgIHJldHVybiByZXQ7XHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IHJlcGxhY2VtZW50QXR0cmlidXRlcyA9IHtcclxuICAgIHR5cGU6IFwidGV4dFwiLFxyXG4gICAgaWQ6IGF0dHJzLmlkLFxyXG4gICAgXCJkYXRhLWxhYmVsXCI6IGF0dHJzW1wiZGF0YS1sYWJlbFwiXSxcclxuICAgIGNsYXNzOiBcImZvcm0taW5wdXRcIixcclxuICAgIG5hbWU6IGF0dHJzLm5hbWUsXHJcbiAgICBcImRhdGEtZmllbGQtdHlwZVwiOiBhdHRyc1tcImRhdGEtZmllbGQtdHlwZVwiXSxcclxuICB9O1xyXG5cclxuICBzdGF0ZUVsZW1lbnQucmVwbGFjZVdpdGgoJChcIjxpbnB1dCAvPlwiLCByZXBsYWNlbWVudEF0dHJpYnV0ZXMpKTtcclxuXHJcbiAgY29uc3QgJG5ld0VsZW1lbnQgPSAkKCdbZGF0YS1maWVsZC10eXBlPVwiU3RhdGVcIl0nKTtcclxuXHJcbiAgaWYgKCRuZXdFbGVtZW50Lmxlbmd0aCAhPT0gMCkge1xyXG4gICAgaW5zZXJ0U3RhdGVIaWRkZW5GaWVsZCgkbmV3RWxlbWVudCk7XHJcbiAgICAkbmV3RWxlbWVudC5wcmV2KCkuZmluZChcInNtYWxsXCIpLmhpZGUoKTtcclxuICB9XHJcblxyXG4gIHJldHVybiAkbmV3RWxlbWVudDtcclxufVxyXG5cclxuLyoqXHJcbiAqIEFkZHMgdGhlIGFycmF5IG9mIG9wdGlvbnMgZnJvbSB0aGUgcmVtb3RlIHJlcXVlc3QgdG8gdGhlIG5ld2x5IGNyZWF0ZWQgc2VsZWN0IGJveC5cclxuICogQHBhcmFtIHtPYmplY3R9IHN0YXRlc0FycmF5XHJcbiAqIEBwYXJhbSB7alF1ZXJ5fSAkc2VsZWN0RWxlbWVudFxyXG4gKiBAcGFyYW0ge09iamVjdH0gb3B0aW9uc1xyXG4gKi9cclxuZnVuY3Rpb24gYWRkT3B0aW9ucyhzdGF0ZXNBcnJheSwgJHNlbGVjdEVsZW1lbnQsIG9wdGlvbnMpIHtcclxuICBjb25zdCBjb250YWluZXIgPSBbXTtcclxuXHJcbiAgY29udGFpbmVyLnB1c2goYDxvcHRpb24gdmFsdWU9XCJcIj4ke3N0YXRlc0FycmF5LnByZWZpeH08L29wdGlvbj5gKTtcclxuXHJcbiAgaWYgKCFfLmlzRW1wdHkoJHNlbGVjdEVsZW1lbnQpKSB7XHJcbiAgICBfLmVhY2goc3RhdGVzQXJyYXkuc3RhdGVzLCAoc3RhdGVPYmopID0+IHtcclxuICAgICAgaWYgKG9wdGlvbnMudXNlSWRGb3JTdGF0ZXMpIHtcclxuICAgICAgICBjb250YWluZXIucHVzaChgPG9wdGlvbiB2YWx1ZT1cIiR7c3RhdGVPYmouaWR9XCI+JHtzdGF0ZU9iai5uYW1lfTwvb3B0aW9uPmApO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGNvbnRhaW5lci5wdXNoKFxyXG4gICAgICAgICAgYDxvcHRpb24gdmFsdWU9XCIke3N0YXRlT2JqLm5hbWV9XCI+JHtzdGF0ZU9iai5sYWJlbCA/IHN0YXRlT2JqLmxhYmVsIDogc3RhdGVPYmoubmFtZX08L29wdGlvbj5gXHJcbiAgICAgICAgKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgJHNlbGVjdEVsZW1lbnQuaHRtbChjb250YWluZXIuam9pbihcIiBcIikpO1xyXG4gIH1cclxufVxyXG5cclxuLyoqXHJcbiAqXHJcbiAqIEBwYXJhbSB7alF1ZXJ5fSBzdGF0ZUVsZW1lbnRcclxuICogQHBhcmFtIHtPYmplY3R9IGNvbnRleHRcclxuICogQHBhcmFtIHtPYmplY3R9IG9wdGlvbnNcclxuICogQHBhcmFtIHtGdW5jdGlvbn0gY2FsbGJhY2tcclxuICovXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIChzdGF0ZUVsZW1lbnQsIGNvbnRleHQgPSB7fSwgb3B0aW9ucywgY2FsbGJhY2spIHtcclxuICAvKipcclxuICAgKiBCYWNrd2FyZHMgY29tcGF0aWJsZSBmb3IgdGhyZWUgcGFyYW1ldGVycyBpbnN0ZWFkIG9mIGZvdXJcclxuICAgKlxyXG4gICAqIEF2YWlsYWJsZSBvcHRpb25zOlxyXG4gICAqXHJcbiAgICogdXNlSWRGb3JTdGF0ZXMge0Jvb2x9IC0gR2VuZXJhdGVzIHN0YXRlcyBkcm9wZG93biB1c2luZyBpZCBmb3IgdmFsdWVzIGluc3RlYWQgb2Ygc3RyaW5nc1xyXG4gICAqL1xyXG4gIGlmICh0eXBlb2Ygb3B0aW9ucyA9PT0gXCJmdW5jdGlvblwiKSB7XHJcbiAgICAvKiBlc2xpbnQtZGlzYWJsZSBuby1wYXJhbS1yZWFzc2lnbiAqL1xyXG4gICAgY2FsbGJhY2sgPSBvcHRpb25zO1xyXG4gICAgb3B0aW9ucyA9IHt9O1xyXG4gICAgLyogZXNsaW50LWVuYWJsZSBuby1wYXJhbS1yZWFzc2lnbiAqL1xyXG4gIH1cclxuXHJcbiAgJCgnc2VsZWN0W2RhdGEtZmllbGQtdHlwZT1cIkNvdW50cnlcIl0nKS5vbihcImNoYW5nZVwiLCAoZXZlbnQpID0+IHtcclxuICAgIGNvbnN0IGNvdW50cnlOYW1lID0gJChldmVudC5jdXJyZW50VGFyZ2V0KS52YWwoKTtcclxuXHJcbiAgICBpZiAoY291bnRyeU5hbWUgPT09IFwiXCIpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIHV0aWxzLmFwaS5jb3VudHJ5LmdldEJ5TmFtZShjb3VudHJ5TmFtZSwgKGVyciwgcmVzcG9uc2UpID0+IHtcclxuICAgICAgaWYgKGVycikge1xyXG4gICAgICAgIHNob3dBbGVydE1vZGFsKGNvbnRleHQuc3RhdGVfZXJyb3IpO1xyXG4gICAgICAgIHJldHVybiBjYWxsYmFjayhlcnIpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCAkY3VycmVudElucHV0ID0gJCgnW2RhdGEtZmllbGQtdHlwZT1cIlN0YXRlXCJdJyk7XHJcblxyXG4gICAgICBpZiAoIV8uaXNFbXB0eShyZXNwb25zZS5kYXRhLnN0YXRlcykpIHtcclxuICAgICAgICAvLyBUaGUgZWxlbWVudCBtYXkgaGF2ZSBiZWVuIHJlcGxhY2VkIHdpdGggYSBzZWxlY3QsIHJlc2VsZWN0IGl0XHJcbiAgICAgICAgY29uc3QgJHNlbGVjdEVsZW1lbnQgPSBtYWtlU3RhdGVSZXF1aXJlZCgkY3VycmVudElucHV0LCBjb250ZXh0KTtcclxuXHJcbiAgICAgICAgYWRkT3B0aW9ucyhyZXNwb25zZS5kYXRhLCAkc2VsZWN0RWxlbWVudCwgb3B0aW9ucyk7XHJcbiAgICAgICAgY2FsbGJhY2sobnVsbCwgJHNlbGVjdEVsZW1lbnQpO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGNvbnN0IG5ld0VsZW1lbnQgPSBtYWtlU3RhdGVPcHRpb25hbCgkY3VycmVudElucHV0LCBjb250ZXh0KTtcclxuXHJcbiAgICAgICAgY2FsbGJhY2sobnVsbCwgbmV3RWxlbWVudCk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH0pO1xyXG59XHJcbiIsImNvbnN0IFRSQU5TTEFUSU9OUyA9IFwidHJhbnNsYXRpb25zXCI7XHJcbmNvbnN0IGlzVHJhbnNsYXRpb25EaWN0aW9uYXJ5Tm90RW1wdHkgPSAoZGljdGlvbmFyeSkgPT5cclxuICAhIU9iamVjdC5rZXlzKGRpY3Rpb25hcnlbVFJBTlNMQVRJT05TXSkubGVuZ3RoO1xyXG5jb25zdCBjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5ID0gKC4uLmRpY3Rpb25hcnlKc29uTGlzdCkgPT4ge1xyXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZGljdGlvbmFyeUpzb25MaXN0Lmxlbmd0aDsgaSsrKSB7XHJcbiAgICBjb25zdCBkaWN0aW9uYXJ5ID0gSlNPTi5wYXJzZShkaWN0aW9uYXJ5SnNvbkxpc3RbaV0pO1xyXG4gICAgaWYgKGlzVHJhbnNsYXRpb25EaWN0aW9uYXJ5Tm90RW1wdHkoZGljdGlvbmFyeSkpIHtcclxuICAgICAgcmV0dXJuIGRpY3Rpb25hcnk7XHJcbiAgICB9XHJcbiAgfVxyXG59O1xyXG5cclxuLyoqXHJcbiAqIGRlZmluZXMgVHJhbnNsYXRpb24gRGljdGlvbmFyeSB0byB1c2VcclxuICogQHBhcmFtIGNvbnRleHQgcHJvdmlkZXMgYWNjZXNzIHRvIDMgdmFsaWRhdGlvbiBKU09OcyBmcm9tIGVuLmpzb246XHJcbiAqIHZhbGlkYXRpb25fbWVzc2FnZXMsIHZhbGlkYXRpb25fZmFsbGJhY2tfbWVzc2FnZXMgYW5kIGRlZmF1bHRfbWVzc2FnZXNcclxuICogQHJldHVybnMge09iamVjdH1cclxuICovXHJcbmV4cG9ydCBjb25zdCBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkgPSAoY29udGV4dCkgPT4ge1xyXG4gIGNvbnN0IHtcclxuICAgIHZhbGlkYXRpb25EaWN0aW9uYXJ5SlNPTixcclxuICAgIHZhbGlkYXRpb25GYWxsYmFja0RpY3Rpb25hcnlKU09OLFxyXG4gICAgdmFsaWRhdGlvbkRlZmF1bHREaWN0aW9uYXJ5SlNPTixcclxuICB9ID0gY29udGV4dDtcclxuICBjb25zdCBhY3RpdmVEaWN0aW9uYXJ5ID0gY2hvb3NlQWN0aXZlRGljdGlvbmFyeShcclxuICAgIHZhbGlkYXRpb25EaWN0aW9uYXJ5SlNPTixcclxuICAgIHZhbGlkYXRpb25GYWxsYmFja0RpY3Rpb25hcnlKU09OLFxyXG4gICAgdmFsaWRhdGlvbkRlZmF1bHREaWN0aW9uYXJ5SlNPTlxyXG4gICk7XHJcbiAgY29uc3QgbG9jYWxpemF0aW9ucyA9IE9iamVjdC52YWx1ZXMoYWN0aXZlRGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKTtcclxuICBjb25zdCB0cmFuc2xhdGlvbktleXMgPSBPYmplY3Qua2V5cyhhY3RpdmVEaWN0aW9uYXJ5W1RSQU5TTEFUSU9OU10pLm1hcCgoa2V5KSA9PlxyXG4gICAga2V5LnNwbGl0KFwiLlwiKS5wb3AoKVxyXG4gICk7XHJcblxyXG4gIHJldHVybiB0cmFuc2xhdGlvbktleXMucmVkdWNlKChhY2MsIGtleSwgaSkgPT4ge1xyXG4gICAgYWNjW2tleV0gPSBsb2NhbGl6YXRpb25zW2ldO1xyXG4gICAgcmV0dXJuIGFjYztcclxuICB9LCB7fSk7XHJcbn07XHJcbiJdLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9pbmhlcml0c0xvb3NlIiwiY29uc3RydWN0b3IiLCJfc2V0UHJvdG90eXBlT2YiLCJQYWdlTWFuYWdlciIsImNoZWNrSXNHaWZ0Q2VydFZhbGlkIiwiY3JlYXRlVHJhbnNsYXRpb25EaWN0aW9uYXJ5IiwidXRpbHMiLCJTaGlwcGluZ0VzdGltYXRvciIsImRlZmF1bHRNb2RhbCIsIk1vZGFsRXZlbnRzIiwic3dhbCIsIkNhcnRJdGVtRGV0YWlscyIsIkNhcnQiLCJfUGFnZU1hbmFnZXIiLCJfcHJvdG8iLCJvblJlYWR5IiwiJG1vZGFsIiwiJGNhcnRQYWdlQ29udGVudCIsIiQiLCIkY2FydENvbnRlbnQiLCIkY2FydE1lc3NhZ2VzIiwiJGNhcnRUb3RhbHMiLCIkY2FydEFkZGl0aW9uYWxDaGVja291dEJ0bnMiLCIkb3ZlcmxheSIsImhpZGUiLCIkYWN0aXZlQ2FydEl0ZW1JZCIsIiRhY3RpdmVDYXJ0SXRlbUJ0bkFjdGlvbiIsInNldEFwcGxlUGF5U3VwcG9ydCIsImJpbmRFdmVudHMiLCJ3aW5kb3ciLCJBcHBsZVBheVNlc3Npb24iLCJhZGRDbGFzcyIsImNhcnRVcGRhdGUiLCIkdGFyZ2V0IiwiX3RoaXMiLCJpdGVtSWQiLCJkYXRhIiwiJGVsIiwib2xkUXR5IiwicGFyc2VJbnQiLCJ2YWwiLCJtYXhRdHkiLCJtaW5RdHkiLCJtaW5FcnJvciIsIm1heEVycm9yIiwibmV3UXR5IiwiZmlyZSIsInRleHQiLCJpY29uIiwic2hvdyIsImFwaSIsImNhcnQiLCJpdGVtVXBkYXRlIiwiZXJyIiwicmVzcG9uc2UiLCJzdGF0dXMiLCJyZW1vdmUiLCJyZWZyZXNoQ29udGVudCIsImVycm9ycyIsImpvaW4iLCJjYXJ0VXBkYXRlUXR5VGV4dENoYW5nZSIsInByZVZhbCIsIl90aGlzMiIsIk51bWJlciIsImludmFsaWRFbnRyeSIsImNvbnRleHQiLCJpbnZhbGlkRW50cnlNZXNzYWdlIiwicmVwbGFjZSIsImNhcnRSZW1vdmVJdGVtIiwiX3RoaXMzIiwiaXRlbVJlbW92ZSIsImNhcnRFZGl0T3B0aW9ucyIsInByb2R1Y3RJZCIsIl90aGlzNCIsImFzc2lnbiIsInByb2R1Y3RGb3JDaGFuZ2VJZCIsIm1vZGFsIiwib3B0aW9ucyIsInRlbXBsYXRlIiwib3BlbiIsImZpbmQiLCJwcm9kdWN0QXR0cmlidXRlcyIsImNvbmZpZ3VyZUluQ2FydCIsInVwZGF0ZUNvbnRlbnQiLCJjb250ZW50Iiwib3B0aW9uQ2hhbmdlSGFuZGxlciIsIiRwcm9kdWN0T3B0aW9uc0NvbnRhaW5lciIsIm1vZGFsQm9keVJlc2VydmVkSGVpZ2h0Iiwib3V0ZXJIZWlnaHQiLCJjc3MiLCJoYXNDbGFzcyIsIm9uZSIsIm9wZW5lZCIsIm9uU3VibWl0IiwiX3giLCJfb25TdWJtaXQiLCJfY2FsbGVlIiwiZXZlbnQiLCJmb3JtRGF0YSIsIl9yZXNwb25zZSIsIl90IiwiX2NvbnRleHQiLCJwcmV2ZW50RGVmYXVsdCIsIkZvcm1EYXRhIiwidGFyZ2V0IiwiZmV0Y2giLCJtZXRob2QiLCJib2R5IiwiaGVhZGVycyIsIm9rIiwiRXJyb3IiLCJjbG9zZSIsImxvY2F0aW9uIiwicmVsb2FkIiwiY29uc29sZSIsImVycm9yIiwibW9kYWxGb3JtIiwiYWRkRXZlbnRMaXN0ZW5lciIsInByb2R1Y3REZXRhaWxzIiwiYmluZEdpZnRXcmFwcGluZ0Zvcm0iLCJob29rcyIsIm9uIiwiY3VycmVudFRhcmdldCIsIiRmb3JtIiwiJHN1Ym1pdCIsIiRtZXNzYWdlQm94Iiwib3B0aW9uQ2hhbmdlIiwic2VyaWFsaXplIiwicmVzdWx0IiwicHVyY2hhc2luZ19tZXNzYWdlIiwicHJvcCIsInB1cmNoYXNhYmxlIiwiaW5zdG9jayIsIl90aGlzNSIsIiRjYXJ0SXRlbXNSb3dzIiwiJGNhcnRQYWdlVGl0bGUiLCJ0b3RhbHMiLCJwYWdlVGl0bGUiLCJzdGF0dXNNZXNzYWdlcyIsImFkZGl0aW9uYWxDaGVja291dEJ1dHRvbnMiLCJnZXRDb250ZW50IiwiaHRtbCIsInJlcGxhY2VXaXRoIiwicXVhbnRpdHkiLCJ0cmlnZ2VyIiwiZmlsdGVyIiwiYmluZENhcnRFdmVudHMiLCJfdGhpczYiLCJkZWJvdW5jZVRpbWVvdXQiLCJfYmluZCIsIl9kZWJvdW5jZSIsIm9uUXR5Rm9jdXMiLCJjaGFuZ2UiLCJzdHJpbmciLCJzaG93Q2FuY2VsQnV0dG9uIiwiY2FuY2VsQnV0dG9uVGV4dCIsImJpbmRQcm9tb0NvZGVFdmVudHMiLCJfdGhpczciLCIkY291cG9uQ29udGFpbmVyIiwiJGNvdXBvbkZvcm0iLCIkY29kZUlucHV0IiwiY29kZSIsImFwcGx5Q29kZSIsImJpbmRHaWZ0Q2VydGlmaWNhdGVFdmVudHMiLCJfdGhpczgiLCIkY2VydENvbnRhaW5lciIsIiRjZXJ0Rm9ybSIsIiRjZXJ0SW5wdXQiLCJ0b2dnbGUiLCJ2YWxpZGF0aW9uRGljdGlvbmFyeSIsImludmFsaWRfZ2lmdF9jZXJ0aWZpY2F0ZSIsImFwcGx5R2lmdENlcnRpZmljYXRlIiwicmVzcCIsImJpbmRHaWZ0V3JhcHBpbmdFdmVudHMiLCJfdGhpczkiLCJnZXRJdGVtR2lmdFdyYXBwaW5nT3B0aW9ucyIsImNvbmZpcm0iLCJnaWZ0V3JhcHBpbmdSZW1vdmVNZXNzYWdlIiwiJHNlbGVjdCIsImlkIiwiaW5kZXgiLCJhbGxvd01lc3NhZ2UiLCJ0b2dnbGVWaWV3cyIsIiRzaW5nbGVGb3JtIiwiJG11bHRpRm9ybSIsInNoaXBwaW5nRXJyb3JNZXNzYWdlcyIsImNvdW50cnkiLCJzaGlwcGluZ0NvdW50cnlFcnJvck1lc3NhZ2UiLCJwcm92aW5jZSIsInNoaXBwaW5nUHJvdmluY2VFcnJvck1lc3NhZ2UiLCJzaGlwcGluZ0VzdGltYXRvciIsImRlZmF1bHQiLCJzdGF0ZUNvdW50cnkiLCJub2QiLCJWYWxpZGF0b3JzIiwiYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSIsImNvbGxhcHNpYmxlRmFjdG9yeSIsIiRlbGVtZW50IiwiJHN0YXRlIiwiaXNFc3RpbWF0b3JGb3JtT3BlbmVkIiwiaW5pdEZvcm1WYWxpZGF0aW9uIiwiYmluZFN0YXRlQ291bnRyeUNoYW5nZSIsImJpbmRFc3RpbWF0b3JFdmVudHMiLCJzaGlwcGluZ0VzdGltYXRvckFsZXJ0Iiwic2hpcHBpbmdWYWxpZGF0b3IiLCJzdWJtaXQiLCJ0YXAiLCJhdHRyIiwicmVtb3ZlQXR0ciIsInBlcmZvcm1DaGVjayIsImFyZUFsbCIsImJpbmRWYWxpZGF0aW9uIiwiYmluZFN0YXRlVmFsaWRhdGlvbiIsImJpbmRVUFNSYXRlcyIsImFkZCIsInNlbGVjdG9yIiwidmFsaWRhdGUiLCJjYiIsImNvdW50cnlJZCIsImlzTmFOIiwiZXJyb3JNZXNzYWdlIiwiJGVsZSIsImVsZVZhbCIsIlVQU1JhdGVUb2dnbGUiLCIkZXN0aW1hdG9yRm9ybVVwcyIsIiRlc3RpbWF0b3JGb3JtRGVmYXVsdCIsInRvZ2dsZUNsYXNzIiwiJGxhc3QiLCJ1c2VJZEZvclN0YXRlcyIsImZpZWxkIiwiJGZpZWxkIiwiZ2V0U3RhdHVzIiwiaXMiLCJjbGVhblVwU3RhdGVWYWxpZGF0aW9uIiwicmVtb3ZlQ2xhc3MiLCJ0b2dnbGVFc3RpbWF0b3JGb3JtU3RhdGUiLCJ0b2dnbGVCdXR0b24iLCJidXR0b25TZWxlY3RvciIsIiR0b2dnbGVDb250YWluZXIiLCJjaGFuZ2VBdHRyaWJ1dGVzT25Ub2dnbGUiLCJzZWxlY3RvclRvQWN0aXZhdGUiLCIkZXN0aW1hdG9yQ29udGFpbmVyIiwiJGVzdGltYXRvckZvcm0iLCJwYXJhbXMiLCJjb3VudHJ5X2lkIiwic3RhdGVfaWQiLCJjaXR5IiwiemlwX2NvZGUiLCJnZXRTaGlwcGluZ1F1b3RlcyIsImNsaWNrRXZlbnQiLCJxdW90ZUlkIiwic3VibWl0U2hpcHBpbmdRdW90ZSIsIlByb2R1Y3REZXRhaWxzQmFzZSIsIm9wdGlvbkNoYW5nZURlY29yYXRvciIsImlzQnJvd3NlcklFIiwiY29udmVydEludG9BcnJheSIsIl9Qcm9kdWN0RGV0YWlsc0Jhc2UiLCIkc2NvcGUiLCJwcm9kdWN0QXR0cmlidXRlc0RhdGEiLCJfJHByb2R1Y3RPcHRpb25zRWxlbWUiLCIkcHJvZHVjdE9wdGlvbnNFbGVtZW50IiwiaGFzT3B0aW9ucyIsInRyaW0iLCJoYXNEZWZhdWx0T3B0aW9ucyIsInNldFByb2R1Y3RWYXJpYW50Iiwib3B0aW9uQ2hhbmdlQ2FsbGJhY2siLCJfaXNFbXB0eSIsInVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzIiwidW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcyIsImVhY2giLCJvcHRpb25MYWJlbCIsImNoaWxkcmVuIiwiaW5uZXJUZXh0Iiwib3B0aW9uVGl0bGUiLCJzcGxpdCIsInJlcXVpcmVkIiwidG9Mb3dlckNhc2UiLCJpbmNsdWRlcyIsInR5cGUiLCJnZXRBdHRyaWJ1dGUiLCJxdWVyeVNlbGVjdG9yIiwicHVzaCIsImlzU2F0aXNmaWVkIiwiQXJyYXkiLCJmcm9tIiwicXVlcnlTZWxlY3RvckFsbCIsImV2ZXJ5Iiwic2VsZWN0Iiwic2VsZWN0ZWRJbmRleCIsImRhdGVTdHJpbmciLCJtYXAiLCJ4IiwiY2hlY2tlZCIsImdldFNlbGVjdGVkT3B0aW9uTGFiZWwiLCJwcm9kdWN0VmFyaWFudHNsaXN0IiwibWF0Y2hMYWJlbEZvckNoZWNrZWRJbnB1dCIsImlucHQiLCJkYXRhc2V0IiwicHJvZHVjdEF0dHJpYnV0ZVZhbHVlIiwibGFiZWwiLCJsYWJlbHMiLCJ0aXRsZSIsInByb2R1Y3RWYXJpYW50Iiwic29ydCIsInZpZXciLCJwcm9kdWN0TmFtZSIsIm1hdGNoIiwiY2FyZCIsImNlcnQiLCJpbnNlcnRTdGF0ZUhpZGRlbkZpZWxkIiwic2hvd0FsZXJ0TW9kYWwiLCJtYWtlU3RhdGVSZXF1aXJlZCIsInN0YXRlRWxlbWVudCIsImF0dHJzIiwiX3RyYW5zZm9ybSIsIml0ZW0iLCJyZXQiLCJuYW1lIiwicmVwbGFjZW1lbnRBdHRyaWJ1dGVzIiwiJG5ld0VsZW1lbnQiLCIkaGlkZGVuSW5wdXQiLCJwcmV2IiwiYXBwZW5kIiwibWFrZVN0YXRlT3B0aW9uYWwiLCJhZGRPcHRpb25zIiwic3RhdGVzQXJyYXkiLCIkc2VsZWN0RWxlbWVudCIsImNvbnRhaW5lciIsInByZWZpeCIsIl9lYWNoIiwic3RhdGVzIiwic3RhdGVPYmoiLCJjYWxsYmFjayIsImNvdW50cnlOYW1lIiwiZ2V0QnlOYW1lIiwic3RhdGVfZXJyb3IiLCIkY3VycmVudElucHV0IiwibmV3RWxlbWVudCIsIlRSQU5TTEFUSU9OUyIsImlzVHJhbnNsYXRpb25EaWN0aW9uYXJ5Tm90RW1wdHkiLCJkaWN0aW9uYXJ5Iiwia2V5cyIsImNob29zZUFjdGl2ZURpY3Rpb25hcnkiLCJKU09OIiwicGFyc2UiLCJ1bmRlZmluZWQiLCJ2YWxpZGF0aW9uRGljdGlvbmFyeUpTT04iLCJ2YWxpZGF0aW9uRmFsbGJhY2tEaWN0aW9uYXJ5SlNPTiIsInZhbGlkYXRpb25EZWZhdWx0RGljdGlvbmFyeUpTT04iLCJhY3RpdmVEaWN0aW9uYXJ5IiwibG9jYWxpemF0aW9ucyIsInZhbHVlcyIsInRyYW5zbGF0aW9uS2V5cyIsImtleSIsInBvcCIsInJlZHVjZSIsImFjYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9