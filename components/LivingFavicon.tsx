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

    let link = document.querySelector<HTMLLinkElement>(
      'link[data-living-favicon="true"]',
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.dataset.livingFavicon = "true";
      document.head.appendChild(link);
    }

    if (link.href !== dataUri) {
      link.href = dataUri;
    }

    // Keep static SVG link in sync as well so browsers inspecting the first SVG icon match
    const staticSvgLink = document.querySelector<HTMLLinkElement>(
      'link[rel="icon"][type="image/svg+xml"]:not([data-living-favicon="true"])',
    );
    if (staticSvgLink && staticSvgLink.href !== dataUri) {
      staticSvgLink.href = dataUri;
    }
  }, [mounted, resolvedTheme, pathname, daylight, isHidden, paletteOpen, copiedFlash]);

  return null;
}
