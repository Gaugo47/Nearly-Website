// These settings are public and embedded in the exported site.
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://gaugo47.github.io/Nearly-Website").replace(/\/$/, "");
export function sitePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) throw new Error("Expected a local site path");
  const [pathname, fragment] = path.split("#", 2);
  const normalized = pathname === "/" || /\.[a-z0-9]+$/i.test(pathname) ? pathname : `${pathname.replace(/\/$/, "")}/`;
  return `${basePath}${normalized}${fragment === undefined ? "" : `#${fragment}`}`;
}
export function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "/" : path}`;
}
const configuredEndpoint = process.env.NEXT_PUBLIC_WAITLIST_API_URL || "";
function publicEndpoint(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash ? url.href : "";
  } catch { return ""; }
}
export const waitlistEndpoint = publicEndpoint(configuredEndpoint);
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
export const waitlistReady = Boolean(waitlistEndpoint && turnstileSiteKey);

// Public store listings. Empty until each store is open to everyone: the
// invite page then says the app is coming instead of linking to nowhere.
// Google Play is live since December 2026, so its listing is the default.
function storeUrl(value: string, host: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === host ? url.href : "";
  } catch { return ""; }
}
export const appStoreUrl = storeUrl(process.env.NEXT_PUBLIC_APP_STORE_URL || "", "apps.apple.com");
export const playStoreUrl = storeUrl(process.env.NEXT_PUBLIC_PLAY_STORE_URL || "https://play.google.com/store/apps/details?id=com.nearlyapp.nearlyapp", "play.google.com");

// Public beacon token, not a Cloudflare API key. Missing/invalid means disabled.
const configuredAnalyticsToken = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN || "";
export const analyticsToken = /^[a-f0-9]{32}$/i.test(configuredAnalyticsToken) ? configuredAnalyticsToken : "";
