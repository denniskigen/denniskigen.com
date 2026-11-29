import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { ArrowLeftIcon, MoonIcon, SunIcon } from "@radix-ui/react-icons";

export default function Navbar() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const isDark = mounted && resolvedTheme === "dark";
  const showBackLink = pathname !== "/";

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
      className="sticky top-0 z-20 flex h-16 items-center border-b border-transparent bg-white/75 px-8 backdrop-blur-md backdrop-saturate-150 transition-colors data-[active=true]:border-slate-200/70 dark:bg-slate-900/75 dark:data-[active=true]:border-slate-800/70"
    >
      <div className="relative flex w-full items-center justify-between lg:justify-end">
        {showBackLink ? (
          <div className="lg:pointer-events-none lg:absolute lg:inset-x-0 lg:mx-auto lg:w-full lg:max-w-3xl lg:px-8">
            <Link
              className="pointer-events-auto inline-flex items-center gap-2 rounded-sm font-medium text-blue-700 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:ring-offset-slate-900"
              href="/"
            >
              <ArrowLeftIcon width={18} height={18} />
              <span>Back</span>
            </Link>
          </div>
        ) : (
          <span className="lg:hidden" />
        )}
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
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:ring-offset-slate-900"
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
                <SunIcon width={20} height={20} />
              ) : (
                <MoonIcon width={20} height={20} />
              )}
            </span>
          ) : (
            <span className="inline-flex h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
