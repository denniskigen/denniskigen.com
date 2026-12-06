import Link from "next/link";
import { useCommandPalette } from "./CommandPaletteContext";
import ExternalLink from "./ExternalLink";
import ExternalLinkIcon from "./ExternalLinkIcon";
import {
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";

export default function Footer() {
  const { isMac, openPalette, preloadPalette } = useCommandPalette();

  return (
    <>
      <div className="mt-24" />
      <hr className="border-stone-200 dark:border-stone-800" />
      <footer className="my-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-3">
          <Link
            href="/uses#colophon"
            className="rounded-sm font-medium transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
          >
            Colophon
          </Link>
          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
            ·
          </span>
          <ExternalLink
            href="https://github.com/denniskigen/denniskigen.com"
            styles="no-underline text-stone-500 dark:text-stone-400"
          >
            <span className="inline-flex items-center gap-1 font-medium">
              Source
              <ExternalLinkIcon className="h-3.5 w-3.5 opacity-65" />
            </span>
          </ExternalLink>
          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
            ·
          </span>
          <button
            type="button"
            onClick={openPalette}
            onMouseEnter={preloadPalette}
            onFocus={preloadPalette}
            aria-label="Open command palette"
            className="inline-flex cursor-pointer items-center gap-1 rounded-sm font-mono text-[11px] font-medium text-stone-500 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:text-stone-400 dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
          >
            {isMac ? "⌘K" : "Ctrl K"}
          </button>
        </div>

        <div className="flex items-center gap-4 text-stone-500 dark:text-stone-400">
          <ExternalLink
            href="mailto:kigen.work@gmail.com"
            ariaLabel="Email"
            styles="no-underline text-stone-500 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <EnvelopeClosedIcon width={18} height={18} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://github.com/denniskigen"
            ariaLabel="GitHub"
            styles="no-underline text-stone-500 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <GitHubLogoIcon width={18} height={18} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://linkedin.com/in/denniskigen"
            ariaLabel="LinkedIn"
            styles="no-underline text-stone-500 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <LinkedInLogoIcon width={18} height={18} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://x.com/dennisforthewin"
            ariaLabel="X (formerly known as Twitter)"
            styles="no-underline text-stone-500 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <TwitterLogoIcon width={18} height={18} />
            </span>
          </ExternalLink>
        </div>
      </footer>
    </>
  );
}
