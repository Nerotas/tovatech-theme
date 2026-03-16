import { hooks } from "@bigcommerce/stencil-utils";
import CatalogPage from "./catalog";
import compareProducts from "./global/compare-products";
import FacetedSearch from "./common/faceted-search";
import { createTranslationDictionary } from "../theme/common/utils/translations-utils";

const TANK_SIZE_SORT_VALUE = "tanksizeasc";
const TANK_SIZE_SORT_LABEL = "Tank Size: Small to Large";
const ULTRASONIC_CATEGORY_IDS = new Set([
  77, 78, 80, 81, 98, 99, 100, 101, 102, 103, 104, 105, 111, 112, 113, 114, 115, 116, 117,
  118, 120, 121, 124, 125, 126, 127, 133,
]);

export default class Category extends CatalogPage {
  constructor(context) {
    super(context);
    this.validationDictionary = createTranslationDictionary(context);
    this.tankVolumeByProductId = new Map();
  }

  setLiveRegionAttributes($element, roleType, ariaLiveStatus) {
    $element.attr({
      role: roleType,
      "aria-live": ariaLiveStatus,
    });
  }

  makeShopByPriceFilterAccessible() {
    if (!$("[data-shop-by-price]").length) return;

    if ($(".navList-action").hasClass("is-active")) {
      $("a.navList-action.is-active").focus();
    }

    $("a.navList-action").on("click", () =>
      this.setLiveRegionAttributes($("span.price-filter-message"), "status", "assertive")
    );
  }

  getCurrentSortValue() {
    try {
      const url = new URL(window.location.href);
      return String(url.searchParams.get("sort") || "").toLowerCase();
    } catch (error) {
      return "";
    }
  }

  isTankSizeSortActive() {
    return this.getCurrentSortValue() === TANK_SIZE_SORT_VALUE;
  }

  isUltrasonicCategoryInScope() {
    const categoryId = Number(this.context.categoryId);
    return ULTRASONIC_CATEGORY_IDS.has(categoryId);
  }

  syncTankSizeSortOption() {
    const $sortBySelector = $('[data-sort-by="product"] #sort');

    if (!$sortBySelector.length) {
      return;
    }

    const $existingOption = $sortBySelector.find(`option[value="${TANK_SIZE_SORT_VALUE}"]`);

    if (!this.isUltrasonicCategoryInScope()) {
      $existingOption.remove();
      return;
    }

    if (!$existingOption.length) {
      $("<option>")
        .val(TANK_SIZE_SORT_VALUE)
        .text(TANK_SIZE_SORT_LABEL)
        .appendTo($sortBySelector);
    }

    if (this.isTankSizeSortActive()) {
      $sortBySelector.val(TANK_SIZE_SORT_VALUE);
    }
  }

  extractProductIdFromListItem($item) {
    const placeholderProductId = Number(
      $item.find("[data-tank-size-placeholder]").first().data("product-id")
    );
    if (Number.isFinite(placeholderProductId) && placeholderProductId > 0) {
      return placeholderProductId;
    }

    const listProductId = Number($item.find("article.listItem[data-product-id]").first().data("product-id"));
    if (Number.isFinite(listProductId) && listProductId > 0) {
      return listProductId;
    }

    const cardEntityId = Number($item.find("article.card").first().data("entity-id"));
    if (Number.isFinite(cardEntityId) && cardEntityId > 0) {
      return cardEntityId;
    }

    return null;
  }

  collectProductIdsFromListing() {
    const productIds = [];
    const seen = new Set();

    $(".productGrid > li.product, .productList > li.product").each((_, el) => {
      const productId = this.extractProductIdFromListItem($(el));

      if (Number.isFinite(productId) && productId > 0 && !seen.has(productId)) {
        seen.add(productId);
        productIds.push(productId);
      }
    });

    return productIds;
  }

  applyTankSizeSortIfActive() {
    if (!this.isUltrasonicCategoryInScope() || !this.isTankSizeSortActive()) {
      return;
    }

    $(".productGrid, .productList").each((_, listEl) => {
      const $list = $(listEl);
      const sortedItems = $list
        .children("li.product")
        .toArray()
        .map((item, index) => {
          const $item = $(item);
          const productId = this.extractProductIdFromListItem($item);
          const tankVolume = Number.isFinite(productId)
            ? this.tankVolumeByProductId.get(productId)
            : null;

          return {
            item,
            index,
            hasTankVolume: Number.isFinite(tankVolume),
            tankVolume,
          };
        })
        .sort((left, right) => {
          if (left.hasTankVolume && right.hasTankVolume) {
            if (left.tankVolume !== right.tankVolume) {
              return left.tankVolume - right.tankVolume;
            }
            return left.index - right.index;
          }

          if (left.hasTankVolume && !right.hasTankVolume) {
            return -1;
          }

          if (!left.hasTankVolume && right.hasTankVolume) {
            return 1;
          }

          return left.index - right.index;
        });

      sortedItems.forEach((entry) => {
        $list.append(entry.item);
      });
    });
  }

  /**
   * Fetch tank_volume_gal custom field for products on the page using GraphQL
   */
  async fetchTankSizes() {
    const $tankSizePlaceholders = $("[data-tank-size-placeholder]");
    const productIds = this.collectProductIdsFromListing();
    this.tankVolumeByProductId = new Map();

    if (!productIds.length) {
      this.applyTankSizeSortIfActive();
      return;
    }

    // GraphQL query to fetch custom fields for multiple products
    const query = `
      query getProductCustomFields($productIds: [Int!]) {
        site {
          products(entityIds: $productIds, first: 50) {
            edges {
              node {
                entityId
                customFields {
                  edges {
                    node {
                      name
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    try {
      const response = await fetch("/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.context.graphQLToken}`,
        },
        credentials: "same-origin",
        body: JSON.stringify({
          query,
          variables: { productIds },
        }),
      });

      const data = await response.json();

      if (data?.data?.site?.products?.edges) {
        data.data.site.products.edges.forEach((edge) => {
          const product = edge.node;
          const customFields = product.customFields?.edges || [];

          // Find tank_volume_gal custom field
          const tankVolumeField = customFields.find(
            (cf) => cf.node.name === "tank_volume_gal"
          );

          if (tankVolumeField) {
            const numericTankVolume = Number(tankVolumeField.node.value);
            if (Number.isFinite(numericTankVolume)) {
              this.tankVolumeByProductId.set(product.entityId, numericTankVolume);
            }

            const $placeholder = $(`[data-tank-size-placeholder][data-product-id="${product.entityId}"]`);
            $placeholder
              .text(`Tank: ${tankVolumeField.node.value} gal`)
              .css("display", "block");
          }
        });
      }

      this.applyTankSizeSortIfActive();
    } catch (error) {
      console.error("Error fetching tank sizes:", error);
      this.applyTankSizeSortIfActive();
    }
  }

  onReady() {
    this.arrangeFocusOnSortBy();
    this.syncTankSizeSortOption();

    $('[data-button-type="add-cart"]').on("click", (e) =>
      this.setLiveRegionAttributes($(e.currentTarget).next(), "status", "polite")
    );

    this.makeShopByPriceFilterAccessible();

    compareProducts(this.context);

    if ($("#facetedSearch").length > 0) {
      this.initFacetedSearch();
    } else {
      this.onSortBySubmit = this.onSortBySubmit.bind(this);
      hooks.on("sortBy-submitted", this.onSortBySubmit);
    }

    $("a.reset-btn").on("click", () =>
      this.setLiveRegionsAttributes($("span.reset-message"), "status", "polite")
    );

    this.ariaNotifyNoProducts();

    // Fetch and display tank sizes for products
    this.fetchTankSizes();
  }

  ariaNotifyNoProducts() {
    const $noProductsMessage = $("[data-no-products-notification]");
    if ($noProductsMessage.length) {
      $noProductsMessage.focus();
    }
  }

  initFacetedSearch() {
    const {
      price_min_evaluation: onMinPriceError,
      price_max_evaluation: onMaxPriceError,
      price_min_not_entered: minPriceNotEntered,
      price_max_not_entered: maxPriceNotEntered,
      price_invalid_value: onInvalidPrice,
    } = this.validationDictionary;
    const $productListingContainer = $("#product-listing-container");
    const $facetedSearchContainer = $("#faceted-search-container");
    const productsPerPage = this.context.categoryProductsPerPage;
    const requestOptions = {
      config: {
        category: {
          shop_by_price: true,
          products: {
            limit: productsPerPage,
          },
        },
      },
      template: {
        productListing: "category/product-listing",
        sidebar: "category/sidebar",
      },
      showMore: "category/show-more",
    };

    this.facetedSearch = new FacetedSearch(
      requestOptions,
      (content) => {
        $productListingContainer.html(content.productListing);
        $facetedSearchContainer.html(content.sidebar);
        this.syncTankSizeSortOption();

        $("body").triggerHandler("compareReset");

        $("html, body").animate(
          {
            scrollTop: 0,
          },
          100
        );

        // Re-fetch tank sizes after faceted search updates
        this.fetchTankSizes();
      },
      {
        validationErrorMessages: {
          onMinPriceError,
          onMaxPriceError,
          minPriceNotEntered,
          maxPriceNotEntered,
          onInvalidPrice,
        },
      }
    );
  }
}
