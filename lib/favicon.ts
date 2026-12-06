export type FaviconTheme = "light" | "dark";
export type FaviconRoute = "home" | "reading" | "bookmarks" | "uses";
export type DaylightPhase = "dawn" | "day" | "dusk" | "night";
export type FaviconOverlay = "none" | "command" | "copied" | "inactive";

export interface FaviconRenderOptions {
  theme: FaviconTheme;
  route?: FaviconRoute;
  daylight?: DaylightPhase;
  overlay?: FaviconOverlay;
  opticalSize?: "tab" | "app";
}

// Authentic Bricolage Grotesque Bold (weight 700) lowercase "d" outline.
// Raw glyph bounding box: x=[3.80, 57.20] (w=53.4), y=[-71.50, 1.40] (h=72.9).
export const BRICOLAGE_D_PATH =
  "M25.70 1.40 Q19.10 1.40 14.15 -2.00 Q9.20 -5.40 6.50 -11.60 Q3.80 -17.80 3.80 -26.30 Q3.80 -34.30 6.20 -40.50 Q8.60 -46.70 13.30 -50.20 Q18.00 -53.70 25.00 -53.70 Q30.10 -53.70 33.60 -51.80 Q37.10 -49.90 39.35 -46.25 Q41.60 -42.60 42.90 -37.50 L45.20 -37.50 Q44.50 -40.70 43.95 -43.75 Q43.40 -46.80 43.10 -49.60 Q42.80 -52.40 42.80 -54.50 L42.80 -71.50 L57.20 -71.50 L57.20 -25.80 L57.20 -0.00 L45.20 -0.00 L45.20 -15.20 L43.20 -15.20 Q42.10 -9.60 39.80 -5.90 Q37.50 -2.20 33.95 -0.40 Q30.40 1.40 25.70 1.40 Z M30.50 -10.40 Q33.80 -10.40 36.10 -11.80 Q38.40 -13.20 39.90 -15.45 Q41.40 -17.70 42.10 -20.35 Q42.80 -23.00 42.80 -25.30 L42.80 -27.20 Q42.80 -29.10 42.25 -31.15 Q41.70 -33.20 40.70 -35.20 Q39.70 -37.20 38.20 -38.75 Q36.70 -40.30 34.70 -41.20 Q32.70 -42.10 30.30 -42.10 Q26.70 -42.10 24.20 -40.10 Q21.70 -38.10 20.30 -34.55 Q18.90 -31.00 18.90 -26.30 Q18.90 -21.50 20.35 -17.90 Q21.80 -14.30 24.40 -12.35 Q27.00 -10.40 30.50 -10.40 Z";

export const SQUIRCLE_PATH =
  "M0 32C0 6.5 6.5 0 32 0H68C93.5 0 100 6.5 100 32V68C100 93.5 93.5 100 68 100H32C6.5 100 0 93.5 0 68V32Z";

export const APP_INNER_SQUIRCLE_PATH =
  "M3 32.5C3 8.8 8.8 3 32.5 3H67.5C91.2 3 97 8.8 97 32.5V67.5C97 91.2 91.2 97 67.5 97H32.5C8.8 97 3 91.2 3 67.5V32.5Z";

export function getEldoretDaylightPhase(date: Date = new Date()): DaylightPhase {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMinutes = hour * 60 + minute;

  if (totalMinutes >= 330 && totalMinutes < 510) return "dawn"; // 05:30 - 08:30
  if (totalMinutes >= 510 && totalMinutes < 1050) return "day"; // 08:30 - 17:30
  if (totalMinutes >= 1050 && totalMinutes < 1170) return "dusk"; // 17:30 - 19:30
  return "night"; // 19:30 - 05:30
}

export function getRouteKind(pathname: string): FaviconRoute {
  if (pathname.startsWith("/reading")) return "reading";
  if (pathname.startsWith("/bookmarks")) return "bookmarks";
  if (pathname.startsWith("/uses")) return "uses";
  return "home";
}

// High-contrast palette:
// - Light mode site/chrome: Ink squircle (#121210), Paper letter (#faf9f6), bright accent
// - Dark mode site/chrome: Paper squircle (#faf9f6), Ink letter (#121210), deep accent
function getAccentColor(
  theme: FaviconTheme,
  daylight: DaylightPhase,
  overlay: FaviconOverlay,
): string {
  const isLightTheme = theme === "light";

  if (overlay === "inactive") {
    return isLightTheme ? "#78716c" : "#a8a29e";
  }
  if (overlay === "copied" || overlay === "command") {
    return isLightTheme ? "#2dd4bf" : "#115e59";
  }

  switch (daylight) {
    case "dawn":
      return isLightTheme ? "#fbbf24" : "#b45309";
    case "dusk":
      return isLightTheme ? "#fb923c" : "#c2410c";
    case "night":
      return isLightTheme ? "#5eead4" : "#0f766e";
    case "day":
    default:
      return isLightTheme ? "#2dd4bf" : "#115e59";
  }
}

function renderAccentMark(
  route: FaviconRoute,
  daylight: DaylightPhase,
  overlay: FaviconOverlay,
  accent: string,
  bg: string,
  opticalSize: "tab" | "app",
): string {
  const cx = opticalSize === "app" ? 73.5 : 75;
  const cy = opticalSize === "app" ? 68.5 : 71.5;

  if (overlay === "copied") {
    return `<path d="M${cx - 8.5} ${cy + 0.5}L${cx - 2.5} ${cy + 6.5}L${cx + 9} ${cy - 6.5}" fill="none" stroke="${accent}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  if (overlay === "command") {
    const scale = opticalSize === "app" ? 0.96 : 1.1;
    const cmdCx = opticalSize === "app" ? 74.5 : 75.5;
    const cmdCy = opticalSize === "app" ? 67.5 : 69;
    const tx = (cmdCx - 12 * scale).toFixed(2);
    const ty = (cmdCy - 12 * scale).toFixed(2);
    return `<g transform="translate(${tx} ${ty}) scale(${scale})" fill="none" stroke="${accent}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V9Z"/></g>`;
  }

  if (route === "reading") {
    // Open book / shelf spine mark
    return `<rect x="${cx - 7.5}" y="${cy - 9.5}" width="6.2" height="17" rx="2" fill="${accent}"/><rect x="${cx + 1.3}" y="${cy - 9.5}" width="6.2" height="17" rx="2" fill="${accent}" opacity="0.72"/>`;
  }

  if (route === "bookmarks") {
    // Crisp bookmark ribbon pennant
    return `<path d="M${cx - 7.2} ${cy - 10}H${cx + 7.2}V${cy + 9}L${cx} ${cy + 3.2}L${cx - 7.2} ${cy + 9}Z" fill="${accent}"/>`;
  }

  if (route === "uses") {
    // Terminal prompt underscore
    return `<rect x="${cx - 8.5}" y="${cy + 1}" width="17" height="6.8" rx="2.4" fill="${accent}"/>`;
  }

  // Home route: live Eldoret daylight dot (subtle crescent at night)
  if (daylight === "night" && overlay === "none") {
    return `<circle cx="${cx}" cy="${cy}" r="8.6" fill="${accent}"/><circle cx="${cx + 3.6}" cy="${cy - 2.6}" r="6.4" fill="${bg}"/>`;
  }

  const r = opticalSize === "app" ? 8.2 : 8.8;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${accent}"/>`;
}

export function buildFaviconSvg({
  theme,
  route = "home",
  daylight = "day",
  overlay = "none",
  opticalSize = "tab",
}: FaviconRenderOptions): string {
  const isLightTheme = theme === "light";
  const bg = isLightTheme ? "#121210" : "#faf9f6";
  const fg = isLightTheme ? "#faf9f6" : "#121210";
  const accent = getAccentColor(theme, daylight, overlay);

  const dTransform =
    opticalSize === "app"
      ? "translate(16.5 76) scale(0.75)"
      : "translate(13.5 79.5) scale(0.84)";

  const appDetails =
    opticalSize === "app"
      ? `<defs><linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${isLightTheme ? "#ffffff" : "#121210"}" stop-opacity="${isLightTheme ? "0.09" : "0.03"}"/><stop offset="55%" stop-color="${isLightTheme ? "#ffffff" : "#121210"}" stop-opacity="0"/></linearGradient></defs><path d="${SQUIRCLE_PATH}" fill="url(#sheen)"/><path d="${APP_INNER_SQUIRCLE_PATH}" fill="none" stroke="${fg}" stroke-opacity="0.14" stroke-width="1.4"/>`
      : "";

  const accentMark = renderAccentMark(
    route,
    daylight,
    overlay,
    accent,
    bg,
    opticalSize,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path d="${SQUIRCLE_PATH}" fill="${bg}"/>${appDetails}<path d="${BRICOLAGE_D_PATH}" transform="${dTransform}" fill="${fg}"/>${accentMark}</svg>`;
}

export function buildStaticMediaFaviconSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none"><style>.bg{fill:#121210}.fg{fill:#faf9f6}.dot{fill:#2dd4bf}@media (prefers-color-scheme:dark){.bg{fill:#faf9f6}.fg{fill:#121210}.dot{fill:#115e59}}</style><path d="${SQUIRCLE_PATH}" class="bg"/><path d="${BRICOLAGE_D_PATH}" transform="translate(13.5 79.5) scale(0.84)" class="fg"/><circle cx="75" cy="71.5" r="8.8" class="dot"/></svg>`;
}

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const FAVICON_FLASH_EVENT = "site:favicon-flash";

export function triggerFaviconCopyFlash(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(FAVICON_FLASH_EVENT));
}
