import type { GetStaticProps } from "next";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { CheckIcon, CopyIcon } from "@radix-ui/react-icons";
import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import { projects, type WorkItem } from "../data/work";
import { triggerFaviconCopyFlash } from "../lib/favicon";
import { cn } from "../lib/utils";
import { getAllNoteMeta, type NoteMeta } from "../lib/notes";
import avatar from "../public/dennis-avatar.webp";

const sectionHeadingStyles =
  "text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

const linkedTitleStyles =
  "items-center gap-1.5 text-lg font-bold tracking-tight text-teal-800 transition-colors group-hover:text-teal-700 dark:text-teal-400 dark:group-hover:text-teal-300";

const proseLinkStyles =
  "font-medium text-teal-800 underline underline-offset-4 decoration-teal-800/40 hover:decoration-teal-800 dark:text-teal-400 dark:decoration-teal-400/40 dark:hover:decoration-teal-400";

const proseStyles =
  "mt-3 space-y-4 text-pretty text-base leading-7 text-stone-700 dark:text-stone-300 sm:text-[17px] sm:leading-[1.75]";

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
    <Container description="I’m Dennis Kigen, a frontend engineer in Eldoret, Kenya. I help maintain OpenMRS and build tools for people who adapt it to their clinics.">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <div className="flex grow flex-col items-start justify-center">
        <Hero />
        <OpenMRS />
        <Ampath />
        {latestNote && <Latest note={latestNote} />}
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
      <div className="flex flex-col items-start gap-4 sm:gap-6 sm:flex-row sm:items-center">
        <Image
          alt="Dennis Kigen"
          className="h-18 w-18 sm:h-24 sm:w-24 rounded-full object-cover ring-1 ring-stone-900/10 shadow-md dark:ring-stone-100/15"
          src={avatar}
          height={128}
          width={128}
          sizes="(min-width: 640px) 96px, 72px"
          priority={true}
          placeholder="blur"
        />
        <div className="min-w-0 flex-1 space-y-3">
          <h1 className="text-3xl font-bold leading-[1.14] tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            I&apos;m Dennis Kigen, a frontend engineer based in Eldoret, Kenya.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-stone-700 dark:text-stone-300">
            I help maintain{" "}
            <ExternalLink href="https://openmrs.org/" styles={proseLinkStyles}>
              OpenMRS
            </ExternalLink>
            , an open-source medical record system used by healthcare providers
            around the world. I joined the original OpenMRS 3 (O3) frontend team
            while working at AMPATH in western Kenya.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:pl-[120px]">
        <span className="min-w-[4.75rem] tabular-nums text-stone-600 dark:text-stone-400">
          {eldoretTime && `${eldoretTime} EAT`}
        </span>
        <ExternalLink href="https://github.com/denniskigen">
          GitHub
        </ExternalLink>
        <ExternalLink href="mailto:kigen.work@gmail.com">Email</ExternalLink>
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
      triggerFaviconCopyFlash();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable (e.g. non-secure context)
    }
  };

  return (
    <div className="mt-4 flex items-center justify-between gap-1 rounded-md border border-stone-200/90 py-1 pl-2 pr-0.5 font-mono text-xs text-stone-700 max-[360px]:-mx-2 sm:gap-3 sm:px-3 sm:py-2 dark:border-stone-800 dark:text-stone-300">
      <div className="flex min-w-0 items-baseline gap-2">
        <span
          aria-hidden="true"
          className="select-none text-teal-800/75 max-[360px]:hidden dark:text-teal-400/75"
        >
          $
        </span>
        <code className="min-w-0 overflow-x-auto whitespace-nowrap">
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied command" : `Copy ${command}`}
        className={`inline-flex size-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded font-sans text-[11px] font-medium transition-colors sm:size-auto sm:px-2 sm:py-1 ${
          copied
            ? "text-teal-800 dark:text-teal-400"
            : "text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
        } ${focusStyles}`}
      >
        {copied ? (
          <CheckIcon aria-hidden="true" />
        ) : (
          <CopyIcon aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

function ProjectHeading({ project }: { project: WorkItem }) {
  return (
    <h2 className={sectionHeadingStyles}>
      <ExternalLink
        href={project.url}
        styles="group inline-flex items-center gap-1.5 font-bold text-teal-800 no-underline underline-offset-4 hover:underline dark:text-teal-400"
      >
        {project.title}
        <ExternalLinkIcon />
      </ExternalLink>
    </h2>
  );
}

function ProjectLink({ project }: { project: WorkItem }) {
  return (
    <ExternalLink
      href={project.url}
      styles={`${proseLinkStyles} whitespace-nowrap`}
    >
      {project.title}
    </ExternalLink>
  );
}

function OpenMRS() {
  return (
    <section id="openmrs-3" className="mt-10 w-full scroll-mt-24 sm:mt-12">
      <ProjectHeading project={projects.openmrs} />
      <div className={proseStyles}>
        <p>
          Since 2020, I&apos;ve helped build and maintain the{" "}
          <ExternalLink
            href="https://github.com/openmrs/openmrs-esm-patient-chart"
            styles={proseLinkStyles}
          >
            patient chart
          </ExternalLink>{" "}
          and the{" "}
          <ExternalLink
            href="https://github.com/openmrs/openmrs-esm-core"
            styles={proseLinkStyles}
          >
            frontend framework
          </ExternalLink>{" "}
          behind it. Teams can add their own dashboards and clinical workflows
          without changing the chart&apos;s source code.
        </p>
        <p>
          I built the visual editor in{" "}
          <ProjectLink project={projects.formBuilder} /> so teams can design
          clinical forms without writing JSON. I also work on the schema editor
          and the live preview that lets you test a form before publishing it.
        </p>
        <p>
          I started <ProjectLink project={projects.docs} /> in 2023. I write
          guides for developers building their first frontend module and for
          teams configuring and deploying OpenMRS in production.
        </p>
        <p>
          My first guide to creating an O3 module pointed you to a template.
          I&apos;ve since built <ProjectLink project={projects.cli} />, a CLI
          that generates a working module with your choice of pages, extensions
          and workspaces.
        </p>
      </div>
      <CommandSnippet command={projects.cli.command} />
      <p className={cn(proseStyles, "mt-4")}>
        I also mentor OpenMRS fellows. Nethmi Rodrigo{" "}
        <ExternalLink
          href="https://talk.openmrs.org/t/my-openmrs-frontend-fellowship-journey-2024/42879"
          styles={proseLinkStyles}
        >
          wrote about her first month
        </ExternalLink>
        .
      </p>
    </section>
  );
}

function Ampath() {
  return (
    <section
      id="ampath-point-of-care"
      className="mt-10 w-full scroll-mt-24 sm:mt-12"
    >
      <ProjectHeading project={projects.ampath} />
      <p className={proseStyles}>
        At AMPATH, I helped build the{" "}
        <ExternalLink
          href="https://github.com/AMPATH/ngx-openmrs-formentry"
          styles={proseLinkStyles}
        >
          form engine
        </ExternalLink>
        , REST API and data pipelines behind our medical record system. By 2022,
        it served{" "}
        <ExternalLink
          href="https://talk.openmrs.org/t/introducing-dennis-kigen-new-frontend-development-fellow-mentor/37806"
          styles={proseLinkStyles}
        >
          over 220,000 patients
        </ExternalLink>{" "}
        across western Kenya.
      </p>
    </section>
  );
}

function Latest({ note }: { note: NoteMeta }) {
  return (
    <section className="mt-8 w-full sm:mt-12">
      <h2 className={sectionHeadingStyles}>Latest note</h2>
      <Link
        href={note.isLong ? `/notes/${note.slug}` : `/notes#${note.slug}`}
        className={`mt-4 inline-flex hover:underline ${linkedTitleStyles} ${focusStyles}`}
      >
        {note.title}
      </Link>
      <p className="mt-1.5 text-base text-stone-600 dark:text-stone-400">
        {note.summary}
      </p>
    </section>
  );
}

function Connect() {
  return (
    <section className="mt-8 w-full sm:mt-12">
      <h2 className={sectionHeadingStyles}>Connect</h2>
      <p className="mt-3 max-w-xl text-2xl font-bold leading-snug tracking-tight text-stone-950 dark:text-stone-100 sm:text-3xl">
        If you&apos;re in Eldoret, let&apos;s go for a walk, coffee, or a casual
        five-a-side.
      </p>
      <p className="mt-5 text-stone-700 dark:text-stone-300">
        You can reach me at{" "}
        <ExternalLink
          href="mailto:kigen.work@gmail.com"
          styles={proseLinkStyles}
        >
          <span>kigen.work@gmail.com</span>
        </ExternalLink>
        .
      </p>
    </section>
  );
}
