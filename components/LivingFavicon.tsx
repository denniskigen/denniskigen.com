import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import {
  buildFaviconSvg,
  DaylightPhase,
  FAVICON_FLASH_EVENT,
  FaviconOverlay,
  getEldoretDaylightPhase,
  getRouteKind,
  svgToDataUri,
} from "../lib/favicon";
import { useCommandPalette } from "./CommandPaletteContext";

export default function LivingFavicon() {
  const { pathname } = useRouter();
  const { resolvedTheme } = useTheme();
  const { open: paletteOpen } = useCommandPalette();
  const [mounted, setMounted] = useState(false);
  const [daylight, setDaylight] = useState<DaylightPhase>("day");
  const [isHidden, setIsHidden] = useState(false);
  const [copiedFlash, setCopiedFlash] = useState(false);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastUriRef = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const updateDaylight = () => setDaylight(getEldoretDaylightPhase());
    updateDaylight();

    const interval = setInterval(updateDaylight, 5 * 60_000);

    const handleVisibility = () => {
      const hidden = document.hidden;
      setIsHidden(hidden);
      if (!hidden) updateDaylight();
    };

    const handleCopyFlash = () => {
      setCopiedFlash(true);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      flashTimerRef.current = setTimeout(() => setCopiedFlash(false), 1800);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener(FAVICON_FLASH_EVENT, handleCopyFlash);

    return () => {
      clearInterval(interval);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener(FAVICON_FLASH_EVENT, handleCopyFlash);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const theme = resolvedTheme === "dark" ? "dark" : "light";
    const route = getRouteKind(pathname);

    let overlay: FaviconOverlay = "none";
    if (copiedFlash) overlay = "copied";
    else if (paletteOpen) overlay = "command";
    else if (isHidden) overlay = "inactive";

    const svg = buildFaviconSvg({
      theme,
      route,
      daylight,
      overlay,
      opticalSize: "tab",
    });
    const dataUri = svgToDataUri(svg);

    if (lastUriRef.current === dataUri) return;
    lastUriRef.current = dataUri;

    // Remove all competing static icon links (e.g. sizes="32x32" .ico/.png)
    // so Chromium/Dia's FaviconDriver doesn't outrank the live SVG icon,
    // and replace with a fresh <link> node to force an immediate tab repaint.
    const existingIcons = document.head.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]',
    );
    existingIcons.forEach((node) => node.remove());

    const nextLink = document.createElement("link");
    nextLink.rel = "icon";
    nextLink.type = "image/svg+xml";
    nextLink.sizes = "any";
    nextLink.dataset.livingFavicon = "true";
    nextLink.href = dataUri;
    document.head.appendChild(nextLink);
  }, [
    mounted,
    resolvedTheme,
    pathname,
    daylight,
    isHidden,
    paletteOpen,
    copiedFlash,
  ]);

  return null;
}
