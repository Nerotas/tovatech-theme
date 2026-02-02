"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_category_js"],{

/***/ "./assets/js/theme/category.js":
/*!*************************************!*\
  !*** ./assets/js/theme/category.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Category)
/* harmony export */ });
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./catalog */ "./assets/js/theme/catalog.js");
/* harmony import */ var _global_compare_products__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./global/compare-products */ "./assets/js/theme/global/compare-products.js");
/* harmony import */ var _common_faceted_search__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/faceted-search */ "./assets/js/theme/common/faceted-search.js");
/* harmony import */ var _theme_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../theme/common/utils/translations-utils */ "./assets/js/theme/common/utils/translations-utils.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }





var Category = /*#__PURE__*/function (_CatalogPage) {
  function Category(context) {
    var _this;
    _this = _CatalogPage.call(this, context) || this;
    _this.validationDictionary = (0,_theme_common_utils_translations_utils__WEBPACK_IMPORTED_MODULE_4__.createTranslationDictionary)(context);
    return _this;
  }
  _inheritsLoose(Category, _CatalogPage);
  var _proto = Category.prototype;
  _proto.setLiveRegionAttributes = function setLiveRegionAttributes($element, roleType, ariaLiveStatus) {
    $element.attr({
      role: roleType,
      "aria-live": ariaLiveStatus
    });
  };
  _proto.makeShopByPriceFilterAccessible = function makeShopByPriceFilterAccessible() {
    var _this2 = this;
    if (!$("[data-shop-by-price]").length) return;
    if ($(".navList-action").hasClass("is-active")) {
      $("a.navList-action.is-active").focus();
    }
    $("a.navList-action").on("click", function () {
      return _this2.setLiveRegionAttributes($("span.price-filter-message"), "status", "assertive");
    });
  }

  /**
   * Fetch tank_volume_gal custom field for products on the page using GraphQL
   */;
  _proto.fetchTankSizes =
  /*#__PURE__*/
  function () {
    var _fetchTankSizes = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var $tankSizePlaceholders, productIds, query, _data$data, response, data, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            $tankSizePlaceholders = $("[data-tank-size-placeholder]");
            console.log("Tank size placeholders found:", $tankSizePlaceholders.length);
            if ($tankSizePlaceholders.length) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            // Collect all product IDs from the page
            productIds = [];
            $tankSizePlaceholders.each(function (_, el) {
              var productId = $(el).data("product-id");
              if (productId) {
                productIds.push(productId);
              }
            });
            console.log("Product IDs to fetch:", productIds);
            if (productIds.length) {
              _context.n = 2;
              break;
            }
            return _context.a(2);
          case 2:
            // GraphQL query to fetch custom fields for multiple products
            query = "\n      query getProductCustomFields($productIds: [Int!]) {\n        site {\n          products(entityIds: $productIds, first: 50) {\n            edges {\n              node {\n                entityId\n                customFields {\n                  edges {\n                    node {\n                      name\n                      value\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    ";
            _context.p = 3;
            _context.n = 4;
            return fetch("/graphql", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + this.context.graphQLToken
              },
              credentials: "same-origin",
              body: JSON.stringify({
                query: query,
                variables: {
                  productIds: productIds
                }
              })
            });
          case 4:
            response = _context.v;
            _context.n = 5;
            return response.json();
          case 5:
            data = _context.v;
            console.log("GraphQL response:", data);
            if (data != null && (_data$data = data.data) != null && (_data$data = _data$data.site) != null && (_data$data = _data$data.products) != null && _data$data.edges) {
              data.data.site.products.edges.forEach(function (edge) {
                var _product$customFields;
                var product = edge.node;
                var customFields = ((_product$customFields = product.customFields) == null ? void 0 : _product$customFields.edges) || [];
                console.log("Product " + product.entityId + " custom fields:", customFields);

                // Find tank_volume_gal custom field
                var tankVolumeField = customFields.find(function (cf) {
                  return cf.node.name === "tank_volume_gal";
                });
                if (tankVolumeField) {
                  var $placeholder = $("[data-tank-size-placeholder][data-product-id=\"" + product.entityId + "\"]");
                  console.log("Setting tank size for product " + product.entityId + ":", tankVolumeField.node.value);
                  $placeholder.text("Tank: " + tankVolumeField.node.value + " gal").css("display", "block");
                }
              });
            }
            _context.n = 7;
            break;
          case 6:
            _context.p = 6;
            _t = _context.v;
            console.error("Error fetching tank sizes:", _t);
          case 7:
            return _context.a(2);
        }
      }, _callee, this, [[3, 6]]);
    }));
    function fetchTankSizes() {
      return _fetchTankSizes.apply(this, arguments);
    }
    return fetchTankSizes;
  }();
  _proto.onReady = function onReady() {
    var _this3 = this;
    this.arrangeFocusOnSortBy();
    $('[data-button-type="add-cart"]').on("click", function (e) {
      return _this3.setLiveRegionAttributes($(e.currentTarget).next(), "status", "polite");
    });
    this.makeShopByPriceFilterAccessible();
    (0,_global_compare_products__WEBPACK_IMPORTED_MODULE_2__["default"])(this.context);
    if ($("#facetedSearch").length > 0) {
      this.initFacetedSearch();
    } else {
      this.onSortBySubmit = this.onSortBySubmit.bind(this);
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__.hooks.on("sortBy-submitted", this.onSortBySubmit);
    }
    $("a.reset-btn").on("click", function () {
      return _this3.setLiveRegionsAttributes($("span.reset-message"), "status", "polite");
    });
    this.ariaNotifyNoProducts();

    // Fetch and display tank sizes for products
    this.fetchTankSizes();
  };
  _proto.ariaNotifyNoProducts = function ariaNotifyNoProducts() {
    var $noProductsMessage = $("[data-no-products-notification]");
    if ($noProductsMessage.length) {
      $noProductsMessage.focus();
    }
  };
  _proto.initFacetedSearch = function initFacetedSearch() {
    var _this4 = this;
    var _this$validationDicti = this.validationDictionary,
      onMinPriceError = _this$validationDicti.price_min_evaluation,
      onMaxPriceError = _this$validationDicti.price_max_evaluation,
      minPriceNotEntered = _this$validationDicti.price_min_not_entered,
      maxPriceNotEntered = _this$validationDicti.price_max_not_entered,
      onInvalidPrice = _this$validationDicti.price_invalid_value;
    var $productListingContainer = $("#product-listing-container");
    var $facetedSearchContainer = $("#faceted-search-container");
    var productsPerPage = this.context.categoryProductsPerPage;
    var requestOptions = {
      config: {
        category: {
          shop_by_price: true,
          products: {
            limit: productsPerPage
          }
        }
      },
      template: {
        productListing: "category/product-listing",
        sidebar: "category/sidebar"
      },
      showMore: "category/show-more"
    };
    this.facetedSearch = new _common_faceted_search__WEBPACK_IMPORTED_MODULE_3__["default"](requestOptions, function (content) {
      $productListingContainer.html(content.productListing);
      $facetedSearchContainer.html(content.sidebar);
      $("body").triggerHandler("compareReset");
      $("html, body").animate({
        scrollTop: 0
      }, 100);

      // Re-fetch tank sizes after faceted search updates
      _this4.fetchTankSizes();
    }, {
      validationErrorMessages: {
        onMinPriceError: onMinPriceError,
        onMaxPriceError: onMaxPriceError,
        minPriceNotEntered: minPriceNotEntered,
        maxPriceNotEntered: maxPriceNotEntered,
        onInvalidPrice: onInvalidPrice
      }
    });
  };
  return Category;
}(_catalog__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }),

/***/ "./assets/js/theme/common/utils/translations-utils.js":
/*!************************************************************!*\
  !*** ./assets/js/theme/common/utils/translations-utils.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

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

/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jYXRlZ29yeV9qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OzBCQUNBLHVLQUFBQSxDQUFBLEVBQUFDLENBQUEsRUFBQUMsQ0FBQSx3QkFBQUMsTUFBQSxHQUFBQSxNQUFBLE9BQUFDLENBQUEsR0FBQUYsQ0FBQSxDQUFBRyxRQUFBLGtCQUFBQyxDQUFBLEdBQUFKLENBQUEsQ0FBQUssV0FBQSw4QkFBQUMsRUFBQU4sQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBQyxDQUFBLEdBQUFMLENBQUEsSUFBQUEsQ0FBQSxDQUFBTSxTQUFBLFlBQUFDLFNBQUEsR0FBQVAsQ0FBQSxHQUFBTyxTQUFBLEVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxNQUFBLENBQUFMLENBQUEsQ0FBQUMsU0FBQSxVQUFBSyxtQkFBQSxDQUFBSCxDQUFBLHVCQUFBVixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxRQUFBRSxDQUFBLEVBQUFDLENBQUEsRUFBQUcsQ0FBQSxFQUFBSSxDQUFBLE1BQUFDLENBQUEsR0FBQVgsQ0FBQSxRQUFBWSxDQUFBLE9BQUFDLENBQUEsS0FBQUYsQ0FBQSxLQUFBYixDQUFBLEtBQUFnQixDQUFBLEVBQUFwQixDQUFBLEVBQUFxQixDQUFBLEVBQUFDLENBQUEsRUFBQU4sQ0FBQSxFQUFBTSxDQUFBLENBQUFDLElBQUEsQ0FBQXZCLENBQUEsTUFBQXNCLENBQUEsV0FBQUEsRUFBQXJCLENBQUEsRUFBQUMsQ0FBQSxXQUFBTSxDQUFBLEdBQUFQLENBQUEsRUFBQVEsQ0FBQSxNQUFBRyxDQUFBLEdBQUFaLENBQUEsRUFBQW1CLENBQUEsQ0FBQWYsQ0FBQSxHQUFBRixDQUFBLEVBQUFtQixDQUFBLGdCQUFBQyxFQUFBcEIsQ0FBQSxFQUFBRSxDQUFBLFNBQUFLLENBQUEsR0FBQVAsQ0FBQSxFQUFBVSxDQUFBLEdBQUFSLENBQUEsRUFBQUgsQ0FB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VGdILHdCQUF3QjtJQUN4QkMsZ0NBQWdDLEdBRTlCakgsT0FBTyxDQUZUaUgsZ0NBQWdDO0lBQ2hDQywrQkFBK0IsR0FDN0JsSCxPQUFPLENBRFRrSCwrQkFBK0I7RUFFakMsSUFBTUMsZ0JBQWdCLEdBQUdOLHNCQUFzQixDQUM3Q0csd0JBQXdCLEVBQ3hCQyxnQ0FBZ0MsRUFDaENDLCtCQUNGLENBQUM7RUFDRCxJQUFNRSxhQUFhLEdBQUd2SyxNQUFNLENBQUN3SyxNQUFNLENBQUNGLGdCQUFnQixDQUFDVixZQUFZLENBQUMsQ0FBQztFQUNuRSxJQUFNYSxlQUFlLEdBQUd6SyxNQUFNLENBQUMrSixJQUFJLENBQUNPLGdCQUFnQixDQUFDVixZQUFZLENBQUMsQ0FBQyxDQUFDYyxHQUFHLENBQUMsVUFBQ0MsR0FBRztJQUFBLE9BQzFFQSxHQUFHLENBQUNDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQ0MsR0FBRyxDQUFDLENBQUM7RUFBQSxDQUN0QixDQUFDO0VBRUQsT0FBT0osZUFBZSxDQUFDSyxNQUFNLENBQUMsVUFBQ0MsR0FBRyxFQUFFSixHQUFHLEVBQUVoTCxDQUFDLEVBQUs7SUFDN0NvTCxHQUFHLENBQUNKLEdBQUcsQ0FBQyxHQUFHSixhQUFhLENBQUM1SyxDQUFDLENBQUM7SUFDM0IsT0FBT29MLEdBQUc7RUFDWixDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7QUFDUixDQUFDLEMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jYXRlZ29yeS5qcyIsIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vdXRpbHMvdHJhbnNsYXRpb25zLXV0aWxzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGhvb2tzIH0gZnJvbSBcIkBiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzXCI7XG5pbXBvcnQgQ2F0YWxvZ1BhZ2UgZnJvbSBcIi4vY2F0YWxvZ1wiO1xuaW1wb3J0IGNvbXBhcmVQcm9kdWN0cyBmcm9tIFwiLi9nbG9iYWwvY29tcGFyZS1wcm9kdWN0c1wiO1xuaW1wb3J0IEZhY2V0ZWRTZWFyY2ggZnJvbSBcIi4vY29tbW9uL2ZhY2V0ZWQtc2VhcmNoXCI7XG5pbXBvcnQgeyBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkgfSBmcm9tIFwiLi4vdGhlbWUvY29tbW9uL3V0aWxzL3RyYW5zbGF0aW9ucy11dGlsc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDYXRlZ29yeSBleHRlbmRzIENhdGFsb2dQYWdlIHtcbiAgY29uc3RydWN0b3IoY29udGV4dCkge1xuICAgIHN1cGVyKGNvbnRleHQpO1xuICAgIHRoaXMudmFsaWRhdGlvbkRpY3Rpb25hcnkgPSBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkoY29udGV4dCk7XG4gIH1cblxuICBzZXRMaXZlUmVnaW9uQXR0cmlidXRlcygkZWxlbWVudCwgcm9sZVR5cGUsIGFyaWFMaXZlU3RhdHVzKSB7XG4gICAgJGVsZW1lbnQuYXR0cih7XG4gICAgICByb2xlOiByb2xlVHlwZSxcbiAgICAgIFwiYXJpYS1saXZlXCI6IGFyaWFMaXZlU3RhdHVzLFxuICAgIH0pO1xuICB9XG5cbiAgbWFrZVNob3BCeVByaWNlRmlsdGVyQWNjZXNzaWJsZSgpIHtcbiAgICBpZiAoISQoXCJbZGF0YS1zaG9wLWJ5LXByaWNlXVwiKS5sZW5ndGgpIHJldHVybjtcblxuICAgIGlmICgkKFwiLm5hdkxpc3QtYWN0aW9uXCIpLmhhc0NsYXNzKFwiaXMtYWN0aXZlXCIpKSB7XG4gICAgICAkKFwiYS5uYXZMaXN0LWFjdGlvbi5pcy1hY3RpdmVcIikuZm9jdXMoKTtcbiAgICB9XG5cbiAgICAkKFwiYS5uYXZMaXN0LWFjdGlvblwiKS5vbihcImNsaWNrXCIsICgpID0+XG4gICAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCQoXCJzcGFuLnByaWNlLWZpbHRlci1tZXNzYWdlXCIpLCBcInN0YXR1c1wiLCBcImFzc2VydGl2ZVwiKVxuICAgICk7XG4gIH1cblxuICAvKipcbiAgICogRmV0Y2ggdGFua192b2x1bWVfZ2FsIGN1c3RvbSBmaWVsZCBmb3IgcHJvZHVjdHMgb24gdGhlIHBhZ2UgdXNpbmcgR3JhcGhRTFxuICAgKi9cbiAgYXN5bmMgZmV0Y2hUYW5rU2l6ZXMoKSB7XG4gICAgY29uc3QgJHRhbmtTaXplUGxhY2Vob2xkZXJzID0gJChcIltkYXRhLXRhbmstc2l6ZS1wbGFjZWhvbGRlcl1cIik7XG4gICAgY29uc29sZS5sb2coXCJUYW5rIHNpemUgcGxhY2Vob2xkZXJzIGZvdW5kOlwiLCAkdGFua1NpemVQbGFjZWhvbGRlcnMubGVuZ3RoKTtcbiAgICBpZiAoISR0YW5rU2l6ZVBsYWNlaG9sZGVycy5sZW5ndGgpIHJldHVybjtcblxuICAgIC8vIENvbGxlY3QgYWxsIHByb2R1Y3QgSURzIGZyb20gdGhlIHBhZ2VcbiAgICBjb25zdCBwcm9kdWN0SWRzID0gW107XG4gICAgJHRhbmtTaXplUGxhY2Vob2xkZXJzLmVhY2goKF8sIGVsKSA9PiB7XG4gICAgICBjb25zdCBwcm9kdWN0SWQgPSAkKGVsKS5kYXRhKFwicHJvZHVjdC1pZFwiKTtcbiAgICAgIGlmIChwcm9kdWN0SWQpIHtcbiAgICAgICAgcHJvZHVjdElkcy5wdXNoKHByb2R1Y3RJZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjb25zb2xlLmxvZyhcIlByb2R1Y3QgSURzIHRvIGZldGNoOlwiLCBwcm9kdWN0SWRzKTtcbiAgICBpZiAoIXByb2R1Y3RJZHMubGVuZ3RoKSByZXR1cm47XG5cbiAgICAvLyBHcmFwaFFMIHF1ZXJ5IHRvIGZldGNoIGN1c3RvbSBmaWVsZHMgZm9yIG11bHRpcGxlIHByb2R1Y3RzXG4gICAgY29uc3QgcXVlcnkgPSBgXG4gICAgICBxdWVyeSBnZXRQcm9kdWN0Q3VzdG9tRmllbGRzKCRwcm9kdWN0SWRzOiBbSW50IV0pIHtcbiAgICAgICAgc2l0ZSB7XG4gICAgICAgICAgcHJvZHVjdHMoZW50aXR5SWRzOiAkcHJvZHVjdElkcywgZmlyc3Q6IDUwKSB7XG4gICAgICAgICAgICBlZGdlcyB7XG4gICAgICAgICAgICAgIG5vZGUge1xuICAgICAgICAgICAgICAgIGVudGl0eUlkXG4gICAgICAgICAgICAgICAgY3VzdG9tRmllbGRzIHtcbiAgICAgICAgICAgICAgICAgIGVkZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgbm9kZSB7XG4gICAgICAgICAgICAgICAgICAgICAgbmFtZVxuICAgICAgICAgICAgICAgICAgICAgIHZhbHVlXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICBgO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXCIvZ3JhcGhxbFwiLCB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICBcIkF1dGhvcml6YXRpb25cIjogYEJlYXJlciAke3RoaXMuY29udGV4dC5ncmFwaFFMVG9rZW59YCxcbiAgICAgICAgfSxcbiAgICAgICAgY3JlZGVudGlhbHM6IFwic2FtZS1vcmlnaW5cIixcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHF1ZXJ5LFxuICAgICAgICAgIHZhcmlhYmxlczogeyBwcm9kdWN0SWRzIH0sXG4gICAgICAgIH0pLFxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICBjb25zb2xlLmxvZyhcIkdyYXBoUUwgcmVzcG9uc2U6XCIsIGRhdGEpO1xuXG4gICAgICBpZiAoZGF0YT8uZGF0YT8uc2l0ZT8ucHJvZHVjdHM/LmVkZ2VzKSB7XG4gICAgICAgIGRhdGEuZGF0YS5zaXRlLnByb2R1Y3RzLmVkZ2VzLmZvckVhY2goKGVkZ2UpID0+IHtcbiAgICAgICAgICBjb25zdCBwcm9kdWN0ID0gZWRnZS5ub2RlO1xuICAgICAgICAgIGNvbnN0IGN1c3RvbUZpZWxkcyA9IHByb2R1Y3QuY3VzdG9tRmllbGRzPy5lZGdlcyB8fCBbXTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgUHJvZHVjdCAke3Byb2R1Y3QuZW50aXR5SWR9IGN1c3RvbSBmaWVsZHM6YCwgY3VzdG9tRmllbGRzKTtcblxuICAgICAgICAgIC8vIEZpbmQgdGFua192b2x1bWVfZ2FsIGN1c3RvbSBmaWVsZFxuICAgICAgICAgIGNvbnN0IHRhbmtWb2x1bWVGaWVsZCA9IGN1c3RvbUZpZWxkcy5maW5kKFxuICAgICAgICAgICAgKGNmKSA9PiBjZi5ub2RlLm5hbWUgPT09IFwidGFua192b2x1bWVfZ2FsXCJcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgaWYgKHRhbmtWb2x1bWVGaWVsZCkge1xuICAgICAgICAgICAgY29uc3QgJHBsYWNlaG9sZGVyID0gJChgW2RhdGEtdGFuay1zaXplLXBsYWNlaG9sZGVyXVtkYXRhLXByb2R1Y3QtaWQ9XCIke3Byb2R1Y3QuZW50aXR5SWR9XCJdYCk7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgU2V0dGluZyB0YW5rIHNpemUgZm9yIHByb2R1Y3QgJHtwcm9kdWN0LmVudGl0eUlkfTpgLCB0YW5rVm9sdW1lRmllbGQubm9kZS52YWx1ZSk7XG4gICAgICAgICAgICAkcGxhY2Vob2xkZXJcbiAgICAgICAgICAgICAgLnRleHQoYFRhbms6ICR7dGFua1ZvbHVtZUZpZWxkLm5vZGUudmFsdWV9IGdhbGApXG4gICAgICAgICAgICAgIC5jc3MoXCJkaXNwbGF5XCIsIFwiYmxvY2tcIik7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHRhbmsgc2l6ZXM6XCIsIGVycm9yKTtcbiAgICB9XG4gIH1cblxuICBvblJlYWR5KCkge1xuICAgIHRoaXMuYXJyYW5nZUZvY3VzT25Tb3J0QnkoKTtcblxuICAgICQoJ1tkYXRhLWJ1dHRvbi10eXBlPVwiYWRkLWNhcnRcIl0nKS5vbihcImNsaWNrXCIsIChlKSA9PlxuICAgICAgdGhpcy5zZXRMaXZlUmVnaW9uQXR0cmlidXRlcygkKGUuY3VycmVudFRhcmdldCkubmV4dCgpLCBcInN0YXR1c1wiLCBcInBvbGl0ZVwiKVxuICAgICk7XG5cbiAgICB0aGlzLm1ha2VTaG9wQnlQcmljZUZpbHRlckFjY2Vzc2libGUoKTtcblxuICAgIGNvbXBhcmVQcm9kdWN0cyh0aGlzLmNvbnRleHQpO1xuXG4gICAgaWYgKCQoXCIjZmFjZXRlZFNlYXJjaFwiKS5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLmluaXRGYWNldGVkU2VhcmNoKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMub25Tb3J0QnlTdWJtaXQgPSB0aGlzLm9uU29ydEJ5U3VibWl0LmJpbmQodGhpcyk7XG4gICAgICBob29rcy5vbihcInNvcnRCeS1zdWJtaXR0ZWRcIiwgdGhpcy5vblNvcnRCeVN1Ym1pdCk7XG4gICAgfVxuXG4gICAgJChcImEucmVzZXQtYnRuXCIpLm9uKFwiY2xpY2tcIiwgKCkgPT5cbiAgICAgIHRoaXMuc2V0TGl2ZVJlZ2lvbnNBdHRyaWJ1dGVzKCQoXCJzcGFuLnJlc2V0LW1lc3NhZ2VcIiksIFwic3RhdHVzXCIsIFwicG9saXRlXCIpXG4gICAgKTtcblxuICAgIHRoaXMuYXJpYU5vdGlmeU5vUHJvZHVjdHMoKTtcblxuICAgIC8vIEZldGNoIGFuZCBkaXNwbGF5IHRhbmsgc2l6ZXMgZm9yIHByb2R1Y3RzXG4gICAgdGhpcy5mZXRjaFRhbmtTaXplcygpO1xuICB9XG5cbiAgYXJpYU5vdGlmeU5vUHJvZHVjdHMoKSB7XG4gICAgY29uc3QgJG5vUHJvZHVjdHNNZXNzYWdlID0gJChcIltkYXRhLW5vLXByb2R1Y3RzLW5vdGlmaWNhdGlvbl1cIik7XG4gICAgaWYgKCRub1Byb2R1Y3RzTWVzc2FnZS5sZW5ndGgpIHtcbiAgICAgICRub1Byb2R1Y3RzTWVzc2FnZS5mb2N1cygpO1xuICAgIH1cbiAgfVxuXG4gIGluaXRGYWNldGVkU2VhcmNoKCkge1xuICAgIGNvbnN0IHtcbiAgICAgIHByaWNlX21pbl9ldmFsdWF0aW9uOiBvbk1pblByaWNlRXJyb3IsXG4gICAgICBwcmljZV9tYXhfZXZhbHVhdGlvbjogb25NYXhQcmljZUVycm9yLFxuICAgICAgcHJpY2VfbWluX25vdF9lbnRlcmVkOiBtaW5QcmljZU5vdEVudGVyZWQsXG4gICAgICBwcmljZV9tYXhfbm90X2VudGVyZWQ6IG1heFByaWNlTm90RW50ZXJlZCxcbiAgICAgIHByaWNlX2ludmFsaWRfdmFsdWU6IG9uSW52YWxpZFByaWNlLFxuICAgIH0gPSB0aGlzLnZhbGlkYXRpb25EaWN0aW9uYXJ5O1xuICAgIGNvbnN0ICRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lciA9ICQoXCIjcHJvZHVjdC1saXN0aW5nLWNvbnRhaW5lclwiKTtcbiAgICBjb25zdCAkZmFjZXRlZFNlYXJjaENvbnRhaW5lciA9ICQoXCIjZmFjZXRlZC1zZWFyY2gtY29udGFpbmVyXCIpO1xuICAgIGNvbnN0IHByb2R1Y3RzUGVyUGFnZSA9IHRoaXMuY29udGV4dC5jYXRlZ29yeVByb2R1Y3RzUGVyUGFnZTtcbiAgICBjb25zdCByZXF1ZXN0T3B0aW9ucyA9IHtcbiAgICAgIGNvbmZpZzoge1xuICAgICAgICBjYXRlZ29yeToge1xuICAgICAgICAgIHNob3BfYnlfcHJpY2U6IHRydWUsXG4gICAgICAgICAgcHJvZHVjdHM6IHtcbiAgICAgICAgICAgIGxpbWl0OiBwcm9kdWN0c1BlclBhZ2UsXG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB0ZW1wbGF0ZToge1xuICAgICAgICBwcm9kdWN0TGlzdGluZzogXCJjYXRlZ29yeS9wcm9kdWN0LWxpc3RpbmdcIixcbiAgICAgICAgc2lkZWJhcjogXCJjYXRlZ29yeS9zaWRlYmFyXCIsXG4gICAgICB9LFxuICAgICAgc2hvd01vcmU6IFwiY2F0ZWdvcnkvc2hvdy1tb3JlXCIsXG4gICAgfTtcblxuICAgIHRoaXMuZmFjZXRlZFNlYXJjaCA9IG5ldyBGYWNldGVkU2VhcmNoKFxuICAgICAgcmVxdWVzdE9wdGlvbnMsXG4gICAgICAoY29udGVudCkgPT4ge1xuICAgICAgICAkcHJvZHVjdExpc3RpbmdDb250YWluZXIuaHRtbChjb250ZW50LnByb2R1Y3RMaXN0aW5nKTtcbiAgICAgICAgJGZhY2V0ZWRTZWFyY2hDb250YWluZXIuaHRtbChjb250ZW50LnNpZGViYXIpO1xuXG4gICAgICAgICQoXCJib2R5XCIpLnRyaWdnZXJIYW5kbGVyKFwiY29tcGFyZVJlc2V0XCIpO1xuXG4gICAgICAgICQoXCJodG1sLCBib2R5XCIpLmFuaW1hdGUoXG4gICAgICAgICAge1xuICAgICAgICAgICAgc2Nyb2xsVG9wOiAwLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgMTAwXG4gICAgICAgICk7XG5cbiAgICAgICAgLy8gUmUtZmV0Y2ggdGFuayBzaXplcyBhZnRlciBmYWNldGVkIHNlYXJjaCB1cGRhdGVzXG4gICAgICAgIHRoaXMuZmV0Y2hUYW5rU2l6ZXMoKTtcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHZhbGlkYXRpb25FcnJvck1lc3NhZ2VzOiB7XG4gICAgICAgICAgb25NaW5QcmljZUVycm9yLFxuICAgICAgICAgIG9uTWF4UHJpY2VFcnJvcixcbiAgICAgICAgICBtaW5QcmljZU5vdEVudGVyZWQsXG4gICAgICAgICAgbWF4UHJpY2VOb3RFbnRlcmVkLFxuICAgICAgICAgIG9uSW52YWxpZFByaWNlLFxuICAgICAgICB9LFxuICAgICAgfVxuICAgICk7XG4gIH1cbn1cbiIsImNvbnN0IFRSQU5TTEFUSU9OUyA9IFwidHJhbnNsYXRpb25zXCI7XG5jb25zdCBpc1RyYW5zbGF0aW9uRGljdGlvbmFyeU5vdEVtcHR5ID0gKGRpY3Rpb25hcnkpID0+XG4gICEhT2JqZWN0LmtleXMoZGljdGlvbmFyeVtUUkFOU0xBVElPTlNdKS5sZW5ndGg7XG5jb25zdCBjaG9vc2VBY3RpdmVEaWN0aW9uYXJ5ID0gKC4uLmRpY3Rpb25hcnlKc29uTGlzdCkgPT4ge1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGRpY3Rpb25hcnlKc29uTGlzdC5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGRpY3Rpb25hcnkgPSBKU09OLnBhcnNlKGRpY3Rpb25hcnlKc29uTGlzdFtpXSk7XG4gICAgaWYgKGlzVHJhbnNsYXRpb25EaWN0aW9uYXJ5Tm90RW1wdHkoZGljdGlvbmFyeSkpIHtcbiAgICAgIHJldHVybiBkaWN0aW9uYXJ5O1xuICAgIH1cbiAgfVxufTtcblxuLyoqXG4gKiBkZWZpbmVzIFRyYW5zbGF0aW9uIERpY3Rpb25hcnkgdG8gdXNlXG4gKiBAcGFyYW0gY29udGV4dCBwcm92aWRlcyBhY2Nlc3MgdG8gMyB2YWxpZGF0aW9uIEpTT05zIGZyb20gZW4uanNvbjpcbiAqIHZhbGlkYXRpb25fbWVzc2FnZXMsIHZhbGlkYXRpb25fZmFsbGJhY2tfbWVzc2FnZXMgYW5kIGRlZmF1bHRfbWVzc2FnZXNcbiAqIEByZXR1cm5zIHtPYmplY3R9XG4gKi9cbmV4cG9ydCBjb25zdCBjcmVhdGVUcmFuc2xhdGlvbkRpY3Rpb25hcnkgPSAoY29udGV4dCkgPT4ge1xuICBjb25zdCB7XG4gICAgdmFsaWRhdGlvbkRpY3Rpb25hcnlKU09OLFxuICAgIHZhbGlkYXRpb25GYWxsYmFja0RpY3Rpb25hcnlKU09OLFxuICAgIHZhbGlkYXRpb25EZWZhdWx0RGljdGlvbmFyeUpTT04sXG4gIH0gPSBjb250ZXh0O1xuICBjb25zdCBhY3RpdmVEaWN0aW9uYXJ5ID0gY2hvb3NlQWN0aXZlRGljdGlvbmFyeShcbiAgICB2YWxpZGF0aW9uRGljdGlvbmFyeUpTT04sXG4gICAgdmFsaWRhdGlvbkZhbGxiYWNrRGljdGlvbmFyeUpTT04sXG4gICAgdmFsaWRhdGlvbkRlZmF1bHREaWN0aW9uYXJ5SlNPTlxuICApO1xuICBjb25zdCBsb2NhbGl6YXRpb25zID0gT2JqZWN0LnZhbHVlcyhhY3RpdmVEaWN0aW9uYXJ5W1RSQU5TTEFUSU9OU10pO1xuICBjb25zdCB0cmFuc2xhdGlvbktleXMgPSBPYmplY3Qua2V5cyhhY3RpdmVEaWN0aW9uYXJ5W1RSQU5TTEFUSU9OU10pLm1hcCgoa2V5KSA9PlxuICAgIGtleS5zcGxpdChcIi5cIikucG9wKClcbiAgKTtcblxuICByZXR1cm4gdHJhbnNsYXRpb25LZXlzLnJlZHVjZSgoYWNjLCBrZXksIGkpID0+IHtcbiAgICBhY2Nba2V5XSA9IGxvY2FsaXphdGlvbnNbaV07XG4gICAgcmV0dXJuIGFjYztcbiAgfSwge30pO1xufTtcbiJdLCJuYW1lcyI6WyJlIiwidCIsInIiLCJTeW1ib2wiLCJuIiwiaXRlcmF0b3IiLCJvIiwidG9TdHJpbmdUYWciLCJpIiwiYyIsInByb3RvdHlwZSIsIkdlbmVyYXRvciIsInUiLCJPYmplY3QiLCJjcmVhdGUiLCJfcmVnZW5lcmF0b3JEZWZpbmUyIiwiZiIsInAiLCJ5IiwiRyIsInYiLCJhIiwiZCIsImJpbmQiLCJsZW5ndGgiLCJsIiwiVHlwZUVycm9yIiwiY2FsbCIsImRvbmUiLCJ2YWx1ZSIsIkdlbmVyYXRvckZ1bmN0aW9uIiwiR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUiLCJnZXRQcm90b3R5cGVPZiIsInNldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZGlzcGxheU5hbWUiLCJfcmVnZW5lcmF0b3IiLCJ3IiwibSIsImRlZmluZVByb3BlcnR5IiwiX3JlZ2VuZXJhdG9yRGVmaW5lIiwiX2ludm9rZSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFzeW5jR2VuZXJhdG9yU3RlcCIsIlByb21pc2UiLCJyZXNvbHZlIiwidGhlbiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiYXJndW1lbnRzIiwiYXBwbHkiLCJfbmV4dCIsIl90aHJvdyIsIl9pbmhlcml0c0xvb3NlIiwiY29uc3RydWN0b3IiLCJfc2V0UHJvdG90eXBlT2YiLCJob29rcyIsIkNhdGFsb2dQYWdlIiwiY29tcGFyZVByb2R1Y3RzIiwiRmFjZXRlZFNlYXJjaCIsImNyZWF0ZVRyYW5zbGF0aW9uRGljdGlvbmFyeSIsIkNhdGVnb3J5IiwiX0NhdGFsb2dQYWdlIiwiY29udGV4dCIsIl90aGlzIiwidmFsaWRhdGlvbkRpY3Rpb25hcnkiLCJfcHJvdG8iLCJzZXRMaXZlUmVnaW9uQXR0cmlidXRlcyIsIiRlbGVtZW50Iiwicm9sZVR5cGUiLCJhcmlhTGl2ZVN0YXR1cyIsImF0dHIiLCJyb2xlIiwibWFrZVNob3BCeVByaWNlRmlsdGVyQWNjZXNzaWJsZSIsIl90aGlzMiIsIiQiLCJoYXNDbGFzcyIsImZvY3VzIiwib24iLCJmZXRjaFRhbmtTaXplcyIsIl9mZXRjaFRhbmtTaXplcyIsIl9jYWxsZWUiLCIkdGFua1NpemVQbGFjZWhvbGRlcnMiLCJwcm9kdWN0SWRzIiwicXVlcnkiLCJfZGF0YSRkYXRhIiwicmVzcG9uc2UiLCJkYXRhIiwiX3QiLCJfY29udGV4dCIsImNvbnNvbGUiLCJsb2ciLCJlYWNoIiwiXyIsImVsIiwicHJvZHVjdElkIiwicHVzaCIsImZldGNoIiwibWV0aG9kIiwiaGVhZGVycyIsImdyYXBoUUxUb2tlbiIsImNyZWRlbnRpYWxzIiwiYm9keSIsIkpTT04iLCJzdHJpbmdpZnkiLCJ2YXJpYWJsZXMiLCJqc29uIiwic2l0ZSIsInByb2R1Y3RzIiwiZWRnZXMiLCJmb3JFYWNoIiwiZWRnZSIsIl9wcm9kdWN0JGN1c3RvbUZpZWxkcyIsInByb2R1Y3QiLCJub2RlIiwiY3VzdG9tRmllbGRzIiwiZW50aXR5SWQiLCJ0YW5rVm9sdW1lRmllbGQiLCJmaW5kIiwiY2YiLCJuYW1lIiwiJHBsYWNlaG9sZGVyIiwidGV4dCIsImNzcyIsImVycm9yIiwib25SZWFkeSIsIl90aGlzMyIsImFycmFuZ2VGb2N1c09uU29ydEJ5IiwiY3VycmVudFRhcmdldCIsIm5leHQiLCJpbml0RmFjZXRlZFNlYXJjaCIsIm9uU29ydEJ5U3VibWl0Iiwic2V0TGl2ZVJlZ2lvbnNBdHRyaWJ1dGVzIiwiYXJpYU5vdGlmeU5vUHJvZHVjdHMiLCIkbm9Qcm9kdWN0c01lc3NhZ2UiLCJfdGhpczQiLCJfdGhpcyR2YWxpZGF0aW9uRGljdGkiLCJvbk1pblByaWNlRXJyb3IiLCJwcmljZV9taW5fZXZhbHVhdGlvbiIsIm9uTWF4UHJpY2VFcnJvciIsInByaWNlX21heF9ldmFsdWF0aW9uIiwibWluUHJpY2VOb3RFbnRlcmVkIiwicHJpY2VfbWluX25vdF9lbnRlcmVkIiwibWF4UHJpY2VOb3RFbnRlcmVkIiwicHJpY2VfbWF4X25vdF9lbnRlcmVkIiwib25JbnZhbGlkUHJpY2UiLCJwcmljZV9pbnZhbGlkX3ZhbHVlIiwiJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyIiwiJGZhY2V0ZWRTZWFyY2hDb250YWluZXIiLCJwcm9kdWN0c1BlclBhZ2UiLCJjYXRlZ29yeVByb2R1Y3RzUGVyUGFnZSIsInJlcXVlc3RPcHRpb25zIiwiY29uZmlnIiwiY2F0ZWdvcnkiLCJzaG9wX2J5X3ByaWNlIiwibGltaXQiLCJ0ZW1wbGF0ZSIsInByb2R1Y3RMaXN0aW5nIiwic2lkZWJhciIsInNob3dNb3JlIiwiZmFjZXRlZFNlYXJjaCIsImNvbnRlbnQiLCJodG1sIiwidHJpZ2dlckhhbmRsZXIiLCJhbmltYXRlIiwic2Nyb2xsVG9wIiwidmFsaWRhdGlvbkVycm9yTWVzc2FnZXMiLCJkZWZhdWx0IiwiVFJBTlNMQVRJT05TIiwiaXNUcmFuc2xhdGlvbkRpY3Rpb25hcnlOb3RFbXB0eSIsImRpY3Rpb25hcnkiLCJrZXlzIiwiY2hvb3NlQWN0aXZlRGljdGlvbmFyeSIsInBhcnNlIiwidW5kZWZpbmVkIiwidmFsaWRhdGlvbkRpY3Rpb25hcnlKU09OIiwidmFsaWRhdGlvbkZhbGxiYWNrRGljdGlvbmFyeUpTT04iLCJ2YWxpZGF0aW9uRGVmYXVsdERpY3Rpb25hcnlKU09OIiwiYWN0aXZlRGljdGlvbmFyeSIsImxvY2FsaXphdGlvbnMiLCJ2YWx1ZXMiLCJ0cmFuc2xhdGlvbktleXMiLCJtYXAiLCJrZXkiLCJzcGxpdCIsInBvcCIsInJlZHVjZSIsImFjYyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9