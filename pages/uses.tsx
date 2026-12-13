import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import FaviconShowcase from "../components/FaviconShowcase";
import {
  dailyDrivers,
  getUsesSectionId as getSectionId,
  usesSections as sections,
  type UsesSection as SectionData,
} from "../data/uses";

const paletteSwatches = [
  { name: "Paper", hex: "#faf9f6", swatchClass: "bg-[#faf9f6]" },
  { name: "Ink", hex: "#121210", swatchClass: "bg-[#121210]" },
  { name: "Pine", hex: "#115e59", swatchClass: "bg-teal-800" },
  { name: "Teal", hex: "#2dd4bf", swatchClass: "bg-teal-400" },
];

const Section = ({
  index,
  title,
  items,
}: SectionData & { index: number }) => (
  <section id={getSectionId(title)} className="w-full scroll-mt-24">
    <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3 dark:border-stone-800">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
          {title}
        </h2>
      </div>
      <span className="text-xs tabular-nums text-stone-500 dark:text-stone-400">
        {items.length} {items.length === 1 ? "item" : "items"}
      </span>
    </div>

    <div className="divide-y divide-stone-200/80 dark:divide-stone-800/80">
      {items.map((item) => (
        <div
          key={item.name}
          className="grid gap-1.5 py-4 transition-colors hover:bg-stone-100/50 dark:hover:bg-stone-900/40 sm:-mx-3 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6 sm:rounded-md sm:px-3"
        >
          <div
            className="text-[15px] font-semibold leading-snug text-stone-900 dark:text-stone-100"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            {item.link ? (
              <ExternalLink
                href={item.link}
                styles="group no-underline text-teal-800 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition-colors"
              >
                {item.name}
                <ExternalLinkIcon className="ml-1 inline-block h-3.5 w-3.5 align-[-0.1em] opacity-55 transition-opacity group-hover:opacity-100" />
              </ExternalLink>
            ) : (
              item.name
            )}
          </div>
          {item.description && (
            <p className="text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {item.description}
            </p>
          )}
        </div>
      ))}
    </div>
  </section>
);

function Colophon({ index }: { index: number }) {
  return (
    <section id="colophon" className="w-full scroll-mt-24">
      <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3 dark:border-stone-800">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Colophon
          </h2>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          This site
        </span>
      </div>

      <div className="divide-y divide-stone-200/80 dark:divide-stone-800/80">
        <div className="grid gap-1.5 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6">
          <span
            className="text-[15px] font-semibold text-stone-900 dark:text-stone-100"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Stack
          </span>
          <p className="text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
            Built with Next.js (statically generated), React, TypeScript, and
            Tailwind CSS v4. Deployed on Vercel, with the{" "}
            <ExternalLink href="https://github.com/denniskigen/denniskigen.com">
              source on GitHub
            </ExternalLink>
            .
          </p>
        </div>

        <div className="grid gap-1.5 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6">
          <span
            className="text-[15px] font-semibold text-stone-900 dark:text-stone-100"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Typography
          </span>
          <p className="text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
            Bricolage Grotesque for headings and labels, paired with Geist Sans
            for body text.
          </p>
        </div>

        <div className="grid gap-2 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-center sm:gap-6">
          <span
            className="text-[15px] font-semibold text-stone-900 dark:text-stone-100"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Palette
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {paletteSwatches.map((swatch) => (
              <span
                key={swatch.hex}
                className="inline-flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400"
              >
                <span
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 rounded-full border border-stone-300 dark:border-stone-700 ${swatch.swatchClass}`}
                />
                <span className="font-medium text-stone-700 dark:text-stone-300">
                  {swatch.name}
                </span>
                <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                  {swatch.hex}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-2 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-start sm:gap-6">
          <span
            className="text-[15px] font-semibold text-stone-900 dark:text-stone-100"
            style={{
              fontFamily:
                "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Mark
          </span>
          <FaviconShowcase />
        </div>
      </div>
    </section>
  );
}

export default function Uses() {
  const totalItems = sections.reduce(
    (sum, section) => sum + section.items.length,
    0,
  );

  return (
    <Container
      title="Uses — Dennis Kigen"
      description="What I use to write code, test it and take notes."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <div className="flex w-full flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            Uses
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-500 tabular-nums dark:text-stone-400">
            {totalItems} tools · {sections.length} categories
          </p>
        </div>

        <p className="mt-5 text-stone-600 dark:text-stone-400">
          What I use to write code, test it and take notes. If you&apos;re
          curious about the little icon in your browser tab, you can{" "}
          <a href="#colophon" className="text-teal-800 underline underline-offset-4 dark:text-teal-400">
            try it at different times of day in Eldoret
          </a>.
        </p>

        <section
          aria-label="Daily drivers"
          className="mt-9 w-full"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
            Daily drivers
          </p>
          <div className="mt-3 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {dailyDrivers.map((driver) => (
              <a
                key={driver.label}
                href={driver.href}
                className="site-motion-lift group rounded-lg border border-stone-200/90 bg-white/65 p-4 no-underline transition-colors hover:border-stone-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:border-stone-800 dark:bg-stone-900/40 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-teal-800/80 dark:text-teal-400/80">
                  {driver.label}
                </p>
                <p
                  className="mt-1.5 text-base font-bold tracking-tight text-stone-900 transition-colors group-hover:text-teal-800 dark:text-stone-100 dark:group-hover:text-teal-400"
                  style={{
                    fontFamily:
                      "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
                  }}
                >
                  {driver.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {driver.detail}
                </p>
              </a>
            ))}
          </div>
        </section>

        <nav
          aria-label="Uses sections"
          className="mt-8 flex w-full flex-wrap gap-1.5"
        >
          {sections.map((section) => (
            <a
              key={section.title}
              href={`#${getSectionId(section.title)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 bg-white/65 px-2.5 py-1 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-stone-300 hover:bg-white hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
            >
              <span>{section.title}</span>
              <span className="tabular-nums text-stone-500 dark:text-stone-400">
                {section.items.length}
              </span>
            </a>
          ))}
          <a
            href="#colophon"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 bg-white/65 px-2.5 py-1 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-stone-300 hover:bg-white hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
          >
            <span>Colophon</span>
          </a>
        </nav>

        <div className="mt-12 w-full space-y-14">
          {sections.map((section, index) => (
            <Section
              key={section.title}
              index={index}
              title={section.title}
              items={section.items}
            />
          ))}
          <Colophon index={sections.length} />
        </div>
      </article>
    </Container>
  );
}
