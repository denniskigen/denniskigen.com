export interface UsesItem {
  name: string;
  link?: string;
  description?: string;
}

export interface UsesSection {
  title: string;
  items: UsesItem[];
}

export interface DailyDriver {
  label: string;
  title: string;
  detail: string;
  href: string;
}

export const getUsesSectionId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const dailyDrivers: DailyDriver[] = [
  {
    label: "Machine",
    title: '14" MacBook Pro (M4 Max)',
    detail: '36 GB RAM, 1 TB SSD, paired with dual 27" 4K displays.',
    href: "#hardware",
  },
  {
    label: "Coding & Terminal",
    title: "Claude, Codex, Antigravity & Ghostty",
    detail: "Agentic coding tools paired with Ghostty and JetBrains Mono.",
    href: "#coding",
  },
  {
    label: "Core Stack",
    title: "React, TypeScript & Playwright",
    detail: "I use Testing Library for components and Playwright for end-to-end tests.",
    href: "#tech",
  },
  {
    label: "Thinking",
    title: "Obsidian & Moleskine",
    detail: "I keep notes in Obsidian and sketch ideas on paper.",
    href: "#desktop-apps",
  },
];

export const usesSections: UsesSection[] = [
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
        name: "Vitest",
        link: "https://vitest.dev",
        description:
          "Fast feedback loops for unit and component tests without the usual config drag.",
      },
      {
        name: "Tailwind CSS",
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
    title: "Coding",
    items: [
      {
        name: "Claude Code",
        link: "https://claude.com/product/claude-code",
        description:
          "Most useful when I want an agent to hold a codebase in view and work through a change with me.",
      },
      {
        name: "Codex",
        link: "https://openai.com/codex/",
        description:
          "Great for delegated tasks, second opinions, and working cleanly through focused engineering changes.",
      },
      {
        name: "Antigravity",
        link: "https://antigravity.google/",
        description:
          "Part of my daily agentic coding setup for exploring codebases, reviewing changes, and iterating quickly.",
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
        name: "1Password extension",
        link: "https://1password.com",
        description:
          "Password management is not a place where I want personality. I want boring reliability.",
      },
      {
        name: "Claude",
        link: "https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn",
        description:
          "Handy for bringing Claude directly into whatever tab I am reading or working in.",
      },
      {
        name: "Dark Reader",
        link: "https://darkreader.org/",
        description:
          "Softens bright sites late at night when they do not ship a dark mode of their own.",
      },
      {
        name: "React Developer Tools",
        link: "https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi",
        description:
          "Still one of the fastest ways to understand what a React tree is really doing.",
      },
      {
        name: "Refined GitHub",
        link: "https://chromewebstore.google.com/detail/refined-github/hlepfoohegkhhmjieoechaddaejaokhf",
        description:
          "A pile of tiny GitHub improvements that I miss immediately on a fresh browser.",
      },
      {
        name: "SWR DevTools",
        link: "https://swr-devtools.vercel.app",
        description: "Useful when cache state starts hiding in the walls.",
      },
      {
        name: "uBlock Origin Lite",
        link: "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",
        description: "Keeps the web quiet enough to think.",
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
        name: "Apple Music",
        link: "https://music.apple.com",
        description:
          "Lossless listening and full-album sessions when I want something calmer than an algorithm.",
      },
      {
        name: "Claude",
        link: "https://claude.ai",
        description:
          "The model I reach for when I want a careful second mind on writing, code, or messy thinking.",
      },
      {
        name: "Dia",
        link: "https://www.diabrowser.com/",
        description:
          "My default browser right now — fast, quiet, and built around how I actually research and read.",
      },
      {
        name: "Figma",
        link: "https://figma.com",
        description:
          "Where I go to inspect intent, test layout ideas, and argue gently with spacing.",
      },
      {
        name: "Ghostty",
        link: "https://ghostty.org/",
        description:
          "Fast, native, and stays out of the way. Everything I want from a terminal.",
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
        name: "Wispr Flow",
        link: "https://wisprflow.ai/",
        description:
          "Voice dictation that actually keeps up with how I think, especially for prompts, messages, and rough drafts.",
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
          "14 Core M4 Max / 20 Core GPU / 36 GB RAM / 1 TB SSD. Small enough to carry, strong enough to disappear.",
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
        name: "iPhone 17 Pro",
        link: "https://www.apple.com/iphone/",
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
