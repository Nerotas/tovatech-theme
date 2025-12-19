export default function applyTitleSuffix() {
  if (typeof document === "undefined") return;
  try {
    const suffix = " | Tovatech";
    const current = (document.title || "").trim();
    if (current && !current.endsWith(suffix)) {
      document.title = current + suffix;
    }
  } catch (e) {
    // no-op
  }
}
