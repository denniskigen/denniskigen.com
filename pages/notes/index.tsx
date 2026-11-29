import type { GetStaticProps } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import Container from "../../components/Container";
import { getAllNotes, type Note } from "../../lib/notes";

interface NotesPageProps {
  notes: Note[];
}

const inlineLinkStyles =
  "font-medium underline decoration-stone-400 underline-offset-[6px] text-stone-900 transition-colors hover:decoration-teal-700 hover:text-teal-800 dark:decoration-stone-600 dark:text-stone-100 dark:hover:decoration-teal-400 dark:hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

export const getStaticProps: GetStaticProps<NotesPageProps> = async () => {
  const notes = await getAllNotes();
  return {
    props: { notes },
  };
};

export default function Notes({ notes }: NotesPageProps) {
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
          <div className="flex items-baseline gap-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-400 tabular-nums dark:text-stone-500">
            <span>
              {notes.length} {notes.length === 1 ? "entry" : "entries"}
            </span>
            <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
              ·
            </span>
            <a
              href="/rss.xml"
              className={`rounded-sm transition-colors hover:text-teal-800 dark:hover:text-teal-400 ${focusStyles}`}
            >
              RSS
            </a>
          </div>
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
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 sm:flex-col sm:gap-1 sm:pt-1">
                <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                  {note.topic}
                </p>
                {note.formattedDate && (
                  <time
                    dateTime={note.date}
                    className="text-xs text-stone-400 dark:text-stone-500"
                  >
                    {note.formattedDate}
                  </time>
                )}
              </div>

              <div className="min-w-0">
                <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  <Link
                    href={`/notes/${note.slug}`}
                    className={`rounded-sm no-underline transition-colors hover:text-teal-800 dark:hover:text-teal-400 ${focusStyles}`}
                  >
                    {note.title}
                    <span
                      aria-hidden="true"
                      className="ml-2 font-mono text-sm font-normal text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-600"
                    >
                      #
                    </span>
                  </Link>
                </h2>

                {note.isLong ? (
                  <>
                    <p className="mt-3 text-[16px] leading-7 text-stone-600 dark:text-stone-300">
                      {note.summary}
                    </p>
                    <Link
                      href={`/notes/${note.slug}`}
                      className={`mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-teal-800 no-underline transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 ${focusStyles}`}
                    >
                      <span>Read note</span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </>
                ) : (
                  <div
                    className="note-prose mt-3"
                    dangerouslySetInnerHTML={{ __html: note.html }}
                  />
                )}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-base text-stone-600 dark:text-stone-400">
          More trails in{" "}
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
