import utils from "@bigcommerce/stencil-utils";
import exactBasketMap from "./config/exact-basket-map.json";
import { normalizeFormData } from "./utils/api";

function isDebugEnabled() {
  try {
    return window.localStorage.getItem("exactBasketUpsellDebug") === "1";
  } catch (error) {
    return false;
  }
}

function debugLog(...args) {
  if (!isDebugEnabled()) {
    return;
  }

  // eslint-disable-next-line no-console
  console.log("[ExactBasketUpsell]", ...args);
}

function debugWarn(...args) {
  if (!isDebugEnabled()) {
    return;
  }

  // eslint-disable-next-line no-console
  console.warn("[ExactBasketUpsell]", ...args);
}

function toInt(value) {
  const normalizedValue = String(value == null ? "" : value).trim();
  const parsedValue = Number.parseInt(normalizedValue, 10);

  return Number.isNaN(parsedValue) ? null : parsedValue;
}

function normalizeLineItemId(value) {
  if (value == null) {
    return "";
  }

  return String(value).trim();
}

function getBasketForCleaner(productId) {
  const basketEntry = exactBasketMap?.cleanerProductIdToBasket?.[String(productId)];

  if (!basketEntry) {
    return null;
  }

  return {
    entityId: basketEntry.basketProductId,
    name: basketEntry.basketName,
    path: basketEntry.basketPath,
    imageUrl: basketEntry.basketImageUrl,
    imageAlt: basketEntry.basketImageAlt,
  };
}

function parseLineItems($root) {
  const lineItems = $("[data-exact-basket-line-item]", $root)
    .map((_, element) => {
      const { lineItemId, productId, quantity, name, url } = element.dataset;

      return {
        lineItemId: normalizeLineItemId(lineItemId),
        productId: toInt(productId),
        quantity: toInt(quantity) || 0,
        name: name || "",
        url: url || "",
      };
    })
    .get()
    .filter((lineItem) => lineItem.lineItemId && lineItem.productId && lineItem.quantity > 0);

  debugLog("Parsed upsell line items", lineItems);

  return lineItems;
}

function buildRecommendations(lineItems) {
  const cartQuantitiesByProductId = new Map();
  const recommendationsByBasketId = new Map();

  lineItems.forEach((lineItem) => {
    cartQuantitiesByProductId.set(
      lineItem.productId,
      (cartQuantitiesByProductId.get(lineItem.productId) || 0) + lineItem.quantity
    );
  });

  lineItems.forEach((lineItem) => {
    const primaryBasket = getBasketForCleaner(lineItem.productId);
    const basketProductId = toInt(primaryBasket?.entityId);

    if (!primaryBasket || !basketProductId) {
      debugLog("No exact basket mapping for line item", {
        lineItem,
        primaryBasket,
      });
      return;
    }

    const existingRecommendation = recommendationsByBasketId.get(basketProductId) || {
      basketProductId,
      basket: primaryBasket,
      requiredQty: 0,
      cleanerNames: [],
      cleanerLineItemIds: [],
      cleanerProductIds: [],
    };

    if (!existingRecommendation.basket) {
      existingRecommendation.basket = primaryBasket;
    }

    existingRecommendation.requiredQty += lineItem.quantity;

    if (!existingRecommendation.cleanerNames.includes(lineItem.name)) {
      existingRecommendation.cleanerNames.push(lineItem.name);
    }

    if (!existingRecommendation.cleanerLineItemIds.includes(lineItem.lineItemId)) {
      existingRecommendation.cleanerLineItemIds.push(lineItem.lineItemId);
    }

    if (!existingRecommendation.cleanerProductIds.includes(lineItem.productId)) {
      existingRecommendation.cleanerProductIds.push(lineItem.productId);
    }

    recommendationsByBasketId.set(basketProductId, existingRecommendation);
  });

  const recommendationValues = Array.from(recommendationsByBasketId.values());

  debugLog("Exact basket recommendation values before validation", recommendationValues);

  const recommendations = recommendationValues
    .filter((recommendation) => {
      const isValid =
        Boolean(recommendation) &&
        Boolean(recommendation.basket) &&
        Boolean(recommendation.basketProductId);

      if (!isValid) {
        debugWarn("Skipping malformed exact basket recommendation", recommendation);
      }

      return isValid;
    })
    .map((recommendation) => {
      const existingBasketQty =
        cartQuantitiesByProductId.get(recommendation.basketProductId) || 0;

      return {
        ...recommendation,
        existingBasketQty,
        remainingQty: recommendation.requiredQty - existingBasketQty,
      };
    })
    .filter((recommendation) => recommendation.remainingQty > 0);

  debugLog("Built exact basket recommendations", recommendations);

  return recommendations;
}

function createRequestId() {
  return `${Date.now()}-${Math.random()}`;
}

function isLatestRequest($root, requestId) {
  return $root.attr("data-exact-basket-request-id") === requestId;
}

function hideUpsell($root) {
  $root.attr("hidden", "hidden");
  $("[data-exact-basket-upsell-content]", $root).empty();
}

function createDebugSnapshot({ $root, mode, lineItems = [], recommendations = [], reason, error }) {
  return {
    mode,
    reason,
    error: error || null,
    addedLineItemId: normalizeLineItemId($root.attr("data-added-line-item-id")),
    addedProductId: toInt($root.attr("data-added-product-id")),
    lineItems,
    recommendations: recommendations.map((recommendation) => ({
      basketProductId: recommendation?.basketProductId || recommendation?.basket?.entityId || null,
      basketName: recommendation?.basket?.name || null,
      requiredQty: recommendation?.requiredQty ?? null,
      existingBasketQty: recommendation?.existingBasketQty ?? null,
      remainingQty: recommendation?.remainingQty ?? null,
      cleanerLineItemIds: recommendation?.cleanerLineItemIds || [],
      cleanerProductIds: recommendation?.cleanerProductIds || [],
      cleanerNames: recommendation?.cleanerNames || [],
    })),
  };
}

function renderDebugPlaceholder($root, mode, snapshot) {
  if (!isDebugEnabled()) {
    return;
  }

  const contentElement = $("[data-exact-basket-upsell-content]", $root)[0];

  if (!contentElement) {
    return;
  }

  const wrapper = document.createElement("div");
  const title = document.createElement("h2");
  const summary = document.createElement("p");
  const payload = document.createElement("pre");

  wrapper.className = "exactBasketUpsell-debug";
  title.className = "exactBasketUpsell-title";
  title.textContent =
    mode === "preview" ? "Exact basket debug placeholder" : "Exact basket debug section";
  summary.className = "exactBasketUpsell-description";
  summary.textContent =
    "The upsell root mounted. Debug mode is showing the current input and recommendation state.";
  payload.className = "exactBasketUpsell-debugPayload";
  payload.textContent = JSON.stringify(snapshot, null, 2);

  wrapper.appendChild(title);
  wrapper.appendChild(summary);
  wrapper.appendChild(payload);
  contentElement.innerHTML = "";
  contentElement.appendChild(wrapper);
  $root.removeAttr("hidden");
}

function getHeading(mode, recommendationCount) {
  const plural = recommendationCount > 1;

  if (mode === "cart") {
    return {
      title: plural ? "Add the matched baskets" : "Add the matched basket",
      description: "Keep parts off the tank bottom with the exact basket matched to each cleaner.",
    };
  }

  return {
    title: "Add the matched basket",
    description: "Keep parts off the tank bottom with the exact basket matched to this cleaner.",
  };
}

function formatCleanerLabel(cleanerNames) {
  return cleanerNames.join(", ");
}

function createUpsellCard(recommendation, onAddClick) {
  const card = document.createElement("article");
  const imageWrap = document.createElement("a");
  const body = document.createElement("div");
  const label = document.createElement("p");
  const title = document.createElement("h3");
  const titleLink = document.createElement("a");
  const forLabel = document.createElement("p");
  const button = document.createElement("button");

  card.className = "exactBasketUpsell-card";
  imageWrap.className = "exactBasketUpsell-imageLink";
  imageWrap.href = recommendation.basket.path;
  imageWrap.setAttribute("aria-label", recommendation.basket.name);
  body.className = "exactBasketUpsell-body";
  label.className = "exactBasketUpsell-label";
  label.textContent = "Matched basket";
  title.className = "exactBasketUpsell-name";
  titleLink.href = recommendation.basket.path;
  titleLink.textContent = recommendation.basket.name;
  forLabel.className = "exactBasketUpsell-for";
  forLabel.textContent = `For: ${formatCleanerLabel(recommendation.cleanerNames)}`;
  button.className = "button button--primary button--small exactBasketUpsell-button";
  button.type = "button";
  button.textContent = `Add ${recommendation.remainingQty} to cart`;

  button.addEventListener("click", () => onAddClick(recommendation, button));

  if (recommendation.basket.imageUrl) {
    const image = document.createElement("img");

    image.className = "exactBasketUpsell-image";
    image.src = recommendation.basket.imageUrl;
    image.alt = recommendation.basket.imageAlt || recommendation.basket.name;
    image.loading = "lazy";
    imageWrap.appendChild(image);
  } else {
    const imagePlaceholder = document.createElement("div");

    imagePlaceholder.className = "exactBasketUpsell-image exactBasketUpsell-image--placeholder";
    imageWrap.appendChild(imagePlaceholder);
  }

  title.appendChild(titleLink);
  body.appendChild(label);
  body.appendChild(title);
  body.appendChild(forLabel);
  body.appendChild(button);
  card.appendChild(imageWrap);
  card.appendChild(body);

  return card;
}

function renderUpsell($root, mode, recommendations, onAddClick) {
  const contentElement = $("[data-exact-basket-upsell-content]", $root)[0];

  if (!contentElement || !recommendations.length) {
    debugLog("No exact basket recommendations to render", {
      mode,
      hasContentElement: Boolean(contentElement),
      recommendationCount: recommendations.length,
    });
    if (contentElement && isDebugEnabled()) {
      renderDebugPlaceholder(
        $root,
        mode,
        createDebugSnapshot({
          $root,
          mode,
          recommendations,
          reason: "no-recommendations",
        })
      );
    } else {
      hideUpsell($root);
    }
    return;
  }

  const { title, description } = getHeading(mode, recommendations.length);
  const fragment = document.createDocumentFragment();
  const headingWrap = document.createElement("div");
  const titleElement = document.createElement("h2");
  const descriptionElement = document.createElement("p");
  const list = document.createElement("div");

  headingWrap.className = "exactBasketUpsell-heading";
  titleElement.className = "exactBasketUpsell-title";
  titleElement.textContent = title;
  descriptionElement.className = "exactBasketUpsell-description";
  descriptionElement.textContent = description;
  list.className = "exactBasketUpsell-list";

  headingWrap.appendChild(titleElement);
  headingWrap.appendChild(descriptionElement);
  fragment.appendChild(headingWrap);

  recommendations.forEach((recommendation) => {
    list.appendChild(createUpsellCard(recommendation, onAddClick));
  });

  fragment.appendChild(list);

  contentElement.innerHTML = "";
  contentElement.appendChild(fragment);
  $root.removeAttr("hidden");
  debugLog("Rendered exact basket upsell", {
    mode,
    recommendationCount: recommendations.length,
    recommendations,
  });
}

function addBasketToCart(productId, quantity) {
  return new Promise((resolve, reject) => {
    const formData = new FormData();

    formData.append("product_id", String(productId));
    formData.append("qty[]", String(quantity));

    utils.api.cart.itemAdd(normalizeFormData(formData), (err, response) => {
      const errorMessage = err || response?.data?.error;

      if (errorMessage) {
        reject(new Error(errorMessage));
        return;
      }

      resolve(response);
    });
  });
}

async function initializeUpsell({
  $container,
  mode,
  transformRecommendations = (recommendations) => recommendations,
  onAddSuccess,
  onError = () => {},
}) {
  const $root = $(`[data-exact-basket-upsell-root][data-mode="${mode}"]`, $container).first();

  if (!$root.length) {
    debugLog("Exact basket upsell root not found", { mode });
    return;
  }

  hideUpsell($root);

  const lineItems = parseLineItems($root);

  if (!lineItems.length) {
    debugLog("No eligible line items found for exact basket upsell", { mode });
    renderDebugPlaceholder(
      $root,
      mode,
      createDebugSnapshot({
        $root,
        mode,
        lineItems,
        reason: "no-line-items",
      })
    );
    return;
  }

  const requestId = createRequestId();

  $root.attr("data-exact-basket-request-id", requestId);

  try {
    if (!isLatestRequest($root, requestId)) {
      debugLog("Skipping stale exact basket upsell request", { mode, requestId });
      return;
    }

    const recommendations = transformRecommendations(
      buildRecommendations(lineItems),
      $root
    );

    debugLog("Resolved exact basket recommendations", {
      mode,
      requestId,
      recommendations,
    });

    renderUpsell($root, mode, recommendations, async (recommendation, button) => {
      const originalLabel = button.textContent;

      button.disabled = true;
      button.textContent = "Adding...";

      try {
        const response = await addBasketToCart(
          recommendation.basket.entityId,
          recommendation.remainingQty
        );

        await Promise.resolve(onAddSuccess(response));
      } catch (error) {
        button.disabled = false;
        button.textContent = originalLabel;
        debugWarn("Failed to add exact basket recommendation", {
          mode,
          recommendation,
          error: error.message,
        });
        onError(error.message);
      }
    });
  } catch (error) {
    if (isLatestRequest($root, requestId)) {
      if (isDebugEnabled()) {
        renderDebugPlaceholder(
          $root,
          mode,
          createDebugSnapshot({
            $root,
            mode,
            lineItems,
            reason: "initialization-error",
            error: error.message,
          })
        );
      } else {
        hideUpsell($root);
      }
    }

    debugWarn("Failed to initialize exact basket upsell", {
      mode,
      error: error.message,
    });
  }
}

export function initPreviewBasketUpsell({ $container, onAddSuccess, onError }) {
  return initializeUpsell({
    $container,
    mode: "preview",
    transformRecommendations: (recommendations, $root) => {
      const addedLineItemId = normalizeLineItemId($root.attr("data-added-line-item-id"));
      const addedProductId = toInt($root.attr("data-added-product-id"));
      const matchingRecommendation =
        recommendations.find((recommendation) =>
          recommendation.cleanerLineItemIds.includes(addedLineItemId)
        ) ||
        recommendations.find((recommendation) =>
          addedProductId != null && recommendation.cleanerProductIds.includes(addedProductId)
        );

      debugLog("Filtered preview exact basket recommendations", {
        addedLineItemId,
        addedProductId,
        recommendations,
        matchingRecommendation,
      });

      return matchingRecommendation ? [matchingRecommendation] : [];
    },
    onAddSuccess,
    onError,
  });
}

export function initCartBasketUpsell({ $container, onAddSuccess, onError }) {
  return initializeUpsell({
    $container,
    mode: "cart",
    onAddSuccess,
    onError,
  });
}
