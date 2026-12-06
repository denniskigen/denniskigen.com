import type { GetStaticProps } from "next";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, CopyIcon } from "@radix-ui/react-icons";
import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import booksData from "../data/books.json";
import { getAllNoteMeta, type NoteMeta } from "../lib/notes";
import avatar from "../public/dennis-avatar.webp";

interface WorkItem {
  title: string;
  url: string;
  meta: string;
  description: string;
  tags: string[];
  command?: string;
  external?: boolean;
}

interface LatestItem {
  kind: string;
  title: string;
  href: string;
  excerpt?: string;
}

const sectionHeadingStyles =
  "text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

const linkedTitleStyles =
  "items-center gap-1.5 text-lg font-bold tracking-tight text-teal-800 transition-colors group-hover:text-teal-700 dark:text-teal-400 dark:group-hover:text-teal-300";

const workItems: WorkItem[] = [
  {
    title: "OpenMRS 3",
    url: "https://openmrs.org/o3/",
    meta: "OpenMRS / Platform",
    description:
      "Frontend platform work for OpenMRS, a widely used open-source EMR, with module federation, extensions, and ways for implementers to ship without forking core.",
    tags: ["React", "TypeScript", "Platform"],
    external: true,
  },
  {
    title: "O3 Docs",
    url: "https://o3-docs.vercel.app",
    meta: "Documentation / Contributor onboarding",
    description:
      "Documentation shaped around the path a new implementer or contributor walks, from first install to production-ready frontend modules.",
    tags: ["Docs", "MDX", "DX"],
    external: true,
  },
  {
    title: "create-o3-app",
    url: "https://github.com/openmrs/create-o3-app",
    meta: "Tooling / Scaffolding",
    description:
      "A CLI for scaffolding OpenMRS 3 frontend modules with the boring-but-important setup handled.",
    tags: ["Node", "TypeScript", "CLI"],
    command: "npm create @openmrs/o3-app@latest",
    external: true,
  },
  {
    title: "O3 Form Builder",
    url: "https://github.com/openmrs/openmrs-esm-form-builder",
    meta: "Clinical workflows / Forms",
    description:
      "A calmer path for building, testing, and publishing OpenMRS forms used in real clinical workflows.",
    tags: ["Forms", "OpenMRS", "UX"],
    external: true,
  },
];

const staticLatestItems: LatestItem[] = [
  {
    kind: "Bookmark",
    title: "Quality Software",
    href: "/bookmarks",
    excerpt:
      "A saved essay on polish, care, and the little signs that someone paid attention.",
  },
  {
    kind: "Reading",
    title: "Working in Public",
    href: "/reading",
    excerpt:
      "Important for understanding why maintainers burn out and what healthier stewardship asks for.",
  },
  {
    kind: "Uses",
    title: "React, TypeScript, Playwright, and the tools nearby",
    href: "/uses",
  },
];

interface HomeProps {
  latestNote: NoteMeta | null;
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const [latestNote = null] = getAllNoteMeta();
  return {
    props: { latestNote },
  };
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://denniskigen.com/#person",
      name: "Dennis Kigen",
      url: "https://denniskigen.com/",
      image: "https://denniskigen.com/dennis-avatar.webp",
      jobTitle: "Frontend Engineer",
      worksFor: {
        "@type": "Organization",
        name: "OpenMRS",
        url: "https://openmrs.org/",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Eldoret",
        addressCountry: "KE",
      },
      sameAs: [
        "https://github.com/denniskigen",
        "https://linkedin.com/in/denniskigen",
        "https://x.com/dennisforthewin",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://denniskigen.com/#website",
      url: "https://denniskigen.com/",
      name: "Dennis Kigen",
      description:
        "Frontend engineer building open-source health software at OpenMRS. Reading, bookmarks, and tools.",
      publisher: {
        "@id": "https://denniskigen.com/#person",
      },
    },
  ],
};

export default function Home({ latestNote }: HomeProps) {
  return (
    <Container description="Helping build O3, the modern OpenMRS frontend used by implementers around the world. Notes on frontend craft, documentation, and developer experience.">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <div className="flex grow flex-col items-start justify-center">
        <Hero />
        <Currently />
        <SelectedWork />
        <Latest latestNote={latestNote} />
        <Connect />
      </div>
    </Container>
  );
}

function useEldoretTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Nairobi",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

function Hero() {
  const eldoretTime = useEldoretTime();

  return (
    <section className="site-fade-up w-full">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image
          alt="Dennis Kigen"
          className="h-[96px] w-[96px] rounded-full object-cover ring-1 ring-stone-900/10 shadow-md dark:ring-stone-100/15"
          src={avatar}
          height={128}
          width={128}
          sizes="96px"
          priority={true}
          placeholder="blur"
        />
        <div className="min-w-0 flex-1 space-y-3">
          <h1 className="text-3xl font-bold leading-[1.14] tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            I&apos;m Dennis Kigen, a frontend engineer building open-source
            health software at OpenMRS.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-400">
            I work on O3, the modern OpenMRS frontend used by implementers
            worldwide — focusing on calm interfaces, documentation, and
            developer experience.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-1 text-sm text-stone-500 dark:text-stone-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2">
        <span>
          Eldoret, Kenya
          {eldoretTime && (
            <span className="tabular-nums text-stone-400 dark:text-stone-500">
              {" "}
              · {eldoretTime} EAT
            </span>
          )}
        </span>
        <span aria-hidden="true" className="hidden text-stone-300 dark:text-stone-700 sm:inline">
          ·
        </span>
        <span>Open-source contributor</span>
        <span aria-hidden="true" className="hidden text-stone-300 dark:text-stone-700 sm:inline">
          ·
        </span>
        <span>Frontend systems &amp; DX</span>
      </div>
    </section>
  );
}

const readingNowTitles = booksData
  .filter((book) => book.status === "Reading now")
  .map((book) => book.title.split(":")[0]);

function formatList(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}

function Currently() {
  return (
    <section className="mt-16 w-full">
      <h2 className={sectionHeadingStyles}>Currently</h2>
      <div className="mt-5 border-l-2 border-teal-700/35 pl-5 text-stone-700 dark:border-teal-400/35 dark:text-stone-300">
        <p>
          Most of my energy is going into O3 platform improvements,
          product-facing clinical features, and tooling that helps contributors
          ship with confidence.
        </p>
        <p className="mt-3 text-stone-600 dark:text-stone-400">
          Outside the day-to-day, I care about interfaces that stay quiet under
          pressure, writing docs that respect a newcomer&apos;s time, and
          keeping open-source collaboration sustainable.
        </p>
        {readingNowTitles.length > 0 && (
          <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
            <Link
              href="/reading"
              className={`rounded-sm font-medium text-teal-800 transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 ${focusStyles}`}
            >
              Currently reading
            </Link>
            : {formatList(readingNowTitles)}.
          </p>
        )}
      </div>
    </section>
  );
}

function CommandSnippet({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable (e.g. non-secure context)
    }
  };

  return (
    <div className="relative z-10 mt-4 flex items-center justify-between gap-3 rounded-md border border-stone-200/90 bg-[#faf9f6] px-3 py-2 font-mono text-xs text-stone-700 dark:border-stone-800 dark:bg-[#121210] dark:text-stone-300">
      <div className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden="true"
          className="select-none text-teal-800/75 dark:text-teal-400/75"
        >
          $
        </span>
        <code className="truncate">{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied command" : `Copy ${command}`}
        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded px-2 py-1 font-sans text-[11px] font-medium transition-colors ${
          copied
            ? "text-teal-800 dark:text-teal-400"
            : "text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
        } ${focusStyles}`}
      >
        {copied ? (
          <>
            <CheckIcon width={13} height={13} aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon width={13} height={13} aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

function WorkLink({ work }: { work: WorkItem }) {
  const titleLinkClasses = `inline-flex ${linkedTitleStyles} no-underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-teal-700/50 focus-visible:after:ring-offset-2 focus-visible:after:ring-offset-[#faf9f6] dark:focus-visible:after:ring-teal-400/50 dark:focus-visible:after:ring-offset-[#121210]`;

  return (
    <article className="site-motion-lift group relative rounded-lg border border-stone-200/90 bg-white/65 p-5 hover:border-stone-300 hover:bg-white dark:border-stone-800 dark:bg-stone-900/40 dark:hover:border-stone-700 dark:hover:bg-stone-900/80">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
        <span>{work.meta}</span>
        <span className="font-normal normal-case tracking-normal text-stone-400 dark:text-stone-500">
          {work.tags.join(" · ")}
        </span>
      </div>
      <h3 className="mt-3">
        {work.external ? (
          <ExternalLink href={work.url} styles={titleLinkClasses}>
            {work.title}
            <ExternalLinkIcon />
          </ExternalLink>
        ) : (
          <Link href={work.url} className={titleLinkClasses}>
            {work.title}
          </Link>
        )}
      </h3>
      <p className="mt-2.5 text-base leading-7 text-stone-600 dark:text-stone-400">
        {work.description}
      </p>
      {work.command && <CommandSnippet command={work.command} />}
    </article>
  );
}

function SelectedWork() {
  return (
    <section className="mt-16 w-full">
      <h2 className={sectionHeadingStyles}>Selected work</h2>
      <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
        A few things I have helped build across clinical software,
        documentation, and developer tooling.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4">
        {workItems.map((work) => (
          <WorkLink key={work.title} work={work} />
        ))}
      </div>
    </section>
  );
}

function Latest({ latestNote }: { latestNote: NoteMeta | null }) {
  const items: LatestItem[] = [
    ...(latestNote
      ? [
          {
            kind: "Note",
            title: latestNote.title,
            href: latestNote.isLong
              ? `/notes/${latestNote.slug}`
              : `/notes#${latestNote.slug}`,
            excerpt: latestNote.summary,
          },
        ]
      : []),
    ...staticLatestItems,
  ];

  return (
    <nav aria-label="Latest" className="mt-16 w-full">
      <h2 className={sectionHeadingStyles}>Around the site</h2>
      <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
        {items.map((item) => (
          <Link
            key={`${item.kind}-${item.title}`}
            href={item.href}
            className={`site-motion-lift group grid gap-1.5 py-4 no-underline hover:bg-stone-100/70 dark:hover:bg-stone-900/60 sm:-mx-3 sm:grid-cols-[6rem_1fr] sm:gap-4 sm:rounded-md sm:px-3 ${focusStyles}`}
          >
            <span className="text-xs font-medium uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500 sm:pt-1.5">
              {item.kind}
            </span>
            <span>
              <span className={`inline-flex ${linkedTitleStyles}`}>
                {item.title}
                <ArrowRightIcon
                  className="h-4 w-4 opacity-55 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </span>
              {item.excerpt && (
                <span className="mt-1 block text-sm leading-6 text-stone-600 dark:text-stone-400">
                  {item.excerpt}
                </span>
              )}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

function Connect() {
  return (
    <section className="mt-16 w-full">
      <h2 className={sectionHeadingStyles}>Connect</h2>
      <p className="mt-6 max-w-xl text-2xl font-bold leading-snug tracking-tight text-stone-950 dark:text-stone-100 sm:text-3xl">
        If you&apos;re in Eldoret, let&apos;s go for a walk, coffee, or a casual
        five-a-side.
      </p>
      <p className="mt-5 text-stone-700 dark:text-stone-300">
        Email is best for frontend systems, health software, docs work, or
        open-source collaboration:{" "}
        <ExternalLink href="mailto:kigen.work@gmail.com">
          <span>kigen.work@gmail.com</span>
        </ExternalLink>
        .
      </p>
    </section>
  );
}
