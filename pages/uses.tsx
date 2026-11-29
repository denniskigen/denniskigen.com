import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";

interface Item {
  name: string;
  link?: string;
  description?: string;
}

interface SectionData {
  title: string;
  items: Item[];
}

interface DailyDriver {
  label: string;
  title: string;
  detail: string;
  href: string;
}

const dailyDrivers: DailyDriver[] = [
  {
    label: "Machine",
    title: '14" MacBook Pro (M4 Max)',
    detail: '36 GB RAM, 1 TB SSD, paired with dual 27" 4K displays.',
    href: "#hardware",
  },
  {
    label: "Editor & Terminal",
    title: "Cursor & Warp",
    detail: "Cursor Dark theme, JetBrains Mono, and Raycast nearby.",
    href: "#editor",
  },
  {
    label: "Core Stack",
    title: "React, TypeScript & Playwright",
    detail: "Tailwind CSS, Testing Library, and Prettier to stay calm.",
    href: "#tech",
  },
  {
    label: "Thinking",
    title: "Obsidian & Moleskine",
    detail: "Fast digital capture paired with slow paper for rough sketches.",
    href: "#desktop-apps",
  },
];

const sections: SectionData[] = [
  {
    title: "Services",
    items: [
      {
        name: "GitHub",
        link: "https://github.com",
        description:
          "Where most of my work lands, gets reviewed, and eventually turns into a release.",
      },
      {
        name: "Vercel",
        link: "https://vercel.com",
        description:
          "My default place for small sites and frontend experiments because deployment disappears into the background.",
      },
    ],
  },
  {
    title: "Tech",
    items: [
      {
        name: "React",
        link: "https://react.dev/",
        description:
          "Still the UI model I reach for when I want components, state, and product surface area to stay understandable.",
      },
      {
        name: "TypeScript",
        link: "https://typescriptlang.org",
        description:
          "The quiet safety net. It makes refactors calmer and forces useful conversations with future me.",
      },
      {
        name: "Testing Library",
        link: "https://testing-library.com",
        description:
          "Keeps tests closer to what people actually do in the interface.",
      },
      {
        name: "Playwright",
        link: "https://playwright.dev",
        description:
          "My favorite tool for proving that important flows still work after everything compiles.",
      },
      {
        name: "Prettier",
        link: "https://prettier.io/",
        description:
          "One less thing for humans to negotiate in code review.",
      },
      {
        name: "Jest",
        link: "https://jestjs.io",
        description:
          "Still shows up in a lot of the codebases I care about and know well.",
      },
      {
        name: "TailwindCSS",
        link: "https://tailwindcss.com",
        description:
          "Fast enough for sketching, precise enough for production, and easy to read once the patterns settle.",
      },
      {
        name: "shadcn/ui",
        link: "https://ui.shadcn.com",
        description:
          "Useful when I want solid primitives without adopting a whole design system wholesale.",
      },
    ],
  },
  {
    title: "Editor",
    items: [
      {
        name: "Cursor",
        link: "https://www.cursor.com",
        description:
          "My daily editor right now. Fast enough to stay out of the way, helpful enough to change how I work.",
      },
      {
        name: "Cursor Dark theme",
        link: "https://docs.cursor.com/en/configuration/themes",
        description:
          "Low-contrast enough for long sessions without making the code feel muddy.",
      },
      {
        name: "JetBrains Mono font",
        link: "https://www.jetbrains.com/lp/mono/",
        description:
          "Readable, compact, and familiar. I notice it most when I have to use something else.",
      },
    ],
  },
  {
    title: "Browser extensions",
    items: [
      {
        name: "uBlock Origin",
        link: "https://ublockorigin.com/",
        description: "Keeps the web quiet enough to think.",
      },
      {
        name: "1Password extension",
        link: "https://1password.com",
        description:
          "Password management is not a place where I want personality. I want boring reliability.",
      },
      {
        name: "JSON Viewer",
        link: "https://chromewebstore.google.com/detail/json-viewer/gbmdgpbipfallnflgajpaliibnhdgobh",
        description:
          "A small mercy when debugging APIs directly in the browser.",
      },
      {
        name: "OctoLinker",
        link: "https://chromewebstore.google.com/detail/octolinker/jlmafbaeoofdegohdhinkhilhclaklkp",
        description:
          "Makes GitHub feel a little more like an editor when I am reading unfamiliar code.",
      },
      {
        name: "Perplexity - AI Search",
        link: "https://chromewebstore.google.com/detail/perplexity-ai-search/bnaffjbjpgiagpondjlnneblepbdchol",
        description:
          "Good for getting oriented quickly, especially when I want sources close at hand.",
      },
      {
        name: "React Developer Tools",
        link: "https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi",
        description:
          "Still one of the fastest ways to understand what a React tree is really doing.",
      },
      {
        name: "React Scan",
        link: "https://react-scan.million.dev",
        description:
          "Helpful when performance feels off and I want a visual clue before digging deeper.",
      },
      {
        name: "Refined GitHub",
        link: "https://chromewebstore.google.com/detail/refined-github/hlepfoohegkhhmjieoechaddaejaokhf",
        description:
          "A pile of tiny GitHub improvements that I miss immediately on a fresh browser.",
      },
      {
        name: "SWR Devtools",
        link: "https://swr-devtools.vercel.app",
        description: "Useful when cache state starts hiding in the walls.",
      },
    ],
  },
  {
    title: "Desktop apps",
    items: [
      {
        name: "1Password",
        link: "https://1password.com",
        description:
          "The grown-up drawer for secrets, license keys, and all the things I do not want in my head.",
      },
      {
        name: "Comet",
        link: "https://perplexity.ai/comet",
        description:
          "My default browser at the moment, mostly because search and browsing feel closer together.",
      },
      {
        name: "Claude Sonnet 4",
        link: "https://claude.ai",
        description:
          "The model I reach for when I want a careful second mind on writing, code, or messy thinking.",
      },
      {
        name: "Claude Code",
        link: "https://claude.ai/code",
        description:
          "Most useful when I want an agent to hold a codebase in view and work through a change with me.",
      },
      {
        name: "Figma",
        link: "https://figma.com",
        description:
          "Where I go to inspect intent, test layout ideas, and argue gently with spacing.",
      },
      {
        name: "Kap",
        link: "https://getkap.co",
        description:
          "Quick recordings for bug reports, demos, and explaining what words would make slower.",
      },
      {
        name: "Lunar",
        link: "https://lunar.fyi/",
        description:
          "Keeps external monitor brightness from becoming a daily annoyance.",
      },
      {
        name: "Obsidian",
        link: "https://obsidian.md",
        description:
          "A private place for notes that are not ready to become documents.",
      },
      {
        name: "Raycast",
        link: "https://raycast.com",
        description:
          "The launcher, calculator, clipboard, and tiny automation surface I use without thinking.",
      },
      {
        name: "Slack",
        link: "https://slack.com",
        description:
          "Where most open-source coordination and work chatter happens.",
      },
      {
        name: "Spotify",
        link: "https://spotify.com",
        description:
          "Mostly for focus blocks, walks, and the occasional playlist rabbit hole.",
      },
      {
        name: "TablePlus",
        link: "https://tableplus.com",
        description:
          "My default database client when I need to inspect data without making it a ceremony.",
      },
      {
        name: "Warp",
        link: "https://www.warp.dev/",
        description:
          "A terminal that feels tuned for command history, sharing, and long-running work.",
      },
      {
        name: "Zeplin",
        link: "https://zeplin.io",
        description:
          "Useful when a team still works through handoff specs and design assets.",
      },
      {
        name: "Zoom",
        link: "https://zoom.us",
        description:
          "Not glamorous, but dependable enough for distributed work.",
      },
    ],
  },
  {
    title: "Hardware",
    items: [
      {
        name: "Motorized standing desk",
        description:
          "I switch positions when focus starts getting stale. The movement helps.",
      },
      {
        name: "Ergonomic chair",
        description:
          "A boring investment that pays rent every day I sit down to work.",
      },
      {
        name: '14" MacBook Pro (2024)',
        link: "https://www.apple.com/macbook-pro/",
        description:
          "14 Core M4 Max / 14 Core GPU / 36 GB RAM / 1 TB SSD. Small enough to carry, strong enough to disappear.",
      },
      {
        name: "LG 27UL550-W and LG 27UN850-W",
        description:
          "Dual 27 inch 4K monitors on an arm. Space for code, browser, docs, and one thing too many.",
        link: "https://www.amazon.com/gp/product/B07PX8JMJV/ref=as_li_tl?ie=UTF8&camp=1789&creative=9325&creativeASIN=B07PX8JMJV&linkCode=as2&tag=denniskigen-20&linkId=cc60a0f2b8ebcc9291f0b8a27840f34a",
      },
      {
        name: "Keychron K3 Pro",
        description:
          "Low-profile enough for daily use, tactile enough to make typing feel deliberate.",
        link: "https://www.keychron.com/products/keychron-k3-pro-qmk-via-wireless-custom-mechanical-keyboard",
      },
      {
        name: "Logitech MX Master 3S",
        description:
          "Comfortable, boringly good, and hard to replace once the shortcuts settle into muscle memory.",
        link: "https://www.amazon.com/Logitech-Master-Advanced-Wireless-Mouse/dp/B07S395RWD",
      },
      {
        name: "Apple AirPods Pro",
        link: "https://www.apple.com/airpods-pro/",
        description:
          "For calls, focus, and softening noisy rooms without making a production of it.",
      },
      {
        name: "iPhone 15 Pro",
        link: "https://www.apple.com/iphone-15-pro/",
        description:
          "Mostly communication, photos, notes, and being reachable without being at the desk.",
      },
      {
        name: "Moleskine Notebook",
        link: "https://www.moleskine.com/shop/notebooks/",
        description:
          "Paper slows my thinking down in a good way, especially for planning and rough sketches.",
      },
      {
        name: "Anker 737 Power Bank (PowerCore 24K)",
        link: "https://www.anker.com/products/a1289?variant=41974285041814",
        description:
          "Travel insurance for devices. Heavy, useful, and usually worth carrying.",
      },
    ],
  },
];

const paletteSwatches = [
  { name: "Paper", hex: "#faf9f6", swatchClass: "bg-[#faf9f6]" },
  { name: "Ink", hex: "#121210", swatchClass: "bg-[#121210]" },
  { name: "Pine", hex: "#115e59", swatchClass: "bg-teal-800" },
  { name: "Teal", hex: "#2dd4bf", swatchClass: "bg-teal-400" },
];

const getSectionId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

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
      <span className="text-xs tabular-nums text-stone-400 dark:text-stone-500">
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
        <span className="text-xs text-stone-400 dark:text-stone-500">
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
                <span className="font-mono text-[11px] text-stone-400 dark:text-stone-500">
                  {swatch.hex}
                </span>
              </span>
            ))}
          </div>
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
      title="Dennis Kigen - Uses"
      description="Tools, services, and gear I use for focused work."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <div className="flex w-full flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            Uses
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400 tabular-nums dark:text-stone-500">
            {totalItems} tools · {sections.length} categories
          </p>
        </div>

        <p className="mt-5 text-stone-600 dark:text-stone-400">
          The tools and objects that currently earn a place in my day. I like
          things that reduce friction, make careful work easier, and quietly get
          out of the way.
        </p>

        <section
          aria-label="Daily drivers"
          className="mt-9 w-full"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500">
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
              <span className="tabular-nums text-stone-400 dark:text-stone-500">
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
