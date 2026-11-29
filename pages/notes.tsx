import Link from "next/link";
import Container from "../components/Container";

interface Note {
  title: string;
  label: string;
  body: string;
}

const notes: Note[] = [
  {
    title: "Health software should feel calm",
    label: "Health software",
    body: "Clinical tools carry pressure from the room into the interface. The best work is often quiet: fewer surprises, clearer states, and paths that let someone recover when the day is not going perfectly.",
  },
  {
    title: "Docs are part of the product",
    label: "Developer experience",
    body: "Documentation is not just a support artifact. Good docs lower the cost of curiosity, help contributors make their first useful change, and quietly encode how a team thinks.",
  },
  {
    title: "Personal sites should leave fingerprints",
    label: "Portfolio",
    body: "A portfolio does not need to become a pitch deck. I like personal sites that show taste through choices: what someone reads, what they return to, what they build, and what they refuse to over-explain.",
  },
];

export default function Notes() {
  return (
    <Container
      title="Dennis Kigen - Notes"
      description="Short notes on health software, developer experience, craft, and personal work."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
          Notes
        </h1>
        <p className="mt-5 text-stone-600 dark:text-stone-400">
          Short, unfinished-enough thoughts on software, craft, health systems,
          and making personal work feel like it came from a person.
        </p>

        <div className="mt-10 w-full divide-y divide-stone-200 border-t border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {notes.map((note) => (
            <section key={note.title} className="py-8">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-teal-800/80 dark:text-teal-400/80">
                {note.label}
              </p>
              <h2 className="mt-2.5 text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                {note.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-stone-600 dark:text-stone-300">
                {note.body}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-4 text-base text-stone-600 dark:text-stone-400">
          Longer writing can wait. For now, the useful trail is in{" "}
          <Link
            className="font-medium underline decoration-stone-400 underline-offset-[6px] text-stone-900 transition-colors hover:decoration-teal-700 hover:text-teal-800 dark:decoration-stone-600 dark:text-stone-100 dark:hover:decoration-teal-400 dark:hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
            href="/reading"
          >
            reading
          </Link>{" "}
          and{" "}
          <Link
            className="font-medium underline decoration-stone-400 underline-offset-[6px] text-stone-900 transition-colors hover:decoration-teal-700 hover:text-teal-800 dark:decoration-stone-600 dark:text-stone-100 dark:hover:decoration-teal-400 dark:hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
            href="/bookmarks"
          >
            bookmarks
          </Link>
          .
        </p>
      </article>
    </Container>
  );
}
