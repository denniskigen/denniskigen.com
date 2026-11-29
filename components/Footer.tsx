import ExternalLink from "./ExternalLink";
import ExternalLinkIcon from "./ExternalLinkIcon";
import {
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";

export default function Footer() {
  return (
    <>
      <div className="mt-24" />
      <hr className="border-stone-200 dark:border-stone-800" />
      <footer className="my-6 flex flex-wrap items-center justify-between gap-4">
        <span
          className="text-sm font-semibold tracking-widest uppercase text-stone-600 dark:text-stone-400"
          style={{
            fontFamily:
              "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Dennis Kigen
        </span>
        <div className="flex items-center gap-4 text-stone-600 dark:text-stone-400">
          <ExternalLink
            href="https://github.com/denniskigen/denniskigen.com"
            styles="text-stone-600 dark:text-stone-400"
          >
            <span className="flex items-center gap-1 text-xs font-medium">
              Source
              <ExternalLinkIcon className="h-3.5 w-3.5 opacity-70" />
            </span>
          </ExternalLink>
          <ExternalLink
            href="mailto:kigen.work@gmail.com"
            ariaLabel="Email"
            styles="no-underline text-stone-600 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <EnvelopeClosedIcon width={19} height={19} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://github.com/denniskigen"
            ariaLabel="GitHub"
            styles="no-underline text-stone-600 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <GitHubLogoIcon width={19} height={19} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://linkedin.com/in/denniskigen"
            ariaLabel="LinkedIn"
            styles="no-underline text-stone-600 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <LinkedInLogoIcon width={19} height={19} />
            </span>
          </ExternalLink>
          <ExternalLink
            href="https://x.com/dennisforthewin"
            ariaLabel="X (formerly known as Twitter)"
            styles="no-underline text-stone-600 dark:text-stone-400"
          >
            <span aria-hidden="true">
              <TwitterLogoIcon width={19} height={19} />
            </span>
          </ExternalLink>
        </div>
      </footer>
    </>
  );
}
