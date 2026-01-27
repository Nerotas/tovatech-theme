"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_search_js"],{

/***/ "./assets/js/theme/search.js"
/*!***********************************!*\
  !*** ./assets/js/theme/search.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Search)
/* harmony export */ });
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./catalog */ "./assets/js/theme/catalog.js");
/* harmony import */ var _common_faceted_search__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/faceted-search */ "./assets/js/theme/common/faceted-search.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _global_compare_products__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./global/compare-products */ "./assets/js/theme/global/compare-products.js");
/* harmony import */ var _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./common/utils/url-utils */ "./assets/js/theme/common/utils/url-utils.js");
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! url */ "./node_modules/url/url.js");
/* harmony import */ var _common_collapsible__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var jstree__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! jstree */ "./node_modules/jstree/dist/jstree.min.js");
/* harmony import */ var jstree__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(jstree__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./common/nod */ "./assets/js/theme/common/nod.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _createForOfIteratorHelperLoose(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (t) return (t = t.call(r)).next.bind(t); if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var o = 0; return function () { return o >= r.length ? { done: !0 } : { done: !1, value: r[o++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }










var leftArrowKey = 37;
var rightArrowKey = 39;
var Search = /*#__PURE__*/function (_CatalogPage) {
  function Search() {
    return _CatalogPage.apply(this, arguments) || this;
  }
  _inheritsLoose(Search, _CatalogPage);
  var _proto = Search.prototype;
  _proto.formatCategoryTreeForJSTree = function formatCategoryTreeForJSTree(node) {
    var _this = this;
    var nodeData = {
      text: node.data,
      id: node.metadata.id,
      state: {
        selected: node.selected
      }
    };
    if (node.state) {
      nodeData.state.opened = node.state === "open";
      nodeData.children = true;
    }
    if (node.children) {
      nodeData.children = [];
      node.children.forEach(function (childNode) {
        nodeData.children.push(_this.formatCategoryTreeForJSTree(childNode));
      });
    }
    return nodeData;
  };
  _proto.showProducts = function showProducts(navigate) {
    if (navigate === void 0) {
      navigate = true;
    }
    this.$productListingContainer.removeClass("u-hidden");
    this.$facetedSearchContainer.removeClass("u-hidden");
    this.$contentResultsContainer.addClass("u-hidden");
    $("[data-content-results-toggle]").removeClass("navBar-action-color--active");
    $("[data-content-results-toggle]").addClass("navBar-action");
    $("[data-product-results-toggle]").removeClass("navBar-action");
    $("[data-product-results-toggle]").addClass("navBar-action-color--active");
    this.activateTab($("[data-product-results-toggle]"));
    if (!navigate) {
      return;
    }
    var searchData = $("#search-results-product-count span").data();
    var url = searchData.count > 0 ? searchData.url : _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].replaceParams(searchData.url, {
      page: 1
    });
    _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url);
  };
  _proto.showContent = function showContent(navigate) {
    if (navigate === void 0) {
      navigate = true;
    }
    this.$contentResultsContainer.removeClass("u-hidden");
    this.$productListingContainer.addClass("u-hidden");
    this.$facetedSearchContainer.addClass("u-hidden");
    $("[data-product-results-toggle]").removeClass("navBar-action-color--active");
    $("[data-product-results-toggle]").addClass("navBar-action");
    $("[data-content-results-toggle]").removeClass("navBar-action");
    $("[data-content-results-toggle]").addClass("navBar-action-color--active");
    this.activateTab($("[data-content-results-toggle]"));
    if (!navigate) {
      return;
    }
    var searchData = $("#search-results-content-count span").data();
    var url = searchData.count > 0 ? searchData.url : _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].replaceParams(searchData.url, {
      page: 1
    });
    _common_utils_url_utils__WEBPACK_IMPORTED_MODULE_5__["default"].goToUrl(url);
  };
  _proto.activateTab = function activateTab($tabToActivate) {
    var $tabsCollection = $("[data-search-page-tabs]").find('[role="tab"]');
    $tabsCollection.each(function (idx, tab) {
      var $tab = $(tab);
      if ($tab.is($tabToActivate)) {
        $tab.removeAttr("tabindex");
        $tab.attr("aria-selected", true);
        return;
      }
      $tab.attr("tabindex", "-1");
      $tab.attr("aria-selected", false);
    });
  };
  _proto.onTabChangeWithArrows = function onTabChangeWithArrows(event) {
    var eventKey = event.which;
    var isLeftOrRightArrowKeydown = eventKey === leftArrowKey || eventKey === rightArrowKey;
    if (!isLeftOrRightArrowKeydown) return;
    var $tabsCollection = $("[data-search-page-tabs]").find('[role="tab"]');
    var isActiveElementNotTab = $tabsCollection.index($(document.activeElement)) === -1;
    if (isActiveElementNotTab) return;
    var $activeTab = $("#" + document.activeElement.id);
    var activeTabIdx = $tabsCollection.index($activeTab);
    var lastTabIdx = $tabsCollection.length - 1;
    var nextTabIdx;
    switch (eventKey) {
      case leftArrowKey:
        nextTabIdx = activeTabIdx === 0 ? lastTabIdx : activeTabIdx - 1;
        break;
      case rightArrowKey:
        nextTabIdx = activeTabIdx === lastTabIdx ? 0 : activeTabIdx + 1;
        break;
      default:
        break;
    }
    $($tabsCollection.get(nextTabIdx)).focus().trigger("click");
  };
  _proto.onReady = function onReady() {
    var _this2 = this;
    (0,_global_compare_products__WEBPACK_IMPORTED_MODULE_4__["default"])(this.context);
    this.arrangeFocusOnSortBy();
    var $searchForm = $("[data-advanced-search-form]");
    var $categoryTreeContainer = $searchForm.find("[data-search-category-tree]");
    var url = url__WEBPACK_IMPORTED_MODULE_6__.parse(window.location.href, true);
    var treeData = [];
    this.$productListingContainer = $("#product-listing-container");
    this.$facetedSearchContainer = $("#faceted-search-container");
    this.$contentResultsContainer = $("#search-results-content");

    // Init faceted search
    if ($("#facetedSearch").length > 0) {
      this.initFacetedSearch();
    } else {
      this.onSortBySubmit = this.onSortBySubmit.bind(this);
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__.hooks.on("sortBy-submitted", this.onSortBySubmit);
    }

    // Init collapsibles
    (0,_common_collapsible__WEBPACK_IMPORTED_MODULE_7__["default"])();
    $("[data-product-results-toggle]").on("click", function (event) {
      event.preventDefault();
      _this2.showProducts();
    });
    $("[data-content-results-toggle]").on("click", function (event) {
      event.preventDefault();
      _this2.showContent();
    });
    $("[data-search-page-tabs]").on("keyup", this.onTabChangeWithArrows);
    if (this.$productListingContainer.find("li.product").length === 0 || url.query.section === "content") {
      this.showContent(false);
    } else {
      this.showProducts(false);
    }
    var validator = this.initValidation($searchForm).bindValidation($searchForm.find("#search_query_adv"));
    this.context.categoryTree.forEach(function (node) {
      treeData.push(_this2.formatCategoryTreeForJSTree(node));
    });
    this.categoryTreeData = treeData;
    this.createCategoryTree($categoryTreeContainer);
    $searchForm.on("submit", function (event) {
      var selectedCategoryIds = $categoryTreeContainer.jstree().get_selected();
      if (!validator.check()) {
        return event.preventDefault();
      }
      $searchForm.find('input[name="category\[\]"]').remove();
      for (var _iterator = _createForOfIteratorHelperLoose(selectedCategoryIds), _step; !(_step = _iterator()).done;) {
        var categoryId = _step.value;
        var input = $("<input>", {
          type: "hidden",
          name: "category[]",
          value: categoryId
        });
        $searchForm.append(input);
      }
    });
    var $searchResultsMessage = $("<p\n            class=\"aria-description--hidden\"\n            tabindex=\"-1\"\n            role=\"status\"\n            aria-live=\"polite\"\n            >" + this.context.searchResultsCount + "</p>").prependTo("body");
    setTimeout(function () {
      return $searchResultsMessage.focus();
    }, 100);
  };
  _proto.loadTreeNodes = function loadTreeNodes(node, cb) {
    var _this3 = this;
    $.ajax({
      url: "/remote/v1/category-tree",
      data: {
        selectedCategoryId: node.id,
        prefix: "category"
      },
      headers: {
        "x-xsrf-token": window.BCData && window.BCData.csrf_token ? window.BCData.csrf_token : ""
      }
    }).done(function (data) {
      var formattedResults = [];
      data.forEach(function (dataNode) {
        formattedResults.push(_this3.formatCategoryTreeForJSTree(dataNode));
      });
      cb(formattedResults);
    });
  };
  _proto.createCategoryTree = function createCategoryTree($container) {
    var _this4 = this;
    var treeOptions = {
      core: {
        data: function data(node, cb) {
          // Root node
          if (node.id === "#") {
            cb(_this4.categoryTreeData);
          } else {
            // Lazy loaded children
            _this4.loadTreeNodes(node, cb);
          }
        },
        themes: {
          icons: true
        }
      },
      checkbox: {
        three_state: false
      },
      plugins: ["checkbox"]
    };
    $container.jstree(treeOptions);
  };
  _proto.initFacetedSearch = function initFacetedSearch() {
    var _this5 = this;
    // eslint-disable-next-line object-curly-newline
    var _this$context = this.context,
      onMinPriceError = _this$context.onMinPriceError,
      onMaxPriceError = _this$context.onMaxPriceError,
      minPriceNotEntered = _this$context.minPriceNotEntered,
      maxPriceNotEntered = _this$context.maxPriceNotEntered,
      onInvalidPrice = _this$context.onInvalidPrice;
    var $productListingContainer = $("#product-listing-container");
    var $contentListingContainer = $("#search-results-content");
    var $facetedSearchContainer = $("#faceted-search-container");
    var $searchHeading = $("#search-results-heading");
    var $searchCount = $("#search-results-product-count");
    var $contentCount = $("#search-results-content-count");
    var productsPerPage = this.context.searchProductsPerPage;
    var requestOptions = {
      template: {
        productListing: "search/product-listing",
        contentListing: "search/content-listing",
        sidebar: "search/sidebar",
        heading: "search/heading",
        productCount: "search/product-count",
        contentCount: "search/content-count"
      },
      config: {
        product_results: {
          limit: productsPerPage
        }
      },
      showMore: "search/show-more"
    };
    this.facetedSearch = new _common_faceted_search__WEBPACK_IMPORTED_MODULE_2__["default"](requestOptions, function (content) {
      $searchHeading.html(content.heading);
      var url = url__WEBPACK_IMPORTED_MODULE_6__.parse(window.location.href, true);
      if (url.query.section === "content") {
        $contentListingContainer.html(content.contentListing);
        $contentCount.html(content.contentCount);
        _this5.showContent(false);
      } else {
        $productListingContainer.html(content.productListing);
        $facetedSearchContainer.html(content.sidebar);
        $searchCount.html(content.productCount);
        _this5.showProducts(false);
      }
      $("body").triggerHandler("compareReset");
      $("html, body").animate({
        scrollTop: 0
      }, 100);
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
  _proto.initValidation = function initValidation($form) {
    this.$form = $form;
    this.validator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_9__["default"])({
      submit: $form,
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_3__.announceInputErrorMessage
    });
    return this;
  };
  _proto.bindValidation = function bindValidation($element) {
    if (this.validator) {
      this.validator.add({
        selector: $element,
        validate: "presence",
        errorMessage: $element.data("errorMessage")
      });
    }
    return this;
  };
  _proto.check = function check() {
    if (this.validator) {
      this.validator.performCheck();
      return this.validator.areAll("valid");
    }
    return false;
  };
  return Search;
}(_catalog__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9zZWFyY2hfanMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQW1EO0FBQ2Y7QUFDZ0I7QUFDa0I7QUFDZDtBQUNSO0FBQzFCO0FBQ2dDO0FBQ3RDO0FBQ2U7QUFFL0IsSUFBTVMsWUFBWSxHQUFHLEVBQUU7QUFDdkIsSUFBTUMsYUFBYSxHQUFHLEVBQUU7QUFBQyxJQUVKQyxNQUFNLDBCQUFBQyxZQUFBO0VBQUEsU0FBQUQsT0FBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQUMsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsY0FBQSxDQUFBSixNQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBSSxNQUFBLEdBQUFMLE1BQUEsQ0FBQU0sU0FBQTtFQUFBRCxNQUFBLENBQ3pCRSwyQkFBMkIsR0FBM0IsU0FBQUEsMkJBQTJCQSxDQUFDQyxJQUFJLEVBQUU7SUFBQSxJQUFBQyxLQUFBO0lBQ2hDLElBQU1DLFFBQVEsR0FBRztNQUNmQyxJQUFJLEVBQUVILElBQUksQ0FBQ0ksSUFBSTtNQUNmQyxFQUFFLEVBQUVMLElBQUksQ0FBQ00sUUFBUSxDQUFDRCxFQUFFO01BQ3BCRSxLQUFLLEVBQUU7UUFDTEMsUUFBUSxFQUFFUixJQUFJLENBQUNRO01BQ2pCO0lBQ0YsQ0FBQztJQUVELElBQUlSLElBQUksQ0FBQ08sS0FBSyxFQUFFO01BQ2RMLFFBQVEsQ0FBQ0ssS0FBSyxDQUFDRSxNQUFNLEdBQUdULElBQUksQ0FBQ08sS0FBSyxLQUFLLE1BQU07TUFDN0NMLFFBQVEsQ0FBQ1EsUUFBUSxHQUFHLElBQUk7SUFDMUI7SUFFQSxJQUFJVixJQUFJLENBQUNVLFFBQVEsRUFBRTtNQUNqQlIsUUFBUSxDQUFDUSxRQUFRLEdBQUcsRUFBRTtNQUN0QlYsSUFBSSxDQUFDVSxRQUFRLENBQUNDLE9BQU8sQ0FBQyxVQUFDQyxTQUFTLEVBQUs7UUFDbkNWLFFBQVEsQ0FBQ1EsUUFBUSxDQUFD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QWQsU0FBQUEsY0FBY0EsQ0FBQzhFLFFBQVEsRUFBRTtJQUN2QixJQUFJLElBQUksQ0FBQ2hGLFNBQVMsRUFBRTtNQUNsQixJQUFJLENBQUNBLFNBQVMsQ0FBQ2lGLEdBQUcsQ0FBQztRQUNqQkMsUUFBUSxFQUFFRixRQUFRO1FBQ2xCRyxRQUFRLEVBQUUsVUFBVTtRQUNwQkMsWUFBWSxFQUFFSixRQUFRLENBQUN2SixJQUFJLENBQUMsY0FBYztNQUM1QyxDQUFDLENBQUM7SUFDSjtJQUVBLE9BQU8sSUFBSTtFQUNiLENBQUM7RUFBQVAsTUFBQSxDQUVEdUYsS0FBSyxHQUFMLFNBQUFBLEtBQUtBLENBQUEsRUFBRztJQUNOLElBQUksSUFBSSxDQUFDVCxTQUFTLEVBQUU7TUFDbEIsSUFBSSxDQUFDQSxTQUFTLENBQUNxRixZQUFZLENBQUMsQ0FBQztNQUM3QixPQUFPLElBQUksQ0FBQ3JGLFNBQVMsQ0FBQ3NGLE1BQU0sQ0FBQyxPQUFPLENBQUM7SUFDdkM7SUFFQSxPQUFPLEtBQUs7RUFDZCxDQUFDO0VBQUEsT0FBQXpLLE1BQUE7QUFBQSxFQXRXaUNWLGdEQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvc2VhcmNoLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGhvb2tzIH0gZnJvbSBcIkBiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzXCI7XHJcbmltcG9ydCBDYXRhbG9nUGFnZSBmcm9tIFwiLi9jYXRhbG9nXCI7XHJcbmltcG9ydCBGYWNldGVkU2VhcmNoIGZyb20gXCIuL2NvbW1vbi9mYWNldGVkLXNlYXJjaFwiO1xyXG5pbXBvcnQgeyBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIH0gZnJvbSBcIi4vY29tbW9uL3V0aWxzL2Zvcm0tdXRpbHNcIjtcclxuaW1wb3J0IGNvbXBhcmVQcm9kdWN0cyBmcm9tIFwiLi9nbG9iYWwvY29tcGFyZS1wcm9kdWN0c1wiO1xyXG5pbXBvcnQgdXJsVXRpbHMgZnJvbSBcIi4vY29tbW9uL3V0aWxzL3VybC11dGlsc1wiO1xyXG5pbXBvcnQgVXJsIGZyb20gXCJ1cmxcIjtcclxuaW1wb3J0IGNvbGxhcHNpYmxlRmFjdG9yeSBmcm9tIFwiLi9jb21tb24vY29sbGFwc2libGVcIjtcclxuaW1wb3J0IFwianN0cmVlXCI7XHJcbmltcG9ydCBub2QgZnJvbSBcIi4vY29tbW9uL25vZFwiO1xyXG5cclxuY29uc3QgbGVmdEFycm93S2V5ID0gMzc7XHJcbmNvbnN0IHJpZ2h0QXJyb3dLZXkgPSAzOTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNlYXJjaCBleHRlbmRzIENhdGFsb2dQYWdlIHtcclxuICBmb3JtYXRDYXRlZ29yeVRyZWVGb3JKU1RyZWUobm9kZSkge1xyXG4gICAgY29uc3Qgbm9kZURhdGEgPSB7XHJcbiAgICAgIHRleHQ6IG5vZGUuZGF0YSxcclxuICAgICAgaWQ6IG5vZGUubWV0YWRhdGEuaWQsXHJcbiAgICAgIHN0YXRlOiB7XHJcbiAgICAgICAgc2VsZWN0ZWQ6IG5vZGUuc2VsZWN0ZWQsXHJcbiAgICAgIH0sXHJcbiAgICB9O1xyXG5cclxuICAgIGlmIChub2RlLnN0YXRlKSB7XHJcbiAgICAgIG5vZGVEYXRhLnN0YXRlLm9wZW5lZCA9IG5vZGUuc3RhdGUgPT09IFwib3BlblwiO1xyXG4gICAgICBub2RlRGF0YS5jaGlsZHJlbiA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKG5vZGUuY2hpbGRyZW4pIHtcclxuICAgICAgbm9kZURhdGEuY2hpbGRyZW4gPSBbXTtcclxuICAgICAgbm9kZS5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZE5vZGUpID0+IHtcclxuICAgICAgICBub2RlRGF0YS5jaGlsZHJlbi5wdXNoKHRoaXMuZm9ybWF0Q2F0ZWdvcnlUcmVlRm9ySlNUcmVlKGNoaWxkTm9kZSkpO1xyXG4gICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gbm9kZURhdGE7XHJcbiAgfVxyXG5cclxuICBzaG93UHJvZHVjdHMobmF2aWdhdGUgPSB0cnVlKSB7XHJcbiAgICB0aGlzLiRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lci5yZW1vdmVDbGFzcyhcInUtaGlkZGVuXCIpO1xyXG4gICAgdGhpcy4kZmFjZXRlZFNlYXJjaENvbnRhaW5lci5yZW1vdmVDbGFzcyhcInUtaGlkZGVuXCIpO1xyXG4gICAgdGhpcy4kY29udGVudFJlc3VsdHNDb250YWluZXIuYWRkQ2xhc3MoXCJ1LWhpZGRlblwiKTtcclxuXHJcbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikucmVtb3ZlQ2xhc3MoXCJuYXZCYXItYWN0aW9uLWNvbG9yLS1hY3RpdmVcIik7XHJcbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikuYWRkQ2xhc3MoXCJuYXZCYXItYWN0aW9uXCIpO1xyXG5cclxuICAgICQoXCJbZGF0YS1wcm9kdWN0LXJlc3VsdHMtdG9nZ2xlXVwiKS5yZW1vdmVDbGFzcyhcIm5hdkJhci1hY3Rpb25cIik7XHJcbiAgICAkKFwiW2RhdGEtcHJvZHVjdC1yZXN1bHRzLXRvZ2dsZV1cIikuYWRkQ2xhc3MoXCJuYXZCYXItYWN0aW9uLWNvbG9yLS1hY3RpdmVcIik7XHJcblxyXG4gICAgdGhpcy5hY3RpdmF0ZVRhYigkKFwiW2RhdGEtcHJvZHVjdC1yZXN1bHRzLXRvZ2dsZV1cIikpO1xyXG5cclxuICAgIGlmICghbmF2aWdhdGUpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHNlYXJjaERhdGEgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLXByb2R1Y3QtY291bnQgc3BhblwiKS5kYXRhKCk7XHJcbiAgICBjb25zdCB1cmwgPVxyXG4gICAgICBzZWFyY2hEYXRhLmNvdW50ID4gMFxyXG4gICAgICAgID8gc2VhcmNoRGF0YS51cmxcclxuICAgICAgICA6IHVybFV0aWxzLnJlcGxhY2VQYXJhbXMoc2VhcmNoRGF0YS51cmwsIHtcclxuICAgICAgICAgICAgcGFnZTogMSxcclxuICAgICAgICAgIH0pO1xyXG5cclxuICAgIHVybFV0aWxzLmdvVG9VcmwodXJsKTtcclxuICB9XHJcblxyXG4gIHNob3dDb250ZW50KG5hdmlnYXRlID0gdHJ1ZSkge1xyXG4gICAgdGhpcy4kY29udGVudFJlc3VsdHNDb250YWluZXIucmVtb3ZlQ2xhc3MoXCJ1LWhpZGRlblwiKTtcclxuICAgIHRoaXMuJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyLmFkZENsYXNzKFwidS1oaWRkZW5cIik7XHJcbiAgICB0aGlzLiRmYWNldGVkU2VhcmNoQ29udGFpbmVyLmFkZENsYXNzKFwidS1oaWRkZW5cIik7XHJcblxyXG4gICAgJChcIltkYXRhLXByb2R1Y3QtcmVzdWx0cy10b2dnbGVdXCIpLnJlbW92ZUNsYXNzKFwibmF2QmFyLWFjdGlvbi1jb2xvci0tYWN0aXZlXCIpO1xyXG4gICAgJChcIltkYXRhLXByb2R1Y3QtcmVzdWx0cy10b2dnbGVdXCIpLmFkZENsYXNzKFwibmF2QmFyLWFjdGlvblwiKTtcclxuXHJcbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikucmVtb3ZlQ2xhc3MoXCJuYXZCYXItYWN0aW9uXCIpO1xyXG4gICAgJChcIltkYXRhLWNvbnRlbnQtcmVzdWx0cy10b2dnbGVdXCIpLmFkZENsYXNzKFwibmF2QmFyLWFjdGlvbi1jb2xvci0tYWN0aXZlXCIpO1xyXG5cclxuICAgIHRoaXMuYWN0aXZhdGVUYWIoJChcIltkYXRhLWNvbnRlbnQtcmVzdWx0cy10b2dnbGVdXCIpKTtcclxuXHJcbiAgICBpZiAoIW5hdmlnYXRlKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBzZWFyY2hEYXRhID0gJChcIiNzZWFyY2gtcmVzdWx0cy1jb250ZW50LWNvdW50IHNwYW5cIikuZGF0YSgpO1xyXG4gICAgY29uc3QgdXJsID1cclxuICAgICAgc2VhcmNoRGF0YS5jb3VudCA+IDBcclxuICAgICAgICA/IHNlYXJjaERhdGEudXJsXHJcbiAgICAgICAgOiB1cmxVdGlscy5yZXBsYWNlUGFyYW1zKHNlYXJjaERhdGEudXJsLCB7XHJcbiAgICAgICAgICAgIHBhZ2U6IDEsXHJcbiAgICAgICAgICB9KTtcclxuXHJcbiAgICB1cmxVdGlscy5nb1RvVXJsKHVybCk7XHJcbiAgfVxyXG5cclxuICBhY3RpdmF0ZVRhYigkdGFiVG9BY3RpdmF0ZSkge1xyXG4gICAgY29uc3QgJHRhYnNDb2xsZWN0aW9uID0gJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLmZpbmQoJ1tyb2xlPVwidGFiXCJdJyk7XHJcblxyXG4gICAgJHRhYnNDb2xsZWN0aW9uLmVhY2goKGlkeCwgdGFiKSA9PiB7XHJcbiAgICAgIGNvbnN0ICR0YWIgPSAkKHRhYik7XHJcblxyXG4gICAgICBpZiAoJHRhYi5pcygkdGFiVG9BY3RpdmF0ZSkpIHtcclxuICAgICAgICAkdGFiLnJlbW92ZUF0dHIoXCJ0YWJpbmRleFwiKTtcclxuICAgICAgICAkdGFiLmF0dHIoXCJhcmlhLXNlbGVjdGVkXCIsIHRydWUpO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgJHRhYi5hdHRyKFwidGFiaW5kZXhcIiwgXCItMVwiKTtcclxuICAgICAgJHRhYi5hdHRyKFwiYXJpYS1zZWxlY3RlZFwiLCBmYWxzZSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIG9uVGFiQ2hhbmdlV2l0aEFycm93cyhldmVudCkge1xyXG4gICAgY29uc3QgZXZlbnRLZXkgPSBldmVudC53aGljaDtcclxuICAgIGNvbnN0IGlzTGVmdE9yUmlnaHRBcnJvd0tleWRvd24gPSBldmVudEtleSA9PT0gbGVmdEFycm93S2V5IHx8IGV2ZW50S2V5ID09PSByaWdodEFycm93S2V5O1xyXG4gICAgaWYgKCFpc0xlZnRPclJpZ2h0QXJyb3dLZXlkb3duKSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgJHRhYnNDb2xsZWN0aW9uID0gJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLmZpbmQoJ1tyb2xlPVwidGFiXCJdJyk7XHJcblxyXG4gICAgY29uc3QgaXNBY3RpdmVFbGVtZW50Tm90VGFiID0gJHRhYnNDb2xsZWN0aW9uLmluZGV4KCQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCkpID09PSAtMTtcclxuICAgIGlmIChpc0FjdGl2ZUVsZW1lbnROb3RUYWIpIHJldHVybjtcclxuXHJcbiAgICBjb25zdCAkYWN0aXZlVGFiID0gJChgIyR7ZG9jdW1lbnQuYWN0aXZlRWxlbWVudC5pZH1gKTtcclxuICAgIGNvbnN0IGFjdGl2ZVRhYklkeCA9ICR0YWJzQ29sbGVjdGlvbi5pbmRleCgkYWN0aXZlVGFiKTtcclxuICAgIGNvbnN0IGxhc3RUYWJJZHggPSAkdGFic0NvbGxlY3Rpb24ubGVuZ3RoIC0gMTtcclxuXHJcbiAgICBsZXQgbmV4dFRhYklkeDtcclxuICAgIHN3aXRjaCAoZXZlbnRLZXkpIHtcclxuICAgICAgY2FzZSBsZWZ0QXJyb3dLZXk6XHJcbiAgICAgICAgbmV4dFRhYklkeCA9IGFjdGl2ZVRhYklkeCA9PT0gMCA/IGxhc3RUYWJJZHggOiBhY3RpdmVUYWJJZHggLSAxO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICBjYXNlIHJpZ2h0QXJyb3dLZXk6XHJcbiAgICAgICAgbmV4dFRhYklkeCA9IGFjdGl2ZVRhYklkeCA9PT0gbGFzdFRhYklkeCA/IDAgOiBhY3RpdmVUYWJJZHggKyAxO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICBkZWZhdWx0OlxyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgfVxyXG5cclxuICAgICQoJHRhYnNDb2xsZWN0aW9uLmdldChuZXh0VGFiSWR4KSkuZm9jdXMoKS50cmlnZ2VyKFwiY2xpY2tcIik7XHJcbiAgfVxyXG5cclxuICBvblJlYWR5KCkge1xyXG4gICAgY29tcGFyZVByb2R1Y3RzKHRoaXMuY29udGV4dCk7XHJcbiAgICB0aGlzLmFycmFuZ2VGb2N1c09uU29ydEJ5KCk7XHJcblxyXG4gICAgY29uc3QgJHNlYXJjaEZvcm0gPSAkKFwiW2RhdGEtYWR2YW5jZWQtc2VhcmNoLWZvcm1dXCIpO1xyXG4gICAgY29uc3QgJGNhdGVnb3J5VHJlZUNvbnRhaW5lciA9ICRzZWFyY2hGb3JtLmZpbmQoXCJbZGF0YS1zZWFyY2gtY2F0ZWdvcnktdHJlZV1cIik7XHJcbiAgICBjb25zdCB1cmwgPSBVcmwucGFyc2Uod2luZG93LmxvY2F0aW9uLmhyZWYsIHRydWUpO1xyXG4gICAgY29uc3QgdHJlZURhdGEgPSBbXTtcclxuICAgIHRoaXMuJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyID0gJChcIiNwcm9kdWN0LWxpc3RpbmctY29udGFpbmVyXCIpO1xyXG4gICAgdGhpcy4kZmFjZXRlZFNlYXJjaENvbnRhaW5lciA9ICQoXCIjZmFjZXRlZC1zZWFyY2gtY29udGFpbmVyXCIpO1xyXG4gICAgdGhpcy4kY29udGVudFJlc3VsdHNDb250YWluZXIgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLWNvbnRlbnRcIik7XHJcblxyXG4gICAgLy8gSW5pdCBmYWNldGVkIHNlYXJjaFxyXG4gICAgaWYgKCQoXCIjZmFjZXRlZFNlYXJjaFwiKS5sZW5ndGggPiAwKSB7XHJcbiAgICAgIHRoaXMuaW5pdEZhY2V0ZWRTZWFyY2goKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHRoaXMub25Tb3J0QnlTdWJtaXQgPSB0aGlzLm9uU29ydEJ5U3VibWl0LmJpbmQodGhpcyk7XHJcbiAgICAgIGhvb2tzLm9uKFwic29ydEJ5LXN1Ym1pdHRlZFwiLCB0aGlzLm9uU29ydEJ5U3VibWl0KTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBJbml0IGNvbGxhcHNpYmxlc1xyXG4gICAgY29sbGFwc2libGVGYWN0b3J5KCk7XHJcblxyXG4gICAgJChcIltkYXRhLXByb2R1Y3QtcmVzdWx0cy10b2dnbGVdXCIpLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIHRoaXMuc2hvd1Byb2R1Y3RzKCk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgdGhpcy5zaG93Q29udGVudCgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLm9uKFwia2V5dXBcIiwgdGhpcy5vblRhYkNoYW5nZVdpdGhBcnJvd3MpO1xyXG5cclxuICAgIGlmIChcclxuICAgICAgdGhpcy4kcHJvZHVjdExpc3RpbmdDb250YWluZXIuZmluZChcImxpLnByb2R1Y3RcIikubGVuZ3RoID09PSAwIHx8XHJcbiAgICAgIHVybC5xdWVyeS5zZWN0aW9uID09PSBcImNvbnRlbnRcIlxyXG4gICAgKSB7XHJcbiAgICAgIHRoaXMuc2hvd0NvbnRlbnQoZmFsc2UpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5zaG93UHJvZHVjdHMoZmFsc2UpO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHZhbGlkYXRvciA9IHRoaXMuaW5pdFZhbGlkYXRpb24oJHNlYXJjaEZvcm0pLmJpbmRWYWxpZGF0aW9uKFxyXG4gICAgICAkc2VhcmNoRm9ybS5maW5kKFwiI3NlYXJjaF9xdWVyeV9hZHZcIilcclxuICAgICk7XHJcblxyXG4gICAgdGhpcy5jb250ZXh0LmNhdGVnb3J5VHJlZS5mb3JFYWNoKChub2RlKSA9PiB7XHJcbiAgICAgIHRyZWVEYXRhLnB1c2godGhpcy5mb3JtYXRDYXRlZ29yeVRyZWVGb3JKU1RyZWUobm9kZSkpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgdGhpcy5jYXRlZ29yeVRyZWVEYXRhID0gdHJlZURhdGE7XHJcbiAgICB0aGlzLmNyZWF0ZUNhdGVnb3J5VHJlZSgkY2F0ZWdvcnlUcmVlQ29udGFpbmVyKTtcclxuXHJcbiAgICAkc2VhcmNoRm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcclxuICAgICAgY29uc3Qgc2VsZWN0ZWRDYXRlZ29yeUlkcyA9ICRjYXRlZ29yeVRyZWVDb250YWluZXIuanN0cmVlKCkuZ2V0X3NlbGVjdGVkKCk7XHJcblxyXG4gICAgICBpZiAoIXZhbGlkYXRvci5jaGVjaygpKSB7XHJcbiAgICAgICAgcmV0dXJuIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgICRzZWFyY2hGb3JtLmZpbmQoJ2lucHV0W25hbWU9XCJjYXRlZ29yeVxcW1xcXVwiXScpLnJlbW92ZSgpO1xyXG5cclxuICAgICAgZm9yIChjb25zdCBjYXRlZ29yeUlkIG9mIHNlbGVjdGVkQ2F0ZWdvcnlJZHMpIHtcclxuICAgICAgICBjb25zdCBpbnB1dCA9ICQoXCI8aW5wdXQ+XCIsIHtcclxuICAgICAgICAgIHR5cGU6IFwiaGlkZGVuXCIsXHJcbiAgICAgICAgICBuYW1lOiBcImNhdGVnb3J5W11cIixcclxuICAgICAgICAgIHZhbHVlOiBjYXRlZ29yeUlkLFxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICAkc2VhcmNoRm9ybS5hcHBlbmQoaW5wdXQpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zdCAkc2VhcmNoUmVzdWx0c01lc3NhZ2UgPSAkKGA8cFxyXG4gICAgICAgICAgICBjbGFzcz1cImFyaWEtZGVzY3JpcHRpb24tLWhpZGRlblwiXHJcbiAgICAgICAgICAgIHRhYmluZGV4PVwiLTFcIlxyXG4gICAgICAgICAgICByb2xlPVwic3RhdHVzXCJcclxuICAgICAgICAgICAgYXJpYS1saXZlPVwicG9saXRlXCJcclxuICAgICAgICAgICAgPiR7dGhpcy5jb250ZXh0LnNlYXJjaFJlc3VsdHNDb3VudH08L3A+YCkucHJlcGVuZFRvKFwiYm9keVwiKTtcclxuXHJcbiAgICBzZXRUaW1lb3V0KCgpID0+ICRzZWFyY2hSZXN1bHRzTWVzc2FnZS5mb2N1cygpLCAxMDApO1xyXG4gIH1cclxuXHJcbiAgbG9hZFRyZWVOb2Rlcyhub2RlLCBjYikge1xyXG4gICAgJC5hamF4KHtcclxuICAgICAgdXJsOiBcIi9yZW1vdGUvdjEvY2F0ZWdvcnktdHJlZVwiLFxyXG4gICAgICBkYXRhOiB7XHJcbiAgICAgICAgc2VsZWN0ZWRDYXRlZ29yeUlkOiBub2RlLmlkLFxyXG4gICAgICAgIHByZWZpeDogXCJjYXRlZ29yeVwiLFxyXG4gICAgICB9LFxyXG4gICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgXCJ4LXhzcmYtdG9rZW5cIjogd2luZG93LkJDRGF0YSAmJiB3aW5kb3cuQkNEYXRhLmNzcmZfdG9rZW4gPyB3aW5kb3cuQkNEYXRhLmNzcmZfdG9rZW4gOiBcIlwiLFxyXG4gICAgICB9LFxyXG4gICAgfSkuZG9uZSgoZGF0YSkgPT4ge1xyXG4gICAgICBjb25zdCBmb3JtYXR0ZWRSZXN1bHRzID0gW107XHJcblxyXG4gICAgICBkYXRhLmZvckVhY2goKGRhdGFOb2RlKSA9PiB7XHJcbiAgICAgICAgZm9ybWF0dGVkUmVzdWx0cy5wdXNoKHRoaXMuZm9ybWF0Q2F0ZWdvcnlUcmVlRm9ySlNUcmVlKGRhdGFOb2RlKSk7XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgY2IoZm9ybWF0dGVkUmVzdWx0cyk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGNyZWF0ZUNhdGVnb3J5VHJlZSgkY29udGFpbmVyKSB7XHJcbiAgICBjb25zdCB0cmVlT3B0aW9ucyA9IHtcclxuICAgICAgY29yZToge1xyXG4gICAgICAgIGRhdGE6IChub2RlLCBjYikgPT4ge1xyXG4gICAgICAgICAgLy8gUm9vdCBub2RlXHJcbiAgICAgICAgICBpZiAobm9kZS5pZCA9PT0gXCIjXCIpIHtcclxuICAgICAgICAgICAgY2IodGhpcy5jYXRlZ29yeVRyZWVEYXRhKTtcclxuICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIC8vIExhenkgbG9hZGVkIGNoaWxkcmVuXHJcbiAgICAgICAgICAgIHRoaXMubG9hZFRyZWVOb2Rlcyhub2RlLCBjYik7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSxcclxuICAgICAgICB0aGVtZXM6IHtcclxuICAgICAgICAgIGljb25zOiB0cnVlLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIGNoZWNrYm94OiB7XHJcbiAgICAgICAgdGhyZWVfc3RhdGU6IGZhbHNlLFxyXG4gICAgICB9LFxyXG4gICAgICBwbHVnaW5zOiBbXCJjaGVja2JveFwiXSxcclxuICAgIH07XHJcblxyXG4gICAgJGNvbnRhaW5lci5qc3RyZWUodHJlZU9wdGlvbnMpO1xyXG4gIH1cclxuXHJcbiAgaW5pdEZhY2V0ZWRTZWFyY2goKSB7XHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgb2JqZWN0LWN1cmx5LW5ld2xpbmVcclxuICAgIGNvbnN0IHtcclxuICAgICAgb25NaW5QcmljZUVycm9yLFxyXG4gICAgICBvbk1heFByaWNlRXJyb3IsXHJcbiAgICAgIG1pblByaWNlTm90RW50ZXJlZCxcclxuICAgICAgbWF4UHJpY2VOb3RFbnRlcmVkLFxyXG4gICAgICBvbkludmFsaWRQcmljZSxcclxuICAgIH0gPSB0aGlzLmNvbnRleHQ7XHJcbiAgICBjb25zdCAkcHJvZHVjdExpc3RpbmdDb250YWluZXIgPSAkKFwiI3Byb2R1Y3QtbGlzdGluZy1jb250YWluZXJcIik7XHJcbiAgICBjb25zdCAkY29udGVudExpc3RpbmdDb250YWluZXIgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLWNvbnRlbnRcIik7XHJcbiAgICBjb25zdCAkZmFjZXRlZFNlYXJjaENvbnRhaW5lciA9ICQoXCIjZmFjZXRlZC1zZWFyY2gtY29udGFpbmVyXCIpO1xyXG4gICAgY29uc3QgJHNlYXJjaEhlYWRpbmcgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLWhlYWRpbmdcIik7XHJcbiAgICBjb25zdCAkc2VhcmNoQ291bnQgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLXByb2R1Y3QtY291bnRcIik7XHJcbiAgICBjb25zdCAkY29udGVudENvdW50ID0gJChcIiNzZWFyY2gtcmVzdWx0cy1jb250ZW50LWNvdW50XCIpO1xyXG4gICAgY29uc3QgcHJvZHVjdHNQZXJQYWdlID0gdGhpcy5jb250ZXh0LnNlYXJjaFByb2R1Y3RzUGVyUGFnZTtcclxuICAgIGNvbnN0IHJlcXVlc3RPcHRpb25zID0ge1xyXG4gICAgICB0ZW1wbGF0ZToge1xyXG4gICAgICAgIHByb2R1Y3RMaXN0aW5nOiBcInNlYXJjaC9wcm9kdWN0LWxpc3RpbmdcIixcclxuICAgICAgICBjb250ZW50TGlzdGluZzogXCJzZWFyY2gvY29udGVudC1saXN0aW5nXCIsXHJcbiAgICAgICAgc2lkZWJhcjogXCJzZWFyY2gvc2lkZWJhclwiLFxyXG4gICAgICAgIGhlYWRpbmc6IFwic2VhcmNoL2hlYWRpbmdcIixcclxuICAgICAgICBwcm9kdWN0Q291bnQ6IFwic2VhcmNoL3Byb2R1Y3QtY291bnRcIixcclxuICAgICAgICBjb250ZW50Q291bnQ6IFwic2VhcmNoL2NvbnRlbnQtY291bnRcIixcclxuICAgICAgfSxcclxuICAgICAgY29uZmlnOiB7XHJcbiAgICAgICAgcHJvZHVjdF9yZXN1bHRzOiB7XHJcbiAgICAgICAgICBsaW1pdDogcHJvZHVjdHNQZXJQYWdlLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHNob3dNb3JlOiBcInNlYXJjaC9zaG93LW1vcmVcIixcclxuICAgIH07XHJcblxyXG4gICAgdGhpcy5mYWNldGVkU2VhcmNoID0gbmV3IEZhY2V0ZWRTZWFyY2goXHJcbiAgICAgIHJlcXVlc3RPcHRpb25zLFxyXG4gICAgICAoY29udGVudCkgPT4ge1xyXG4gICAgICAgICRzZWFyY2hIZWFkaW5nLmh0bWwoY29udGVudC5oZWFkaW5nKTtcclxuXHJcbiAgICAgICAgY29uc3QgdXJsID0gVXJsLnBhcnNlKHdpbmRvdy5sb2NhdGlvbi5ocmVmLCB0cnVlKTtcclxuICAgICAgICBpZiAodXJsLnF1ZXJ5LnNlY3Rpb24gPT09IFwiY29udGVudFwiKSB7XHJcbiAgICAgICAgICAkY29udGVudExpc3RpbmdDb250YWluZXIuaHRtbChjb250ZW50LmNvbnRlbnRMaXN0aW5nKTtcclxuICAgICAgICAgICRjb250ZW50Q291bnQuaHRtbChjb250ZW50LmNvbnRlbnRDb3VudCk7XHJcbiAgICAgICAgICB0aGlzLnNob3dDb250ZW50KGZhbHNlKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyLmh0bWwoY29udGVudC5wcm9kdWN0TGlzdGluZyk7XHJcbiAgICAgICAgICAkZmFjZXRlZFNlYXJjaENvbnRhaW5lci5odG1sKGNvbnRlbnQuc2lkZWJhcik7XHJcbiAgICAgICAgICAkc2VhcmNoQ291bnQuaHRtbChjb250ZW50LnByb2R1Y3RDb3VudCk7XHJcbiAgICAgICAgICB0aGlzLnNob3dQcm9kdWN0cyhmYWxzZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAkKFwiYm9keVwiKS50cmlnZ2VySGFuZGxlcihcImNvbXBhcmVSZXNldFwiKTtcclxuXHJcbiAgICAgICAgJChcImh0bWwsIGJvZHlcIikuYW5pbWF0ZShcclxuICAgICAgICAgIHtcclxuICAgICAgICAgICAgc2Nyb2xsVG9wOiAwLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICAgIDEwMFxyXG4gICAgICAgICk7XHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB2YWxpZGF0aW9uRXJyb3JNZXNzYWdlczoge1xyXG4gICAgICAgICAgb25NaW5QcmljZUVycm9yLFxyXG4gICAgICAgICAgb25NYXhQcmljZUVycm9yLFxyXG4gICAgICAgICAgbWluUHJpY2VOb3RFbnRlcmVkLFxyXG4gICAgICAgICAgbWF4UHJpY2VOb3RFbnRlcmVkLFxyXG4gICAgICAgICAgb25JbnZhbGlkUHJpY2UsXHJcbiAgICAgICAgfSxcclxuICAgICAgfVxyXG4gICAgKTtcclxuICB9XHJcblxyXG4gIGluaXRWYWxpZGF0aW9uKCRmb3JtKSB7XHJcbiAgICB0aGlzLiRmb3JtID0gJGZvcm07XHJcbiAgICB0aGlzLnZhbGlkYXRvciA9IG5vZCh7XHJcbiAgICAgIHN1Ym1pdDogJGZvcm0sXHJcbiAgICAgIHRhcDogYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiB0aGlzO1xyXG4gIH1cclxuXHJcbiAgYmluZFZhbGlkYXRpb24oJGVsZW1lbnQpIHtcclxuICAgIGlmICh0aGlzLnZhbGlkYXRvcikge1xyXG4gICAgICB0aGlzLnZhbGlkYXRvci5hZGQoe1xyXG4gICAgICAgIHNlbGVjdG9yOiAkZWxlbWVudCxcclxuICAgICAgICB2YWxpZGF0ZTogXCJwcmVzZW5jZVwiLFxyXG4gICAgICAgIGVycm9yTWVzc2FnZTogJGVsZW1lbnQuZGF0YShcImVycm9yTWVzc2FnZVwiKSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIHRoaXM7XHJcbiAgfVxyXG5cclxuICBjaGVjaygpIHtcclxuICAgIGlmICh0aGlzLnZhbGlkYXRvcikge1xyXG4gICAgICB0aGlzLnZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcclxuICAgICAgcmV0dXJuIHRoaXMudmFsaWRhdG9yLmFyZUFsbChcInZhbGlkXCIpO1xyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBmYWxzZTtcclxuICB9XHJcbn1cclxuIl0sIm5hbWVzIjpbImhvb2tzIiwiQ2F0YWxvZ1BhZ2UiLCJGYWNldGVkU2VhcmNoIiwiYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSIsImNvbXBhcmVQcm9kdWN0cyIsInVybFV0aWxzIiwiVXJsIiwiY29sbGFwc2libGVGYWN0b3J5Iiwibm9kIiwibGVmdEFycm93S2V5IiwicmlnaHRBcnJvd0tleSIsIlNlYXJjaCIsIl9DYXRhbG9nUGFnZSIsImFwcGx5IiwiYXJndW1lbnRzIiwiX2luaGVyaXRzTG9vc2UiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJmb3JtYXRDYXRlZ29yeVRyZWVGb3JKU1RyZWUiLCJub2RlIiwiX3RoaXMiLCJub2RlRGF0YSIsInRleHQiLCJkYXRhIiwiaWQiLCJtZXRhZGF0YSIsInN0YXRlIiwic2VsZWN0ZWQiLCJvcGVuZWQiLCJjaGlsZHJlbiIsImZvckVhY2giLCJjaGlsZE5vZGUiLCJwdXNoIiwic2hvd1Byb2R1Y3RzIiwibmF2aWdhdGUiLCIkcHJvZHVjdExpc3RpbmdDb250YWluZXIiLCJyZW1vdmVDbGFzcyIsIiRmYWNldGVkU2VhcmNoQ29udGFpbmVyIiwiJGNvbnRlbnRSZXN1bHRzQ29udGFpbmVyIiwiYWRkQ2xhc3MiLCIkIiwiYWN0aXZhdGVUYWIiLCJzZWFyY2hEYXRhIiwidXJsIiwiY291bnQiLCJyZXBsYWNlUGFyYW1zIiwicGFnZSIsImdvVG9VcmwiLCJzaG93Q29udGVudCIsIiR0YWJUb0FjdGl2YXRlIiwiJHRhYnNDb2xsZWN0aW9uIiwiZmluZCIsImVhY2giLCJpZHgiLCJ0YWIiLCIkdGFiIiwiaXMiLCJyZW1vdmVBdHRyIiwiYXR0ciIsIm9uVGFiQ2hhbmdlV2l0aEFycm93cyIsImV2ZW50IiwiZXZlbnRLZXkiLCJ3aGljaCIsImlzTGVmdE9yUmlnaHRBcnJvd0tleWRvd24iLCJpc0FjdGl2ZUVsZW1lbnROb3RUYWIiLCJpbmRleCIsImRvY3VtZW50IiwiYWN0aXZlRWxlbWVudCIsIiRhY3RpdmVUYWIiLCJhY3RpdmVUYWJJZHgiLCJsYXN0VGFiSWR4IiwibGVuZ3RoIiwibmV4dFRhYklkeCIsImdldCIsImZvY3VzIiwidHJpZ2dlciIsIm9uUmVhZHkiLCJfdGhpczIiLCJjb250ZXh0IiwiYXJyYW5nZUZvY3VzT25Tb3J0QnkiLCIkc2VhcmNoRm9ybSIsIiRjYXRlZ29yeVRyZWVDb250YWluZXIiLCJwYXJzZSIsIndpbmRvdyIsImxvY2F0aW9uIiwiaHJlZiIsInRyZWVEYXRhIiwiaW5pdEZhY2V0ZWRTZWFyY2giLCJvblNvcnRCeVN1Ym1pdCIsImJpbmQiLCJvbiIsInByZXZlbnREZWZhdWx0IiwicXVlcnkiLCJzZWN0aW9uIiwidmFsaWRhdG9yIiwiaW5pdFZhbGlkYXRpb24iLCJiaW5kVmFsaWRhdGlvbiIsImNhdGVnb3J5VHJlZSIsImNhdGVnb3J5VHJlZURhdGEiLCJjcmVhdGVDYXRlZ29yeVRyZWUiLCJzZWxlY3RlZENhdGVnb3J5SWRzIiwianN0cmVlIiwiZ2V0X3NlbGVjdGVkIiwiY2hlY2siLCJyZW1vdmUiLCJfaXRlcmF0b3IiLCJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlckxvb3NlIiwiX3N0ZXAiLCJkb25lIiwiY2F0ZWdvcnlJZCIsInZhbHVlIiwiaW5wdXQiLCJ0eXBlIiwibmFtZSIsImFwcGVuZCIsIiRzZWFyY2hSZXN1bHRzTWVzc2FnZSIsInNlYXJjaFJlc3VsdHNDb3VudCIsInByZXBlbmRUbyIsInNldFRpbWVvdXQiLCJsb2FkVHJlZU5vZGVzIiwiY2IiLCJfdGhpczMiLCJhamF4Iiwic2VsZWN0ZWRDYXRlZ29yeUlkIiwicHJlZml4IiwiaGVhZGVycyIsIkJDRGF0YSIsImNzcmZfdG9rZW4iLCJmb3JtYXR0ZWRSZXN1bHRzIiwiZGF0YU5vZGUiLCIkY29udGFpbmVyIiwiX3RoaXM0IiwidHJlZU9wdGlvbnMiLCJjb3JlIiwidGhlbWVzIiwiaWNvbnMiLCJjaGVja2JveCIsInRocmVlX3N0YXRlIiwicGx1Z2lucyIsIl90aGlzNSIsIl90aGlzJGNvbnRleHQiLCJvbk1pblByaWNlRXJyb3IiLCJvbk1heFByaWNlRXJyb3IiLCJtaW5QcmljZU5vdEVudGVyZWQiLCJtYXhQcmljZU5vdEVudGVyZWQiLCJvbkludmFsaWRQcmljZSIsIiRjb250ZW50TGlzdGluZ0NvbnRhaW5lciIsIiRzZWFyY2hIZWFkaW5nIiwiJHNlYXJjaENvdW50IiwiJGNvbnRlbnRDb3VudCIsInByb2R1Y3RzUGVyUGFnZSIsInNlYXJjaFByb2R1Y3RzUGVyUGFnZSIsInJlcXVlc3RPcHRpb25zIiwidGVtcGxhdGUiLCJwcm9kdWN0TGlzdGluZyIsImNvbnRlbnRMaXN0aW5nIiwic2lkZWJhciIsImhlYWRpbmciLCJwcm9kdWN0Q291bnQiLCJjb250ZW50Q291bnQiLCJjb25maWciLCJwcm9kdWN0X3Jlc3VsdHMiLCJsaW1pdCIsInNob3dNb3JlIiwiZmFjZXRlZFNlYXJjaCIsImNvbnRlbnQiLCJodG1sIiwidHJpZ2dlckhhbmRsZXIiLCJhbmltYXRlIiwic2Nyb2xsVG9wIiwidmFsaWRhdGlvbkVycm9yTWVzc2FnZXMiLCIkZm9ybSIsInN1Ym1pdCIsInRhcCIsIiRlbGVtZW50IiwiYWRkIiwic2VsZWN0b3IiLCJ2YWxpZGF0ZSIsImVycm9yTWVzc2FnZSIsInBlcmZvcm1DaGVjayIsImFyZUFsbCIsImRlZmF1bHQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==