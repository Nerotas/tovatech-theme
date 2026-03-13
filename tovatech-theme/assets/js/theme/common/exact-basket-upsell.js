import utils from "@bigcommerce/stencil-utils";
import exactBasketMap from "./config/exact-basket-map.json";
import { normalizeFormData } from "./utils/api";

const SOLUTION_REFERENCE_URL =
  "/ultrasonic-cleaners/ultrasonic-cleaning-solutions/#solution-quick-reference";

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

function toText(value) {
  return String(value == null ? "" : value).trim();
}

function normalizeLineItemId(value) {
  return toText(value);
}

function normalizeMappedProduct(product) {
  if (!product) {
    return null;
  }

  const entityId = toInt(product.entityId || product.basketProductId || product.lidProductId);

  if (!entityId) {
    return null;
  }

  return {
    entityId,
    name: toText(product.name || product.basketName || product.lidName),
    path: toText(product.path || product.basketPath || product.lidPath),
    imageUrl: toText(product.imageUrl || product.basketImageUrl || product.lidImageUrl),
    imageAlt: toText(product.imageAlt || product.basketImageAlt || product.lidImageAlt),
  };
}

function getBasketForCleaner(productId) {
  const basketEntry = exactBasketMap?.cleanerProductIdToBasket?.[String(productId)];

  return normalizeMappedProduct(basketEntry);
}

function getStLidGroupForCleaner(productId) {
  const groupId = toText(exactBasketMap?.stCleanerProductIdToLidGroup?.[String(productId)]);
  const lidGroup = exactBasketMap?.stLidGroups?.[groupId];

  if (!groupId || !lidGroup) {
    return null;
  }

  const cleanerProductIds = Array.isArray(lidGroup.cleanerProductIds)
    ? lidGroup.cleanerProductIds.map(toInt).filter(Boolean)
    : [];
  const lidOptions = Array.isArray(lidGroup.lidOptions)
    ? lidGroup.lidOptions.map(normalizeMappedProduct).filter(Boolean)
    : [];

  if (!cleanerProductIds.length || !lidOptions.length) {
    return null;
  }

  return {
    groupId,
    cleanerProductIds,
    lidOptions,
  };
}

function getEligibleCleanerProductIds() {
  const ids = Array.isArray(exactBasketMap?.eligibleCleanerProductIds)
    ? exactBasketMap.eligibleCleanerProductIds.map(toInt).filter(Boolean)
    : [];

  if (ids.length) {
    return new Set(ids);
  }

  return new Set(
    Object.keys(exactBasketMap?.cleanerProductIdToBasket || {})
      .map(toInt)
      .filter(Boolean)
  );
}

function getSolutionProductIds() {
  const ids = Array.isArray(exactBasketMap?.solutionProductIds)
    ? exactBasketMap.solutionProductIds.map(toInt).filter(Boolean)
    : [];

  return new Set(ids);
}

function isEligibleCleanerProduct(productId) {
  const cleanerProductIds = getEligibleCleanerProductIds();

  if (cleanerProductIds.has(productId)) {
    return true;
  }

  return Boolean(exactBasketMap?.stCleanerProductIdToLidGroup?.[String(productId)]);
}

function isSolutionProduct(productId) {
  return getSolutionProductIds().has(productId);
}

function parseLineItems($root) {
  const lineItems = $("[data-exact-basket-line-item]", $root)
    .map((_, element) => {
      const { lineItemId, productId, quantity, name, url } = element.dataset;

      return {
        lineItemId: normalizeLineItemId(lineItemId),
        productId: toInt(productId),
        quantity: toInt(quantity) || 0,
        name: toText(name),
        url: toText(url),
      };
    })
    .get()
    .filter((lineItem) => lineItem.lineItemId && lineItem.productId && lineItem.quantity > 0);

  debugLog("Parsed upsell line items", lineItems);

  return lineItems;
}

function buildCartQuantitiesByProductId(lineItems) {
  const cartQuantitiesByProductId = new Map();

  lineItems.forEach((lineItem) => {
    cartQuantitiesByProductId.set(
      lineItem.productId,
      (cartQuantitiesByProductId.get(lineItem.productId) || 0) + lineItem.quantity
    );
  });

  return cartQuantitiesByProductId;
}

function appendUnique(collection, value) {
  if (!collection.includes(value)) {
    collection.push(value);
  }
}

function buildBasketRecommendations(lineItems, cartQuantitiesByProductId) {
  const recommendationsByBasketId = new Map();

  lineItems.forEach((lineItem) => {
    const basket = getBasketForCleaner(lineItem.productId);

    if (!basket?.entityId) {
      return;
    }

    const existingRecommendation = recommendationsByBasketId.get(basket.entityId) || {
      basketProductId: basket.entityId,
      basket,
      requiredQty: 0,
      cleanerNames: [],
      cleanerLineItemIds: [],
      cleanerProductIds: [],
    };

    existingRecommendation.requiredQty += lineItem.quantity;
    appendUnique(existingRecommendation.cleanerNames, lineItem.name);
    appendUnique(existingRecommendation.cleanerLineItemIds, lineItem.lineItemId);
    appendUnique(existingRecommendation.cleanerProductIds, lineItem.productId);
    recommendationsByBasketId.set(basket.entityId, existingRecommendation);
  });

  return Array.from(recommendationsByBasketId.values())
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
}

function buildStLidRecommendations(lineItems, cartQuantitiesByProductId) {
  const recommendationsByGroupId = new Map();

  lineItems.forEach((lineItem) => {
    const lidGroup = getStLidGroupForCleaner(lineItem.productId);

    if (!lidGroup) {
      return;
    }

    const existingRecommendation = recommendationsByGroupId.get(lidGroup.groupId) || {
      lidGroupId: lidGroup.groupId,
      lidOptions: lidGroup.lidOptions,
      requiredQty: 0,
      cleanerNames: [],
      cleanerLineItemIds: [],
      cleanerProductIds: [],
    };

    existingRecommendation.requiredQty += lineItem.quantity;
    appendUnique(existingRecommendation.cleanerNames, lineItem.name);
    appendUnique(existingRecommendation.cleanerLineItemIds, lineItem.lineItemId);
    appendUnique(existingRecommendation.cleanerProductIds, lineItem.productId);
    recommendationsByGroupId.set(lidGroup.groupId, existingRecommendation);
  });

  return Array.from(recommendationsByGroupId.values())
    .map((recommendation) => {
      const existingLidQty = recommendation.lidOptions.reduce(
        (sum, lidOption) => sum + (cartQuantitiesByProductId.get(lidOption.entityId) || 0),
        0
      );

      return {
        ...recommendation,
        existingLidQty,
        remainingQty: recommendation.requiredQty - existingLidQty,
      };
    })
    .filter((recommendation) => recommendation.remainingQty > 0 && recommendation.lidOptions.length);
}

function buildUpsellState(lineItems) {
  const cartQuantitiesByProductId = buildCartQuantitiesByProductId(lineItems);
  const basketRecommendations = buildBasketRecommendations(lineItems, cartQuantitiesByProductId);
  const lidRecommendations = buildStLidRecommendations(lineItems, cartQuantitiesByProductId);
  const hasEligibleCleaner = lineItems.some((lineItem) => isEligibleCleanerProduct(lineItem.productId));
  const hasSolution = lineItems.some((lineItem) => isSolutionProduct(lineItem.productId));

  return {
    basketRecommendations,
    lidRecommendations,
    showSolutionPrompt: hasEligibleCleaner && !hasSolution,
  };
}

function filterPreviewUpsellState(state, $root) {
  const addedLineItemId = normalizeLineItemId($root.attr("data-added-line-item-id"));
  const addedProductId = toInt($root.attr("data-added-product-id"));
  const basketRecommendation =
    state.basketRecommendations.find((recommendation) =>
      recommendation.cleanerLineItemIds.includes(addedLineItemId)
    ) ||
    state.basketRecommendations.find(
      (recommendation) =>
        addedProductId != null && recommendation.cleanerProductIds.includes(addedProductId)
    );
  const lidRecommendations = state.lidRecommendations.filter(
    (recommendation) =>
      recommendation.cleanerLineItemIds.includes(addedLineItemId) ||
      (addedProductId != null && recommendation.cleanerProductIds.includes(addedProductId))
  );

  return {
    basketRecommendations: basketRecommendation ? [basketRecommendation] : [],
    lidRecommendations,
    showSolutionPrompt:
      state.showSolutionPrompt &&
      addedProductId != null &&
      isEligibleCleanerProduct(addedProductId),
  };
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

function createDebugSnapshot({ $root, mode, lineItems = [], state = {}, reason, error }) {
  return {
    mode,
    reason,
    error: error || null,
    addedLineItemId: normalizeLineItemId($root.attr("data-added-line-item-id")),
    addedProductId: toInt($root.attr("data-added-product-id")),
    lineItems,
    basketRecommendations: (state.basketRecommendations || []).map((recommendation) => ({
      basketProductId: recommendation.basketProductId || null,
      basketName: recommendation.basket?.name || null,
      requiredQty: recommendation.requiredQty ?? null,
      existingQty: recommendation.existingBasketQty ?? null,
      remainingQty: recommendation.remainingQty ?? null,
      cleanerNames: recommendation.cleanerNames || [],
      cleanerLineItemIds: recommendation.cleanerLineItemIds || [],
      cleanerProductIds: recommendation.cleanerProductIds || [],
    })),
    lidRecommendations: (state.lidRecommendations || []).map((recommendation) => ({
      lidGroupId: recommendation.lidGroupId || null,
      lidOptionProductIds: (recommendation.lidOptions || []).map((option) => option.entityId),
      requiredQty: recommendation.requiredQty ?? null,
      existingQty: recommendation.existingLidQty ?? null,
      remainingQty: recommendation.remainingQty ?? null,
      cleanerNames: recommendation.cleanerNames || [],
      cleanerLineItemIds: recommendation.cleanerLineItemIds || [],
      cleanerProductIds: recommendation.cleanerProductIds || [],
    })),
    showSolutionPrompt: Boolean(state.showSolutionPrompt),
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
  title.textContent = mode === "preview" ? "Exact upsell debug placeholder" : "Exact upsell debug section";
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

function getHeading(mode, hasMultipleAddOns) {
  if (mode === "cart") {
    return {
      title: hasMultipleAddOns ? "Recommended add-ons for your units" : "Recommended add-on for your unit",
      description:
        "Match baskets and lids to your cleaners, then review our solution guide before checkout.",
    };
  }

  return {
    title: "Complete your cleaning setup",
    description:
      "Add matched accessories now and review solution guidance to improve cleaning results.",
  };
}

function formatCleanerLabel(cleanerNames) {
  return cleanerNames.join(", ");
}

function createSection(title, description = "") {
  const section = document.createElement("section");
  const sectionTitle = document.createElement("h3");

  section.className = "exactBasketUpsell-section";
  sectionTitle.className = "exactBasketUpsell-sectionTitle";
  sectionTitle.textContent = title;
  section.appendChild(sectionTitle);

  if (description) {
    const sectionDescription = document.createElement("p");

    sectionDescription.className = "exactBasketUpsell-sectionDescription";
    sectionDescription.textContent = description;
    section.appendChild(sectionDescription);
  }

  return section;
}

function createProductUpsellCard({
  product,
  label,
  buttonText,
  onAddClick = null,
}) {
  const card = document.createElement("article");
  const imageWrap = document.createElement("a");
  const body = document.createElement("div");
  const labelElement = document.createElement("p");
  const title = document.createElement("h4");
  const titleLink = document.createElement("a");

  card.className = "exactBasketUpsell-card";
  imageWrap.className = "exactBasketUpsell-imageLink";
  imageWrap.href = product.path || "#";
  imageWrap.setAttribute("aria-label", product.name);
  body.className = "exactBasketUpsell-body";
  labelElement.className = "exactBasketUpsell-label";
  labelElement.textContent = label;
  title.className = "exactBasketUpsell-name";
  titleLink.href = product.path || "#";
  titleLink.textContent = product.name;

  if (product.imageUrl) {
    const image = document.createElement("img");

    image.className = "exactBasketUpsell-image";
    image.src = product.imageUrl;
    image.alt = product.imageAlt || product.name;
    image.loading = "lazy";
    imageWrap.appendChild(image);
  } else {
    const imagePlaceholder = document.createElement("div");

    imagePlaceholder.className = "exactBasketUpsell-image exactBasketUpsell-image--placeholder";
    imageWrap.appendChild(imagePlaceholder);
  }

  title.appendChild(titleLink);
  body.appendChild(labelElement);
  body.appendChild(title);

  if (onAddClick) {
    const button = document.createElement("button");

    button.className = "button button--primary button--small exactBasketUpsell-button";
    button.type = "button";
    button.textContent = buttonText;
    button.addEventListener("click", () => onAddClick(button));
    body.appendChild(button);
  }

  card.appendChild(imageWrap);
  card.appendChild(body);

  return card;
}

function createSolutionsPromptCard() {
  const card = document.createElement("article");
  const body = document.createElement("div");
  const title = document.createElement("h4");
  const description = document.createElement("p");
  const link = document.createElement("a");

  card.className = "exactBasketUpsell-card exactBasketUpsell-card--text";
  body.className = "exactBasketUpsell-body";
  title.className = "exactBasketUpsell-name";
  title.textContent = "Need cleaning chemistry guidance?";
  description.className = "exactBasketUpsell-description";
  description.textContent =
    "Use our solution quick reference table to match chemistry to your parts and contamination.";
  link.className = "button button--primary button--small exactBasketUpsell-button";
  link.href = SOLUTION_REFERENCE_URL;
  link.textContent = "View solution reference";

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(link);
  card.appendChild(body);

  return card;
}

function renderUpsell($root, mode, state, onAddClick) {
  const contentElement = $("[data-exact-basket-upsell-content]", $root)[0];
  const basketRecommendations = state.basketRecommendations || [];
  const lidRecommendations = state.lidRecommendations || [];
  const showSolutionPrompt = Boolean(state.showSolutionPrompt);
  const hasAnyUpsells =
    basketRecommendations.length > 0 || lidRecommendations.length > 0 || showSolutionPrompt;

  if (!contentElement || !hasAnyUpsells) {
    debugLog("No exact upsell recommendations to render", {
      mode,
      hasContentElement: Boolean(contentElement),
      basketCount: basketRecommendations.length,
      lidGroupCount: lidRecommendations.length,
      showSolutionPrompt,
    });

    if (contentElement && isDebugEnabled()) {
      renderDebugPlaceholder(
        $root,
        mode,
        createDebugSnapshot({
          $root,
          mode,
          state,
          reason: "no-recommendations",
        })
      );
    } else {
      hideUpsell($root);
    }

    return;
  }

  const fragment = document.createDocumentFragment();
  const headingWrap = document.createElement("div");
  const titleElement = document.createElement("h2");
  const descriptionElement = document.createElement("p");
  const { title, description } = getHeading(
    mode,
    basketRecommendations.length + lidRecommendations.length + (showSolutionPrompt ? 1 : 0) > 1
  );

  headingWrap.className = "exactBasketUpsell-heading";
  titleElement.className = "exactBasketUpsell-title";
  titleElement.textContent = title;
  descriptionElement.className = "exactBasketUpsell-description";
  descriptionElement.textContent = description;

  headingWrap.appendChild(titleElement);
  headingWrap.appendChild(descriptionElement);
  fragment.appendChild(headingWrap);

  if (basketRecommendations.length) {
    const basketSection = createSection("Matched basket");
    const basketList = document.createElement("div");

    basketList.className = "exactBasketUpsell-list";
    basketRecommendations.forEach((recommendation) => {
      const cleanerLabel = formatCleanerLabel(recommendation.cleanerNames);
      const card = createProductUpsellCard({
        product: recommendation.basket,
        label: cleanerLabel ? `Match to ${cleanerLabel}` : "Matched basket",
        buttonText: `Add ${recommendation.remainingQty} to cart`,
        onAddClick: (button) => {
          onAddClick(
            {
              productId: recommendation.basket.entityId,
              quantity: recommendation.remainingQty,
              recommendationType: "basket",
              recommendation,
            },
            button
          );
        },
      });

      basketList.appendChild(card);
    });
    basketSection.appendChild(basketList);
    fragment.appendChild(basketSection);
  }

  if (lidRecommendations.length) {
    const lidSection = createSection(
      "ST lid options",
      "Choose one lid style per unit. Standard and hinged lids both count toward coverage."
    );

    lidRecommendations.forEach((recommendation) => {
      const groupWrap = document.createElement("div");
      const groupTitle = document.createElement("p");
      const groupList = document.createElement("div");
      const cleanerLabel = formatCleanerLabel(recommendation.cleanerNames);

      groupWrap.className = "exactBasketUpsell-lidGroup";
      groupTitle.className = "exactBasketUpsell-groupLabel";
      groupTitle.textContent = cleanerLabel
        ? `Match to ${cleanerLabel} • Need ${recommendation.remainingQty}`
        : `Need ${recommendation.remainingQty}`;
      groupList.className = "exactBasketUpsell-list";
      groupWrap.appendChild(groupTitle);

      recommendation.lidOptions.forEach((lidOption) => {
        const card = createProductUpsellCard({
          product: lidOption,
          label: "Lid option",
          buttonText: `Add ${recommendation.remainingQty} to cart`,
          onAddClick: (button) => {
            onAddClick(
              {
                productId: lidOption.entityId,
                quantity: recommendation.remainingQty,
                recommendationType: "lid",
                recommendation,
              },
              button
            );
          },
        });

        groupList.appendChild(card);
      });

      groupWrap.appendChild(groupList);
      lidSection.appendChild(groupWrap);
    });

    fragment.appendChild(lidSection);
  }

  if (showSolutionPrompt) {
    const solutionSection = createSection("Cleaning solutions");
    const solutionList = document.createElement("div");

    solutionList.className = "exactBasketUpsell-list";
    solutionList.appendChild(createSolutionsPromptCard());
    solutionSection.appendChild(solutionList);
    fragment.appendChild(solutionSection);
  }

  contentElement.innerHTML = "";
  contentElement.appendChild(fragment);
  $root.removeAttr("hidden");
  debugLog("Rendered exact upsell", {
    mode,
    basketCount: basketRecommendations.length,
    lidGroupCount: lidRecommendations.length,
    showSolutionPrompt,
  });
}

function addItemToCart(productId, quantity) {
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
  transformUpsellState = (state) => state,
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
    debugLog("No line items found for exact upsell", { mode });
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
      debugLog("Skipping stale exact upsell request", { mode, requestId });
      return;
    }

    const state = transformUpsellState(buildUpsellState(lineItems), $root);

    renderUpsell($root, mode, state, async (action, button) => {
      const originalLabel = button.textContent;

      button.disabled = true;
      button.textContent = "Adding...";

      try {
        const response = await addItemToCart(action.productId, action.quantity);

        await Promise.resolve(onAddSuccess(response));
      } catch (error) {
        button.disabled = false;
        button.textContent = originalLabel;
        debugWarn("Failed to add exact upsell item", {
          mode,
          action,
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

    debugWarn("Failed to initialize exact upsell", {
      mode,
      error: error.message,
    });
  }
}

export function initPreviewBasketUpsell({ $container, onAddSuccess, onError }) {
  return initializeUpsell({
    $container,
    mode: "preview",
    transformUpsellState: (state, $root) => filterPreviewUpsellState(state, $root),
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
