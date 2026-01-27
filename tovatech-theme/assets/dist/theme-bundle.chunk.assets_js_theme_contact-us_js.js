"use strict";
(self["webpackChunklonestar_vault"] = self["webpackChunklonestar_vault"] || []).push([["assets_js_theme_contact-us_js"],{

/***/ "./assets/js/theme/contact-us.js"
/*!***************************************!*\
  !*** ./assets/js/theme/contact-us.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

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
    this.registerContactFormValidation();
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


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jb250YWN0LXVzX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlDO0FBQ1Y7QUFDVztBQUM0QjtBQUFBLElBRWpESSxTQUFTLDBCQUFBQyxZQUFBO0VBQUEsU0FBQUQsVUFBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQUMsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsY0FBQSxDQUFBSixTQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBSSxNQUFBLEdBQUFMLFNBQUEsQ0FBQU0sU0FBQTtFQUFBRCxNQUFBLENBQzVCRSxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ1IsSUFBSSxDQUFDQyw2QkFBNkIsQ0FBQyxDQUFDO0VBQ3RDLENBQUM7RUFBQUgsTUFBQSxDQUVERyw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFBLEVBQUc7SUFDOUIsSUFBTUMsWUFBWSxHQUFHLHlCQUF5QjtJQUM5QyxJQUFNQyxrQkFBa0IsR0FBR2IsdURBQUcsQ0FBQztNQUM3QmMsTUFBTSxFQUFLRixZQUFZLDRCQUF1QjtNQUM5Q0csR0FBRyxFQUFFYiwrRUFBeUJBO0lBQ2hDLENBQUMsQ0FBQztJQUNGLElBQU1jLFlBQVksR0FBR0MsQ0FBQyxDQUFDTCxZQUFZLENBQUM7SUFFcENDLGtCQUFrQixDQUFDSyxHQUFHLENBQUMsQ0FDckI7TUFDRUMsUUFBUSxFQUFLUCxZQUFZLG1DQUE4QjtNQUN2RFEsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRUMsR0FBRyxFQUFLO1FBQ3JCLElBQU1DLE1BQU0sR0FBR3RCLDREQUFLLENBQUN1QixLQUFLLENBQUNGLEdBQUcsQ0FBQztRQUUvQkQsRUFBRSxDQUFDRSxNQUFNLENBQUM7TUFDWixDQUFDO01BQ0RFLFlBQVksRUFBRSxJQUFJLENBQUNDLE9BQU8sQ0FBQ0M7SUFDN0IsQ0FBQyxFQUNEO01BQ0VSLFFBQVEsRUFBS1AsWUFBWSx5Q0FBb0M7TUFDN0RRLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFHQyxFQUFFLEVBQUVDLEdBQUcsRUFBSztRQUNyQixJQUFNQyxNQUFNLEdBQUd0Qiw0REFBSyxDQUFDMkIsUUFBUSxDQUFDTixHQUFHLENBQUM7UUFFbENELEVBQUUsQ0FBQ0UsTUFBTSxDQUFDO01BQ1osQ0FBQztNQUNERSxZQUFZLEVBQUUsSUFBSSxDQUFDQyxPQUFPLENBQUNHO0lBQzdCLENBQUMsQ0FDRixDQUFDO0lBRUZiLFlBQVksQ0FBQ2MsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDbkNsQixrQkFBa0IsQ0FBQ21CLFlBQVksQ0FBQyxDQUFDO01BRWpDLElBQUluQixrQkFBa0IsQ0FBQ29CLE1BQU0sQ0FBQyxPQUFPLENBQUMsRUFBRTtRQUN0QztNQUNGO01BRUFGLEtBQUssQ0FBQ0csY0FBYyxDQUFDLENBQUM7SUFDeEIsQ0FBQyxDQUFDO0VBQ0osQ0FBQztFQUFBLE9BQUEvQixTQUFBO0FBQUEsRUEzQ29DSixxREFBVyIsInNvdXJjZXMiOlsid2VicGFjazovL2xvbmVzdGFyLXZhdWx0Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbnRhY3QtdXMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gXCIuL3BhZ2UtbWFuYWdlclwiO1xyXG5pbXBvcnQgbm9kIGZyb20gXCIuL2NvbW1vbi9ub2RcIjtcclxuaW1wb3J0IGZvcm1zIGZyb20gXCIuL2NvbW1vbi9tb2RlbHMvZm9ybXNcIjtcclxuaW1wb3J0IHsgYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSB9IGZyb20gXCIuL2NvbW1vbi91dGlscy9mb3JtLXV0aWxzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250YWN0VXMgZXh0ZW5kcyBQYWdlTWFuYWdlciB7XHJcbiAgb25SZWFkeSgpIHtcclxuICAgIHRoaXMucmVnaXN0ZXJDb250YWN0Rm9ybVZhbGlkYXRpb24oKTtcclxuICB9XHJcblxyXG4gIHJlZ2lzdGVyQ29udGFjdEZvcm1WYWxpZGF0aW9uKCkge1xyXG4gICAgY29uc3QgZm9ybVNlbGVjdG9yID0gXCJmb3JtW2RhdGEtY29udGFjdC1mb3JtXVwiO1xyXG4gICAgY29uc3QgY29udGFjdFVzVmFsaWRhdG9yID0gbm9kKHtcclxuICAgICAgc3VibWl0OiBgJHtmb3JtU2VsZWN0b3J9IGlucHV0W3R5cGU9XCJzdWJtaXRcIl1gLFxyXG4gICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXHJcbiAgICB9KTtcclxuICAgIGNvbnN0ICRjb250YWN0Rm9ybSA9ICQoZm9ybVNlbGVjdG9yKTtcclxuXHJcbiAgICBjb250YWN0VXNWYWxpZGF0b3IuYWRkKFtcclxuICAgICAge1xyXG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtU2VsZWN0b3J9IGlucHV0W25hbWU9XCJjb250YWN0X2VtYWlsXCJdYCxcclxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcclxuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGZvcm1zLmVtYWlsKHZhbCk7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmNvbnRhY3RFbWFpbCxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHNlbGVjdG9yOiBgJHtmb3JtU2VsZWN0b3J9IHRleHRhcmVhW25hbWU9XCJjb250YWN0X3F1ZXN0aW9uXCJdYCxcclxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcclxuICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGZvcm1zLm5vdEVtcHR5KHZhbCk7XHJcblxyXG4gICAgICAgICAgY2IocmVzdWx0KTtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGVycm9yTWVzc2FnZTogdGhpcy5jb250ZXh0LmNvbnRhY3RRdWVzdGlvbixcclxuICAgICAgfSxcclxuICAgIF0pO1xyXG5cclxuICAgICRjb250YWN0Rm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcclxuICAgICAgY29udGFjdFVzVmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xyXG5cclxuICAgICAgaWYgKGNvbnRhY3RVc1ZhbGlkYXRvci5hcmVBbGwoXCJ2YWxpZFwiKSkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgIH0pO1xyXG4gIH1cclxufVxyXG4iXSwibmFtZXMiOlsiUGFnZU1hbmFnZXIiLCJub2QiLCJmb3JtcyIsImFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UiLCJDb250YWN0VXMiLCJfUGFnZU1hbmFnZXIiLCJhcHBseSIsImFyZ3VtZW50cyIsIl9pbmhlcml0c0xvb3NlIiwiX3Byb3RvIiwicHJvdG90eXBlIiwib25SZWFkeSIsInJlZ2lzdGVyQ29udGFjdEZvcm1WYWxpZGF0aW9uIiwiZm9ybVNlbGVjdG9yIiwiY29udGFjdFVzVmFsaWRhdG9yIiwic3VibWl0IiwidGFwIiwiJGNvbnRhY3RGb3JtIiwiJCIsImFkZCIsInNlbGVjdG9yIiwidmFsaWRhdGUiLCJjYiIsInZhbCIsInJlc3VsdCIsImVtYWlsIiwiZXJyb3JNZXNzYWdlIiwiY29udGV4dCIsImNvbnRhY3RFbWFpbCIsIm5vdEVtcHR5IiwiY29udGFjdFF1ZXN0aW9uIiwib24iLCJldmVudCIsInBlcmZvcm1DaGVjayIsImFyZUFsbCIsInByZXZlbnREZWZhdWx0IiwiZGVmYXVsdCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9