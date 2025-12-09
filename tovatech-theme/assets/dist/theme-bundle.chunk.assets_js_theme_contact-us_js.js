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


/***/ })

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9jb250YWN0LXVzX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlDO0FBQ1Y7QUFDVztBQUM0QjtBQUFBLElBRWpESSxTQUFTLDBCQUFBQyxZQUFBO0VBQUEsU0FBQUQsVUFBQTtJQUFBLE9BQUFDLFlBQUEsQ0FBQUMsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsY0FBQSxDQUFBSixTQUFBLEVBQUFDLFlBQUE7RUFBQSxJQUFBSSxNQUFBLEdBQUFMLFNBQUEsQ0FBQU0sU0FBQTtFQUFBRCxNQUFBLENBQzVCRSxPQUFPLEdBQVAsU0FBQUEsT0FBT0EsQ0FBQSxFQUFHO0lBQ1IsSUFBSSxDQUFDQyw2QkFBNkIsQ0FBQyxDQUFDO0VBQ3RDLENBQUM7RUFBQUgsTUFBQSxDQUVERyw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFBLEVBQUc7SUFDOUIsSUFBTUMsWUFBWSxHQUFHLHlCQUF5QjtJQUM5QyxJQUFNQyxrQkFBa0IsR0FBR2IsdURBQUcsQ0FBQztNQUM3QmMsTUFBTSxFQUFLRixZQUFZLDRCQUF1QjtNQUM5Q0csR0FBRyxFQUFFYiwrRUFBeUJBO0lBQ2hDLENBQUMsQ0FBQztJQUNGLElBQU1jLFlBQVksR0FBR0MsQ0FBQyxDQUFDTCxZQUFZLENBQUM7SUFFcENDLGtCQUFrQixDQUFDSyxHQUFHLENBQUMsQ0FDckI7TUFDRUMsUUFBUSxFQUFLUCxZQUFZLG1DQUE4QjtNQUN2RFEsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRUMsR0FBRyxFQUFLO1FBQ3JCLElBQU1DLE1BQU0sR0FBR3RCLDREQUFLLENBQUN1QixLQUFLLENBQUNGLEdBQUcsQ0FBQztRQUUvQkQsRUFBRSxDQUFDRSxNQUFNLENBQUM7TUFDWixDQUFDO01BQ0RFLFlBQVksRUFBRSxJQUFJLENBQUNDLE9BQU8sQ0FBQ0M7SUFDN0IsQ0FBQyxFQUNEO01BQ0VSLFFBQVEsRUFBS1AsWUFBWSx5Q0FBb0M7TUFDN0RRLFFBQVEsRUFBRSxTQUFWQSxRQUFRQSxDQUFHQyxFQUFFLEVBQUVDLEdBQUcsRUFBSztRQUNyQixJQUFNQyxNQUFNLEdBQUd0Qiw0REFBSyxDQUFDMkIsUUFBUSxDQUFDTixHQUFHLENBQUM7UUFFbENELEVBQUUsQ0FBQ0UsTUFBTSxDQUFDO01BQ1osQ0FBQztNQUNERSxZQUFZLEVBQUUsSUFBSSxDQUFDQyxPQUFPLENBQUNHO0lBQzdCLENBQUMsQ0FDRixDQUFDO0lBRUZiLFlBQVksQ0FBQ2MsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDbkNsQixrQkFBa0IsQ0FBQ21CLFlBQVksQ0FBQyxDQUFDO01BRWpDLElBQUluQixrQkFBa0IsQ0FBQ29CLE1BQU0sQ0FBQyxPQUFPLENBQUMsRUFBRTtRQUN0QztNQUNGO01BRUFGLEtBQUssQ0FBQ0csY0FBYyxDQUFDLENBQUM7SUFDeEIsQ0FBQyxDQUFDO0VBQ0osQ0FBQztFQUFBLE9BQUEvQixTQUFBO0FBQUEsRUEzQ29DSixxREFBVyIsInNvdXJjZXMiOlsid2VicGFjazovL2xvbmVzdGFyLXZhdWx0Ly4vYXNzZXRzL2pzL3RoZW1lL2NvbnRhY3QtdXMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VNYW5hZ2VyIGZyb20gXCIuL3BhZ2UtbWFuYWdlclwiO1xuaW1wb3J0IG5vZCBmcm9tIFwiLi9jb21tb24vbm9kXCI7XG5pbXBvcnQgZm9ybXMgZnJvbSBcIi4vY29tbW9uL21vZGVscy9mb3Jtc1wiO1xuaW1wb3J0IHsgYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSB9IGZyb20gXCIuL2NvbW1vbi91dGlscy9mb3JtLXV0aWxzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRhY3RVcyBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcbiAgb25SZWFkeSgpIHtcbiAgICB0aGlzLnJlZ2lzdGVyQ29udGFjdEZvcm1WYWxpZGF0aW9uKCk7XG4gIH1cblxuICByZWdpc3RlckNvbnRhY3RGb3JtVmFsaWRhdGlvbigpIHtcbiAgICBjb25zdCBmb3JtU2VsZWN0b3IgPSBcImZvcm1bZGF0YS1jb250YWN0LWZvcm1dXCI7XG4gICAgY29uc3QgY29udGFjdFVzVmFsaWRhdG9yID0gbm9kKHtcbiAgICAgIHN1Ym1pdDogYCR7Zm9ybVNlbGVjdG9yfSBpbnB1dFt0eXBlPVwic3VibWl0XCJdYCxcbiAgICAgIHRhcDogYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSxcbiAgICB9KTtcbiAgICBjb25zdCAkY29udGFjdEZvcm0gPSAkKGZvcm1TZWxlY3Rvcik7XG5cbiAgICBjb250YWN0VXNWYWxpZGF0b3IuYWRkKFtcbiAgICAgIHtcbiAgICAgICAgc2VsZWN0b3I6IGAke2Zvcm1TZWxlY3Rvcn0gaW5wdXRbbmFtZT1cImNvbnRhY3RfZW1haWxcIl1gLFxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSBmb3Jtcy5lbWFpbCh2YWwpO1xuXG4gICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuY29udGFjdEVtYWlsLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgc2VsZWN0b3I6IGAke2Zvcm1TZWxlY3Rvcn0gdGV4dGFyZWFbbmFtZT1cImNvbnRhY3RfcXVlc3Rpb25cIl1gLFxuICAgICAgICB2YWxpZGF0ZTogKGNiLCB2YWwpID0+IHtcbiAgICAgICAgICBjb25zdCByZXN1bHQgPSBmb3Jtcy5ub3RFbXB0eSh2YWwpO1xuXG4gICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3JNZXNzYWdlOiB0aGlzLmNvbnRleHQuY29udGFjdFF1ZXN0aW9uLFxuICAgICAgfSxcbiAgICBdKTtcblxuICAgICRjb250YWN0Rm9ybS5vbihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcbiAgICAgIGNvbnRhY3RVc1ZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcblxuICAgICAgaWYgKGNvbnRhY3RVc1ZhbGlkYXRvci5hcmVBbGwoXCJ2YWxpZFwiKSkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJQYWdlTWFuYWdlciIsIm5vZCIsImZvcm1zIiwiYW5ub3VuY2VJbnB1dEVycm9yTWVzc2FnZSIsIkNvbnRhY3RVcyIsIl9QYWdlTWFuYWdlciIsImFwcGx5IiwiYXJndW1lbnRzIiwiX2luaGVyaXRzTG9vc2UiLCJfcHJvdG8iLCJwcm90b3R5cGUiLCJvblJlYWR5IiwicmVnaXN0ZXJDb250YWN0Rm9ybVZhbGlkYXRpb24iLCJmb3JtU2VsZWN0b3IiLCJjb250YWN0VXNWYWxpZGF0b3IiLCJzdWJtaXQiLCJ0YXAiLCIkY29udGFjdEZvcm0iLCIkIiwiYWRkIiwic2VsZWN0b3IiLCJ2YWxpZGF0ZSIsImNiIiwidmFsIiwicmVzdWx0IiwiZW1haWwiLCJlcnJvck1lc3NhZ2UiLCJjb250ZXh0IiwiY29udGFjdEVtYWlsIiwibm90RW1wdHkiLCJjb250YWN0UXVlc3Rpb24iLCJvbiIsImV2ZW50IiwicGVyZm9ybUNoZWNrIiwiYXJlQWxsIiwicHJldmVudERlZmF1bHQiLCJkZWZhdWx0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=