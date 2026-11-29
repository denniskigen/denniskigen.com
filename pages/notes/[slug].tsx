import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import Container from "../../components/Container";
import {
  getAllNoteMeta,
  getAllNoteSlugs,
  getNoteBySlug,
  type Note,
  type NoteMeta,
} from "../../lib/notes";

interface NoteDetailProps {
  note: Note;
  previousNote: NoteMeta | null;
  nextNote: NoteMeta | null;
}

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]";

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllNoteSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<NoteDetailProps> = async ({
  params,
}) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const note = await getNoteBySlug(slug);

  if (!note) {
    return { notFound: true };
  }

  const allMeta = getAllNoteMeta();
  const currentIndex = allMeta.findIndex((item) => item.slug === slug);
  const nextNote = currentIndex > 0 ? allMeta[currentIndex - 1] : null;
  const previousNote =
    currentIndex >= 0 && currentIndex < allMeta.length - 1
      ? allMeta[currentIndex + 1]
      : null;

  return {
    props: {
      note,
      previousNote,
      nextNote,
    },
  };
};

export default function NoteDetail({
  note,
  previousNote,
  nextNote,
}: NoteDetailProps) {
  return (
    <Container
      title={`${note.title} – Dennis Kigen`}
      description={note.summary}
      type="article"
      date={note.date || undefined}
    >
      <article className="flex w-full flex-col items-start">
        <Link
          href="/notes"
          className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-stone-500 no-underline transition-colors hover:text-teal-800 dark:text-stone-400 dark:hover:text-teal-400 ${focusStyles}`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All notes</span>
        </Link>

        <header className="mt-8 w-full border-b border-stone-200 pb-6 dark:border-stone-800">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase tracking-[0.15em] text-teal-800/80 dark:text-teal-400/80">
            <span>{note.topic}</span>
            {note.formattedDate && (
              <>
                <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                  ·
                </span>
                <time
                  dateTime={note.date}
                  className="normal-case tracking-normal text-stone-500 dark:text-stone-400"
                >
                  {note.formattedDate}
                </time>
              </>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            {note.title}
          </h1>
        </header>

        <div
          className="note-prose mt-8 w-full"
          dangerouslySetInnerHTML={{ __html: note.html }}
        />

        {(previousNote || nextNote) && (
          <nav
            aria-label="More notes"
            className="mt-16 grid w-full grid-cols-1 gap-4 border-t border-stone-200 pt-8 sm:grid-cols-2 dark:border-stone-800"
          >
            <div>
              {previousNote && (
                <Link
                  href={`/notes/${previousNote.slug}`}
                  className={`group flex flex-col gap-1 rounded-md no-underline ${focusStyles}`}
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
                    <ArrowLeftIcon className="h-3 w-3" aria-hidden="true" />
                    Earlier
                  </span>
                  <span className="font-semibold text-stone-800 transition-colors group-hover:text-teal-800 dark:text-stone-200 dark:group-hover:text-teal-400">
                    {previousNote.title}
                  </span>
                </Link>
              )}
            </div>

            <div className="sm:text-right">
              {nextNote && (
                <Link
                  href={`/notes/${nextNote.slug}`}
                  className={`group flex flex-col gap-1 rounded-md no-underline sm:items-end ${focusStyles}`}
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
                    Newer
                    <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-stone-800 transition-colors group-hover:text-teal-800 dark:text-stone-200 dark:group-hover:text-teal-400">
                    {nextNote.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        )}
      </article>
    </Container>
  );
}
