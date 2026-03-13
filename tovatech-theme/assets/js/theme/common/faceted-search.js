import { hooks, api } from "@bigcommerce/stencil-utils";
import _ from "lodash";
import Url from "url";
import urlUtils from "./utils/url-utils";
import modalFactory from "../global/modal";
import collapsibleFactory from "./collapsible";
import { Validators } from "./utils/form-utils";
import nod from "./nod";

const defaultOptions = {
  accordionToggleSelector:
    "#facetedSearch .accordion-navigation, #facetedSearch .facetedSearch-toggle",
  blockerSelector: "#facetedSearch .blocker",
  clearFacetSelector: "#facetedSearch .facetedSearch-clearLink",
  componentSelector: "#facetedSearch-navList",
  facetNavListSelector: "#facetedSearch .navList",
  priceRangeErrorSelector: "#facet-range-form .form-inlineMessage",
  priceRangeFieldsetSelector: "#facet-range-form .form-fieldset",
  priceRangeFormSelector: "#facet-range-form",
  priceRangeMaxPriceSelector: "#facet-range-form [name=max_price]",
  priceRangeMinPriceSelector: "#facet-range-form [name=min_price]",
  selectedFacetListSelector: ".facetedSearch-refineFilters .inlineList--labels",
  showMoreToggleSelector: "#facetedSearch .accordion-content .toggleLink",
  facetedSearchFilterItems: "#facetedSearch-filterItems .form-input",
  volumeRangeErrorSelector: "#facet-volume-range-form .form-inlineMessage",
  volumeRangeFormSelector: "#facet-volume-range-form",
  volumeRangeMaxSelector: "#facet-volume-range-form [name=volume_max]",
  volumeRangeMinSelector: "#facet-volume-range-form [name=volume_min]",
  volumeRangeOptionSelector: "#facet-volume-range-form [data-volume-facet-option]",
  modal: modalFactory("#modal")[0],
  modalOpen: false,
};

const CATEGORY_NAV_DEBUG_KEY = "tovaCategoryNavDebug";

const isCategoryNavDebugEnabled = () => {
  try {
    if (window.localStorage.getItem(CATEGORY_NAV_DEBUG_KEY) === "1") return true;
    const params = new URLSearchParams(window.location.search);
    return params.get("debugCategoryNav") === "1";
  } catch (e) {
    return false;
  }
};

const categoryNavDebug = (...args) => {
  if (isCategoryNavDebugEnabled()) {
    // eslint-disable-next-line no-console
    console.info("[CategoryNavDebug][FacetedSearch]", ...args);
  }
};

/**
 * Faceted search view component
 */
class FacetedSearch {
  /**
   * @param {object} requestOptions - Object with options for the ajax requests
   * @param {function} callback - Function to execute after fetching templates
   * @param {object} options - Configurable options
   * @example
   *
   * let requestOptions = {
   *      templates: {
   *          productListing: 'category/product-listing',
   *          sidebar: 'category/sidebar'
   *     }
   * };
   *
   * let templatesDidLoad = function(content) {
   *     $productListingContainer.html(content.productListing);
   *     $facetedSearchContainer.html(content.sidebar);
   * };
   *
   * let facetedSearch = new FacetedSearch(requestOptions, templatesDidLoad);
   */
  constructor(requestOptions, callback, options) {
    // Private properties
    this.requestOptions = requestOptions;
    this.callback = callback;
    this.options = _.extend({}, defaultOptions, options);
    this.collapsedFacets = [];
    this.collapsedFacetItems = [];

    // Init collapsibles
    collapsibleFactory();

    // Init price validator
    this.initPriceValidator();

    // Show limited items by default
    $(this.options.facetNavListSelector).each((index, navList) => {
      this.collapseFacetItems($(navList));
    });

    // Mark initially collapsed accordions
    $(this.options.accordionToggleSelector).each((index, accordionToggle) => {
      const $accordionToggle = $(accordionToggle);
      const collapsible = $accordionToggle.data("collapsibleInstance");

      if (collapsible.isCollapsed) {
        this.collapsedFacets.push(collapsible.targetId);
      }
    });

    // Collapse all facets if initially hidden
    // NOTE: Need to execute after Collapsible gets bootstrapped
    setTimeout(() => {
      if ($(this.options.componentSelector).is(":hidden")) {
        this.collapseAllFacets();
      }
    });

    // Observe user events
    this.onStateChange = this.onStateChange.bind(this);
    this.onToggleClick = this.onToggleClick.bind(this);
    this.onAccordionToggle = this.onAccordionToggle.bind(this);
    this.onClearFacet = this.onClearFacet.bind(this);
    this.onFacetClick = this.onFacetClick.bind(this);
    this.onRangeSubmit = this.onRangeSubmit.bind(this);
    this.onSortBySubmit = this.onSortBySubmit.bind(this);
    this.filterFacetItems = this.filterFacetItems.bind(this);

    this.bindEvents();
    this.syncVolumeRangeUi();
  }

  // Public methods
  refreshView(content) {
    if (content) {
      this.callback(content);
    }

    // Init collapsibles
    collapsibleFactory();

    // Init price validator
    this.initPriceValidator();

    // Restore view state
    this.restoreCollapsedFacets();
    this.restoreCollapsedFacetItems();

    // Bind events
    this.bindEvents();
    this.syncVolumeRangeUi();
  }

  updateView() {
    $(this.options.blockerSelector).show();

    api.getPage(urlUtils.getUrl(), this.requestOptions, (err, content) => {
      $(this.options.blockerSelector).hide();

      if (err) {
        throw new Error(err);
      }

      // Refresh view with new content
      this.refreshView(content);
    });
  }

  expandFacetItems($navList) {
    const id = $navList.attr("id");

    // Remove
    this.collapsedFacetItems = _.without(this.collapsedFacetItems, id);
  }

  collapseFacetItems($navList) {
    const id = $navList.attr("id");
    const hasMoreResults = $navList.data("hasMoreResults");

    if (hasMoreResults) {
      this.collapsedFacetItems = _.union(this.collapsedFacetItems, [id]);
    } else {
      this.collapsedFacetItems = _.without(this.collapsedFacetItems, id);
    }
  }

  toggleFacetItems($navList) {
    const id = $navList.attr("id");

    // Toggle depending on `collapsed` flag
    if (_.includes(this.collapsedFacetItems, id)) {
      this.getMoreFacetResults($navList);

      return true;
    }

    this.collapseFacetItems($navList);

    return false;
  }

  getMoreFacetResults($navList) {
    const facet = $navList.data("facet");
    const facetUrl = urlUtils.getUrl();

    if (this.requestOptions.showMore) {
      api.getPage(
        facetUrl,
        {
          template: this.requestOptions.showMore,
          params: {
            list_all: facet,
          },
        },
        (err, response) => {
          if (err) {
            throw new Error(err);
          }

          this.options.modal.open();
          this.options.modalOpen = true;
          this.options.modal.updateContent(response);
        }
      );
    }

    this.collapseFacetItems($navList);

    return false;
  }

  filterFacetItems(event) {
    const $items = $(".navList-item");
    const query = $(event.currentTarget).val().toLowerCase();

    $items.each((index, element) => {
      const text = $(element).text().toLowerCase();
      if (text.indexOf(query) !== -1) {
        $(element).show();
      } else {
        $(element).hide();
      }
    });
  }

  expandFacet($accordionToggle) {
    const collapsible = $accordionToggle.data("collapsibleInstance");

    collapsible.open();
  }

  collapseFacet($accordionToggle) {
    const collapsible = $accordionToggle.data("collapsibleInstance");

    collapsible.close();
  }

  collapseAllFacets() {
    const $accordionToggles = $(this.options.accordionToggleSelector);

    $accordionToggles.each((index, accordionToggle) => {
      const $accordionToggle = $(accordionToggle);

      this.collapseFacet($accordionToggle);
    });
  }

  expandAllFacets() {
    const $accordionToggles = $(this.options.accordionToggleSelector);

    $accordionToggles.each((index, accordionToggle) => {
      const $accordionToggle = $(accordionToggle);

      this.expandFacet($accordionToggle);
    });
  }

  // Private methods
  initPriceValidator() {
    if ($(this.options.priceRangeFormSelector).length === 0) {
      return;
    }

    const validator = nod();
    const selectors = {
      errorSelector: this.options.priceRangeErrorSelector,
      fieldsetSelector: this.options.priceRangeFieldsetSelector,
      formSelector: this.options.priceRangeFormSelector,
      maxPriceSelector: this.options.priceRangeMaxPriceSelector,
      minPriceSelector: this.options.priceRangeMinPriceSelector,
    };

    Validators.setMinMaxPriceValidation(validator, selectors, this.options.validationErrorMessages);

    this.priceRangeValidator = validator;
  }

  syncVolumeRangeUi() {
    this.syncVolumeRangeInputs();
    this.syncSelectedVolumeRangeChip();
  }

  syncVolumeRangeInputs() {
    const $form = $(this.options.volumeRangeFormSelector);

    if ($form.length === 0) {
      return;
    }

    const url = Url.parse(window.location.href, true);
    const query = url.query || {};

    $form.find("[name=volume_min]").val(query.volume_min || "");
    $form.find("[name=volume_max]").val(query.volume_max || "");
    this.clearVolumeRangeError($form);
  }

  syncSelectedVolumeRangeChip() {
    const $list = $(this.options.selectedFacetListSelector);
    const $existingChip = $list.find("[data-volume-range-chip]").closest("li");
    const url = Url.parse(window.location.href, true);
    const query = url.query || {};
    const hasVolumeRange =
      Object.prototype.hasOwnProperty.call(query, "volume_min") &&
      Object.prototype.hasOwnProperty.call(query, "volume_max");
    const $volumeFacetItems = $list.find("[data-facet-type='volume']").closest("li");

    $existingChip.remove();
    $volumeFacetItems.removeAttr("hidden");

    if (!$list.length || !hasVolumeRange) {
      return;
    }

    const minValue = this.parseVolumeNumber(query.volume_min);
    const maxValue = this.parseVolumeNumber(query.volume_max);

    if (!Number.isFinite(minValue) || !Number.isFinite(maxValue)) {
      return;
    }

    $volumeFacetItems.attr("hidden", true);

    const label = this.getVolumeRangeSummaryLabel();
    const formattedMin = this.formatVolumeNumber(minValue);
    const formattedMax = this.formatVolumeNumber(maxValue);
    const chipText =
      formattedMin === formattedMax
        ? `${label}: ${formattedMin} gal`
        : `${label}: ${formattedMin}-${formattedMax} gal`;
    const clearUrl = this.getVolumeRangeClearUrl();
    const $chip = $(`
      <li>
        <a
          href="${_.escape(clearUrl)}"
          class="facetLabel"
          rel="nofollow"
          data-faceted-search-facet
          data-volume-range-chip="true"
        >
          ${_.escape(chipText)}
          <svg class="icon">
            <use xlink:href="#icon-close" />
          </svg>
        </a>
      </li>
    `);

    $list.append($chip);
  }

  getVolumeRangeSummaryLabel() {
    const $form = $(this.options.volumeRangeFormSelector);
    return $form.data("volumeRangeSummaryLabel") || "Volume";
  }

  getVolumeRangeClearUrl() {
    const $toggle = $(`[data-collapsible="#facetedSearch-content--volume"]`);
    const baseUrl =
      $toggle.siblings(".facetedSearch-clearLink").attr("href") || window.location.href;

    return this.removeVolumeRangeParamsFromUrl(baseUrl);
  }

  removeVolumeRangeParamsFromUrl(url) {
    const parsedUrl = Url.parse(url, true);
    const query = {};

    delete parsedUrl.search;
    Object.assign(query, parsedUrl.query);

    delete query.volume;
    delete query.volume_min;
    delete query.volume_max;

    return Url.format({
      pathname: parsedUrl.pathname || window.location.pathname,
      search: urlUtils.buildQueryString(query),
    });
  }

  getVolumeFacetOptions($form) {
    const seenValues = new Set();

    return $form
      .find("[data-volume-facet-option]")
      .toArray()
      .map((option) => {
        const value = String($(option).data("volumeValue") || $(option).text() || "").trim();
        const numericValue = this.parseVolumeNumber(value);

        if (!value || !Number.isFinite(numericValue) || seenValues.has(value)) {
          return null;
        }

        seenValues.add(value);

        return {
          value,
          queryValue: this.encodeQueryValue(value),
          numericValue,
        };
      })
      .filter(Boolean)
      .sort((left, right) => left.numericValue - right.numericValue);
  }

  showVolumeRangeError($form, message) {
    $form.find(".form-inlineMessage").text(message);
  }

  clearVolumeRangeError($form) {
    $form.find(".form-inlineMessage").empty();
  }

  parseVolumeNumber(value) {
    const match = String(value || "")
      .trim()
      .match(/\d*\.?\d+/);
    const numericValue = match ? Number(match[0]) : NaN;

    return Number.isFinite(numericValue) ? numericValue : null;
  }

  formatVolumeNumber(value) {
    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {
      return "";
    }

    if (Math.abs(numericValue - Math.round(numericValue)) < 1e-9) {
      return numericValue.toFixed(1);
    }

    return String(Number.parseFloat(String(numericValue)));
  }

  encodeQueryValue(value) {
    return encodeURIComponent(value).replace(/%20/g, "+");
  }

  restoreCollapsedFacetItems() {
    const $navLists = $(this.options.facetNavListSelector);

    // Restore collapsed state for each facet
    $navLists.each((index, navList) => {
      const $navList = $(navList);
      const id = $navList.attr("id");
      const shouldCollapse = _.includes(this.collapsedFacetItems, id);

      if (shouldCollapse) {
        this.collapseFacetItems($navList);
      } else {
        this.expandFacetItems($navList);
      }
    });
  }

  restoreCollapsedFacets() {
    const $accordionToggles = $(this.options.accordionToggleSelector);

    $accordionToggles.each((index, accordionToggle) => {
      const $accordionToggle = $(accordionToggle);
      const collapsible = $accordionToggle.data("collapsibleInstance");
      const id = collapsible.targetId;
      const shouldCollapse = _.includes(this.collapsedFacets, id);

      if (shouldCollapse) {
        this.collapseFacet($accordionToggle);
      } else {
        this.expandFacet($accordionToggle);
      }
    });
  }

  bindEvents() {
    // Clean-up
    this.unbindEvents();

    // DOM events
    $(window).on("statechange", this.onStateChange);
    $(window).on("popstate", this.onPopState);
    $(document).on("click", this.options.showMoreToggleSelector, this.onToggleClick);
    $(document).on(
      "toggle.collapsible",
      this.options.accordionToggleSelector,
      this.onAccordionToggle
    );
    $(document).on("keyup", this.options.facetedSearchFilterItems, this.filterFacetItems);
    $(this.options.clearFacetSelector).on("click", this.onClearFacet);

    // Hooks
    hooks.on("facetedSearch-facet-clicked", this.onFacetClick);
    hooks.on("facetedSearch-range-submitted", this.onRangeSubmit);
    hooks.on("sortBy-submitted", this.onSortBySubmit);
  }

  unbindEvents() {
    // DOM events
    $(window).off("statechange", this.onStateChange);
    $(window).off("popstate", this.onPopState);
    $(document).off("click", this.options.showMoreToggleSelector, this.onToggleClick);
    $(document).off(
      "toggle.collapsible",
      this.options.accordionToggleSelector,
      this.onAccordionToggle
    );
    $(document).off("keyup", this.options.facetedSearchFilterItems, this.filterFacetItems);
    $(this.options.clearFacetSelector).off("click", this.onClearFacet);

    // Hooks
    hooks.off("facetedSearch-facet-clicked", this.onFacetClick);
    hooks.off("facetedSearch-range-submitted", this.onRangeSubmit);
    hooks.off("sortBy-submitted", this.onSortBySubmit);
  }

  onClearFacet(event) {
    const $link = $(event.currentTarget);
    const url = $link.attr("href");

    event.preventDefault();
    event.stopPropagation();

    // Update URL
    urlUtils.goToUrl(url);
  }

  onToggleClick(event) {
    const $toggle = $(event.currentTarget);
    const $navList = $($toggle.attr("href"));

    // Prevent default
    event.preventDefault();

    // Toggle visible items
    this.toggleFacetItems($navList);
  }

  onFacetClick(event, currentTarget) {
    const $link = $(currentTarget);
    const url = $link.attr("href");

    event.preventDefault();

    $link.toggleClass("is-selected");

    // Update URL
    urlUtils.goToUrl(url);

    if (this.options.modalOpen) {
      this.options.modal.close();
    }
  }

  onSortBySubmit(event, currentTarget) {
    const url = Url.parse(window.location.href, true);
    const queryParams = $(currentTarget).serialize().split("=");

    url.query[queryParams[0]] = queryParams[1];
    delete url.query.page;

    // Url object `query` is not a traditional JavaScript Object on all systems, clone it instead
    const urlQueryParams = {};
    Object.assign(urlQueryParams, url.query);

    event.preventDefault();

    urlUtils.goToUrl(
      Url.format({ pathname: url.pathname, search: urlUtils.buildQueryString(urlQueryParams) })
    );
  }

  onRangeSubmit(event, currentTarget) {
    event.preventDefault();

    const $form = $(currentTarget);
    const rangeType = $form.data("rangeType");

    if (rangeType === "volume") {
      const minValue = this.parseVolumeNumber($form.find("[name=volume_min]").val());
      const maxValue = this.parseVolumeNumber($form.find("[name=volume_max]").val());
      const emptyMessage = $form.data("volumeRangeEmptyMessage");
      const invalidMessage = $form.data("volumeRangeInvalidMessage");
      const noMatchMessage = $form.data("volumeRangeNoMatchMessage");

      this.clearVolumeRangeError($form);

      if (!Number.isFinite(minValue) || !Number.isFinite(maxValue)) {
        this.showVolumeRangeError($form, emptyMessage);
        return;
      }

      if (minValue > maxValue) {
        this.showVolumeRangeError($form, invalidMessage);
        return;
      }

      const matchedOptions = this.getVolumeFacetOptions($form).filter(
        (option) => option.numericValue >= minValue && option.numericValue <= maxValue
      );

      if (!matchedOptions.length) {
        this.showVolumeRangeError($form, noMatchMessage);
        return;
      }

      const url = Url.parse(window.location.href, true);
      const formattedMin = this.formatVolumeNumber(minValue);
      const formattedMax = this.formatVolumeNumber(maxValue);
      const query = {};

      delete url.search;
      url.query.volume = matchedOptions.map((option) => option.queryValue);
      url.query.volume_min = formattedMin;
      url.query.volume_max = formattedMax;

      Object.assign(query, url.query);

      urlUtils.goToUrl(
        Url.format({ pathname: url.pathname, search: urlUtils.buildQueryString(query) })
      );

      return;
    }

    if (!this.priceRangeValidator.areAll(nod.constants.VALID)) {
      return;
    }

    const url = Url.parse(window.location.href, true);
    let queryParams = decodeURI($(currentTarget).serialize()).split("&");
    queryParams = urlUtils.parseQueryParams(queryParams);

    for (const key in queryParams) {
      if (Object.prototype.hasOwnProperty.call(queryParams, key)) {
        url.query[key] = queryParams[key];
      }
    }

    // Url object `query` is not a traditional JavaScript Object on all systems, clone it instead
    const urlQueryParams = {};
    Object.assign(urlQueryParams, url.query);

    urlUtils.goToUrl(
      Url.format({ pathname: url.pathname, search: urlUtils.buildQueryString(urlQueryParams) })
    );
  }

  onStateChange() {
    this.updateView();
  }

  onAccordionToggle(event) {
    const $accordionToggle = $(event.currentTarget);
    const collapsible = $accordionToggle.data("collapsibleInstance");
    const id = collapsible.targetId;

    if (collapsible.isCollapsed) {
      this.collapsedFacets = _.union(this.collapsedFacets, [id]);
    } else {
      this.collapsedFacets = _.without(this.collapsedFacets, id);
    }
  }

  onPopState() {
    const searchParams = new URLSearchParams(window.location.search);
    categoryNavDebug("onPopState:start", {
      href: window.location.href,
      search: window.location.search,
      hash: window.location.hash,
      hasPageParam: searchParams.has("page"),
    });

    // Do not mutate URL during in-page anchor navigation.
    if (window.location.hash) {
      categoryNavDebug("onPopState:hash-navigation-skip", { hash: window.location.hash });
      $(window).trigger("statechange");
      return;
    }

    // If searchParams does not contain a page value then modify url query string to have page=1
    if (!searchParams.has("page")) {
      const linkUrl = $(".pagination-link").attr("href");
      categoryNavDebug("onPopState:page-missing", { linkUrl });
      if (linkUrl) {
        const re = /page=[0-9]+/i;
        const updatedLinkUrl = linkUrl.replace(re, "page=1");
        categoryNavDebug("onPopState:page-normalize", { updatedLinkUrl });
        if (updatedLinkUrl && updatedLinkUrl !== window.location.href) {
          categoryNavDebug("onPopState:replaceState", { from: window.location.href, to: updatedLinkUrl });
          window.history.replaceState({}, document.title, updatedLinkUrl);
        }
      }
    }
    categoryNavDebug("onPopState:end", { href: window.location.href });
    $(window).trigger("statechange");
  }
}

export default FacetedSearch;
