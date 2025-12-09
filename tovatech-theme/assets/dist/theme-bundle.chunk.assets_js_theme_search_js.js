"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_search_js"],{

/***/ "./assets/js/theme/search.js":
/*!***********************************!*\
  !*** ./assets/js/theme/search.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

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


/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9zZWFyY2hfanMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQW1EO0FBQ2Y7QUFDZ0I7QUFDa0I7QUFDZDtBQUNSO0FBQzFCO0FBQ2dDO0FBQ3RDO0FBQ2U7QUFFL0IsSUFBTVMsWUFBWSxHQUFHLEVBQUU7QUFDdkIsSUFBTUMsYUFBYSxHQUFHLEVBQUU7QUFBQyxJQUVKQyxNQUFNLDBCQUFBQyxZQUFBO0VBQUEsU0FBQUQsT0FBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQUMsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsY0FBQSxDQUFBSixNQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBSSxNQUFBLEdBQUFMLE1BQUEsQ0FBQU0sU0FBQTtFQUFBRCxNQUFBLENBQ3pCRSwyQkFBMkIsR0FBM0IsU0FBQUEsMkJBQTJCQSxDQUFDQyxJQUFJLEVBQUU7SUFBQSxJQUFBQyxLQUFBO0lBQ2hDLElBQU1DLFFBQVEsR0FBRztNQUNmQyxJQUFJLEVBQUVILElBQUksQ0FBQ0ksSUFBSTtNQUNmQyxFQUFFLEVBQUVMLElBQUksQ0FBQ00sUUFBUSxDQUFDRCxFQUFFO01BQ3BCRSxLQUFLLEVBQUU7UUFDTEMsUUFBUSxFQUFFUixJQUFJLENBQUNRO01BQ2pCO0lBQ0YsQ0FBQztJQUVELElBQUlSLElBQUksQ0FBQ08sS0FBSyxFQUFFO01BQ2RMLFFBQVEsQ0FBQ0ssS0FBSyxDQUFDRSxNQUFNLEdBQUdULElBQUksQ0FBQ08sS0FBSyxLQUFLLE1BQU07TUFDN0NMLFFBQVEsQ0FBQ1EsUUFBUSxHQUFHLElBQUk7SUFDMUI7SUFFQSxJQUFJVixJQUFJLENBQUNVLFFBQVEsRUFBRTtNQUNqQlIsUUFBUSxDQUFDUSxRQUFRLEdBQUcsRUFBRTtNQUN0QlYsSUFBSSxDQUFDVSxRQUFRLENBQUNDLE9BQU8sQ0FBQyxVQUFDQyxTQUFTLEVBQUs7UUFDbkNWLFFBQVEsQ0FBQ1EsUUFBUSxDQUFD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QWQsU0FBQUEsY0FBY0EsQ0FBQzhFLFFBQVEsRUFBRTtJQUN2QixJQUFJLElBQUksQ0FBQ2hGLFNBQVMsRUFBRTtNQUNsQixJQUFJLENBQUNBLFNBQVMsQ0FBQ2lGLEdBQUcsQ0FBQztRQUNqQkMsUUFBUSxFQUFFRixRQUFRO1FBQ2xCRyxRQUFRLEVBQUUsVUFBVTtRQUNwQkMsWUFBWSxFQUFFSixRQUFRLENBQUN2SixJQUFJLENBQUMsY0FBYztNQUM1QyxDQUFDLENBQUM7SUFDSjtJQUVBLE9BQU8sSUFBSTtFQUNiLENBQUM7RUFBQVAsTUFBQSxDQUVEdUYsS0FBSyxHQUFMLFNBQUFBLEtBQUtBLENBQUEsRUFBRztJQUNOLElBQUksSUFBSSxDQUFDVCxTQUFTLEVBQUU7TUFDbEIsSUFBSSxDQUFDQSxTQUFTLENBQUNxRixZQUFZLENBQUMsQ0FBQztNQUM3QixPQUFPLElBQUksQ0FBQ3JGLFNBQVMsQ0FBQ3NGLE1BQU0sQ0FBQyxPQUFPLENBQUM7SUFDdkM7SUFFQSxPQUFPLEtBQUs7RUFDZCxDQUFDO0VBQUEsT0FBQXpLLE1BQUE7QUFBQSxFQXRXaUNWLGdEQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbG9uZXN0YXItdmF1bHQvLi9hc3NldHMvanMvdGhlbWUvc2VhcmNoLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGhvb2tzIH0gZnJvbSBcIkBiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzXCI7XG5pbXBvcnQgQ2F0YWxvZ1BhZ2UgZnJvbSBcIi4vY2F0YWxvZ1wiO1xuaW1wb3J0IEZhY2V0ZWRTZWFyY2ggZnJvbSBcIi4vY29tbW9uL2ZhY2V0ZWQtc2VhcmNoXCI7XG5pbXBvcnQgeyBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIH0gZnJvbSBcIi4vY29tbW9uL3V0aWxzL2Zvcm0tdXRpbHNcIjtcbmltcG9ydCBjb21wYXJlUHJvZHVjdHMgZnJvbSBcIi4vZ2xvYmFsL2NvbXBhcmUtcHJvZHVjdHNcIjtcbmltcG9ydCB1cmxVdGlscyBmcm9tIFwiLi9jb21tb24vdXRpbHMvdXJsLXV0aWxzXCI7XG5pbXBvcnQgVXJsIGZyb20gXCJ1cmxcIjtcbmltcG9ydCBjb2xsYXBzaWJsZUZhY3RvcnkgZnJvbSBcIi4vY29tbW9uL2NvbGxhcHNpYmxlXCI7XG5pbXBvcnQgXCJqc3RyZWVcIjtcbmltcG9ydCBub2QgZnJvbSBcIi4vY29tbW9uL25vZFwiO1xuXG5jb25zdCBsZWZ0QXJyb3dLZXkgPSAzNztcbmNvbnN0IHJpZ2h0QXJyb3dLZXkgPSAzOTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2VhcmNoIGV4dGVuZHMgQ2F0YWxvZ1BhZ2Uge1xuICBmb3JtYXRDYXRlZ29yeVRyZWVGb3JKU1RyZWUobm9kZSkge1xuICAgIGNvbnN0IG5vZGVEYXRhID0ge1xuICAgICAgdGV4dDogbm9kZS5kYXRhLFxuICAgICAgaWQ6IG5vZGUubWV0YWRhdGEuaWQsXG4gICAgICBzdGF0ZToge1xuICAgICAgICBzZWxlY3RlZDogbm9kZS5zZWxlY3RlZCxcbiAgICAgIH0sXG4gICAgfTtcblxuICAgIGlmIChub2RlLnN0YXRlKSB7XG4gICAgICBub2RlRGF0YS5zdGF0ZS5vcGVuZWQgPSBub2RlLnN0YXRlID09PSBcIm9wZW5cIjtcbiAgICAgIG5vZGVEYXRhLmNoaWxkcmVuID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAobm9kZS5jaGlsZHJlbikge1xuICAgICAgbm9kZURhdGEuY2hpbGRyZW4gPSBbXTtcbiAgICAgIG5vZGUuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGROb2RlKSA9PiB7XG4gICAgICAgIG5vZGVEYXRhLmNoaWxkcmVuLnB1c2godGhpcy5mb3JtYXRDYXRlZ29yeVRyZWVGb3JKU1RyZWUoY2hpbGROb2RlKSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4gbm9kZURhdGE7XG4gIH1cblxuICBzaG93UHJvZHVjdHMobmF2aWdhdGUgPSB0cnVlKSB7XG4gICAgdGhpcy4kcHJvZHVjdExpc3RpbmdDb250YWluZXIucmVtb3ZlQ2xhc3MoXCJ1LWhpZGRlblwiKTtcbiAgICB0aGlzLiRmYWNldGVkU2VhcmNoQ29udGFpbmVyLnJlbW92ZUNsYXNzKFwidS1oaWRkZW5cIik7XG4gICAgdGhpcy4kY29udGVudFJlc3VsdHNDb250YWluZXIuYWRkQ2xhc3MoXCJ1LWhpZGRlblwiKTtcblxuICAgICQoXCJbZGF0YS1jb250ZW50LXJlc3VsdHMtdG9nZ2xlXVwiKS5yZW1vdmVDbGFzcyhcIm5hdkJhci1hY3Rpb24tY29sb3ItLWFjdGl2ZVwiKTtcbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikuYWRkQ2xhc3MoXCJuYXZCYXItYWN0aW9uXCIpO1xuXG4gICAgJChcIltkYXRhLXByb2R1Y3QtcmVzdWx0cy10b2dnbGVdXCIpLnJlbW92ZUNsYXNzKFwibmF2QmFyLWFjdGlvblwiKTtcbiAgICAkKFwiW2RhdGEtcHJvZHVjdC1yZXN1bHRzLXRvZ2dsZV1cIikuYWRkQ2xhc3MoXCJuYXZCYXItYWN0aW9uLWNvbG9yLS1hY3RpdmVcIik7XG5cbiAgICB0aGlzLmFjdGl2YXRlVGFiKCQoXCJbZGF0YS1wcm9kdWN0LXJlc3VsdHMtdG9nZ2xlXVwiKSk7XG5cbiAgICBpZiAoIW5hdmlnYXRlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2VhcmNoRGF0YSA9ICQoXCIjc2VhcmNoLXJlc3VsdHMtcHJvZHVjdC1jb3VudCBzcGFuXCIpLmRhdGEoKTtcbiAgICBjb25zdCB1cmwgPVxuICAgICAgc2VhcmNoRGF0YS5jb3VudCA+IDBcbiAgICAgICAgPyBzZWFyY2hEYXRhLnVybFxuICAgICAgICA6IHVybFV0aWxzLnJlcGxhY2VQYXJhbXMoc2VhcmNoRGF0YS51cmwsIHtcbiAgICAgICAgICAgIHBhZ2U6IDEsXG4gICAgICAgICAgfSk7XG5cbiAgICB1cmxVdGlscy5nb1RvVXJsKHVybCk7XG4gIH1cblxuICBzaG93Q29udGVudChuYXZpZ2F0ZSA9IHRydWUpIHtcbiAgICB0aGlzLiRjb250ZW50UmVzdWx0c0NvbnRhaW5lci5yZW1vdmVDbGFzcyhcInUtaGlkZGVuXCIpO1xuICAgIHRoaXMuJHByb2R1Y3RMaXN0aW5nQ29udGFpbmVyLmFkZENsYXNzKFwidS1oaWRkZW5cIik7XG4gICAgdGhpcy4kZmFjZXRlZFNlYXJjaENvbnRhaW5lci5hZGRDbGFzcyhcInUtaGlkZGVuXCIpO1xuXG4gICAgJChcIltkYXRhLXByb2R1Y3QtcmVzdWx0cy10b2dnbGVdXCIpLnJlbW92ZUNsYXNzKFwibmF2QmFyLWFjdGlvbi1jb2xvci0tYWN0aXZlXCIpO1xuICAgICQoXCJbZGF0YS1wcm9kdWN0LXJlc3VsdHMtdG9nZ2xlXVwiKS5hZGRDbGFzcyhcIm5hdkJhci1hY3Rpb25cIik7XG5cbiAgICAkKFwiW2RhdGEtY29udGVudC1yZXN1bHRzLXRvZ2dsZV1cIikucmVtb3ZlQ2xhc3MoXCJuYXZCYXItYWN0aW9uXCIpO1xuICAgICQoXCJbZGF0YS1jb250ZW50LXJlc3VsdHMtdG9nZ2xlXVwiKS5hZGRDbGFzcyhcIm5hdkJhci1hY3Rpb24tY29sb3ItLWFjdGl2ZVwiKTtcblxuICAgIHRoaXMuYWN0aXZhdGVUYWIoJChcIltkYXRhLWNvbnRlbnQtcmVzdWx0cy10b2dnbGVdXCIpKTtcblxuICAgIGlmICghbmF2aWdhdGUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzZWFyY2hEYXRhID0gJChcIiNzZWFyY2gtcmVzdWx0cy1jb250ZW50LWNvdW50IHNwYW5cIikuZGF0YSgpO1xuICAgIGNvbnN0IHVybCA9XG4gICAgICBzZWFyY2hEYXRhLmNvdW50ID4gMFxuICAgICAgICA/IHNlYXJjaERhdGEudXJsXG4gICAgICAgIDogdXJsVXRpbHMucmVwbGFjZVBhcmFtcyhzZWFyY2hEYXRhLnVybCwge1xuICAgICAgICAgICAgcGFnZTogMSxcbiAgICAgICAgICB9KTtcblxuICAgIHVybFV0aWxzLmdvVG9VcmwodXJsKTtcbiAgfVxuXG4gIGFjdGl2YXRlVGFiKCR0YWJUb0FjdGl2YXRlKSB7XG4gICAgY29uc3QgJHRhYnNDb2xsZWN0aW9uID0gJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLmZpbmQoJ1tyb2xlPVwidGFiXCJdJyk7XG5cbiAgICAkdGFic0NvbGxlY3Rpb24uZWFjaCgoaWR4LCB0YWIpID0+IHtcbiAgICAgIGNvbnN0ICR0YWIgPSAkKHRhYik7XG5cbiAgICAgIGlmICgkdGFiLmlzKCR0YWJUb0FjdGl2YXRlKSkge1xuICAgICAgICAkdGFiLnJlbW92ZUF0dHIoXCJ0YWJpbmRleFwiKTtcbiAgICAgICAgJHRhYi5hdHRyKFwiYXJpYS1zZWxlY3RlZFwiLCB0cnVlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAkdGFiLmF0dHIoXCJ0YWJpbmRleFwiLCBcIi0xXCIpO1xuICAgICAgJHRhYi5hdHRyKFwiYXJpYS1zZWxlY3RlZFwiLCBmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBvblRhYkNoYW5nZVdpdGhBcnJvd3MoZXZlbnQpIHtcbiAgICBjb25zdCBldmVudEtleSA9IGV2ZW50LndoaWNoO1xuICAgIGNvbnN0IGlzTGVmdE9yUmlnaHRBcnJvd0tleWRvd24gPSBldmVudEtleSA9PT0gbGVmdEFycm93S2V5IHx8IGV2ZW50S2V5ID09PSByaWdodEFycm93S2V5O1xuICAgIGlmICghaXNMZWZ0T3JSaWdodEFycm93S2V5ZG93bikgcmV0dXJuO1xuXG4gICAgY29uc3QgJHRhYnNDb2xsZWN0aW9uID0gJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLmZpbmQoJ1tyb2xlPVwidGFiXCJdJyk7XG5cbiAgICBjb25zdCBpc0FjdGl2ZUVsZW1lbnROb3RUYWIgPSAkdGFic0NvbGxlY3Rpb24uaW5kZXgoJChkb2N1bWVudC5hY3RpdmVFbGVtZW50KSkgPT09IC0xO1xuICAgIGlmIChpc0FjdGl2ZUVsZW1lbnROb3RUYWIpIHJldHVybjtcblxuICAgIGNvbnN0ICRhY3RpdmVUYWIgPSAkKGAjJHtkb2N1bWVudC5hY3RpdmVFbGVtZW50LmlkfWApO1xuICAgIGNvbnN0IGFjdGl2ZVRhYklkeCA9ICR0YWJzQ29sbGVjdGlvbi5pbmRleCgkYWN0aXZlVGFiKTtcbiAgICBjb25zdCBsYXN0VGFiSWR4ID0gJHRhYnNDb2xsZWN0aW9uLmxlbmd0aCAtIDE7XG5cbiAgICBsZXQgbmV4dFRhYklkeDtcbiAgICBzd2l0Y2ggKGV2ZW50S2V5KSB7XG4gICAgICBjYXNlIGxlZnRBcnJvd0tleTpcbiAgICAgICAgbmV4dFRhYklkeCA9IGFjdGl2ZVRhYklkeCA9PT0gMCA/IGxhc3RUYWJJZHggOiBhY3RpdmVUYWJJZHggLSAxO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgcmlnaHRBcnJvd0tleTpcbiAgICAgICAgbmV4dFRhYklkeCA9IGFjdGl2ZVRhYklkeCA9PT0gbGFzdFRhYklkeCA/IDAgOiBhY3RpdmVUYWJJZHggKyAxO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgICQoJHRhYnNDb2xsZWN0aW9uLmdldChuZXh0VGFiSWR4KSkuZm9jdXMoKS50cmlnZ2VyKFwiY2xpY2tcIik7XG4gIH1cblxuICBvblJlYWR5KCkge1xuICAgIGNvbXBhcmVQcm9kdWN0cyh0aGlzLmNvbnRleHQpO1xuICAgIHRoaXMuYXJyYW5nZUZvY3VzT25Tb3J0QnkoKTtcblxuICAgIGNvbnN0ICRzZWFyY2hGb3JtID0gJChcIltkYXRhLWFkdmFuY2VkLXNlYXJjaC1mb3JtXVwiKTtcbiAgICBjb25zdCAkY2F0ZWdvcnlUcmVlQ29udGFpbmVyID0gJHNlYXJjaEZvcm0uZmluZChcIltkYXRhLXNlYXJjaC1jYXRlZ29yeS10cmVlXVwiKTtcbiAgICBjb25zdCB1cmwgPSBVcmwucGFyc2Uod2luZG93LmxvY2F0aW9uLmhyZWYsIHRydWUpO1xuICAgIGNvbnN0IHRyZWVEYXRhID0gW107XG4gICAgdGhpcy4kcHJvZHVjdExpc3RpbmdDb250YWluZXIgPSAkKFwiI3Byb2R1Y3QtbGlzdGluZy1jb250YWluZXJcIik7XG4gICAgdGhpcy4kZmFjZXRlZFNlYXJjaENvbnRhaW5lciA9ICQoXCIjZmFjZXRlZC1zZWFyY2gtY29udGFpbmVyXCIpO1xuICAgIHRoaXMuJGNvbnRlbnRSZXN1bHRzQ29udGFpbmVyID0gJChcIiNzZWFyY2gtcmVzdWx0cy1jb250ZW50XCIpO1xuXG4gICAgLy8gSW5pdCBmYWNldGVkIHNlYXJjaFxuICAgIGlmICgkKFwiI2ZhY2V0ZWRTZWFyY2hcIikubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5pbml0RmFjZXRlZFNlYXJjaCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm9uU29ydEJ5U3VibWl0ID0gdGhpcy5vblNvcnRCeVN1Ym1pdC5iaW5kKHRoaXMpO1xuICAgICAgaG9va3Mub24oXCJzb3J0Qnktc3VibWl0dGVkXCIsIHRoaXMub25Tb3J0QnlTdWJtaXQpO1xuICAgIH1cblxuICAgIC8vIEluaXQgY29sbGFwc2libGVzXG4gICAgY29sbGFwc2libGVGYWN0b3J5KCk7XG5cbiAgICAkKFwiW2RhdGEtcHJvZHVjdC1yZXN1bHRzLXRvZ2dsZV1cIikub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB0aGlzLnNob3dQcm9kdWN0cygpO1xuICAgIH0pO1xuXG4gICAgJChcIltkYXRhLWNvbnRlbnQtcmVzdWx0cy10b2dnbGVdXCIpLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdGhpcy5zaG93Q29udGVudCgpO1xuICAgIH0pO1xuXG4gICAgJChcIltkYXRhLXNlYXJjaC1wYWdlLXRhYnNdXCIpLm9uKFwia2V5dXBcIiwgdGhpcy5vblRhYkNoYW5nZVdpdGhBcnJvd3MpO1xuXG4gICAgaWYgKFxuICAgICAgdGhpcy4kcHJvZHVjdExpc3RpbmdDb250YWluZXIuZmluZChcImxpLnByb2R1Y3RcIikubGVuZ3RoID09PSAwIHx8XG4gICAgICB1cmwucXVlcnkuc2VjdGlvbiA9PT0gXCJjb250ZW50XCJcbiAgICApIHtcbiAgICAgIHRoaXMuc2hvd0NvbnRlbnQoZmFsc2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNob3dQcm9kdWN0cyhmYWxzZSk7XG4gICAgfVxuXG4gICAgY29uc3QgdmFsaWRhdG9yID0gdGhpcy5pbml0VmFsaWRhdGlvbigkc2VhcmNoRm9ybSkuYmluZFZhbGlkYXRpb24oXG4gICAgICAkc2VhcmNoRm9ybS5maW5kKFwiI3NlYXJjaF9xdWVyeV9hZHZcIilcbiAgICApO1xuXG4gICAgdGhpcy5jb250ZXh0LmNhdGVnb3J5VHJlZS5mb3JFYWNoKChub2RlKSA9PiB7XG4gICAgICB0cmVlRGF0YS5wdXNoKHRoaXMuZm9ybWF0Q2F0ZWdvcnlUcmVlRm9ySlNUcmVlKG5vZGUpKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY2F0ZWdvcnlUcmVlRGF0YSA9IHRyZWVEYXRhO1xuICAgIHRoaXMuY3JlYXRlQ2F0ZWdvcnlUcmVlKCRjYXRlZ29yeVRyZWVDb250YWluZXIpO1xuXG4gICAgJHNlYXJjaEZvcm0ub24oXCJzdWJtaXRcIiwgKGV2ZW50KSA9PiB7XG4gICAgICBjb25zdCBzZWxlY3RlZENhdGVnb3J5SWRzID0gJGNhdGVnb3J5VHJlZUNvbnRhaW5lci5qc3RyZWUoKS5nZXRfc2VsZWN0ZWQoKTtcblxuICAgICAgaWYgKCF2YWxpZGF0b3IuY2hlY2soKSkge1xuICAgICAgICByZXR1cm4gZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH1cblxuICAgICAgJHNlYXJjaEZvcm0uZmluZCgnaW5wdXRbbmFtZT1cImNhdGVnb3J5XFxbXFxdXCJdJykucmVtb3ZlKCk7XG5cbiAgICAgIGZvciAoY29uc3QgY2F0ZWdvcnlJZCBvZiBzZWxlY3RlZENhdGVnb3J5SWRzKSB7XG4gICAgICAgIGNvbnN0IGlucHV0ID0gJChcIjxpbnB1dD5cIiwge1xuICAgICAgICAgIHR5cGU6IFwiaGlkZGVuXCIsXG4gICAgICAgICAgbmFtZTogXCJjYXRlZ29yeVtdXCIsXG4gICAgICAgICAgdmFsdWU6IGNhdGVnb3J5SWQsXG4gICAgICAgIH0pO1xuXG4gICAgICAgICRzZWFyY2hGb3JtLmFwcGVuZChpbnB1dCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjb25zdCAkc2VhcmNoUmVzdWx0c01lc3NhZ2UgPSAkKGA8cFxuICAgICAgICAgICAgY2xhc3M9XCJhcmlhLWRlc2NyaXB0aW9uLS1oaWRkZW5cIlxuICAgICAgICAgICAgdGFiaW5kZXg9XCItMVwiXG4gICAgICAgICAgICByb2xlPVwic3RhdHVzXCJcbiAgICAgICAgICAgIGFyaWEtbGl2ZT1cInBvbGl0ZVwiXG4gICAgICAgICAgICA+JHt0aGlzLmNvbnRleHQuc2VhcmNoUmVzdWx0c0NvdW50fTwvcD5gKS5wcmVwZW5kVG8oXCJib2R5XCIpO1xuXG4gICAgc2V0VGltZW91dCgoKSA9PiAkc2VhcmNoUmVzdWx0c01lc3NhZ2UuZm9jdXMoKSwgMTAwKTtcbiAgfVxuXG4gIGxvYWRUcmVlTm9kZXMobm9kZSwgY2IpIHtcbiAgICAkLmFqYXgoe1xuICAgICAgdXJsOiBcIi9yZW1vdGUvdjEvY2F0ZWdvcnktdHJlZVwiLFxuICAgICAgZGF0YToge1xuICAgICAgICBzZWxlY3RlZENhdGVnb3J5SWQ6IG5vZGUuaWQsXG4gICAgICAgIHByZWZpeDogXCJjYXRlZ29yeVwiLFxuICAgICAgfSxcbiAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgXCJ4LXhzcmYtdG9rZW5cIjogd2luZG93LkJDRGF0YSAmJiB3aW5kb3cuQkNEYXRhLmNzcmZfdG9rZW4gPyB3aW5kb3cuQkNEYXRhLmNzcmZfdG9rZW4gOiBcIlwiLFxuICAgICAgfSxcbiAgICB9KS5kb25lKChkYXRhKSA9PiB7XG4gICAgICBjb25zdCBmb3JtYXR0ZWRSZXN1bHRzID0gW107XG5cbiAgICAgIGRhdGEuZm9yRWFjaCgoZGF0YU5vZGUpID0+IHtcbiAgICAgICAgZm9ybWF0dGVkUmVzdWx0cy5wdXNoKHRoaXMuZm9ybWF0Q2F0ZWdvcnlUcmVlRm9ySlNUcmVlKGRhdGFOb2RlKSk7XG4gICAgICB9KTtcblxuICAgICAgY2IoZm9ybWF0dGVkUmVzdWx0cyk7XG4gICAgfSk7XG4gIH1cblxuICBjcmVhdGVDYXRlZ29yeVRyZWUoJGNvbnRhaW5lcikge1xuICAgIGNvbnN0IHRyZWVPcHRpb25zID0ge1xuICAgICAgY29yZToge1xuICAgICAgICBkYXRhOiAobm9kZSwgY2IpID0+IHtcbiAgICAgICAgICAvLyBSb290IG5vZGVcbiAgICAgICAgICBpZiAobm9kZS5pZCA9PT0gXCIjXCIpIHtcbiAgICAgICAgICAgIGNiKHRoaXMuY2F0ZWdvcnlUcmVlRGF0YSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIExhenkgbG9hZGVkIGNoaWxkcmVuXG4gICAgICAgICAgICB0aGlzLmxvYWRUcmVlTm9kZXMobm9kZSwgY2IpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgdGhlbWVzOiB7XG4gICAgICAgICAgaWNvbnM6IHRydWUsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgY2hlY2tib3g6IHtcbiAgICAgICAgdGhyZWVfc3RhdGU6IGZhbHNlLFxuICAgICAgfSxcbiAgICAgIHBsdWdpbnM6IFtcImNoZWNrYm94XCJdLFxuICAgIH07XG5cbiAgICAkY29udGFpbmVyLmpzdHJlZSh0cmVlT3B0aW9ucyk7XG4gIH1cblxuICBpbml0RmFjZXRlZFNlYXJjaCgpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgb2JqZWN0LWN1cmx5LW5ld2xpbmVcbiAgICBjb25zdCB7XG4gICAgICBvbk1pblByaWNlRXJyb3IsXG4gICAgICBvbk1heFByaWNlRXJyb3IsXG4gICAgICBtaW5QcmljZU5vdEVudGVyZWQsXG4gICAgICBtYXhQcmljZU5vdEVudGVyZWQsXG4gICAgICBvbkludmFsaWRQcmljZSxcbiAgICB9ID0gdGhpcy5jb250ZXh0O1xuICAgIGNvbnN0ICRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lciA9ICQoXCIjcHJvZHVjdC1saXN0aW5nLWNvbnRhaW5lclwiKTtcbiAgICBjb25zdCAkY29udGVudExpc3RpbmdDb250YWluZXIgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLWNvbnRlbnRcIik7XG4gICAgY29uc3QgJGZhY2V0ZWRTZWFyY2hDb250YWluZXIgPSAkKFwiI2ZhY2V0ZWQtc2VhcmNoLWNvbnRhaW5lclwiKTtcbiAgICBjb25zdCAkc2VhcmNoSGVhZGluZyA9ICQoXCIjc2VhcmNoLXJlc3VsdHMtaGVhZGluZ1wiKTtcbiAgICBjb25zdCAkc2VhcmNoQ291bnQgPSAkKFwiI3NlYXJjaC1yZXN1bHRzLXByb2R1Y3QtY291bnRcIik7XG4gICAgY29uc3QgJGNvbnRlbnRDb3VudCA9ICQoXCIjc2VhcmNoLXJlc3VsdHMtY29udGVudC1jb3VudFwiKTtcbiAgICBjb25zdCBwcm9kdWN0c1BlclBhZ2UgPSB0aGlzLmNvbnRleHQuc2VhcmNoUHJvZHVjdHNQZXJQYWdlO1xuICAgIGNvbnN0IHJlcXVlc3RPcHRpb25zID0ge1xuICAgICAgdGVtcGxhdGU6IHtcbiAgICAgICAgcHJvZHVjdExpc3Rpbmc6IFwic2VhcmNoL3Byb2R1Y3QtbGlzdGluZ1wiLFxuICAgICAgICBjb250ZW50TGlzdGluZzogXCJzZWFyY2gvY29udGVudC1saXN0aW5nXCIsXG4gICAgICAgIHNpZGViYXI6IFwic2VhcmNoL3NpZGViYXJcIixcbiAgICAgICAgaGVhZGluZzogXCJzZWFyY2gvaGVhZGluZ1wiLFxuICAgICAgICBwcm9kdWN0Q291bnQ6IFwic2VhcmNoL3Byb2R1Y3QtY291bnRcIixcbiAgICAgICAgY29udGVudENvdW50OiBcInNlYXJjaC9jb250ZW50LWNvdW50XCIsXG4gICAgICB9LFxuICAgICAgY29uZmlnOiB7XG4gICAgICAgIHByb2R1Y3RfcmVzdWx0czoge1xuICAgICAgICAgIGxpbWl0OiBwcm9kdWN0c1BlclBhZ2UsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgc2hvd01vcmU6IFwic2VhcmNoL3Nob3ctbW9yZVwiLFxuICAgIH07XG5cbiAgICB0aGlzLmZhY2V0ZWRTZWFyY2ggPSBuZXcgRmFjZXRlZFNlYXJjaChcbiAgICAgIHJlcXVlc3RPcHRpb25zLFxuICAgICAgKGNvbnRlbnQpID0+IHtcbiAgICAgICAgJHNlYXJjaEhlYWRpbmcuaHRtbChjb250ZW50LmhlYWRpbmcpO1xuXG4gICAgICAgIGNvbnN0IHVybCA9IFVybC5wYXJzZSh3aW5kb3cubG9jYXRpb24uaHJlZiwgdHJ1ZSk7XG4gICAgICAgIGlmICh1cmwucXVlcnkuc2VjdGlvbiA9PT0gXCJjb250ZW50XCIpIHtcbiAgICAgICAgICAkY29udGVudExpc3RpbmdDb250YWluZXIuaHRtbChjb250ZW50LmNvbnRlbnRMaXN0aW5nKTtcbiAgICAgICAgICAkY29udGVudENvdW50Lmh0bWwoY29udGVudC5jb250ZW50Q291bnQpO1xuICAgICAgICAgIHRoaXMuc2hvd0NvbnRlbnQoZmFsc2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lci5odG1sKGNvbnRlbnQucHJvZHVjdExpc3RpbmcpO1xuICAgICAgICAgICRmYWNldGVkU2VhcmNoQ29udGFpbmVyLmh0bWwoY29udGVudC5zaWRlYmFyKTtcbiAgICAgICAgICAkc2VhcmNoQ291bnQuaHRtbChjb250ZW50LnByb2R1Y3RDb3VudCk7XG4gICAgICAgICAgdGhpcy5zaG93UHJvZHVjdHMoZmFsc2UpO1xuICAgICAgICB9XG5cbiAgICAgICAgJChcImJvZHlcIikudHJpZ2dlckhhbmRsZXIoXCJjb21wYXJlUmVzZXRcIik7XG5cbiAgICAgICAgJChcImh0bWwsIGJvZHlcIikuYW5pbWF0ZShcbiAgICAgICAgICB7XG4gICAgICAgICAgICBzY3JvbGxUb3A6IDAsXG4gICAgICAgICAgfSxcbiAgICAgICAgICAxMDBcbiAgICAgICAgKTtcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHZhbGlkYXRpb25FcnJvck1lc3NhZ2VzOiB7XG4gICAgICAgICAgb25NaW5QcmljZUVycm9yLFxuICAgICAgICAgIG9uTWF4UHJpY2VFcnJvcixcbiAgICAgICAgICBtaW5QcmljZU5vdEVudGVyZWQsXG4gICAgICAgICAgbWF4UHJpY2VOb3RFbnRlcmVkLFxuICAgICAgICAgIG9uSW52YWxpZFByaWNlLFxuICAgICAgICB9LFxuICAgICAgfVxuICAgICk7XG4gIH1cblxuICBpbml0VmFsaWRhdGlvbigkZm9ybSkge1xuICAgIHRoaXMuJGZvcm0gPSAkZm9ybTtcbiAgICB0aGlzLnZhbGlkYXRvciA9IG5vZCh7XG4gICAgICBzdWJtaXQ6ICRmb3JtLFxuICAgICAgdGFwOiBhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlLFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBiaW5kVmFsaWRhdGlvbigkZWxlbWVudCkge1xuICAgIGlmICh0aGlzLnZhbGlkYXRvcikge1xuICAgICAgdGhpcy52YWxpZGF0b3IuYWRkKHtcbiAgICAgICAgc2VsZWN0b3I6ICRlbGVtZW50LFxuICAgICAgICB2YWxpZGF0ZTogXCJwcmVzZW5jZVwiLFxuICAgICAgICBlcnJvck1lc3NhZ2U6ICRlbGVtZW50LmRhdGEoXCJlcnJvck1lc3NhZ2VcIiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIGNoZWNrKCkge1xuICAgIGlmICh0aGlzLnZhbGlkYXRvcikge1xuICAgICAgdGhpcy52YWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG4gICAgICByZXR1cm4gdGhpcy52YWxpZGF0b3IuYXJlQWxsKFwidmFsaWRcIik7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG4iXSwibmFtZXMiOlsiaG9va3MiLCJDYXRhbG9nUGFnZSIsIkZhY2V0ZWRTZWFyY2giLCJhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIiwiY29tcGFyZVByb2R1Y3RzIiwidXJsVXRpbHMiLCJVcmwiLCJjb2xsYXBzaWJsZUZhY3RvcnkiLCJub2QiLCJsZWZ0QXJyb3dLZXkiLCJyaWdodEFycm93S2V5IiwiU2VhcmNoIiwiX0NhdGFsb2dQYWdlIiwiYXBwbHkiLCJhcmd1bWVudHMiLCJfaW5oZXJpdHNMb29zZSIsIl9wcm90byIsInByb3RvdHlwZSIsImZvcm1hdENhdGVnb3J5VHJlZUZvckpTVHJlZSIsIm5vZGUiLCJfdGhpcyIsIm5vZGVEYXRhIiwidGV4dCIsImRhdGEiLCJpZCIsIm1ldGFkYXRhIiwic3RhdGUiLCJzZWxlY3RlZCIsIm9wZW5lZCIsImNoaWxkcmVuIiwiZm9yRWFjaCIsImNoaWxkTm9kZSIsInB1c2giLCJzaG93UHJvZHVjdHMiLCJuYXZpZ2F0ZSIsIiRwcm9kdWN0TGlzdGluZ0NvbnRhaW5lciIsInJlbW92ZUNsYXNzIiwiJGZhY2V0ZWRTZWFyY2hDb250YWluZXIiLCIkY29udGVudFJlc3VsdHNDb250YWluZXIiLCJhZGRDbGFzcyIsIiQiLCJhY3RpdmF0ZVRhYiIsInNlYXJjaERhdGEiLCJ1cmwiLCJjb3VudCIsInJlcGxhY2VQYXJhbXMiLCJwYWdlIiwiZ29Ub1VybCIsInNob3dDb250ZW50IiwiJHRhYlRvQWN0aXZhdGUiLCIkdGFic0NvbGxlY3Rpb24iLCJmaW5kIiwiZWFjaCIsImlkeCIsInRhYiIsIiR0YWIiLCJpcyIsInJlbW92ZUF0dHIiLCJhdHRyIiwib25UYWJDaGFuZ2VXaXRoQXJyb3dzIiwiZXZlbnQiLCJldmVudEtleSIsIndoaWNoIiwiaXNMZWZ0T3JSaWdodEFycm93S2V5ZG93biIsImlzQWN0aXZlRWxlbWVudE5vdFRhYiIsImluZGV4IiwiZG9jdW1lbnQiLCJhY3RpdmVFbGVtZW50IiwiJGFjdGl2ZVRhYiIsImFjdGl2ZVRhYklkeCIsImxhc3RUYWJJZHgiLCJsZW5ndGgiLCJuZXh0VGFiSWR4IiwiZ2V0IiwiZm9jdXMiLCJ0cmlnZ2VyIiwib25SZWFkeSIsIl90aGlzMiIsImNvbnRleHQiLCJhcnJhbmdlRm9jdXNPblNvcnRCeSIsIiRzZWFyY2hGb3JtIiwiJGNhdGVnb3J5VHJlZUNvbnRhaW5lciIsInBhcnNlIiwid2luZG93IiwibG9jYXRpb24iLCJocmVmIiwidHJlZURhdGEiLCJpbml0RmFjZXRlZFNlYXJjaCIsIm9uU29ydEJ5U3VibWl0IiwiYmluZCIsIm9uIiwicHJldmVudERlZmF1bHQiLCJxdWVyeSIsInNlY3Rpb24iLCJ2YWxpZGF0b3IiLCJpbml0VmFsaWRhdGlvbiIsImJpbmRWYWxpZGF0aW9uIiwiY2F0ZWdvcnlUcmVlIiwiY2F0ZWdvcnlUcmVlRGF0YSIsImNyZWF0ZUNhdGVnb3J5VHJlZSIsInNlbGVjdGVkQ2F0ZWdvcnlJZHMiLCJqc3RyZWUiLCJnZXRfc2VsZWN0ZWQiLCJjaGVjayIsInJlbW92ZSIsIl9pdGVyYXRvciIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJfc3RlcCIsImRvbmUiLCJjYXRlZ29yeUlkIiwidmFsdWUiLCJpbnB1dCIsInR5cGUiLCJuYW1lIiwiYXBwZW5kIiwiJHNlYXJjaFJlc3VsdHNNZXNzYWdlIiwic2VhcmNoUmVzdWx0c0NvdW50IiwicHJlcGVuZFRvIiwic2V0VGltZW91dCIsImxvYWRUcmVlTm9kZXMiLCJjYiIsIl90aGlzMyIsImFqYXgiLCJzZWxlY3RlZENhdGVnb3J5SWQiLCJwcmVmaXgiLCJoZWFkZXJzIiwiQkNEYXRhIiwiY3NyZl90b2tlbiIsImZvcm1hdHRlZFJlc3VsdHMiLCJkYXRhTm9kZSIsIiRjb250YWluZXIiLCJfdGhpczQiLCJ0cmVlT3B0aW9ucyIsImNvcmUiLCJ0aGVtZXMiLCJpY29ucyIsImNoZWNrYm94IiwidGhyZWVfc3RhdGUiLCJwbHVnaW5zIiwiX3RoaXM1IiwiX3RoaXMkY29udGV4dCIsIm9uTWluUHJpY2VFcnJvciIsIm9uTWF4UHJpY2VFcnJvciIsIm1pblByaWNlTm90RW50ZXJlZCIsIm1heFByaWNlTm90RW50ZXJlZCIsIm9uSW52YWxpZFByaWNlIiwiJGNvbnRlbnRMaXN0aW5nQ29udGFpbmVyIiwiJHNlYXJjaEhlYWRpbmciLCIkc2VhcmNoQ291bnQiLCIkY29udGVudENvdW50IiwicHJvZHVjdHNQZXJQYWdlIiwic2VhcmNoUHJvZHVjdHNQZXJQYWdlIiwicmVxdWVzdE9wdGlvbnMiLCJ0ZW1wbGF0ZSIsInByb2R1Y3RMaXN0aW5nIiwiY29udGVudExpc3RpbmciLCJzaWRlYmFyIiwiaGVhZGluZyIsInByb2R1Y3RDb3VudCIsImNvbnRlbnRDb3VudCIsImNvbmZpZyIsInByb2R1Y3RfcmVzdWx0cyIsImxpbWl0Iiwic2hvd01vcmUiLCJmYWNldGVkU2VhcmNoIiwiY29udGVudCIsImh0bWwiLCJ0cmlnZ2VySGFuZGxlciIsImFuaW1hdGUiLCJzY3JvbGxUb3AiLCJ2YWxpZGF0aW9uRXJyb3JNZXNzYWdlcyIsIiRmb3JtIiwic3VibWl0IiwidGFwIiwiJGVsZW1lbnQiLCJhZGQiLCJzZWxlY3RvciIsInZhbGlkYXRlIiwiZXJyb3JNZXNzYWdlIiwicGVyZm9ybUNoZWNrIiwiYXJlQWxsIiwiZGVmYXVsdCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9