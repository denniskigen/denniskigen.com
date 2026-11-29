import Link from "next/link";
import Container from "../components/Container";

interface Note {
  slug: string;
  title: string;
  label: string;
  body: string;
}

const notes: Note[] = [
  {
    slug: "health-software-should-feel-calm",
    title: "Health software should feel calm",
    label: "Health software",
    body: "Clinical tools carry pressure from the room into the interface. The best work is often quiet: fewer surprises, clearer states, and paths that let someone recover when the day is not going perfectly.",
  },
  {
    slug: "docs-are-part-of-the-product",
    title: "Docs are part of the product",
    label: "Developer experience",
    body: "Documentation is not just a support artifact. Good docs lower the cost of curiosity, help contributors make their first useful change, and quietly encode how a team thinks.",
  },
  {
    slug: "personal-sites-should-leave-fingerprints",
    title: "Personal sites should leave fingerprints",
    label: "Portfolio",
    body: "A portfolio does not need to become a pitch deck. I like personal sites that show taste through choices: what someone reads, what they return to, what they build, and what they refuse to over-explain.",
  },
];

const inlineLinkStyles =
  "font-medium underline decoration-stone-400 underline-offset-[6px] text-stone-900 transition-colors hover:decoration-teal-700 hover:text-teal-800 dark:decoration-stone-600 dark:text-stone-100 dark:hover:decoration-teal-400 dark:hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

export default function Notes() {
  return (
    <Container
      title="Dennis Kigen - Notes"
      description="Short notes on health software, developer experience, craft, and personal work."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <div className="flex w-full flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            Notes
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400 tabular-nums dark:text-stone-500">
            {notes.length} {notes.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <p className="mt-5 text-stone-600 dark:text-stone-400">
          Short, unfinished-enough thoughts on software, craft, health systems,
          and making personal work feel like it came from a person.
        </p>

        <div className="mt-10 w-full divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {notes.map((note, index) => (
            <section
              key={note.slug}
              id={note.slug}
              className="group grid scroll-mt-24 gap-3 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <div className="flex items-baseline gap-2.5 sm:flex-col sm:gap-1 sm:pt-1">
                <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
                  {note.label}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  <a
                    href={`#${note.slug}`}
                    className="rounded-sm no-underline transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:hover:text-teal-400 dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
                  >
                    {note.title}
                    <span
                      aria-hidden="true"
                      className="ml-2 font-mono text-sm font-normal text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-600"
                    >
                      #
                    </span>
                  </a>
                </h2>
                <p className="mt-3 text-[16px] leading-7 text-stone-600 dark:text-stone-300">
                  {note.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-base text-stone-600 dark:text-stone-400">
          Longer writing can wait. For now, the useful trail is in{" "}
          <Link className={inlineLinkStyles} href="/reading">
            reading
          </Link>{" "}
          and{" "}
          <Link className={inlineLinkStyles} href="/bookmarks">
            bookmarks
          </Link>
          .
        </p>
      </article>
    </Container>
  );
}
