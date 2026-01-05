// Mutate incoming Stencil context before any page code uses it.
// Supports configurable replacements via:
// - window.__TITLE_REPLACE__ = { find: /regex|"string"/, replace: "string" }
// - context.themeSettings.titleReplaceFind / titleReplaceReplace (strings)

function getReplaceConfig(context) {
  // Prefer explicit global config
  const g = typeof window !== "undefined" ? window.__TITLE_REPLACE__ : null;
  if (g && (g.find || g.regex) && typeof g.replace === "string") {
    const find = g.find || g.regex;
    const matcher = typeof find === "string" ? new RegExp(find, "g") : find;
    return { matcher, replace: g.replace };
  }

  // Fallback to theme settings if present (simple string match)
  const ts = context && context.themeSettings;
  if (ts && ts.titleReplaceFind && ts.titleReplaceReplace) {
    return {
      matcher: new RegExp(ts.titleReplaceFind, "g"),
      replace: String(ts.titleReplaceReplace),
    };
  }

  return null;
}

function applyReplace(str, cfg) {
  if (!str || !cfg) return str;
  try {
    return String(str).replace(cfg.matcher, cfg.replace);
  } catch (_) {
    return str;
  }
}

export default function transformContext(context) {
  const cfg = getReplaceConfig(context);
  if (!cfg) return context;

  if (context.page_title) {
    context.page_title = applyReplace(context.page_title, cfg);
  }
  if (context.product && context.product.title) {
    context.product.title = applyReplace(context.product.title, cfg);
  }
  return context;
}
