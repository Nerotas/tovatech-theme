"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_product_js"],{

/***/ "./assets/js/theme/product.js":
/*!************************************!*\
  !*** ./assets/js/theme/product.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Product)
/* harmony export */ });
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _product_reviews__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./product/reviews */ "./assets/js/theme/product/reviews.js");
/* harmony import */ var _common_collapsible__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _common_product_details__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./common/product-details */ "./assets/js/theme/common/product-details.js");
/* harmony import */ var _product_video_gallery__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./product/video-gallery */ "./assets/js/theme/product/video-gallery.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./global/modal */ "./assets/js/theme/global/modal.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
/*
 Import all product specific js
 */







var Product = /*#__PURE__*/function (_PageManager) {
  function Product(context) {
    var _this;
    _this = _PageManager.call(this, context) || this;
    _this.url = window.location.href;
    _this.$reviewLink = $('[data-reveal-id="modal-review-form"]');
    _this.$bulkPricingLink = $('[data-reveal-id="modal-bulk-pricing"]');
    _this.reviewModal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_6__["default"])("#modal-review-form")[0];
    return _this;
  }
  _inheritsLoose(Product, _PageManager);
  var _proto = Product.prototype;
  _proto.onReady = function onReady() {
    var _this2 = this;
    // Listen for foundation modal close events to sanitize URL after review.
    $(document).on("close.fndtn.reveal", function () {
      if (_this2.url.indexOf("#write_review") !== -1 && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, document.title, window.location.pathname);
      }
    });
    var validator;

    // Init collapsible
    (0,_common_collapsible__WEBPACK_IMPORTED_MODULE_2__["default"])();
    this.productDetails = new _common_product_details__WEBPACK_IMPORTED_MODULE_3__["default"]($(".productView"), this.context, window.BCData.product_attributes);
    this.productDetails.setProductVariant();
    (0,_product_video_gallery__WEBPACK_IMPORTED_MODULE_4__["default"])();
    this.bulkPricingHandler();
    var $reviewForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_5__.classifyForm)(".writeReview-form");
    if ($reviewForm.length === 0) return;
    var review = new _product_reviews__WEBPACK_IMPORTED_MODULE_1__["default"]({
      $reviewForm: $reviewForm
    });
    $("body").on("click", '[data-reveal-id="modal-review-form"]', function () {
      validator = review.registerValidation(_this2.context);
      _this2.ariaDescribeReviewInputs($reviewForm);
    });
    $reviewForm.on("submit", function () {
      if (validator) {
        validator.performCheck();
        return validator.areAll("valid");
      }
      return false;
    });
    this.productReviewHandler();
  };
  _proto.ariaDescribeReviewInputs = function ariaDescribeReviewInputs($form) {
    $form.find("[data-input]").each(function (_, input) {
      var $input = $(input);
      var msgSpanId = $input.attr("name") + "-msg";
      $input.siblings("span").attr("id", msgSpanId);
      $input.attr("aria-describedby", msgSpanId);
    });
  };
  _proto.productReviewHandler = function productReviewHandler() {
    if (this.url.indexOf("#write_review") !== -1) {
      this.$reviewLink.trigger("click");
    }
  };
  _proto.bulkPricingHandler = function bulkPricingHandler() {
    if (this.url.indexOf("#bulk_pricing") !== -1) {
      this.$bulkPricingLink.trigger("click");
    }
  };
  return Product;
}(_page_manager__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ }),

/***/ "./assets/js/theme/product/video-gallery.js":
/*!**************************************************!*\
  !*** ./assets/js/theme/product/video-gallery.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VideoGallery: () => (/* binding */ VideoGallery),
/* harmony export */   "default": () => (/* binding */ videoGallery)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
var VideoGallery = /*#__PURE__*/function () {
  function VideoGallery($element) {
    this.$player = $element.find("[data-video-player]");
    this.$videos = $element.find("[data-video-item]");
    this.currentVideo = {};
    this.bindEvents();
  }
  var _proto = VideoGallery.prototype;
  _proto.selectNewVideo = function selectNewVideo(e) {
    e.preventDefault();
    var $target = $(e.currentTarget);
    this.currentVideo = {
      id: $target.data("videoId"),
      $selectedThumb: $target
    };
    this.setMainVideo();
    this.setActiveThumb();
  };
  _proto.setMainVideo = function setMainVideo() {
    this.$player.attr("src", "//www.youtube.com/embed/" + this.currentVideo.id);
  };
  _proto.setActiveThumb = function setActiveThumb() {
    this.$videos.removeClass("is-active");
    this.currentVideo.$selectedThumb.addClass("is-active");
  };
  _proto.bindEvents = function bindEvents() {
    this.$videos.on("click", this.selectNewVideo.bind(this));
  };
  return VideoGallery;
}();
function videoGallery() {
  var pluginKey = "video-gallery";
  var $videoGallery = $("[data-" + pluginKey + "]");
  $videoGallery.each(function (index, element) {
    var $el = $(element);
    var isInitialized = $el.data(pluginKey) instanceof VideoGallery;
    if (isInitialized) {
      return;
    }
    $el.data(pluginKey, new VideoGallery($el));
  });
}

/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9wcm9kdWN0X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ3lDO0FBQ0Y7QUFDZTtBQUNBO0FBQ0g7QUFDTTtBQUNmO0FBQUEsSUFFckJPLE9BQU8sMEJBQUFDLFlBQUE7RUFDMUIsU0FBQUQsUUFBWUUsT0FBTyxFQUFFO0lBQUEsSUFBQUMsS0FBQTtJQUNuQkEsS0FBQSxHQUFBRixZQUFBLENBQUFHLElBQUEsT0FBTUYsT0FBTyxDQUFDO0lBQ2RDLEtBQUEsQ0FBS0UsR0FBRyxHQUFHQyxNQUFNLENBQUNDLFFBQVEsQ0FBQ0MsSUFBSTtJQUMvQkwsS0FBQSxDQUFLTSxXQUFXLEdBQUdDLENBQUMsQ0FBQyxzQ0FBc0MsQ0FBQztJQUM1RFAsS0FBQSxDQUFLUSxnQkFBZ0IsR0FBR0QsQ0FBQyxDQUFDLHVDQUF1QyxDQUFDO0lBQ2xFUCxLQUFBLENBQUtTLFdBQVcsR0FBR2IseURBQVksQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUFDLE9BQUFJLEtBQUE7RUFDM0Q7RUFBQ1UsY0FBQSxDQUFBYixPQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBYSxNQUFBLEdBQUFkLE9BQUEsQ0FBQWUsU0FBQTtFQUFBRCxNQUFBLENBRURFLE9BQU8sR0FBUCxTQUFBQSxPQUFPQSxDQUFBLEVBQUc7SUFBQSxJQUFBQyxNQUFBO0lBQ1I7SUFDQVAsQ0FBQyxDQUFDUSxRQUFRLENBQUMsQ0FBQ0MsRUFBRSxDQUFDLG9CQUFvQixFQUFFLFlBQU07TUFDekMsSUFDRUYsTUFBSSxDQUFDWixHQUFHLENBQUNlLE9BQU8sQ0FBQyxlQUFlLENBQUMsS0FBSyxDQUFDLENBQUMsSUFDeEMsT0FBT2QsTUFBTSxDQUFDZSxPQUFPLENBQUNDLFlBQVksS0FBSyxVQUFVLEVBQ2pEO1FBQ0FoQixNQUFNLENBQUNlLE9BQU8sQ0FBQ0MsWUFBWSxDQUFDLElBQUksRUFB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QUFBckQsTUFBQSxDQUVEeUMsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUNYLElBQUksQ0FBQ0YsT0FBTyxDQUFDbEMsRUFBRSxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUNxQyxjQUFjLENBQUNZLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztFQUMxRCxDQUFDO0VBQUEsT0FBQWxCLFlBQUE7QUFBQTtBQUdZLFNBQVNyRCxZQUFZQSxDQUFBLEVBQUc7RUFDckMsSUFBTXdFLFNBQVMsR0FBRyxlQUFlO0VBQ2pDLElBQU1DLGFBQWEsR0FBRzVELENBQUMsWUFBVTJELFNBQVMsTUFBRyxDQUFDO0VBRTlDQyxhQUFhLENBQUM3QixJQUFJLENBQUMsVUFBQzhCLEtBQUssRUFBRUMsT0FBTyxFQUFLO0lBQ3JDLElBQU1DLEdBQUcsR0FBRy9ELENBQUMsQ0FBQzhELE9BQU8sQ0FBQztJQUN0QixJQUFNRSxhQUFhLEdBQUdELEdBQUcsQ0FBQ1gsSUFBSSxDQUFDTyxTQUFTLENBQUMsWUFBWW5CLFlBQVk7SUFFakUsSUFBSXdCLGFBQWEsRUFBRTtNQUNqQjtJQUNGO0lBRUFELEdBQUcsQ0FBQ1gsSUFBSSxDQUFDTyxTQUFTLEVBQUUsSUFBSW5CLFlBQVksQ0FBQ3VCLEdBQUcsQ0FBQyxDQUFDO0VBQzVDLENBQUMsQ0FBQztBQUNKLEMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9sb25lc3Rhci12YXVsdC8uL2Fzc2V0cy9qcy90aGVtZS9wcm9kdWN0LmpzIiwid2VicGFjazovL2xvbmVzdGFyLXZhdWx0Ly4vYXNzZXRzL2pzL3RoZW1lL3Byb2R1Y3QvdmlkZW8tZ2FsbGVyeS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuIEltcG9ydCBhbGwgcHJvZHVjdCBzcGVjaWZpYyBqc1xuICovXG5pbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSBcIi4vcGFnZS1tYW5hZ2VyXCI7XG5pbXBvcnQgUmV2aWV3IGZyb20gXCIuL3Byb2R1Y3QvcmV2aWV3c1wiO1xuaW1wb3J0IGNvbGxhcHNpYmxlRmFjdG9yeSBmcm9tIFwiLi9jb21tb24vY29sbGFwc2libGVcIjtcbmltcG9ydCBQcm9kdWN0RGV0YWlscyBmcm9tIFwiLi9jb21tb24vcHJvZHVjdC1kZXRhaWxzXCI7XG5pbXBvcnQgdmlkZW9HYWxsZXJ5IGZyb20gXCIuL3Byb2R1Y3QvdmlkZW8tZ2FsbGVyeVwiO1xuaW1wb3J0IHsgY2xhc3NpZnlGb3JtIH0gZnJvbSBcIi4vY29tbW9uL3V0aWxzL2Zvcm0tdXRpbHNcIjtcbmltcG9ydCBtb2RhbEZhY3RvcnkgZnJvbSBcIi4vZ2xvYmFsL21vZGFsXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByb2R1Y3QgZXh0ZW5kcyBQYWdlTWFuYWdlciB7XG4gIGNvbnN0cnVjdG9yKGNvbnRleHQpIHtcbiAgICBzdXBlcihjb250ZXh0KTtcbiAgICB0aGlzLnVybCA9IHdpbmRvdy5sb2NhdGlvbi5ocmVmO1xuICAgIHRoaXMuJHJldmlld0xpbmsgPSAkKCdbZGF0YS1yZXZlYWwtaWQ9XCJtb2RhbC1yZXZpZXctZm9ybVwiXScpO1xuICAgIHRoaXMuJGJ1bGtQcmljaW5nTGluayA9ICQoJ1tkYXRhLXJldmVhbC1pZD1cIm1vZGFsLWJ1bGstcHJpY2luZ1wiXScpO1xuICAgIHRoaXMucmV2aWV3TW9kYWwgPSBtb2RhbEZhY3RvcnkoXCIjbW9kYWwtcmV2aWV3LWZvcm1cIilbMF07XG4gIH1cblxuICBvblJlYWR5KCkge1xuICAgIC8vIExpc3RlbiBmb3IgZm91bmRhdGlvbiBtb2RhbCBjbG9zZSBldmVudHMgdG8gc2FuaXRpemUgVVJMIGFmdGVyIHJldmlldy5cbiAgICAkKGRvY3VtZW50KS5vbihcImNsb3NlLmZuZHRuLnJldmVhbFwiLCAoKSA9PiB7XG4gICAgICBpZiAoXG4gICAgICAgIHRoaXMudXJsLmluZGV4T2YoXCIjd3JpdGVfcmV2aWV3XCIpICE9PSAtMSAmJlxuICAgICAgICB0eXBlb2Ygd2luZG93Lmhpc3RvcnkucmVwbGFjZVN0YXRlID09PSBcImZ1bmN0aW9uXCJcbiAgICAgICkge1xuICAgICAgICB3aW5kb3cuaGlzdG9yeS5yZXBsYWNlU3RhdGUobnVsbCwgZG9jdW1lbnQudGl0bGUsIHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBsZXQgdmFsaWRhdG9yO1xuXG4gICAgLy8gSW5pdCBjb2xsYXBzaWJsZVxuICAgIGNvbGxhcHNpYmxlRmFjdG9yeSgpO1xuXG4gICAgdGhpcy5wcm9kdWN0RGV0YWlscyA9IG5ldyBQcm9kdWN0RGV0YWlscyhcbiAgICAgICQoXCIucHJvZHVjdFZpZXdcIiksXG4gICAgICB0aGlzLmNvbnRleHQsXG4gICAgICB3aW5kb3cuQkNEYXRhLnByb2R1Y3RfYXR0cmlidXRlc1xuICAgICk7XG4gICAgdGhpcy5wcm9kdWN0RGV0YWlscy5zZXRQcm9kdWN0VmFyaWFudCgpO1xuXG4gICAgdmlkZW9HYWxsZXJ5KCk7XG5cbiAgICB0aGlzLmJ1bGtQcmljaW5nSGFuZGxlcigpO1xuXG4gICAgY29uc3QgJHJldmlld0Zvcm0gPSBjbGFzc2lmeUZvcm0oXCIud3JpdGVSZXZpZXctZm9ybVwiKTtcblxuICAgIGlmICgkcmV2aWV3Rm9ybS5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IHJldmlldyA9IG5ldyBSZXZpZXcoeyAkcmV2aWV3Rm9ybSB9KTtcblxuICAgICQoXCJib2R5XCIpLm9uKFwiY2xpY2tcIiwgJ1tkYXRhLXJldmVhbC1pZD1cIm1vZGFsLXJldmlldy1mb3JtXCJdJywgKCkgPT4ge1xuICAgICAgdmFsaWRhdG9yID0gcmV2aWV3LnJlZ2lzdGVyVmFsaWRhdGlvbih0aGlzLmNvbnRleHQpO1xuICAgICAgdGhpcy5hcmlhRGVzY3JpYmVSZXZpZXdJbnB1dHMoJHJldmlld0Zvcm0pO1xuICAgIH0pO1xuXG4gICAgJHJldmlld0Zvcm0ub24oXCJzdWJtaXRcIiwgKCkgPT4ge1xuICAgICAgaWYgKHZhbGlkYXRvcikge1xuICAgICAgICB2YWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG4gICAgICAgIHJldHVybiB2YWxpZGF0b3IuYXJlQWxsKFwidmFsaWRcIik7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9KTtcblxuICAgIHRoaXMucHJvZHVjdFJldmlld0hhbmRsZXIoKTtcbiAgfVxuXG4gIGFyaWFEZXNjcmliZVJldmlld0lucHV0cygkZm9ybSkge1xuICAgICRmb3JtLmZpbmQoXCJbZGF0YS1pbnB1dF1cIikuZWFjaCgoXywgaW5wdXQpID0+IHtcbiAgICAgIGNvbnN0ICRpbnB1dCA9ICQoaW5wdXQpO1xuICAgICAgY29uc3QgbXNnU3BhbklkID0gYCR7JGlucHV0LmF0dHIoXCJuYW1lXCIpfS1tc2dgO1xuXG4gICAgICAkaW5wdXQuc2libGluZ3MoXCJzcGFuXCIpLmF0dHIoXCJpZFwiLCBtc2dTcGFuSWQpO1xuICAgICAgJGlucHV0LmF0dHIoXCJhcmlhLWRlc2NyaWJlZGJ5XCIsIG1zZ1NwYW5JZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcm9kdWN0UmV2aWV3SGFuZGxlcigpIHtcbiAgICBpZiAodGhpcy51cmwuaW5kZXhPZihcIiN3cml0ZV9yZXZpZXdcIikgIT09IC0xKSB7XG4gICAgICB0aGlzLiRyZXZpZXdMaW5rLnRyaWdnZXIoXCJjbGlja1wiKTtcbiAgICB9XG4gIH1cblxuICBidWxrUHJpY2luZ0hhbmRsZXIoKSB7XG4gICAgaWYgKHRoaXMudXJsLmluZGV4T2YoXCIjYnVsa19wcmljaW5nXCIpICE9PSAtMSkge1xuICAgICAgdGhpcy4kYnVsa1ByaWNpbmdMaW5rLnRyaWdnZXIoXCJjbGlja1wiKTtcbiAgICB9XG4gIH1cbn1cbiIsImV4cG9ydCBjbGFzcyBWaWRlb0dhbGxlcnkge1xuICBjb25zdHJ1Y3RvcigkZWxlbWVudCkge1xuICAgIHRoaXMuJHBsYXllciA9ICRlbGVtZW50LmZpbmQoXCJbZGF0YS12aWRlby1wbGF5ZXJdXCIpO1xuICAgIHRoaXMuJHZpZGVvcyA9ICRlbGVtZW50LmZpbmQoXCJbZGF0YS12aWRlby1pdGVtXVwiKTtcbiAgICB0aGlzLmN1cnJlbnRWaWRlbyA9IHt9O1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgc2VsZWN0TmV3VmlkZW8oZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcblxuICAgIGNvbnN0ICR0YXJnZXQgPSAkKGUuY3VycmVudFRhcmdldCk7XG5cbiAgICB0aGlzLmN1cnJlbnRWaWRlbyA9IHtcbiAgICAgIGlkOiAkdGFyZ2V0LmRhdGEoXCJ2aWRlb0lkXCIpLFxuICAgICAgJHNlbGVjdGVkVGh1bWI6ICR0YXJnZXQsXG4gICAgfTtcblxuICAgIHRoaXMuc2V0TWFpblZpZGVvKCk7XG4gICAgdGhpcy5zZXRBY3RpdmVUaHVtYigpO1xuICB9XG5cbiAgc2V0TWFpblZpZGVvKCkge1xuICAgIHRoaXMuJHBsYXllci5hdHRyKFwic3JjXCIsIGAvL3d3dy55b3V0dWJlLmNvbS9lbWJlZC8ke3RoaXMuY3VycmVudFZpZGVvLmlkfWApO1xuICB9XG5cbiAgc2V0QWN0aXZlVGh1bWIoKSB7XG4gICAgdGhpcy4kdmlkZW9zLnJlbW92ZUNsYXNzKFwiaXMtYWN0aXZlXCIpO1xuICAgIHRoaXMuY3VycmVudFZpZGVvLiRzZWxlY3RlZFRodW1iLmFkZENsYXNzKFwiaXMtYWN0aXZlXCIpO1xuICB9XG5cbiAgYmluZEV2ZW50cygpIHtcbiAgICB0aGlzLiR2aWRlb3Mub24oXCJjbGlja1wiLCB0aGlzLnNlbGVjdE5ld1ZpZGVvLmJpbmQodGhpcykpO1xuICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHZpZGVvR2FsbGVyeSgpIHtcbiAgY29uc3QgcGx1Z2luS2V5ID0gXCJ2aWRlby1nYWxsZXJ5XCI7XG4gIGNvbnN0ICR2aWRlb0dhbGxlcnkgPSAkKGBbZGF0YS0ke3BsdWdpbktleX1dYCk7XG5cbiAgJHZpZGVvR2FsbGVyeS5lYWNoKChpbmRleCwgZWxlbWVudCkgPT4ge1xuICAgIGNvbnN0ICRlbCA9ICQoZWxlbWVudCk7XG4gICAgY29uc3QgaXNJbml0aWFsaXplZCA9ICRlbC5kYXRhKHBsdWdpbktleSkgaW5zdGFuY2VvZiBWaWRlb0dhbGxlcnk7XG5cbiAgICBpZiAoaXNJbml0aWFsaXplZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgICRlbC5kYXRhKHBsdWdpbktleSwgbmV3IFZpZGVvR2FsbGVyeSgkZWwpKTtcbiAgfSk7XG59XG4iXSwibmFtZXMiOlsiUGFnZU1hbmFnZXIiLCJSZXZpZXciLCJjb2xsYXBzaWJsZUZhY3RvcnkiLCJQcm9kdWN0RGV0YWlscyIsInZpZGVvR2FsbGVyeSIsImNsYXNzaWZ5Rm9ybSIsIm1vZGFsRmFjdG9yeSIsIlByb2R1Y3QiLCJfUGFnZU1hbmFnZXIiLCJjb250ZXh0IiwiX3RoaXMiLCJjYWxsIiwidXJsIiwid2luZG93IiwibG9jYXRpb24iLCJocmVmIiwiJHJldmlld0xpbmsiLCIkIiwiJGJ1bGtQcmljaW5nTGluayIsInJldmlld01vZGFsIiwiX2luaGVyaXRzTG9vc2UiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJvblJlYWR5IiwiX3RoaXMyIiwiZG9jdW1lbnQiLCJvbiIsImluZGV4T2YiLCJoaXN0b3J5IiwicmVwbGFjZVN0YXRlIiwidGl0bGUiLCJwYXRobmFtZSIsInZhbGlkYXRvciIsInByb2R1Y3REZXRhaWxzIiwiQkNEYXRhIiwicHJvZHVjdF9hdHRyaWJ1dGVzIiwic2V0UHJvZHVjdFZhcmlhbnQiLCJidWxrUHJpY2luZ0hhbmRsZXIiLCIkcmV2aWV3Rm9ybSIsImxlbmd0aCIsInJldmlldyIsInJlZ2lzdGVyVmFsaWRhdGlvbiIsImFyaWFEZXNjcmliZVJldmlld0lucHV0cyIsInBlcmZvcm1DaGVjayIsImFyZUFsbCIsInByb2R1Y3RSZXZpZXdIYW5kbGVyIiwiJGZvcm0iLCJmaW5kIiwiZWFjaCIsIl8iLCJpbnB1dCIsIiRpbnB1dCIsIm1zZ1NwYW5JZCIsImF0dHIiLCJzaWJsaW5ncyIsInRyaWdnZXIiLCJkZWZhdWx0IiwiVmlkZW9HYWxsZXJ5IiwiJGVsZW1lbnQiLCIkcGxheWVyIiwiJHZpZGVvcyIsImN1cnJlbnRWaWRlbyIsImJpbmRFdmVudHMiLCJzZWxlY3ROZXdWaWRlbyIsImUiLCJwcmV2ZW50RGVmYXVsdCIsIiR0YXJnZXQiLCJjdXJyZW50VGFyZ2V0IiwiaWQiLCJkYXRhIiwiJHNlbGVjdGVkVGh1bWIiLCJzZXRNYWluVmlkZW8iLCJzZXRBY3RpdmVUaHVtYiIsInJlbW92ZUNsYXNzIiwiYWRkQ2xhc3MiLCJiaW5kIiwicGx1Z2luS2V5IiwiJHZpZGVvR2FsbGVyeSIsImluZGV4IiwiZWxlbWVudCIsIiRlbCIsImlzSW5pdGlhbGl6ZWQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==