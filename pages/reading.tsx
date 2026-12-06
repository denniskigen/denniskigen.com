import { useEffect, useState } from "react";
import Image from "next/image";
import { Cross2Icon } from "@radix-ui/react-icons";
import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import booksData from "../data/books.json";
import { cn } from "../lib/utils";

type BookCategory =
  | "Business"
  | "Tech"
  | "Philosophy"
  | "Health"
  | "Writing"
  | "Games";
type BookStatus = "Reading now" | "Returning to" | "Reference" | "Read";

interface Book {
  slug: string;
  title: string;
  author: string;
  url: string;
  category: BookCategory;
  status: BookStatus;
  note: string;
  isbn?: string;
  coverId?: string;
  cover?: string;
}

const books = booksData as Book[];

const statusOrder: BookStatus[] = [
  "Reading now",
  "Returning to",
  "Reference",
  "Read",
];

const statusDescriptions: Record<BookStatus, string> = {
  "Reading now": "Open loops and active obsessions.",
  "Returning to": "Books I reread because they keep paying rent.",
  Reference: "Manuals, field guides, and books I dip into as needed.",
  Read: "Finished shelves that still left a mark.",
};

const statusIds: Record<BookStatus, string> = {
  "Reading now": "reading-now",
  "Returning to": "returning-to",
  Reference: "reference",
  Read: "read",
};

const categoryOrder: BookCategory[] = [
  "Business",
  "Tech",
  "Philosophy",
  "Health",
  "Writing",
  "Games",
];

const clothStyles: Record<BookCategory, string> = {
  Business:
    "bg-[#eee9de] text-stone-900 border-t-[3px] border-t-amber-900/45 dark:bg-[#24201a] dark:text-stone-100 dark:border-t-amber-500/40",
  Tech: "bg-[#e1ece9] text-teal-950 border-t-[3px] border-t-teal-800/60 dark:bg-[#152422] dark:text-teal-50 dark:border-t-teal-400/50",
  Philosophy:
    "bg-[#e6e7eb] text-stone-900 border-t-[3px] border-t-stone-600/50 dark:bg-[#1e2025] dark:text-stone-100 dark:border-t-stone-400/45",
  Health:
    "bg-[#e3ebe3] text-emerald-950 border-t-[3px] border-t-emerald-800/50 dark:bg-[#17231a] dark:text-emerald-50 dark:border-t-emerald-400/45",
  Writing:
    "bg-[#efe5df] text-stone-900 border-t-[3px] border-t-orange-900/45 dark:bg-[#261d18] dark:text-stone-100 dark:border-t-orange-400/45",
  Games:
    "bg-[#e6e5e0] text-stone-900 border-t-[3px] border-t-stone-700/55 dark:bg-[#22211e] dark:text-stone-100 dark:border-t-stone-400/45",
};

const BookCoverFallback = ({
  book,
  size = "sm",
}: {
  book: Book;
  size?: "sm" | "lg";
}) => (
  <div
    aria-hidden="true"
    className={cn(
      "flex h-full flex-col justify-between leading-tight",
      size === "sm" ? "py-2 pr-1.5 pl-2.5" : "py-3 pr-2.5 pl-3.5",
      clothStyles[book.category],
    )}
  >
    <span className="text-[7.5px]/none font-semibold uppercase tracking-[0.14em] opacity-55">
      {book.category}
    </span>
    <span
      className={cn(
        "line-clamp-4 font-bold tracking-tight",
        size === "sm" ? "text-[10px]/3" : "text-xs/4 sm:text-[13px]/4",
      )}
      style={{
        fontFamily:
          "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {book.title}
    </span>
    <span className="truncate text-[8px]/none opacity-65">{book.author}</span>
  </div>
);

type ViewMode = "list" | "shelf";

const BookCover = ({
  book,
  size = "sm",
}: {
  book: Book;
  size?: "sm" | "lg";
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-l-[2px] rounded-r-[4px] border border-stone-200/90 bg-stone-100 shadow-[0_2px_6px_rgba(28,25,23,0.08)] transition-shadow group-hover:shadow-[0_6px_14px_rgba(28,25,23,0.13)] dark:border-stone-800 dark:bg-stone-900 dark:shadow-[0_2px_8px_rgba(0,0,0,0.35)]",
        size === "sm" ? "h-28 w-20" : "aspect-[5/7] w-full",
      )}
    >
      {book.cover && !imageError ? (
        <Image
          src={book.cover}
          alt={`${book.title} cover`}
          fill
          className="object-cover"
          sizes="140px"
          onError={() => setImageError(true)}
        />
      ) : (
        <BookCoverFallback book={book} size={size} />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/15 via-white/25 to-transparent dark:from-black/35 dark:via-white/10"
      />
    </div>
  );
};

const BookCard = ({ book }: { book: Book }) => (
  <ExternalLink href={book.url} styles="block no-underline">
    <div className="site-motion-lift group py-5 hover:bg-stone-100/70 dark:hover:bg-stone-900/60 sm:-mx-3 sm:rounded-md sm:px-3">
      <div className="flex gap-5">
        <div className="flex-shrink-0">
          <BookCover book={book} size="sm" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="text-base font-semibold leading-snug text-stone-900 transition-colors group-hover:text-teal-800 dark:text-stone-100 dark:group-hover:text-teal-400">
              {book.title}
              <ExternalLinkIcon className="ml-1 inline-block h-3.5 w-3.5 align-[-0.1em] opacity-45 transition-opacity group-hover:opacity-100" />
            </h3>
            <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
              {book.category}
            </span>
          </div>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            by {book.author}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {book.note}
          </p>
        </div>
      </div>
    </div>
  </ExternalLink>
);

const BookShelfTile = ({
  book,
  onSelect,
}: {
  book: Book;
  onSelect: (book: Book) => void;
}) => (
  <button
    type="button"
    onClick={() => onSelect(book)}
    className="group block w-full cursor-pointer rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]"
  >
    <div className="site-motion-lift flex flex-col">
      <BookCover book={book} size="lg" />
      <p
        className="mt-2.5 line-clamp-2 text-sm font-semibold leading-snug text-stone-900 transition-colors group-hover:text-teal-800 dark:text-stone-100 dark:group-hover:text-teal-400"
        style={{
          fontFamily:
            "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
        }}
      >
        {book.title}
      </p>
      <p className="mt-0.5 truncate text-xs text-stone-500 dark:text-stone-400">
        {book.author}
      </p>
    </div>
  </button>
);

const BookDetailDialog = ({
  book,
  onClose,
}: {
  book: Book;
  onClose: () => void;
}) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="site-fade-up relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-stone-200 bg-[#faf9f6] p-6 shadow-xl dark:border-stone-800 dark:bg-[#171715]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close book details"
          className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-200/60 hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 dark:text-stone-500 dark:hover:bg-stone-800 dark:hover:text-stone-200 dark:focus-visible:ring-teal-400/50"
        >
          <Cross2Icon width={16} height={16} />
        </button>

        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="w-28 flex-shrink-0 sm:w-32">
            <BookCover book={book} size="lg" />
          </div>

          <div className="min-w-0 flex-1 pr-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-800/80 dark:text-teal-400/80">
              {book.status} · {book.category}
            </p>
            <h3
              id="book-dialog-title"
              className="mt-2 text-xl font-bold leading-snug tracking-tight text-stone-950 dark:text-stone-50"
            >
              {book.title}
            </h3>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              by {book.author}
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-stone-700 dark:text-stone-300">
              {book.note}
            </p>

            <div className="mt-5">
              <ExternalLink
                href={book.url}
                styles="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium no-underline text-teal-800 transition-colors hover:border-stone-300 hover:text-teal-700 dark:border-stone-700 dark:bg-stone-900 dark:text-teal-400 dark:hover:border-stone-600 dark:hover:text-teal-300"
              >
                View book
                <ExternalLinkIcon className="h-3.5 w-3.5 opacity-75" />
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusSection = ({
  index,
  status,
  books,
  viewMode,
  onSelectBook,
}: {
  index: number;
  status: BookStatus;
  books: Book[];
  viewMode: ViewMode;
  onSelectBook: (book: Book) => void;
}) => (
  <section id={statusIds[status]} className="w-full scroll-mt-24">
    <div className="border-b border-stone-200 pb-3 dark:border-stone-800">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium tabular-nums text-teal-800/80 dark:text-teal-400/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
            {status}
          </h2>
        </div>
        <span className="text-xs tabular-nums text-stone-400 dark:text-stone-500">
          {books.length} {books.length === 1 ? "book" : "books"}
        </span>
      </div>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {statusDescriptions[status]}
      </p>
    </div>
    {viewMode === "list" ? (
      <div className="w-full divide-y divide-stone-200/80 dark:divide-stone-800/80">
        {books.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
    ) : (
      <div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 md:grid-cols-5">
        {books.map((book) => (
          <BookShelfTile
            key={book.slug}
            book={book}
            onSelect={onSelectBook}
          />
        ))}
      </div>
    )}
  </section>
);

export default function Reading() {
  const [activeStatus, setActiveStatus] = useState<BookStatus | "All">("All");
  const [activeCategory, setActiveCategory] = useState<BookCategory | "All">(
    "All",
  );
  const [viewMode, setViewMode] = useState<ViewMode>("shelf");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const booksMatchingCategory =
    activeCategory === "All"
      ? books
      : books.filter((book) => book.category === activeCategory);

  const booksByStatus = statusOrder.map((status) => ({
    status,
    books: booksMatchingCategory.filter((book) => book.status === status),
  }));

  const visibleShelves = (
    activeStatus === "All"
      ? booksByStatus
      : booksByStatus.filter((shelf) => shelf.status === activeStatus)
  ).filter((shelf) => shelf.books.length > 0);

  const hasFilters = activeStatus !== "All" || activeCategory !== "All";

  return (
    <Container
      title="Reading — Dennis Kigen"
      description="Books I am reading, rereading, referencing, and keeping nearby."
    >
      <article className="flex w-full flex-col items-start justify-center">
        <div className="flex w-full flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
            Reading
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400 tabular-nums dark:text-stone-500">
            {books.length} books · {statusOrder.length} shelves
          </p>
        </div>

        <p className="mt-5 text-stone-600 dark:text-stone-400">
          A living reading page rather than a trophy shelf. These are books I am
          reading, rereading, referencing, or keeping nearby because they shape
          how I think about software, work, health, money, and agency.
        </p>

        <div
          role="group"
          aria-label="Filter books by shelf"
          className="mt-8 grid w-full grid-cols-2 gap-3 text-sm sm:grid-cols-4"
        >
          {booksByStatus.map(({ status, books }) => {
            const isSelected = activeStatus === status;
            return (
              <button
                type="button"
                key={status}
                aria-pressed={isSelected}
                onClick={() =>
                  setActiveStatus((prev) => (prev === status ? "All" : status))
                }
                className={cn(
                  "cursor-pointer rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
                  isSelected
                    ? "border-teal-800/35 bg-teal-800/10 dark:border-teal-400/35 dark:bg-teal-400/10"
                    : "border-stone-200/90 bg-white/65 hover:border-stone-300 hover:bg-white dark:border-stone-800 dark:bg-stone-900/40 dark:hover:border-stone-700 dark:hover:bg-stone-900/80",
                )}
              >
                <p
                  className={cn(
                    "font-semibold tabular-nums",
                    isSelected
                      ? "text-teal-900 dark:text-teal-300"
                      : "text-stone-900 dark:text-stone-100",
                  )}
                >
                  {books.length}
                </p>
                <p
                  className={cn(
                    "mt-0.5",
                    isSelected
                      ? "text-teal-800 dark:text-teal-400"
                      : "text-stone-500 dark:text-stone-400",
                  )}
                >
                  {status}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter books by topic"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "All"}
              onClick={() => setActiveCategory("All")}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
                activeCategory === "All"
                  ? "border-teal-800/30 bg-teal-800/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300"
                  : "border-stone-200/90 bg-white/65 text-stone-600 hover:border-stone-300 hover:bg-white hover:text-teal-800 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400",
              )}
            >
              All topics
            </button>
            {categoryOrder.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setActiveCategory((prev) =>
                      prev === category ? "All" : category,
                    )
                  }
                  className={cn(
                    "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] dark:focus-visible:ring-teal-400/50 dark:focus-visible:ring-offset-[#121210]",
                    isSelected
                      ? "border-teal-800/30 bg-teal-800/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300"
                      : "border-stone-200/90 bg-white/65 text-stone-600 hover:border-stone-300 hover:bg-white hover:text-teal-800 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:bg-stone-900/80 dark:hover:text-teal-400",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Reading view mode"
            className="inline-flex shrink-0 rounded-full border border-stone-200/90 bg-white/65 p-0.5 text-xs dark:border-stone-800 dark:bg-stone-900/40"
          >
            {(["shelf", "list"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/50 dark:focus-visible:ring-teal-400/50",
                  viewMode === mode
                    ? "bg-teal-800/10 text-teal-900 dark:bg-teal-400/15 dark:text-teal-300"
                    : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100",
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 w-full space-y-12">
          {visibleShelves.length > 0 ? (
            visibleShelves.map(({ status, books }) => (
              <StatusSection
                key={status}
                index={statusOrder.indexOf(status)}
                status={status}
                books={books}
                viewMode={viewMode}
                onSelectBook={setSelectedBook}
              />
            ))
          ) : (
            <div className="rounded-lg border border-stone-200/90 bg-white/65 p-8 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-400">
              <p>No books match that shelf and topic combination.</p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveStatus("All");
                    setActiveCategory("All");
                  }}
                  className="mt-3 cursor-pointer rounded-sm font-medium text-teal-800 underline underline-offset-4 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                >
                  Reset filters
                </button>
              )}
            </div>
          )}
        </div>
      </article>

      {selectedBook && (
        <BookDetailDialog
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </Container>
  );
}
