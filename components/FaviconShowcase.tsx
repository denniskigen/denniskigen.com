import { useEffect, useState } from "react";
import {
  buildFaviconSvg,
  DaylightPhase,
  FaviconOverlay,
  FaviconRoute,
  getEldoretDaylightPhase,
  svgToDataUri,
} from "../lib/favicon";
import { cn } from "../lib/utils";

interface PreviewMode {
  id: string;
  label: string;
  route: FaviconRoute;
  overlay: FaviconOverlay;
}

const previewModes: PreviewMode[] = [
  { id: "home", label: "Home", route: "home", overlay: "none" },
  { id: "reading", label: "Reading", route: "reading", overlay: "none" },
  { id: "bookmarks", label: "Bookmarks", route: "bookmarks", overlay: "none" },
  { id: "uses", label: "Uses", route: "uses", overlay: "none" },
  { id: "command", label: "⌘K", route: "home", overlay: "command" },
  { id: "copied", label: "Copied", route: "home", overlay: "copied" },
];

const daylightOptions: Array<{ id: DaylightPhase; label: string }> = [
  { id: "dawn", label: "Dawn" },
  { id: "day", label: "Day" },
  { id: "dusk", label: "Dusk" },
  { id: "night", label: "Night" },
];

export default function FaviconShowcase() {
  const [selectedMode, setSelectedMode] = useState<string>("home");
  const [daylight, setDaylight] = useState<DaylightPhase>("day");
  const [liveDaylight, setLiveDaylight] = useState<DaylightPhase | null>(null);

  useEffect(() => {
    const current = getEldoretDaylightPhase();
    setDaylight(current);
    setLiveDaylight(current);
  }, []);

  const mode =
    previewModes.find((m) => m.id === selectedMode) ?? previewModes[0];

  const lightTabUri = svgToDataUri(
    buildFaviconSvg({
      theme: "light",
      route: mode.route,
      daylight,
      overlay: mode.overlay,
      opticalSize: "tab",
    }),
  );

  const darkTabUri = svgToDataUri(
    buildFaviconSvg({
      theme: "dark",
      route: mode.route,
      daylight,
      overlay: mode.overlay,
      opticalSize: "tab",
    }),
  );

  const appIconUri = svgToDataUri(
    buildFaviconSvg({
      theme: "light",
      route: mode.route,
      daylight,
      overlay: mode.overlay,
      opticalSize: "app",
    }),
  );

  const showDaylightControls =
    mode.route === "home" && mode.overlay === "none";

  return (
    <div className="space-y-4">
      <p className="text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
        A bespoke Bricolage Grotesque <span className="font-mono text-sm">d.</span>{" "}
        mark with optical sizing for 16px tabs and 180px app tiles. The live
        tab icon adapts to the active theme, page, copy actions, tab focus, and
        Eldoret daylight.
      </p>

      <div className="rounded-lg border border-stone-200/90 bg-white/65 p-4 dark:border-stone-800 dark:bg-stone-900/40">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={appIconUri}
              alt="Dennis Kigen app icon mark"
              width={48}
              height={48}
              className="h-12 w-12 rounded-[13px] shadow-sm ring-1 ring-stone-950/10 dark:ring-stone-100/10"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#faf9f6] px-2 py-1 text-[11px] font-medium text-stone-700 shadow-2xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={lightTabUri}
                    alt=""
                    aria-hidden="true"
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                  />
                  <span>Light tab</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-700/80 bg-[#1c1b18] px-2 py-1 text-[11px] font-medium text-stone-200 shadow-2xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={darkTabUri}
                    alt=""
                    aria-hidden="true"
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                  />
                  <span>Dark tab</span>
                </span>
              </div>
              <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500">
                16px optical · 180px tile
                {liveDaylight ? ` · Eldoret: ${liveDaylight}` : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {previewModes.map((item) => {
            const active = item.id === selectedMode;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedMode(item.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 dark:focus-visible:ring-teal-400/50",
                  active
                    ? "border-teal-800/30 bg-teal-800/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300"
                    : "border-stone-200/90 bg-white/70 text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:text-stone-200",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {showDaylightControls && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-stone-200/70 pt-2.5 dark:border-stone-800/70">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
              Eldoret sky
            </span>
            {daylightOptions.map((option) => {
              const active = option.id === daylight;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDaylight(option.id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 dark:focus-visible:ring-teal-400/50",
                    active
                      ? "border-stone-400/70 bg-stone-200/60 text-stone-900 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100"
                      : "border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
