const { apiRequest } = require("../bc-service");
const {
  OPTION_DISPLAY_NAME,
  REGION_US,
  REGION_CANADA,
  QUOTE_LABEL,
  NOT_PURCHASABLE_NOTE,
  toFiniteNumber,
  normalizeText,
  normalizeNameWithoutUsSuffix,
  findCertificationOption,
  findOptionValueByLabel,
  hasOptionValue,
  buildOptionValuesWithRegion,
  getProductById,
} = require("./solxp-country-variant-utils");

function sameNumber(a, b) {
  return Math.abs(Number(a || 0) - Number(b || 0)) < 0.0001;
}

function pushAction(actions, action, detail = {}) {
  actions.push({ action, ...detail });
}

async function ensureParentDefaults(product, { apply, actions }) {
  const patch = {};
  const nextName = normalizeNameWithoutUsSuffix(product && product.name);

  if (normalizeText(nextName) && normalizeText(nextName) !== normalizeText(product && product.name)) {
    patch.name = nextName;
  }
  if (product && product.is_visible !== true) {
    patch.is_visible = true;
  }
  if (normalizeText(product && product.availability) !== "disabled") {
    patch.availability = "disabled";
  }
  if (normalizeText(product && product.availability_description) !== NOT_PURCHASABLE_NOTE) {
    patch.availability_description = NOT_PURCHASABLE_NOTE;
  }
  if (product && product.is_price_hidden !== true) {
    patch.is_price_hidden = true;
  }
  if (normalizeText(product && product.price_hidden_label) !== QUOTE_LABEL) {
    patch.price_hidden_label = QUOTE_LABEL;
  }

  if (!Object.keys(patch).length) {
    pushAction(actions, "parent_defaults_ok", {
      product_id: product.id,
      sku: product.sku,
    });
    return product;
  }

  if (!apply) {
    pushAction(actions, "would_update_parent_defaults", {
      product_id: product.id,
      sku: product.sku,
      patch,
    });
    return product;
  }

  await apiRequest("PUT", `/v3/catalog/products/${product.id}`, patch);
  pushAction(actions, "updated_parent_defaults", {
    product_id: product.id,
    sku: product.sku,
    patch,
  });
  return getProductById(product.id, "variants,options");
}

function dryRunPseudoOption(product) {
  const existing = findCertificationOption(product && product.options);
  if (existing) {
    return {
      option: existing,
      usValue: findOptionValueByLabel(existing, REGION_US) || {
        id: -11,
        label: REGION_US,
        option_id: Number(existing.id),
      },
      caValue: findOptionValueByLabel(existing, REGION_CANADA) || {
        id: -12,
        label: REGION_CANADA,
        option_id: Number(existing.id),
      },
    };
  }

  const option = {
    id: -1,
    display_name: OPTION_DISPLAY_NAME,
    name: OPTION_DISPLAY_NAME,
    option_values: [
      { id: -11, label: REGION_US, option_id: -1 },
      { id: -12, label: REGION_CANADA, option_id: -1 },
    ],
  };
  return { option, usValue: option.option_values[0], caValue: option.option_values[1] };
}

async function ensureCertificationOption(product, { apply, actions }) {
  if (!apply) {
    const dry = dryRunPseudoOption(product);
    const existing = findCertificationOption(product && product.options);
    const existingUsValue = existing ? findOptionValueByLabel(existing, REGION_US) : null;
    const existingCaValue = existing ? findOptionValueByLabel(existing, REGION_CANADA) : null;
    if (!existing) {
      pushAction(actions, "would_create_option", {
        product_id: product.id,
        sku: product.sku,
        option_display_name: OPTION_DISPLAY_NAME,
      });
    }
    if (!existingUsValue) {
      pushAction(actions, "would_create_option_value", {
        product_id: product.id,
        sku: product.sku,
        option_display_name: OPTION_DISPLAY_NAME,
        label: REGION_US,
      });
    }
    if (!existingCaValue) {
      pushAction(actions, "would_create_option_value", {
        product_id: product.id,
        sku: product.sku,
        option_display_name: OPTION_DISPLAY_NAME,
        label: REGION_CANADA,
      });
    }
    return {
      product,
      option: dry.option,
      usValue: dry.usValue,
      caValue: dry.caValue,
    };
  }

  let refreshed = product;
  let option = findCertificationOption(refreshed && refreshed.options);

  if (!option) {
    await apiRequest("POST", `/v3/catalog/products/${refreshed.id}/options`, {
      name: OPTION_DISPLAY_NAME,
      display_name: OPTION_DISPLAY_NAME,
      type: "radio_buttons",
      option_values: [
        { label: REGION_US, sort_order: 0, is_default: true },
        { label: REGION_CANADA, sort_order: 1 },
      ],
    });
    pushAction(actions, "created_option", {
      product_id: refreshed.id,
      sku: refreshed.sku,
      option_display_name: OPTION_DISPLAY_NAME,
    });
    refreshed = await getProductById(refreshed.id, "variants,options");
    option = findCertificationOption(refreshed && refreshed.options);
  }

  if (!option) {
    throw new Error(`Unable to resolve ${OPTION_DISPLAY_NAME} option on product ${refreshed.id}.`);
  }

  let usValue = findOptionValueByLabel(option, REGION_US);
  let caValue = findOptionValueByLabel(option, REGION_CANADA);

  if (!usValue) {
    await apiRequest("POST", `/v3/catalog/products/${refreshed.id}/options/${option.id}/values`, {
      label: REGION_US,
      sort_order: 0,
      is_default: true,
    });
    pushAction(actions, "created_option_value", {
      product_id: refreshed.id,
      sku: refreshed.sku,
      option_id: option.id,
      label: REGION_US,
    });
    refreshed = await getProductById(refreshed.id, "variants,options");
    option = findCertificationOption(refreshed && refreshed.options);
    usValue = findOptionValueByLabel(option, REGION_US);
  }

  if (!caValue) {
    await apiRequest("POST", `/v3/catalog/products/${refreshed.id}/options/${option.id}/values`, {
      label: REGION_CANADA,
      sort_order: 1,
    });
    pushAction(actions, "created_option_value", {
      product_id: refreshed.id,
      sku: refreshed.sku,
      option_id: option.id,
      label: REGION_CANADA,
    });
    refreshed = await getProductById(refreshed.id, "variants,options");
    option = findCertificationOption(refreshed && refreshed.options);
    caValue = findOptionValueByLabel(option, REGION_CANADA);
  }

  if (!usValue || !caValue) {
    throw new Error(`Unable to resolve ${OPTION_DISPLAY_NAME} values on product ${refreshed.id}.`);
  }

  pushAction(actions, "option_ready", {
    product_id: refreshed.id,
    sku: refreshed.sku,
    option_id: option.id,
    us_value_id: usValue.id,
    ca_value_id: caValue.id,
  });

  return {
    product: refreshed,
    option,
    usValue,
    caValue,
  };
}

async function ensureRegionVariant(
  product,
  option,
  regionValue,
  desired,
  { apply, actions, tag, allowParentFallback }
) {
  const variants = Array.isArray(product && product.variants) ? product.variants : [];
  const desiredSku = normalizeText(desired && desired.sku);
  const desiredPrice = toFiniteNumber(desired && desired.price, 0);
  const quoteOnly = desired && Object.prototype.hasOwnProperty.call(desired, "quote_only")
    ? Boolean(desired.quote_only)
    : true;
  const kind = tag || "variant";
  const parentSku = normalizeText(product && product.sku);
  const allowFallback = Boolean(allowParentFallback);

  if (!desiredSku) {
    throw new Error(`Missing SKU for ${kind} variant ensure.`);
  }

  const existing = variants.find((v) => normalizeText(v && v.sku) === desiredSku);

  if (!existing) {
    if (allowFallback && normalizeText(parentSku).toUpperCase() === normalizeText(desiredSku).toUpperCase()) {
      pushAction(actions, "parent_default_region_ok", {
        product_id: product.id,
        parent_sku: product.sku,
        tag: kind,
        sku: desiredSku,
      });
      return product;
    }

    const payload = {
      sku: desiredSku,
      price: desiredPrice,
      option_values: [
        {
          option_id: Number(option.id),
          id: Number(regionValue.id),
        },
      ],
      purchasing_disabled: quoteOnly,
      purchasing_disabled_message: quoteOnly ? QUOTE_LABEL : "",
    };

    if (!apply) {
      pushAction(actions, "would_create_variant", {
        product_id: product.id,
        parent_sku: product.sku,
        tag: kind,
        payload,
      });
      return product;
    }

    await apiRequest("POST", `/v3/catalog/products/${product.id}/variants`, payload);
    pushAction(actions, "created_variant", {
      product_id: product.id,
      parent_sku: product.sku,
      tag: kind,
      sku: desiredSku,
    });
    return getProductById(product.id, "variants,options");
  }

  const patch = {};
  if (!sameNumber(existing.price, desiredPrice)) {
    patch.price = desiredPrice;
  }
  if (quoteOnly && existing.purchasing_disabled !== true) {
    patch.purchasing_disabled = true;
  }
  if (quoteOnly && normalizeText(existing.purchasing_disabled_message) !== QUOTE_LABEL) {
    patch.purchasing_disabled_message = QUOTE_LABEL;
  }
  if (!hasOptionValue(existing, option.id, regionValue.id)) {
    patch.option_values = buildOptionValuesWithRegion(existing, option, regionValue);
  }

  if (!Object.keys(patch).length) {
    pushAction(actions, "variant_ok", {
      product_id: product.id,
      parent_sku: product.sku,
      tag: kind,
      sku: desiredSku,
      variant_id: existing.id,
    });
    return product;
  }

  if (!apply) {
    pushAction(actions, "would_update_variant", {
      product_id: product.id,
      parent_sku: product.sku,
      tag: kind,
      sku: desiredSku,
      variant_id: existing.id,
      patch,
    });
    return product;
  }

  await apiRequest("PUT", `/v3/catalog/products/${product.id}/variants/${existing.id}`, patch);
  pushAction(actions, "updated_variant", {
    product_id: product.id,
    parent_sku: product.sku,
    tag: kind,
    sku: desiredSku,
    variant_id: existing.id,
    patch,
  });
  return getProductById(product.id, "variants,options");
}

module.exports = {
  ensureParentDefaults,
  ensureCertificationOption,
  ensureRegionVariant,
};
