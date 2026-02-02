import { hooks } from "@bigcommerce/stencil-utils";
import CatalogPage from "./catalog";
import compareProducts from "./global/compare-products";
import FacetedSearch from "./common/faceted-search";
import { createTranslationDictionary } from "../theme/common/utils/translations-utils";

export default class Category extends CatalogPage {
  constructor(context) {
    super(context);
    this.validationDictionary = createTranslationDictionary(context);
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

  /**
   * Fetch tank_volume_gal custom field for products on the page using GraphQL
   */
  async fetchTankSizes() {
    const $tankSizePlaceholders = $("[data-tank-size-placeholder]");
    console.log("Tank size placeholders found:", $tankSizePlaceholders.length);
    if (!$tankSizePlaceholders.length) return;

    // Collect all product IDs from the page
    const productIds = [];
    $tankSizePlaceholders.each((_, el) => {
      const productId = $(el).data("product-id");
      if (productId) {
        productIds.push(productId);
      }
    });

    console.log("Product IDs to fetch:", productIds);
    if (!productIds.length) return;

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
      console.log("GraphQL response:", data);

      if (data?.data?.site?.products?.edges) {
        data.data.site.products.edges.forEach((edge) => {
          const product = edge.node;
          const customFields = product.customFields?.edges || [];
          console.log(`Product ${product.entityId} custom fields:`, customFields);

          // Find tank_volume_gal custom field
          const tankVolumeField = customFields.find(
            (cf) => cf.node.name === "tank_volume_gal"
          );

          if (tankVolumeField) {
            const $placeholder = $(`[data-tank-size-placeholder][data-product-id="${product.entityId}"]`);
            console.log(`Setting tank size for product ${product.entityId}:`, tankVolumeField.node.value);
            $placeholder
              .text(`Tank: ${tankVolumeField.node.value} gal`)
              .css("display", "block");
          }
        });
      }
    } catch (error) {
      console.error("Error fetching tank sizes:", error);
    }
  }

  onReady() {
    this.arrangeFocusOnSortBy();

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
