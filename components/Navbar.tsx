import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import {
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import { useCommandPalette } from "./CommandPaletteContext";
import { cn } from "../lib/utils";

const navItems = [
  { label: "Reading", href: "/reading" },
  { label: "Bookmarks", href: "/bookmarks" },
  { label: "Uses", href: "/uses" },
];

export default function Navbar() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { isMac, openPalette, preloadPalette } = useCommandPalette();
  const [mounted, setMounted] = useState(false);
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };

    handleScroll();
    document.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      data-active={scrolled}
      className="sticky top-0 z-20 flex h-16 items-center border-b border-transparent bg-[#faf9f6]/80 backdrop-blur-md backdrop-saturate-150 transition-colors data-[active=true]:border-stone-200/80 dark:bg-[#121210]/80 dark:data-[active=true]:border-stone-800/80"
    >
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-3 min-[360px]:gap-3 min-[360px]:px-6 sm:gap-4 sm:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-sm text-sm font-semibold tracking-tight text-stone-900 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:text-stone-100 dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
          style={{
            fontFamily:
              "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Dennis<span className="hidden sm:inline"> Kigen</span>
        </Link>

        <div className="flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-5">
          <nav aria-label="Primary" className="flex items-center gap-2 min-[360px]:gap-3 sm:gap-5">
            {navItems.map((item) => {
              const isCurrent =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "rounded-sm text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] sm:text-sm dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
                    isCurrent
                      ? "font-medium text-teal-800 dark:text-teal-400"
                      : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openPalette}
              onMouseEnter={preloadPalette}
              onFocus={preloadPalette}
              aria-label="Open command palette"
              aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
              title={
                isMac
                  ? "Search & commands (⌘K)"
                  : "Search & commands (Ctrl+K)"
              }
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-stone-200 bg-white/80 text-stone-600 shadow-xs transition hover:border-stone-300 hover:bg-white hover:text-stone-900 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] sm:h-9 sm:w-auto sm:px-2.5 dark:border-stone-700 dark:bg-stone-900/80 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:bg-stone-800 dark:hover:text-stone-100 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
            >
              <MagnifyingGlassIcon
                width={15}
                height={15}
                className="shrink-0"
                aria-hidden="true"
              />
              <kbd className="hidden font-mono text-[11px] font-medium text-stone-500 sm:inline dark:text-stone-400">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            </button>

            <button
              type="button"
              aria-label={
                mounted
                  ? isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                  : "Toggle theme"
              }
              aria-pressed={mounted ? isDark : undefined}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-700 shadow-xs transition hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] sm:h-9 sm:w-9 dark:border-stone-700 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:bg-stone-800 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
              data-state={mounted ? (isDark ? "dark" : "light") : undefined}
              onClick={() => {
                if (!mounted) return;
                setTheme(isDark ? "light" : "dark");
              }}
            >
              {mounted ? (
                <span
                  key={isDark ? "dark" : "light"}
                  className="site-theme-icon inline-flex"
                >
                  {isDark ? (
                    <SunIcon width={18} height={18} />
                  ) : (
                    <MoonIcon width={18} height={18} />
                  )}
                </span>
              ) : (
                <span className="inline-flex h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
