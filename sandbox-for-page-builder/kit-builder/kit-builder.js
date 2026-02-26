(function initKitBuilder() {
  const DATA_URLS = [
    "./kit-builder-data.json",
    "/sandbox-for-page-builder/kit-builder/kit-builder-data.json",
  ];

  const PREFERRED_FAMILY = "Elma Lab Clean N10";

  const state = {
    raw: null,
    eligibleCleaners: [],
    filteredCleaners: [],
    minGallons: 0,
    selectedCleanerId: null,
    selectedFamily: null,
    selectedSolutionId: null,
    selectedAccessoryIds: new Set(),
    basketByCleanerId: new Map(),
  };

  const dom = {
    filterForm: document.getElementById("kb-filter-form"),
    minGallonsInput: document.getElementById("kb-min-gallons"),
    resultCount: document.getElementById("kb-result-count"),
    cleanerList: document.getElementById("kb-cleaner-list"),
    selectPrompt: document.getElementById("kb-select-prompt"),
    selectedCleanerWrap: document.getElementById("kb-selected-cleaner-wrap"),
    selectedCleaner: document.getElementById("kb-selected-cleaner"),
    basketWrap: document.getElementById("kb-basket-wrap"),
    basketCard: document.getElementById("kb-basket-card"),
    solutionWrap: document.getElementById("kb-solution-wrap"),
    solutionFamily: document.getElementById("kb-solution-family"),
    sizeOptions: document.getElementById("kb-size-options"),
    accessoryWrap: document.getElementById("kb-accessory-wrap"),
    accessoryList: document.getElementById("kb-accessory-list"),
    summaryWrap: document.getElementById("kb-summary-wrap"),
    summaryList: document.getElementById("kb-summary-list"),
    summaryTotal: document.getElementById("kb-summary-total"),
    addKitButton: document.getElementById("kb-add-kit"),
    status: document.getElementById("kb-status"),
  };

  if (!dom.filterForm || !dom.cleanerList || !dom.addKitButton) {
    return;
  }

  function normalizeSku(value) {
    return String(value || "")
      .trim()
      .replace(/\s+/g, " ")
      .toUpperCase();
  }

  function parseNumber(value) {
    if (value === null || value === undefined || value === "") return null;
    const number = Number.parseFloat(String(value));
    return Number.isFinite(number) ? number : null;
  }

  function money(value) {
    const safe = Number.isFinite(Number(value)) ? Number(value) : 0;
    return safe.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function productById(id) {
    if (!state.raw || !state.raw.productsById) return null;
    return state.raw.productsById[String(id)] || null;
  }

  function sizeLiters(solution) {
    const sizeL = parseNumber(solution.sizeL);
    if (Number.isFinite(sizeL)) return sizeL;
    const sizeGal = parseNumber(solution.sizeGal);
    if (Number.isFinite(sizeGal)) return sizeGal * 3.785;
    return Number.POSITIVE_INFINITY;
  }

  function sizeLabel(solution) {
    if (solution.sizeLabel) return solution.sizeLabel;
    const sizeL = parseNumber(solution.sizeL);
    if (Number.isFinite(sizeL)) return `${sizeL}L`;
    const sizeGal = parseNumber(solution.sizeGal);
    if (Number.isFinite(sizeGal)) return `${sizeGal} Gal`;
    return "Size not set";
  }

  function trackEvent(name, payload) {
    const eventPayload = Object.assign({ event: name }, payload || {});
    if (window.dataLayer && Array.isArray(window.dataLayer)) {
      window.dataLayer.push(eventPayload);
    }
    document.dispatchEvent(new CustomEvent(name, { detail: payload || {} }));
    try {
      console.info("[kit-builder]", name, payload || {});
    } catch (error) {
      // no-op
    }
  }

  function setStatus(message, level) {
    dom.status.textContent = message || "";
    if (message) {
      dom.status.setAttribute("data-level", level || "info");
    } else {
      dom.status.removeAttribute("data-level");
    }
  }

  function scoreBasket(cleaner, basket) {
    const cleanerSku = normalizeSku(cleaner.sku);
    const relatedSkus = Array.isArray(basket.aiRelatedCleanerSkus)
      ? basket.aiRelatedCleanerSkus.map(normalizeSku)
      : [];

    if (relatedSkus.includes(cleanerSku)) return 1;
    if (basket.aiElmasonicSize && cleaner.tankSize && basket.aiElmasonicSize === cleaner.tankSize) return 2;
    if (basket.tankSize && cleaner.tankSize && basket.tankSize === cleaner.tankSize) return 3;
    return Number.POSITIVE_INFINITY;
  }

  function findPrimaryBasket(cleaner) {
    const scored = [];
    for (const basket of state.raw.baskets) {
      const score = scoreBasket(cleaner, basket);
      if (!Number.isFinite(score)) continue;
      const inRelated = cleaner.relatedProductIds.includes(basket.id) ? 0 : 1;
      scored.push({ basket, score, inRelated });
    }

    scored.sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      if (a.inRelated !== b.inRelated) return a.inRelated - b.inRelated;
      return a.basket.id - b.basket.id;
    });

    return scored.length ? scored[0].basket : null;
  }

  function solutionFamilies() {
    return Array.isArray(state.raw.curatedSolutionFamilies) ? state.raw.curatedSolutionFamilies : [];
  }

  function solutionsForFamily(family) {
    return state.raw.solutions
      .filter((solution) => solution.productLine === family)
      .sort((a, b) => {
        const sizeCompare = sizeLiters(a) - sizeLiters(b);
        if (sizeCompare !== 0) return sizeCompare;
        return a.id - b.id;
      });
  }

  function availableFamiliesForCleaner() {
    return solutionFamilies().filter((family) => solutionsForFamily(family).length > 0);
  }

  function computeEligibleCleaners() {
    state.basketByCleanerId.clear();
    const families = availableFamiliesForCleaner();
    const eligible = [];

    for (const cleaner of state.raw.cleaners) {
      const basket = findPrimaryBasket(cleaner);
      if (!basket) continue;
      if (!families.length) continue;

      state.basketByCleanerId.set(cleaner.id, basket);
      eligible.push(cleaner);
    }

    eligible.sort((a, b) => {
      const volCompare = a.tankVolumeGal - b.tankVolumeGal;
      if (volCompare !== 0) return volCompare;
      return a.id - b.id;
    });

    state.eligibleCleaners = eligible;
  }

  function selectedCleaner() {
    return state.eligibleCleaners.find((cleaner) => cleaner.id === state.selectedCleanerId) || null;
  }

  function selectedBasket() {
    if (!state.selectedCleanerId) return null;
    return state.basketByCleanerId.get(state.selectedCleanerId) || null;
  }

  function selectedSolution() {
    return state.raw.solutions.find((solution) => solution.id === state.selectedSolutionId) || null;
  }

  function ensureSelectedFamilyAndSize() {
    const families = availableFamiliesForCleaner();
    if (!families.length) {
      state.selectedFamily = null;
      state.selectedSolutionId = null;
      return;
    }

    if (!state.selectedFamily || !families.includes(state.selectedFamily)) {
      state.selectedFamily = families.includes(PREFERRED_FAMILY) ? PREFERRED_FAMILY : families[0];
    }

    const sizes = solutionsForFamily(state.selectedFamily);
    if (!sizes.length) {
      state.selectedSolutionId = null;
      return;
    }

    const stillValid = sizes.some((solution) => solution.id === state.selectedSolutionId);
    if (!stillValid) {
      state.selectedSolutionId = sizes[0].id;
    }
  }

  function updateFilteredCleaners() {
    state.filteredCleaners = state.eligibleCleaners.filter((cleaner) => cleaner.tankVolumeGal >= state.minGallons);
    if (!state.filteredCleaners.some((cleaner) => cleaner.id === state.selectedCleanerId)) {
      state.selectedCleanerId = null;
      state.selectedFamily = null;
      state.selectedSolutionId = null;
      state.selectedAccessoryIds.clear();
    }
  }

  function cleanerCardHtml(cleaner, checked) {
    const inputId = `kb-cleaner-${cleaner.id}`;
    const selected = checked ? " checked" : "";
    return `
      <div class="kb-cleaner-item">
        <input type="radio" name="kb-cleaner" id="${inputId}" value="${cleaner.id}"${selected}>
        <label for="${inputId}">
          <strong>${cleaner.name}</strong>
          <span>${cleaner.tankVolumeGal} gal | SKU ${cleaner.sku || "n/a"}</span>
        </label>
      </div>
    `;
  }

  function renderCleanerList() {
    if (!state.filteredCleaners.length) {
      dom.cleanerList.innerHTML = '<p class="kb-empty">No tanks found for this minimum gallons value.</p>';
      dom.resultCount.textContent = "0 compatible tank options";
      return;
    }

    dom.resultCount.textContent = `${state.filteredCleaners.length} compatible tank option${state.filteredCleaners.length === 1 ? "" : "s"}`;
    dom.cleanerList.innerHTML = state.filteredCleaners
      .map((cleaner) => cleanerCardHtml(cleaner, cleaner.id === state.selectedCleanerId))
      .join("");
  }

  function renderSelectedCleaner(cleaner) {
    dom.selectedCleaner.innerHTML = `
      <strong>${cleaner.name}</strong>
      <p class="kb-item-meta">Tank volume: ${cleaner.tankVolumeGal} gal</p>
      <p class="kb-item-meta">SKU: ${cleaner.sku || "n/a"}</p>
      <p class="kb-item-meta"><a href="${cleaner.url}" target="_blank" rel="noopener">View product page</a></p>
    `;
  }

  function renderBasketCard(basket) {
    dom.basketCard.innerHTML = `
      <strong>${basket.name}</strong>
      <p class="kb-item-meta">SKU: ${basket.sku || "n/a"}</p>
      <p class="kb-item-meta">Estimated price: ${money(basket.price)}</p>
      <p class="kb-item-meta"><a href="${basket.url}" target="_blank" rel="noopener">View basket page</a></p>
    `;
  }

  function renderFamilySelector() {
    const families = availableFamiliesForCleaner();
    dom.solutionFamily.innerHTML = families
      .map((family) => {
        const selected = family === state.selectedFamily ? " selected" : "";
        return `<option value="${family}"${selected}>${family}</option>`;
      })
      .join("");
  }

  function renderSizeRadios() {
    const sizes = solutionsForFamily(state.selectedFamily);
    if (!sizes.length) {
      dom.sizeOptions.innerHTML = '<p class="kb-empty">No package sizes available for this solution family.</p>';
      return;
    }

    dom.sizeOptions.innerHTML = sizes
      .map((solution) => {
        const id = `kb-solution-size-${solution.id}`;
        const checked = solution.id === state.selectedSolutionId ? " checked" : "";
        return `
          <div>
            <input type="radio" name="kb-solution-size" id="${id}" value="${solution.id}"${checked}>
            <label for="${id}">
              <span>${sizeLabel(solution)}</span>
              <span>${money(solution.price)}</span>
            </label>
          </div>
        `;
      })
      .join("");
  }

  function availableAccessories(cleaner, basket, solution) {
    const blocked = new Set([basket.id, solution.id]);
    const seen = new Set();
    const accessoryIds = [];

    for (const productId of cleaner.relatedProductIds) {
      if (blocked.has(productId)) continue;
      if (seen.has(productId)) continue;
      const product = productById(productId);
      if (!product) continue;
      seen.add(productId);
      accessoryIds.push(productId);
    }

    return accessoryIds;
  }

  function renderAccessories(cleaner, basket, solution) {
    const accessoryIds = availableAccessories(cleaner, basket, solution);

    for (const id of Array.from(state.selectedAccessoryIds)) {
      if (!accessoryIds.includes(id)) {
        state.selectedAccessoryIds.delete(id);
      }
    }

    if (!accessoryIds.length) {
      dom.accessoryList.innerHTML = '<p class="kb-empty">No optional accessories on this cleaner profile.</p>';
      return;
    }

    dom.accessoryList.innerHTML = accessoryIds
      .map((productId) => {
        const product = productById(productId);
        const inputId = `kb-accessory-${productId}`;
        const checked = state.selectedAccessoryIds.has(productId) ? " checked" : "";
        return `
          <div>
            <input type="checkbox" id="${inputId}" value="${productId}"${checked}>
            <label for="${inputId}">
              <span>${product.name}</span>
              <span>${money(product.price)}</span>
            </label>
          </div>
        `;
      })
      .join("");
  }

  function selectedLineItems() {
    const cleaner = selectedCleaner();
    const basket = selectedBasket();
    const solution = selectedSolution();
    if (!cleaner || !basket || !solution) return [];

    const orderedIds = [cleaner.id, basket.id, solution.id, ...Array.from(state.selectedAccessoryIds)];
    const seen = new Set();
    const uniqueIds = [];
    for (const productId of orderedIds) {
      if (seen.has(productId)) continue;
      seen.add(productId);
      uniqueIds.push(productId);
    }

    return uniqueIds;
  }

  function renderSummary() {
    const cleaner = selectedCleaner();
    const basket = selectedBasket();
    const solution = selectedSolution();
    if (!cleaner || !basket || !solution) {
      dom.summaryList.innerHTML = "";
      dom.summaryTotal.textContent = money(0);
      return;
    }

    const ids = selectedLineItems();
    let total = 0;
    const rows = [];
    for (const productId of ids) {
      const product = productById(productId);
      if (!product) continue;
      total += Number(product.price || 0);
      rows.push(`<li><span>${product.name}</span><span>${money(product.price)}</span></li>`);
    }

    dom.summaryList.innerHTML = rows.join("");
    dom.summaryTotal.textContent = money(total);
  }

  function renderKitConfiguration() {
    const cleaner = selectedCleaner();
    const basket = selectedBasket();

    if (!cleaner || !basket) {
      dom.selectPrompt.hidden = false;
      dom.selectedCleanerWrap.hidden = true;
      dom.basketWrap.hidden = true;
      dom.solutionWrap.hidden = true;
      dom.accessoryWrap.hidden = true;
      dom.summaryWrap.hidden = true;
      return;
    }

    ensureSelectedFamilyAndSize();
    const solution = selectedSolution();
    if (!solution) {
      setStatus("No solution sizes are available for the selected family.", "error");
      return;
    }

    dom.selectPrompt.hidden = true;
    dom.selectedCleanerWrap.hidden = false;
    dom.basketWrap.hidden = false;
    dom.solutionWrap.hidden = false;
    dom.accessoryWrap.hidden = false;
    dom.summaryWrap.hidden = false;

    renderSelectedCleaner(cleaner);
    renderBasketCard(basket);
    renderFamilySelector();
    renderSizeRadios();
    renderAccessories(cleaner, basket, solution);
    renderSummary();
  }

  function renderAll() {
    renderCleanerList();
    renderKitConfiguration();
  }

  function validationError() {
    if (!selectedCleaner()) return "Select a cleaner before adding the kit to cart.";
    if (!selectedBasket()) return "A compatible basket could not be matched.";
    if (!selectedSolution()) return "Select a cleaning solution size before adding the kit.";
    return "";
  }

  async function addKitToCart() {
    const error = validationError();
    if (error) {
      setStatus(error, "error");
      return;
    }

    const ids = selectedLineItems();
    const lineItems = ids.map((productId) => ({ productId, quantity: 1 }));

    trackEvent("kit_builder_add_kit_click", {
      cleaner_id: state.selectedCleanerId,
      basket_id: selectedBasket().id,
      solution_id: state.selectedSolutionId,
      accessory_count: state.selectedAccessoryIds.size,
    });

    dom.addKitButton.disabled = true;
    setStatus("Adding kit to cart...", "info");

    try {
      const response = await fetch("/api/storefront/carts", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ lineItems }),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || "Unable to create cart with selected kit items.");
      }

      setStatus("Kit added. Redirecting to cart...", "success");
      setTimeout(() => {
        window.location.href = "/cart.php";
      }, 400);
    } catch (err) {
      setStatus(`Add-to-cart failed: ${err.message}`, "error");
    } finally {
      dom.addKitButton.disabled = false;
    }
  }

  function bindEvents() {
    dom.filterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const minGallons = parseNumber(dom.minGallonsInput.value);
      state.minGallons = Number.isFinite(minGallons) ? Math.max(0, minGallons) : 0;
      updateFilteredCleaners();
      renderAll();
      trackEvent("kit_builder_filter_change", { minimum_gallons: state.minGallons });
      trackEvent("kit_builder_results_shown", { result_count: state.filteredCleaners.length });
      setStatus("", "");
    });

    dom.cleanerList.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.name !== "kb-cleaner") return;
      const cleanerId = Number.parseInt(target.value, 10);
      if (!Number.isInteger(cleanerId)) return;

      state.selectedCleanerId = cleanerId;
      state.selectedAccessoryIds.clear();
      state.selectedFamily = null;
      state.selectedSolutionId = null;
      ensureSelectedFamilyAndSize();
      renderAll();
      trackEvent("kit_builder_cleaner_selected", { cleaner_id: cleanerId });
      setStatus("", "");
    });

    dom.solutionFamily.addEventListener("change", () => {
      state.selectedFamily = dom.solutionFamily.value || null;
      const sizes = solutionsForFamily(state.selectedFamily);
      state.selectedSolutionId = sizes.length ? sizes[0].id : null;
      renderKitConfiguration();
      trackEvent("kit_builder_solution_family_selected", { family: state.selectedFamily });
      setStatus("", "");
    });

    dom.sizeOptions.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.name !== "kb-solution-size") return;
      const solutionId = Number.parseInt(target.value, 10);
      if (!Number.isInteger(solutionId)) return;
      state.selectedSolutionId = solutionId;
      renderKitConfiguration();
      trackEvent("kit_builder_solution_size_selected", { solution_id: solutionId });
      setStatus("", "");
    });

    dom.accessoryList.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.type !== "checkbox") return;
      const accessoryId = Number.parseInt(target.value, 10);
      if (!Number.isInteger(accessoryId)) return;

      if (target.checked) {
        state.selectedAccessoryIds.add(accessoryId);
      } else {
        state.selectedAccessoryIds.delete(accessoryId);
      }
      renderSummary();
      setStatus("", "");
    });

    dom.addKitButton.addEventListener("click", (event) => {
      event.preventDefault();
      addKitToCart();
    });
  }

  function runSanityChecks() {
    const expectedByCleanerId = new Map([
      [412, 409],
      [416, 130],
      [411, 135],
      [491, 137],
      [413, 138],
    ]);

    const warnings = [];
    for (const [cleanerId, expectedBasketId] of expectedByCleanerId.entries()) {
      const cleaner = state.raw.cleaners.find((item) => item.id === cleanerId);
      if (!cleaner) {
        warnings.push(`Cleaner ${cleanerId} missing in data set.`);
        continue;
      }
      const basket = findPrimaryBasket(cleaner);
      if (!basket) {
        warnings.push(`Cleaner ${cleanerId} has no matched basket.`);
        continue;
      }
      if (basket.id !== expectedBasketId) {
        warnings.push(`Cleaner ${cleanerId} expected basket ${expectedBasketId}, got ${basket.id}.`);
      }
    }

    if (warnings.length) {
      console.warn("[kit-builder] Data sanity check warnings:", warnings);
    }
  }

  async function loadData() {
    const errors = [];
    for (const url of DATA_URLS) {
      try {
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) {
          errors.push(`HTTP ${response.status} for ${url}`);
          continue;
        }
        return await response.json();
      } catch (error) {
        errors.push(`${url}: ${error.message}`);
      }
    }
    throw new Error(`Unable to load data file. ${errors.join(" | ")}`);
  }

  function bootstrap(rawData) {
    state.raw = rawData;
    computeEligibleCleaners();
    updateFilteredCleaners();
    renderAll();
    bindEvents();
    runSanityChecks();

    trackEvent("kit_builder_view", {
      eligible_cleaner_count: state.eligibleCleaners.length,
      solution_count: state.raw.solutions.length,
      basket_count: state.raw.baskets.length,
    });
    trackEvent("kit_builder_results_shown", { result_count: state.filteredCleaners.length });
  }

  loadData()
    .then(bootstrap)
    .catch((error) => {
      dom.cleanerList.innerHTML = `<p class="kb-empty">Data load failed: ${error.message}</p>`;
      setStatus("Kit Builder failed to initialize.", "error");
    });
})();
