import React from "react";
import { cn } from "../lib/utils";

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  styles?: string;
  ariaLabel?: string;
}

export default function ExternalLink({
  href,
  children,
  styles,
  ariaLabel,
}: ExternalLinkProps) {
  const isMailto = href.startsWith("mailto:");

  return (
    <a
      className={cn(
        "underline underline-offset-[6px] font-medium decoration-stone-400 text-stone-900 transition-colors hover:decoration-teal-700 hover:text-teal-800 dark:decoration-stone-600 dark:text-stone-100 dark:hover:decoration-teal-400 dark:hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
        styles,
      )}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      href={href}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
